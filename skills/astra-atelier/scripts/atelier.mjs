import { lstatSync, readFileSync, realpathSync, writeFileSync } from 'node:fs'
import { dirname, extname, join, resolve } from 'node:path'

const Mio = 1024 * 1024
const modele = new URL('../assets/modele.html', import.meta.url)
const marqueur = '__ASTRA_JSON__'
const cles = ['id', 'name', 'category', 'role', 'description', 'prompts', 'tags', 'image', 'reference', 'icon', 'color']

function exiger(ok, message) {
  if (!ok) throw new Error(message)
}

function objet(valeur, chemin, autorisees) {
  exiger(valeur && typeof valeur === 'object' && !Array.isArray(valeur), chemin + ' doit être un objet.')
  for (const cle of Object.keys(valeur)) {
    exiger(autorisees.includes(cle), chemin + ' contient une clé inconnue ' + JSON.stringify(cle) + '.')
  }
}

function texte(valeur, chemin) {
  exiger(typeof valeur === 'string' && valeur.trim(), chemin + ' doit contenir du texte.')
}

function lire(fichier, chemin, limite) {
  const infos = lstatSync(fichier)
  exiger(infos.isFile(), chemin + ' doit être un fichier ordinaire.')
  exiger(infos.size <= limite, chemin + ' dépasse la taille autorisée.')
  const donnees = readFileSync(fichier)
  exiger(donnees.length <= limite, chemin + ' dépasse la taille autorisée.')
  return donnees
}

function signature(octets) {
  const entete = octets.toString('latin1', 0, 16)
  if (entete.startsWith('\x89PNG\r\n\x1a\n') && entete.endsWith('IHDR')) return 'png'
  if (entete.startsWith('\xff\xd8\xff')) return 'jpeg'
  if (/^GIF8[79]a/.test(entete)) return 'gif'
  if (entete.startsWith('RIFF') && /^WEBPVP8[ LX]$/.test(entete.slice(8))) return 'webp'
}

function incorporer(dossier, nom, chemin, restant) {
  texte(nom, chemin)
  const parties = nom.split('/')
  exiger(!/[\\:\x00-\x1f]/.test(nom) && !parties.includes('..') && !parties.includes(''),
    chemin + ' doit être un chemin relatif sans remontée de dossier. Utiliser / comme séparateur.')
  let fichier = dossier
  for (const partie of parties) {
    fichier = join(fichier, partie)
    exiger(!lstatSync(fichier).isSymbolicLink(), chemin + ' contient un lien symbolique.')
  }
  const format = extname(nom).toLowerCase().slice(1)
  const mime = format === 'jpg' ? 'jpeg' : format
  const donnees = lire(fichier, chemin, 8 * Mio)
  exiger(donnees.length <= restant, 'Les images dépassent 32 Mio au total.')
  exiger(signature(donnees) === mime, chemin + ' attend un PNG, JPEG, GIF ou WebP avec la bonne extension.')
  return { url: 'data:image/' + mime + ';base64,' + donnees.toString('base64'), taille: donnees.length }
}

function catalogue(fichier) {
  const octets = lire(fichier, 'Le catalogue', 2 * Mio)
  let donnees
  try {
    donnees = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(octets))
  } catch {
    throw new Error('Le catalogue doit être un document JSON valide en UTF-8.')
  }
  objet(donnees, 'Le catalogue', ['title', 'subtitle', 'cards', 'batches', 'lang'])
  if ('lang' in donnees) exiger(['fr', 'en'].includes(donnees.lang), 'lang doit valoir fr ou en.')
  texte(donnees.title, 'title')
  texte(donnees.subtitle, 'subtitle')
  exiger(Array.isArray(donnees.cards) && donnees.cards.length, 'cards doit contenir au moins une fiche.')

  const ids = new Set()
  const dossier = dirname(realpathSync(fichier))
  let restant = 32 * Mio
  for (const [i, fiche] of donnees.cards.entries()) {
    const p = 'cards[' + i + ']'
    objet(fiche, p, cles)
    for (const cle of ['id', 'name', 'category', 'role', 'description']) texte(fiche[cle], p + '.' + cle)
    exiger(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(fiche.id), p + '.id doit suivre le format exemple-2.')
    exiger(!ids.has(fiche.id), p + '.id existe déjà.')
    ids.add(fiche.id)
    exiger(Array.isArray(fiche.prompts) && fiche.prompts.length, p + '.prompts doit contenir au moins un prompt.')
    for (const [j, prompt] of fiche.prompts.entries()) {
      const q = p + '.prompts[' + j + ']'
      objet(prompt, q, ['label', 'text', 'caption'])
      texte(prompt.label, q + '.label')
      texte(prompt.text, q + '.text')
      if ('caption' in prompt) texte(prompt.caption, q + '.caption')
    }
    if (!Object.hasOwn(fiche, 'tags')) fiche.tags = []
    exiger(Array.isArray(fiche.tags), p + '.tags doit être une liste.')
    for (const tag of fiche.tags) texte(tag, p + '.tags')
    if ('reference' in fiche) {
      texte(fiche.reference, p + '.reference')
      exiger(/^[A-Za-z0-9_.-]+$/.test(fiche.reference), p + '.reference attend un nom sans @, par exemple Port_1.')
    }
    if ('icon' in fiche) {
      texte(fiche.icon, p + '.icon')
      exiger([...fiche.icon].length <= 48, p + '.icon dépasse 48 caractères.')
    }
    if ('color' in fiche) {
      texte(fiche.color, p + '.color')
      exiger(/^#[\da-f]{6}$/i.test(fiche.color), p + '.color attend une valeur #rrggbb.')
    }
    if ('image' in fiche) {
      const image = incorporer(dossier, fiche.image, p + '.image', restant)
      fiche.image = image.url
      restant -= image.taille
    }
  }
  if ('batches' in donnees) {
    const categories = new Set(donnees.cards.map(c => c.category))
    exiger(Array.isArray(donnees.batches), 'batches doit être une liste.')
    for (const lot of donnees.batches) {
      objet(lot, 'Lot', ['category', 'text'])
      exiger(categories.delete(lot.category), 'Catégorie inconnue ou lot en double.')
      texte(lot.text, 'Texte du lot')
    }
    exiger(!categories.size, 'Fournir un lot par catégorie.')
  }
  return donnees
}

function creer([source, sortie, ...autres]) {
  exiger(source && sortie && !autres.length, 'Usage : node scripts/atelier.mjs catalogue.json page.html')
  exiger(extname(sortie).toLowerCase() === '.html', 'La sortie doit avoir une extension .html.')
  const html = readFileSync(modele, 'utf8')
  const morceaux = html.split(marqueur)
  exiger(morceaux.length === 2, 'Le modèle doit comporter exactement un marqueur JSON.')
  // Le navigateur lit une balise script comme du texte brut, même avec un type JSON.
  const json = JSON.stringify(catalogue(resolve(source))).replace(/[<>&\u2028\u2029]/g,
    c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'))
  writeFileSync(sortie, morceaux[0] + json + morceaux[1], { flag: 'wx' })
  console.log('Page HTML créée.')
}

try {
  creer(process.argv.slice(2))
} catch (erreur) {
  const erreurs = {
    EEXIST: 'Ce fichier existe déjà. Choisir un autre nom de sortie.',
    ENOENT: 'Fichier ou dossier introuvable. Vérifier les chemins du catalogue, des images et de la sortie.',
    EACCES: 'Accès au fichier ou au dossier refusé.'
  }
  console.error(erreurs[erreur.code] ?? erreur.message)
  process.exitCode = 2
}
