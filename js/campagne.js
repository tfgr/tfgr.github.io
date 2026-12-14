// La Campagne : le tutoriel de départ, puis la navigation libre. Chaque écran se redessine depuis l'état de la partie.
import { etat, changer, recommencer } from './etat.js'
import './commun.js'
import { QUETES, EN_COURS, FIN, FAMILLES, OBJETS, MONTURES, ECRITURE_CACHEE } from './donnees.js'
import { plateauHTML, animerTrace, boutonsFamilles } from './plateau.js'
import * as E from './ecrans.js'
import { PAS } from './tutoriel.js'

const vue = document.getElementById('vue')
const $ = (s, dans = vue) => dans.querySelector(s)
const grand = matchMedia('(min-width: 900px)') // fiche et carte côte à côte
const TOUT = QUETES.length
const pile = []              // les fenêtres ouvertes, l'une sur l'autre
let montrees = etat.faites   // ce que la carte montre ; elle rattrape la partie quand on y revient

// ================= Dessin des écrans =================
function dessiner({ gain = false } = {}) {
  pile.length = 0
  if (etat.pas && !PAS[etat.pas]) changer({ pas: null }) // une partie gardée d'une version précédente du tutoriel
  if (etat.pas) dessinerPas(PAS[etat.pas]); else dessinerLibre(gain)
  E.parler(vue)
}

function ecran({ bascule = true, vue: v, fiche, carte, avantFiche = false }) {
  const jeu = v ? `<div class="jeu ${v === 'fiche' ? 'voir-fiche' : 'voir-quetes'}${avantFiche ? ' avant-fiche' : ''}">${E.ficheHTML(fiche)}${plateauHTML(carte)}</div>` : ''
  vue.className = 'vue'
  vue.innerHTML = `<div class="defile">${E.hautHTML({ avecBascule: bascule, vue: v })}<div class="table">${jeu}</div></div>`
}
const raconter = (n) => vue.insertAdjacentHTML('beforeend', E.narrateurHTML(n))
// Entre deux quêtes, le narrateur reste là, sans bulle ; touché, il dit quelle est la prochaine quête, puis se tait.
const guide = (parle) => E.narrateurHTML({ clair: true, perso: 'prochaine', muet: !parle, pose: parle ? 'idee' : 'bras-croises',
  texte: `« Vous devriez faire la quête “${QUETES[etat.faites].etiquette.replace(/<br>/g, ' ')}”. »` })

// --- Tutoriel (les pas sont décrits dans tutoriel.js)
function dessinerPas(pas) {
  const n = etat.faites, base = pas.base || 'carte'
  const zone = pas.familles && { inactives: FAMILLES.map((f) => f.id).filter((id) => !pas.familles.includes(id)) }
  ecran({ bascule: !!(pas.bascule || pas.quete), vue: base === 'vide' ? null : base, avantFiche: !!zone,
    fiche: { n, gain: pas.gain }, carte: { n: pas.quete || pas.bascule ? 0 : -1, zone } })
  if (pas.quete) vue.insertAdjacentHTML('beforeend', E.queteHTML(QUETES[0], false, { premiere: true, narre: true }))
  if (pas.noir) vue.classList.add('obscur', 'noir')
  if (pas.obscur) {
    vue.classList.add('obscur')
    $('.voile').insertAdjacentHTML('beforeend', `<p class="ecriture-cachee">${ECRITURE_CACHEE()}</p>`)
    if (!etat.lanterne) $('.voile').insertAdjacentHTML('beforeend', `<button class="lanterne-trouvee" type="button" data-action="suite" aria-label="Lanterne : la prendre"><img src="/images/lanterne.webp" alt="">${E.note('Touchez ici', 'g jeton-note')}</button>`)
  }
  if (pas.famille) eclairerFamille(pas.famille)
  if (pas.ouvert !== undefined) verrouiller(pas.ouvert)
  if (pas.cacher) $(pas.cacher).classList.add('pas-encore')
  raconter({ texte: (grand.matches && pas.texteGrand) || pas.texte, pose: pas.pose, clair: pas.clair,
    noteBouton: pas.noteBouton && E.note(...pas.noteBouton),
    suite: pas.toucher || pas.famille || pas.ouvert < 3 ? '' : 'suite' })
  const cible = pas.cible && $(pas.cible), enLumiere = cible?.offsetWidth > 0 // sur grand écran, la bascule n'existe pas
  if (enLumiere) cible.classList.add('cible')
  if (pas.boutonsSeuls) $('.haut').classList.add('boutons-seuls')
  for (const [ou, ...mot] of pas.notes || []) $(ou).insertAdjacentHTML('beforeend', E.note(...mot))
  if (pas.sansHaut) $('.haut').style.visibility = 'hidden'
  // Les écrans du narrateur seul (rien en lumière) s'assombrissent par la feuille de styles, sauf le noir (T7c) et
  // l'écran laissé normal (T8) : le narrateur y est seul à réagir.
  if (pas.noir || pas.clair) vue.classList.add('tuto', 'narrateur-seul')
  if (enLumiere || pas.toucher || pas.famille || pas.ouvert !== undefined) vue.classList.add('tuto')
}
function eclairerFamille(id) {
  const b = $('.etape.famille.' + id)
  b.classList.remove('inactive'); b.dataset.guide = ''
  b.querySelector('i').classList.add('cible')
  b.insertAdjacentHTML('beforeend', E.note('Touchez ici', (id === 'numerique' ? 'd' : 'g') + ' jeton-note'))
}
// La fiche : trois sections fermées par un cadenas, à ouvrir dans l'ordre ; la dernière ouverte est en lumière.
function verrouiller(ouvert) {
  const fiche = $('.fiche')
  ;[['profil', 'son profil'], ['talents', 'ses attributs et compétences'], ['inventaire', 'son inventaire']].forEach(([bloc, nom], i) => {
    const els = [...fiche.querySelectorAll(`:scope > [data-bloc="${bloc}"]`)], g = document.createElement('div')
    g.className = 'groupe-fiche' + (i >= ouvert ? ' verrou' : '') + (i === ouvert - 1 ? ' cible' : '')
    els[0].before(g); g.append(...els)
    if (i < ouvert) return
    g.insertAdjacentHTML('beforeend', `<button class="cadenas" type="button" data-action="suite" aria-label="Déverrouiller ${nom}" title="Déverrouiller"><svg class="ic" aria-hidden="true"><use href="/images/icones.svg#cadenas"/></svg></button>`)
    const cadenas = g.lastElementChild
    if (i > ouvert) { cadenas.disabled = true; return }
    cadenas.dataset.guide = ''
    cadenas.classList.add(ouvert ? 'suivant' : 'cible')
    cadenas.insertAdjacentHTML('beforeend', E.note('Touchez ici', 'g jeton-note'))
  })
  if (!ouvert) fiche.classList.add('fondu')
  $('.recrue').classList.add('pas-encore')
}

