import assert from 'node:assert/strict'
import { test } from 'node:test'
import { spawnSync } from 'node:child_process'
import { readFileSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const racine = new URL('../', import.meta.url)
function lancer(...args) {
  return spawnSync(process.execPath, ['scripts/impacts.mjs', ...args],
    { encoding: 'utf8', cwd: racine, timeout: 5000 })
}
function avecTrace(t, changer) {
  const dossier = mkdtempSync(join(tmpdir(), 'impacts-'))
  t.after(() => rmSync(dossier, { recursive: true, force: true }))
  const fichier = join(dossier, 'trace.json')
  const d = JSON.parse(readFileSync(new URL('examples/double.json', racine)))
  changer(d)
  writeFileSync(fichier, JSON.stringify(d))
  return lancer(fichier, '--check')
}

test('isole le deuxième nombre malgré deux coups sur une même cible', () => {
  const r = lancer('examples/double.json')
  assert.equal(r.status, 0, r.stderr)
  assert.match(r.stdout, /\["B","crabe"\]  nombre -230 ms ⚠/)
  assert.match(r.stdout, /Écarts hors marge 1/)
  assert.match(r.stdout, /dernier contact \+210 ms/)
  assert.equal(lancer('examples/double.json', '--check').status, 1)
})

test('sépare vagues et cibles, et ne fabrique pas de délai de reprise', () => {
  const r = lancer('examples/vagues.json', '--check')
  assert.equal(r.status, 0, r.stderr)
  assert.match(r.stdout, /Vagues 2 · contacts 4/)
  assert.match(r.stdout, /premier contact 160 ms/)
  assert.match(r.stdout, /non mesurée/)
})

test('accepte la limite exacte et une reprise anticipée, quel que soit l’ordre', t => {
  const r = avecTrace(t, d => {
    d.impacts[1].nombreMs = 400
    d.impacts.reverse()
    d.repriseMs = 300
  })
  assert.equal(r.status, 0, r.stderr)
  assert.match(r.stdout, /dernier contact -120 ms/)
})

test('détecte le retard de la réaction indépendamment du nombre', t => {
  const r = avecTrace(t, d => {
    d.impacts[1].nombreMs = 420
    d.impacts[1].reactionMs = 475
  })
  assert.equal(r.status, 1)
  assert.match(r.stdout, /réaction \+55 ms ⚠/)
})

test('refuse les entrées ambiguës ou incomplètes', t => {
  for (const changer of [
    d => { d.impacts[0].vague = 'B' }, d => { d.impacts = [] },
    d => { d.margeMs = -1 }, d => { d.impacts[0].contactMs = '180' },
    d => { delete d.impacts[1].nombreMs }, d => { d.commandeMs = 200 }
  ]) {
    const r = avecTrace(t, changer)
    assert.equal(r.status, 2)
    assert.equal(r.stdout, '')
  }
})
