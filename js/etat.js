// La partie en cours, gardée dans le navigateur.
const CLE = 'campagne'
const DEPART = {
  pas: 'T1',        // étape du tutoriel ; null : navigation libre
  faites: 0,        // nombre de quêtes accomplies, dans l'ordre du chemin
  lanterne: false,  // gagnée pendant la première quête
  sombre: false,    // lanterne allumée
  vue: 'carte',     // sur téléphone : la fiche ou la carte
  fin: false,       // les félicitations ont été lues
}

const lire = () => { try { return JSON.parse(localStorage.getItem(CLE)) } catch { return null } }

export const enregistree = lire()
export const etat = { ...DEPART, ...enregistree }

export function changer(valeurs) {
  Object.assign(etat, valeurs)
  try { localStorage.setItem(CLE, JSON.stringify(etat)) } catch { /* navigation privée : la partie n'est pas gardée */ }
  document.documentElement.className = etat.lanterne && etat.sombre ? 'theme-sombre' : 'theme-clair'
}

export const recommencer = () => changer({ ...DEPART })
