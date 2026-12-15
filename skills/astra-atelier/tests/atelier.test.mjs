import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import {
  copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync,
  symlinkSync, truncateSync, writeFileSync
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'

const debut = '<script type="application/json">'
const fin = '</script>'
const modele = debut + '__ASTRA_JSON__' + fin
const fiche = {
  id: 'port-1', name: 'Port', category: 'Décors', role: 'Départ',
  description: 'Une crique', prompts: [{ label: 'Vue', text: '  @Port_1\nNuit.  ' }]
}

function atelier(t, cartes = [fiche]) {
  const dossier = mkdtempSync(join(tmpdir(), 'atelier-'))
  t.after(() => rmSync(dossier, { recursive: true, force: true }))
  const chemin = nom => join(dossier, nom)
  for (const sousDossier of ['scripts', 'assets', 'entree', 'entree/art']) mkdirSync(chemin(sousDossier))
  copyFileSync(new URL('../scripts/atelier.mjs', import.meta.url), chemin('scripts/atelier.mjs'))
  writeFileSync(chemin('assets/modele.html'), modele)
  const json = { title: 'Marées', subtitle: 'Fiches', cards: cartes }
  function lancer(donnees = json, sortie = 'page.html') {
    writeFileSync(chemin('entree/source.json'), JSON.stringify(donnees))
    const r = spawnSync(process.execPath, ['scripts/atelier.mjs', 'entree/source.json', sortie],
      { cwd: dossier, encoding: 'utf8', timeout: 5000 })
    if (r.error) throw r.error
    return r
  }
  function refuser(donnees = json, sortie = 'page.html') {
    const r = lancer(donnees, sortie)
    assert.equal(r.status, 2, r.stdout)
    assert.ok(r.stderr)
    assert.equal(existsSync(chemin(sortie)), false)
  }
  function lire() {
    const r = lancer()
    assert.equal(r.status, 0, r.stderr)
    const html = readFileSync(chemin('page.html'), 'utf8')
    assert.ok(html.startsWith(debut) && html.endsWith(fin))
    const texte = html.slice(debut.length, -fin.length)
    assert.doesNotMatch(texte, /[<>&\u2028\u2029]/)
    return JSON.parse(texte)
  }
  return { chemin, json, lancer, refuser, lire }
}

test('préserve les textes sans refermer la balise ni interpréter les dollars', t => {
  const a = atelier(t)
  a.json.title = '</ScRiPt><h1>&" \u2028\u2029 $& $$ $_'
  assert.deepEqual(a.lire(), { ...a.json, cards: [{ ...fiche, tags: [] }] })
})

test('incorpore uniquement les octets des images référencées', t => {
  // En-têtes seuls pour tester la reconnaissance des signatures, sans décodeur.
  const entetes = [
    ['PNG', '\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR', 'png'],
    ['jpg', '\xff\xd8\xff\xe0', 'jpeg'], ['jpeg', '\xff\xd8\xff\xe1', 'jpeg'],
    ['gif', 'GIF89a', 'gif'], ['webp', 'RIFF....WEBPVP8X', 'webp']
  ]
  const cartes = entetes.map(([ext], i) => ({
    ...fiche, id: 'test-' + i, tags: ['Nuit'], reference: 'Port_1', color: '#ffAA33',
    icon: 'wave', image: './art/vue.' + ext
  }))
  const a = atelier(t, cartes)
  for (const [ext, entete] of entetes) writeFileSync(a.chemin('entree/art/vue.' + ext), entete, 'latin1')
  writeFileSync(a.chemin('entree/art/secret.txt'), 'privé')
  const rendu = a.lire()
  for (const [i, [, entete, mime]] of entetes.entries()) {
    const image = 'data:image/' + mime + ';base64,' + Buffer.from(entete, 'latin1').toString('base64')
    assert.deepEqual(rendu.cards[i], { ...cartes[i], image })
  }
})

test('refuse toute clé inconnue, les champs invalides et les doublons', t => {
  const a = atelier(t)
  a.refuser({ ...a.json, extra: true })
  a.refuser({ ...a.json, cards: [fiche, fiche] })
  a.refuser({ ...a.json, cards: [] })
  for (const variante of [
    { id: 'A B' }, { autre: true }, { tags: null }, { reference: '@Port' }, { icon: 'a'.repeat(49) },
    { prompts: [] }, { prompts: [{ label: 'Nom', text: ' ' }] }, { color: 'red' },
    { prompts: [{ label: 'Nom', text: 'oui', inconnu: true }] }
  ]) a.refuser({ ...a.json, cards: [{ ...fiche, ...variante }] })
})

test('refuse les chemins sortants et les fichiers déguisés', t => {
  const a = atelier(t)
  writeFileSync(a.chemin('hors.gif'), 'GIF87a')
  writeFileSync(a.chemin('entree/art/faux.jpg'), 'GIF89a')
  writeFileSync(a.chemin('entree/art/vide.png'), 'faux')
  for (const image of [
    '../hors.gif', a.chemin('hors.gif'), '..\\hors.gif', 'https://example.org/vue.jpg',
    'art/faux.jpg', 'art/vide.png', 'art/absent.gif'
  ]) a.refuser({ ...a.json, cards: [{ ...fiche, image }] })
})

test('rejette les liens symboliques, y compris les dossiers intermédiaires', { skip: process.platform === 'win32' }, t => {
  const a = atelier(t)
  writeFileSync(a.chemin('hors.gif'), 'GIF87a')
  symlinkSync(a.chemin('hors.gif'), a.chemin('entree/lien.gif'))
  symlinkSync(a.chemin('.'), a.chemin('entree/lien'))
  for (const image of ['lien.gif', 'lien/hors.gif']) a.refuser({ ...a.json, cards: [{ ...fiche, image }] })
})

test('contrôle les plafonds avant de produire la page', t => {
  const a = atelier(t)
  a.refuser({ ...a.json, title: 'a'.repeat(2 * 1024 * 1024) })
  const image = 'art/test.gif'
  const fichier = a.chemin('entree/' + image)
  writeFileSync(fichier, 'GIF89a')
  truncateSync(fichier, 8 * 1024 * 1024 + 1)
  a.refuser({ ...a.json, cards: [{ ...fiche, image }] })
  truncateSync(fichier, 8 * 1024 * 1024)
  const cards = Array.from({ length: 5 }, (_, i) => ({ ...fiche, id: 'vue-' + i, image }))
  a.refuser({ ...a.json, cards })
})

test('exige un unique marqueur, une extension HTML et un fichier neuf', t => {
  const a = atelier(t)
  a.refuser(a.json, 'sortie.js')
  for (const contenu of ['', modele + modele]) {
    writeFileSync(a.chemin('assets/modele.html'), contenu)
    a.refuser()
  }
  writeFileSync(a.chemin('assets/modele.html'), modele)
  writeFileSync(a.chemin('page.html'), 'version initiale')
  assert.equal(a.lancer().status, 2)
  assert.equal(readFileSync(a.chemin('page.html'), 'utf8'), 'version initiale')
})

test('préserve les consignes du lot complet et les légendes séparées', t => {
  const a = atelier(t)
  a.json.cards[0].prompts[0].caption = 'Réplique'
  const lot = {category: fiche.category, text: 'Début\n\n01 @Port_1\n'}
  a.refuser({ ...a.json, batches: [] })
  a.refuser({ ...a.json, batches: [lot, lot] })
  a.refuser({ ...a.json, batches: [{...lot, category: 'autre'}] })
  a.json.batches = [lot]
  const result = a.lire()
  assert.deepEqual(result.batches, [lot])
  assert.equal(result.cards[0].prompts[0].caption, 'Réplique')
})

test('accepte les interfaces anglaise et française sans traduire les textes fournis', t => {
  const a = atelier(t)
  for (const lang of ['es', null, 2, []]) a.refuser({ ...a.json, lang })
  for (const lang of ['en', 'fr']) {
    const c = atelier(t)
    c.json.lang = lang
    const data = c.lire()
    assert.equal(data.lang, lang)
    assert.equal(data.cards[0].prompts[0].text, fiche.prompts[0].text)
  }
})
