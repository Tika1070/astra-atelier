import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { runInNewContext } from 'node:vm'

const code = readFileSync(new URL('../scripts/gestes.js', import.meta.url), 'utf8')

function page() {
  const window = new EventTarget()
  const document = new EventTarget()
  window.screen = { orientation: new EventTarget() }
  const installer = () => runInNewContext(code, { window, document, performance, AbortController })
  return { window, document, installer }
}

test('Deux doigts distincts, perte de capture, clic et interruption', () => {
  const { window, document, installer } = page()
  const suivi = installer()
  let clics = 0
  window.addEventListener('click', () => { clics++ })
  const geste = (type, pointerId) => {
    const e = new Event(type, { cancelable: true })
    Object.assign(e, { pointerId, pointerType: 'touch', clientX: 320, clientY: 70 })
    assert.equal(window.dispatchEvent(e), true)
  }
  geste('pointerdown', 4)
  geste('pointerdown', 5)
  geste('pointercancel', 4)
  geste('lostpointercapture', 4)
  geste('pointerup', 5)
  geste('click', 5)
  window.dispatchEvent(new Event('blur'))
  document.hidden = true
  document.dispatchEvent(new Event('visibilitychange'))
  window.screen.orientation.dispatchEvent(new Event('change'))
  assert.equal(clics, 1)
  const trace = Array.from(suivi.lire(), ({ ms, ...ligne }) => {
    assert.ok(Number.isInteger(ms) && ms >= 0)
    return ligne
  })
  assert.deepEqual(trace, [
    { evenement: 'pointerdown', pointeur: 4, type: 'touch' },
    { evenement: 'pointerdown', pointeur: 5, type: 'touch' },
    { evenement: 'pointercancel', pointeur: 4, type: 'touch' },
    { evenement: 'lostpointercapture', pointeur: 4, type: 'touch' },
    { evenement: 'pointerup', pointeur: 5, type: 'touch' },
    { evenement: 'click', pointeur: 5, type: 'touch' },
    { evenement: 'blur' },
    { evenement: 'visibilitychange', visibilite: 'masqué' },
    { evenement: 'rotation' }
  ])
  suivi.arreter()
})

test('Données bornées, sans saisie ni champ arbitraire, même sans orientation', () => {
  const { window, installer } = page()
  delete window.screen
  const suivi = installer()
  for (let i = 1; i <= 130; i++) {
    window.dispatchEvent(Object.assign(new Event('pointerdown'), { pointerId: i, pointerType: 'secret' }))
  }
  for (const type of ['input', 'keydown', 'pointermove']) window.dispatchEvent(new Event(type))
  const trace = suivi.lire()
  assert.equal(trace.length, 128)
  assert.equal(trace[0].pointeur, 3)
  assert.equal(trace.at(-1).pointeur, 130)
  assert.equal('type' in trace[0], false)
  trace[0].pointeur = 99
  assert.equal(suivi.lire()[0].pointeur, 3)
  suivi.arreter()
})

test('Aucun écrasement et aucune accumulation après arrêt ou relance', () => {
  const { window, document, installer } = page()
  window.suiviGestesQA = 42
  assert.throws(installer, /déjà utilisé/)
  assert.equal(window.suiviGestesQA, 42)
  delete window.suiviGestesQA
  const ancien = installer()
  assert.throws(installer, /déjà utilisé/)
  assert.equal(window.suiviGestesQA, ancien)
  window.dispatchEvent(new Event('click'))
  assert.equal(ancien.lire().length, 1)
  ancien.arreter()
  assert.equal('suiviGestesQA' in window, false)
  const nouveau = installer()
  ancien.arreter()
  assert.equal(window.suiviGestesQA, nouveau)
  window.dispatchEvent(new Event('click'))
  document.dispatchEvent(new Event('visibilitychange'))
  window.screen.orientation.dispatchEvent(new Event('change'))
  assert.equal(ancien.lire().length, 0)
  assert.equal(nouveau.lire().length, 3)
  nouveau.arreter()
})

test('Un échec en cours d’installation libère même les premiers écouteurs', () => {
  const { window, installer } = page()
  let signal
  window.screen.orientation.addEventListener = (_, __, options) => {
    signal = options.signal
    assert.equal(options.passive, true)
    assert.equal(options.capture, true)
    throw new Error('indisponible')
  }
  assert.throws(installer, /indisponible/)
  assert.equal('suiviGestesQA' in window, false)
  assert.equal(signal.aborted, true)
})
