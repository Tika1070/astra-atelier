import { readFileSync } from 'node:fs'
import { buffer } from 'node:stream/consumers'

function normaliser(texte) {
  return texte.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
    .replaceAll('œ', 'oe').replaceAll('æ', 'ae')
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
}

// Un chemin JSON Pointer désigne chaque valeur, même sous une clé contenant "/" ou "~".
function* chercher(document, motifs) {
  const pile = [['', document]]
  while (pile.length) {
    const [chemin, valeur] = pile.pop()
    if (typeof valeur === 'string') {
      const texte = normaliser(valeur)
      if (motifs.some(motif => texte.includes(motif))) yield { chemin, texte: valeur }
    } else if (valeur !== null && typeof valeur === 'object') {
      for (const [cle, enfant] of Object.entries(valeur).reverse()) {
        const segment = cle.replaceAll('~', '~0').replaceAll('/', '~1')
        pile.push([chemin + '/' + segment, enfant])
      }
    }
  }
}

async function lancer([fichier, ...termes]) {
  const motifs = termes.map(normaliser)
  if (!fichier || !motifs.length || motifs.includes('')) {
    console.error('Usage : node scripts/motifs.mjs <fichier.json ou -> <motif> [autres motifs]')
    console.error('Chaque motif doit contenir au moins une lettre ou un chiffre.')
    return 2
  }

  let document
  try {
    const octets = fichier === '-' ? await buffer(process.stdin) : readFileSync(fichier)
    document = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(octets))
  } catch (erreur) {
    console.error(erreur.syscall ? 'Lecture impossible.' : 'Document JSON UTF-8 invalide.')
    return 2
  }

  let trouve = false
  for (const ligne of chercher(document, motifs)) {
    console.log(JSON.stringify(ligne))
    trouve = true
  }
  if (!trouve) console.error('Aucune correspondance dans les valeurs textuelles.')
  return trouve ? 0 : 1
}

process.exitCode = await lancer(process.argv.slice(2))