// --- Navigation libre
function dessinerLibre(gain) {
  const n = etat.faites, fini = n >= TOUT, avant = montrees
  const v = gain ? 'fiche' : grand.matches ? 'carte' : etat.vue
  if (v === 'carte') montrees = n
  const emboite = fini && !etat.fin && v === 'fiche' // la dernière pièce arrive, une seule fois
  ecran({ vue: v, fiche: { n, gain, recruter: !fini ? 'pieces' : emboite ? 'arrive' : 'pret' }, carte: { n: montrees, avant } })
  if (emboite) raconter({ qui: 'thomas', pose: 'vous', clair: true, suite: 'fin', texte: '« Félicitations ! Vous voilà au bout de notre exploration ! »' })
  else if (gain) raconter({ pose: 'pouces', clair: true, suite: 'vers-carte', texte: QUETES[n - 1].rang ? `« Le voilà ${QUETES[n - 1].rang} ! »` : '« Tom a progressé ! »' })
  else if (v === 'carte' && fini) raconter({ qui: 'thomas', pose: 'vous', texte: '« Jouerez-vous un rôle dans la suite de cette aventure ? »', bouton: '<button class="btn recruter" type="button" data-action="contact">⚔ Recruter l’explorateur</button>' })
  else if (n && !fini) vue.insertAdjacentHTML('beforeend', guide(false))
  // Avant la première quête, le lecteur est libre et le narrateur se tait : un mot manuscrit montre le premier jeton.
  else if (v === 'carte') $('.etape.suivante')?.insertAdjacentHTML('beforeend', E.note('Touchez ici', 'g jeton-note encre'))
  if (v === 'carte') animerTrace(vue, avant, n)
}

// ================= Fenêtres =================
// verrou : la fenêtre ne se ferme ni par Échap ni par une croix (la première quête).
function ouvrir(html, narrateur, apres, verrou = false) {
  const avant = [...vue.children], foyer = document.activeElement
  vue.insertAdjacentHTML('beforeend', html + (narrateur ? E.narrateurHTML(narrateur) : ''))
  const noeuds = [...vue.children].filter((x) => !avant.includes(x)), geles = avant.filter((x) => !x.inert)
  geles.forEach((x) => { x.inert = true })
  pile.push({ noeuds, geles, foyer, apres, verrou, classes: vue.className })
  vue.classList.remove('tuto', 'obscur')
  noeuds[0].querySelector('.fermer:not(:disabled), .btn')?.focus({ preventScroll: true })
  E.parler(vue)
}
function fermer() {
  if (!pile.length || pile.at(-1).verrou) return
  const f = pile.pop()
  f.noeuds.forEach((x) => x.remove()); f.geles.forEach((x) => { x.inert = false })
  vue.className = f.classes
  if (f.foyer?.isConnected) f.foyer.focus({ preventScroll: true })
  f.apres?.()
}

