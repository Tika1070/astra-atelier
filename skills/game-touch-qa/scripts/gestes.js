// Coller dans la console de la page de test, dans le contexte du jeu.
// console.table(window.suiviGestesQA.lire())
// window.suiviGestesQA.arreter()
(() => {
  if ('suiviGestesQA' in window) {
    throw new Error('Le nom suiviGestesQA est déjà utilisé. Aucun écouteur ajouté.')
  }

  const debut = performance.now()
  const lignes = []
  const controle = new AbortController()
  const options = { capture: true, passive: true, signal: controle.signal }

  function observer(source, type, nom = type) {
    source.addEventListener(type, evenement => {
      // Le changement de focus d’un bouton déclenche aussi blur en capture.
      if (type === 'blur' && evenement.target !== window) return
      const ligne = { ms: Math.round(performance.now() - debut), evenement: nom }
      if (source === window && type !== 'blur') {
        if (Number.isSafeInteger(evenement.pointerId)) ligne.pointeur = evenement.pointerId
        if (['mouse', 'pen', 'touch'].includes(evenement.pointerType)) {
          ligne.type = evenement.pointerType
        }
      }
      if (type === 'visibilitychange') ligne.visibilite = document.hidden ? 'masqué' : 'visible'
      if (lignes.length === 128) lignes.shift()
      lignes.push(ligne)
    }, options)
  }

  const suivi = Object.freeze({
    lire: () => lignes.map(ligne => ({ ...ligne })),
    arreter() {
      controle.abort()
      lignes.length = 0
      if (Object.getOwnPropertyDescriptor(window, 'suiviGestesQA')?.value === suivi) {
        delete window.suiviGestesQA
      }
    }
  })

  Object.defineProperty(window, 'suiviGestesQA', { configurable: true, value: suivi })
  try {
    for (const type of ['pointerdown', 'pointerup', 'pointercancel', 'lostpointercapture', 'click', 'blur']) {
      observer(window, type)
    }
    observer(document, 'visibilitychange')
    const orientation = window.screen?.orientation
    if (orientation?.addEventListener) observer(orientation, 'change', 'rotation')
    return suivi
  } catch (erreur) {
    suivi.arreter()
    throw erreur
  }
})()
