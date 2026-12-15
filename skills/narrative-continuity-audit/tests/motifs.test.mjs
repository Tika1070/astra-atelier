import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'

function lancer(args, input = '') {
  return spawnSync(process.execPath, ['scripts/motifs.mjs', ...args], {
    cwd: new URL('../', import.meta.url), encoding: 'utf8', input, timeout: 3000
  })
}

function lignes(resultat) {
  assert.equal(resultat.status, 0, resultat.stderr)
  assert.equal(resultat.stderr, '')
  return resultat.stdout.trimEnd().split('\n').map(ligne => JSON.parse(ligne))
}

test('retrouve le titre et la réplique dans l’exemple', () => {
  const resultat = lancer(['examples/port.json', "coeur d'ambre"])
  assert.deepEqual(lignes(resultat).map(l => l.chemin), ['/journal/0/titre', '/port/rencontre/1'])
})

test('plusieurs motifs au choix, une ligne par valeur, avec les caractères d’origine', () => {
  const texte = 'ÆTHER…\nÉtoile'
  const entree = { 'a/b~c': [texte, null, true, 0, 'Port'], autre: ['brume'] }
  const resultat = lancer(['-', 'aether etoile', 'étoile', 'port'], JSON.stringify(entree))
  assert.deepEqual(lignes(resultat), [
    { chemin: '/a~1b~0c/0', texte },
    { chemin: '/a~1b~0c/4', texte: 'Port' }
  ])
})

test('une chaîne à la racine a un pointeur vide', () => {
  assert.deepEqual(lignes(lancer(['-', 'zéro'], '"ZÉRO"')), [{ chemin: '', texte: 'ZÉRO' }])
})

test('ignore les clés et les nombres et distingue une recherche vide d’une erreur', () => {
  const resultat = lancer(['-', 'écume', '17'], '{"écume":17}')
  assert.equal(resultat.status, 1)
  assert.equal(resultat.stdout, '')
  assert.match(resultat.stderr, /Aucune correspondance/)
})

test('refuse les motifs manquants ou vides, les fichiers absents et les données invalides', () => {
  for (const resultat of [
    lancer([]), lancer(['-'], '{}'), lancer(['-', 'port', '?!'], '"port"'),
    lancer(['absent.json', 'port']), lancer(['-', 'port'], '{'),
    lancer(['-', 'port'], Buffer.from([34, 255, 34]))
  ]) {
    assert.equal(resultat.status, 2)
    assert.equal(resultat.stdout, '')
    assert.ok(resultat.stderr)
  }
})