// ================= Actions =================
// Le pas suivant du tutoriel ; après le dernier, le lecteur a la main.
function avancer() {
  if (!etat.pas) return
  const { suite } = PAS[etat.pas]
  if (suite === 'T7e') changer({ lanterne: true })
  if (suite === 'T8') changer({ faites: 1 })
  if (!suite) { changer({ pas: null, vue: 'carte' }); montrees = 0 } else changer({ pas: suite })
  dessiner()
}
const allerVue = (v) => { changer({ vue: v }); dessiner() }

const ACTIONS = {
  suite: avancer,
  prochaine: (_, b) => {
    const parle = b.closest('.narrateur').classList.contains('muet')
    b.closest('.bas').remove(); vue.insertAdjacentHTML('beforeend', guide(parle))
    if (parle) E.parler(vue)
    $('.bas .perso')?.focus({ preventScroll: true })
  },
  fermer,
  vue: (v) => { if (!etat.pas) allerVue(v) },
  'vers-carte': () => allerVue('carte'),
  'vers-fiche': () => { if (etat.pas) fermer(); else allerVue('fiche') },
  // Tant que la fiche n'est pas apparue, ⌂ mène droit à l'accueil.
  accueil: () => { if (/^T[123]/.test(etat.pas || '')) location.href = '/'; else ouvrir(E.accueilHTML()) },
  recommencer: () => ouvrir(E.confirmerHTML('Recommencer la partie ?', 'Votre progression sera effacée et l’histoire reprendra au début.', 'Recommencer', 'recommencer-oui'), { pose: 'question', texte: '« Voulez-vous vraiment recommencer ? »' }),
  'recommencer-oui': () => { recommencer(); montrees = 0; dessiner() },
  reveler: () => ouvrir(E.confirmerHTML('Tout révéler ?', 'Toutes les quêtes seront accomplies et la carte entièrement dévoilée.', 'Tout révéler', 'reveler-oui'), { texte: '« Vous allez révéler et débloquer tout le contenu de l’aventure ! »' }),
  'reveler-oui': () => { changer({ pas: null, faites: TOUT, lanterne: true, vue: 'carte' }); montrees = TOUT; dessiner() },
  famille: (id) => {
    const f = FAMILLES.find((x) => x.id === id)
    ouvrir(E.familleHTML(f, etat.pas === 'T2'), { texte: f.narrateur }, etat.pas && avancer)
  },
  tiroir: () => {
    const t = $('.tiroir'), b = $('button', t), ouvert = t.classList.toggle('ouvert')
    b.textContent = ouvert ? '▴' : '▾'; b.setAttribute('aria-expanded', ouvert)
    if (ouvert) t.insertAdjacentHTML('afterend', boutonsFamilles()); else vue.querySelectorAll('.etape.famille').forEach((x) => x.remove())
  },
  quete: (id) => {
    if (etat.pas) return
    if (id === FIN.id) return ACTIONS.contact()
    const i = QUETES.findIndex((q) => q.id === id), q = QUETES[i] || EN_COURS
    const premiere = i === 0 && !etat.faites // usage unique : seule la récompense en fait sortir
    ouvrir(E.queteHTML(q, i >= 0 && i < etat.faites, { premiere }), null, null, premiere)
  },
  // Le puzzle, tant qu'il est incomplet : droit à la carte, la prochaine quête ouverte.
  continuer: () => {
    if (etat.pas || etat.faites >= TOUT) return
    changer({ vue: 'carte' }); dessiner()
    ACTIONS.quete(QUETES[etat.faites].id)
  },
  gains: () => {
    if (etat.pas) return avancer()
    // La première récompense fait revenir le narrateur : le noir, la lanterne, puis le niveau, le carnet et le puzzle.
    if (!etat.faites) { changer(etat.lanterne ? { faites: 1, pas: 'T8' } : { pas: 'T7c' }); return dessiner() }
    changer({ faites: etat.faites + 1, vue: 'fiche' })
    dessiner({ gain: true })
  },
  // Le bouton Recruter se ressoude et le mot apparaît.
  fin: () => {
    const n = etat.faites, avant = montrees
    changer({ fin: true })
    if (grand.matches) montrees = n
    ecran({ vue: 'fiche', fiche: { n, recruter: 'reconstitue' }, carte: { n: montrees, avant } })
    raconter({ qui: 'thomas', pose: 'idee', texte: '« Tom continue son exploration du monde ludique, ça pourrait être avec vous ! »' })
    if (grand.matches) animerTrace(vue, avant, n)
    E.parler(vue)
  },
  contact: () => ouvrir(E.contactHTML(), { qui: 'thomas', pose: 'salut', texte: '« Merci d’avoir fait cette mini-aventure avec moi ! Pour me contacter, tout est ici : je suis toujours partant pour discuter jeu, n’hésitez pas ! »' }),
  histoire: () => ouvrir(E.histoireHTML(etat.faites), { texte: '« Chaque quête accomplie ajoute une ligne à son histoire. »' }),
  inventaire: () => ouvrir(E.inventaireHTML(etat.faites), { texte: '« Tout ce que Tom emporte dans sa sacoche. »' }),
  carnet: () => {
    ouvrir(E.carnetHTML(etat.faites), { texte: etat.faites < 5 ? '« Les pages de ce carnet de voyage se révéleront au fil des quêtes. »' : '« Le carnet de voyage de l’explorateur : chaque projet y a sa page. »' })
    const c = $('.carrousel .cartes')
    c.addEventListener('scroll', () => suivreCarnet(c)); suivreCarnet(c)
  },
  carte: (sens) => { const c = $('.carrousel .cartes'); allerCarte(c, carteCourante(c) + Number(sens)) },
  // Un symbole de la fiche : son nom en bulle, trois secondes.
  nom: (_, b) => {
    b.parentElement.querySelectorAll('.bulle').forEach((x) => x.classList.remove('bulle'))
    b.classList.add('bulle'); clearTimeout(b.minuterie); b.minuterie = setTimeout(() => b.classList.remove('bulle'), 3000)
  },
  origine: (nom) => { const o = OBJETS.find((x) => x.nom === nom); $('.inventaire-complet .recompenses').textContent = `${o.icone} ${o.nom} : gagné avec « ${o.origine} ».` },
  // La curiosité est récompensée : chaque monture a son mot.
  monture: (i) => {
    $('.monture-msg')?.remove()
    $('.table').insertAdjacentHTML('beforeend', `<div class="gain monture-msg" role="status">${MONTURES[i].message}</div>`)
    const m = $('.monture-msg'); setTimeout(() => m.remove(), 3400)
  },
}

