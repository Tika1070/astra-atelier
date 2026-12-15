import { readFileSync } from 'node:fs'

function verifier(condition, message) {
  if (!condition) throw new Error(message)
}
function millisecondes(n, champ, debut = 0) {
  verifier(Number.isSafeInteger(n) && n >= debut, champ + ' doit être un entier ≥ ' + debut)
  return n
}
function libelle(s, champ) {
  verifier(typeof s === 'string' && s.trim() !== '', champ + ' doit être un texte non vide')
  return s.trim()
}
function ecart(t, contact) {
  const n = t - contact
  return (n > 0 ? '+' : '') + n + ' ms'
}

function mesurer(trace) {
  const { commandeMs, repriseMs, margeMs, impacts } = trace ?? {}
  millisecondes(commandeMs, 'commandeMs')
  millisecondes(margeMs, 'margeMs')
  if (repriseMs != null) millisecondes(repriseMs, 'repriseMs', commandeMs)
  verifier(Array.isArray(impacts) && impacts.length, 'impacts doit contenir au moins un contact')
  const vagues = new Set()
  const couples = new Set()
  const lignes = []
  let alertes = 0
  let premier = Infinity
  let dernier = 0

  for (const [i, impact] of impacts.entries()) {
    const prefixe = 'impacts[' + i + '].'
    const vague = libelle(impact?.vague, prefixe + 'vague')
    const cible = libelle(impact.cible, prefixe + 'cible')
    const cle = JSON.stringify([vague, cible])
    verifier(!couples.has(cle), 'Paire vague/cible répétée ' + cle)
    couples.add(cle)
    vagues.add(vague)
    const contact = millisecondes(impact.contactMs, prefixe + 'contactMs', commandeMs)
    premier = Math.min(premier, contact)
    dernier = Math.max(dernier, contact)
    const indicateurs = []
    for (const [champ, nom] of [['nombreMs', 'nombre'], ['reactionMs', 'réaction']]) {
      if (champ === 'reactionMs' && impact[champ] == null) continue
      const instant = millisecondes(impact[champ], prefixe + champ, commandeMs)
      const horsMarge = Math.abs(instant - contact) > margeMs
      if (horsMarge) alertes++
      indicateurs.push(nom + ' ' + ecart(instant, contact) + (horsMarge ? ' ⚠' : ''))
    }
    lignes.push(cle + '  ' + indicateurs.join('  '))
  }

  const reprise = repriseMs == null ? 'non mesurée' : ecart(repriseMs, dernier)
  return { alertes, lignes: [
    'Vagues ' + vagues.size + ' · contacts ' + impacts.length + ' · marge ±' + margeMs + ' ms',
    ...lignes,
    'Commande → premier contact ' + (premier - commandeMs) + ' ms',
    'Reprise observée par rapport au dernier contact ' + reprise,
    'Écarts hors marge ' + alertes
  ] }
}

try {
  const [fichier, mode, ...autres] = process.argv.slice(2)
  verifier(fichier && (!mode || mode === '--check') && !autres.length,
    'Usage : node scripts/impacts.mjs trace.json [--check]')
  const trace = JSON.parse(readFileSync(fichier, 'utf8'))
  const rapport = mesurer(trace)
  console.log(rapport.lignes.join('\n'))
  if (mode === '--check' && rapport.alertes) process.exitCode = 1
} catch (erreur) {
  console.error(erreur instanceof SyntaxError ? 'JSON invalide.' : erreur.message)
  process.exitCode = 2
}