// --- Le carnet : une carte à la fois (sur grand écran, ses voisines de chaque côté).
const pasCarte = (c) => c.children[0].offsetWidth || c.clientWidth
const carteCourante = (c) => Math.round(c.scrollLeft / pasCarte(c))
const allerCarte = (c, i) => c.scrollTo({ left: Math.max(0, Math.min(c.children.length - 1, i)) * pasCarte(c), behavior: 'smooth' })
function suivreCarnet(c) {
  const i = carteCourante(c), r = c.closest('.carrousel')
  r.dataset.i = i; r.dataset.debut = i === 0 ? 'oui' : 'non'; r.dataset.fin = i === c.children.length - 1 ? 'oui' : 'non'
}

vue.addEventListener('click', (e) => {
  // Une carte voisine du carnet vient d'abord au centre.
  const diapo = e.target.closest('.carrousel .diapo')
  if (diapo) {
    const c = diapo.parentElement, j = [...c.children].indexOf(diapo)
    if (pasCarte(c) < c.clientWidth * .9 && j !== carteCourante(c)) { e.preventDefault(); return allerCarte(c, j) }
  }
  const b = e.target.closest('[data-action]'); if (!b) return
  // Pendant le tutoriel, seuls réagissent l'élément en lumière, la barre du haut et le narrateur.
  if (vue.classList.contains('tuto') && (!b.closest('.cible, .haut, .narrateur, [data-guide]') || b.closest('.monture'))) return
  const [nom, ...reste] = b.dataset.action.split(':')
  if (nom === 'lanterne') { // allumée et éteinte par commun.js, sauf dans la première quête, où elle rallume la lumière
    if (etat.pas === 'T7e') { e.stopPropagation(); avancer() }
    return
  }
  ACTIONS[nom]?.(reste.join(':'), b)
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') fermer()
  const c = $('.carrousel .cartes')
  if (c && e.key === 'ArrowRight') allerCarte(c, carteCourante(c) + 1)
  if (c && e.key === 'ArrowLeft') allerCarte(c, carteCourante(c) - 1)
})
grand.addEventListener('change', () => dessiner())

// Arrivée depuis une fiche de projet : #fiche ou #carte.
const ancre = location.hash.slice(1)
if (ancre) history.replaceState(null, '', location.pathname)
if (!etat.pas && (ancre === 'fiche' || ancre === 'carte')) changer({ vue: ancre })
dessiner()
