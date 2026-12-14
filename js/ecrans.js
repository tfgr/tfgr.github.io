// Les morceaux d'écran : barre du haut, narrateur, fiche, fenêtres. Rien que du HTML ; les actions sont dans campagne.js.
import { etat } from './etat.js'
import { ic, boutonLanterne, contacts } from './commun.js'
import { NOM, INTRO, PIECES, ATTRIBUTS, COMPETENCES, OBJETS, MONTURES, RANG_DEPART, QUETES, EN_COURS, PROJETS } from './donnees.js'

const calme = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const fermer = (note = '') => `<button class="fermer" type="button" data-action="fermer" aria-label="Fermer">✕${note}</button>`
const FLECHE = '<svg viewBox="0 0 40 40" preserveAspectRatio="none" aria-hidden="true"><path d="M30 37C14 33 8 21 13 5"/><path d="M7 11l6-7 6 6"/></svg>'
// Note manuscrite du tutoriel ; avant : le mot précède sa flèche.
export const note = (mot, classes, avant = false) => `<span class="note-main ${classes}" aria-hidden="true">${avant ? mot + FLECHE : FLECHE + mot}</span>`

// --- Barre du haut
const rond = (action, nom, icone) => `<button class="rond" type="button" data-action="${action}" aria-label="${nom}" title="${nom}">${ic(icone)}</button>`
const bascule = (vue) => `<nav class="bascule" aria-label="Vue">${[['fiche', 'Fiche'], ['carte', 'Carte']].map(([v, nom]) =>
  `<button type="button" data-action="vue:${v}" aria-current="${v === vue}">${nom}</button>`).join('')}</nav>`
export const hautHTML = ({ avecBascule, vue }) => `<header class="haut">${rond('accueil', 'Accueil', 'accueil')}${avecBascule ? bascule(vue) : ''}<span class="espace"></span>${rond('recommencer', 'Recommencer la partie', 'recommencer')}${rond('reveler', 'Tout révéler', 'cle')}${etat.lanterne ? boutonLanterne() : ''}</header>`

// --- Narrateur. qui : capuche, puis Thomas à la fin ; pose : son expression ; suite : l'action de la boussole ;
// clair : l'écran ne s'assombrit pas derrière lui. perso : le personnage est un bouton (son action) ; muet : sans bulle.
export const narrateurHTML = ({ texte, pose = 'idee', qui = 'capuche', suite = '', bouton = '', noteBouton = '', clair = false, perso = '', muet = false }) =>
  `<div class="bas${clair ? ' sans-voile' : ''}"><div class="narrateur ${qui} ${pose}${bouton ? ' pile' : ''}${muet ? ' muet' : ''}" style="--pose:url(/images/narrateur/${qui}-${pose}.webp)">${perso ? `<button class="perso" type="button" data-action="${perso}" aria-expanded="${!muet}" aria-label="Le narrateur : quelle est la prochaine quête ?"></button>` : ''}
    <p><span class="lu-seul" aria-live="polite">${texte}</span><span aria-hidden="true"><span class="dit"></span><span class="reste">${texte}</span></span></p>${bouton}${suite ? `<button class="btn symbole milieu" type="button" data-action="${suite}" aria-label="Continuer" title="Continuer">${ic('boussole')}</button>` : ''}${noteBouton}
  </div></div>`

// Le texte s'écrit lettre par lettre ; un toucher sur la bulle l'affiche en entier.
let machine = null, phrase = null
function finirPhrase() {
  clearInterval(machine)
  if (!phrase) return
  const dit = phrase.querySelector('.dit'), reste = phrase.querySelector('.reste')
  dit.textContent += reste.textContent; reste.textContent = ''; phrase = null
}
export function parler(vue) {
  finirPhrase()
  const bulle = [...vue.querySelectorAll(':scope > .bas')].pop()?.querySelector('.narrateur'); if (!bulle) return
  if (bulle.classList.contains('muet')) return
  phrase = bulle.querySelector('p')
  if (calme()) return finirPhrase()
  const dit = phrase.querySelector('.dit'), reste = phrase.querySelector('.reste'), lettres = [...reste.textContent]
  machine = setInterval(() => {
    if (!lettres.length) return finirPhrase()
    dit.textContent += lettres.shift(); reste.textContent = lettres.join('')
  }, 24)
  bulle.onclick = (e) => { if (!e.target.closest('button')) finirPhrase() }
}

// --- Bouton Recruter en pièces de puzzle : la zone dorée s'arrête au bord de la dernière pièce posée (tenon ou encoche).
const TENON = [[0, -4], [4.64, -4.5], [6.5, -6.06], [8.78, -6.89], [11.22, -6.89], [13.5, -6.06], [15.36, -4.5], [16.58, -2.39], [17, 0]]
function bord(n, decalage = 0) {
  if (n >= PIECES) return [`calc(100% + ${decalage}px) 0%`, `calc(100% + ${decalage}px) 100%`]
  const x = (n / PIECES * 100).toFixed(2), sens = n % 2 ? 1 : -1
  const point = (dx, y) => `calc(${x}% + ${(dx * sens + decalage).toFixed(2)}px) ${y}`
  const trait = [...TENON, ...TENON.slice(0, -1).reverse().map(([dx, dy]) => [dx, -dy])]
  return [point(0, '0%'), ...trait.map(([dx, dy]) => point(dx, `calc(50% + ${dy}px)`)), point(0, '100%')]
}
const jusqua = (n, decalage) => n ? `polygon(0% 0%, ${bord(n, decalage).join(', ')}, 0% 100%)` : 'polygon(0 0, 0 0, 0 100%, 0 100%)'
const DERNIERE = `polygon(${bord(PIECES - 1).join(', ')}, 100% 100%, 100% 0%)`

// mode : pieces (en cours : le bouton mène à la prochaine quête), arrive (la dernière s'emboîte), reconstitue (le mot apparaît), pret.
function recruterHTML(n, mode) {
  if (mode === 'reconstitue' || mode === 'pret') return `<button class="btn recruter${mode === 'reconstitue' ? ' reconstitue' : ''}" type="button" data-action="contact"><span class="mot">⚔ Recruter l’explorateur</span></button>`
  const posees = mode === 'arrive' ? PIECES - 1 : n
  const zones = `style="--zone-or:${jusqua(posees, 0)}; --ombre-or:${jusqua(posees, 3)}"`, compte = `${n} pièce${n > 1 ? 's' : ''} sur ${PIECES}`
  if (mode === 'arrive') return `<button class="btn recruter fragments" type="button" disabled ${zones} aria-label="Recruter l’explorateur : ${compte}"><i class="arrive" style="clip-path:${DERNIERE}"></i></button>`
  return `<button class="btn recruter fragments" type="button" data-action="continuer" ${zones} aria-label="Continuer l’aventure : ouvrir la prochaine quête (puzzle : ${compte})"><span class="mot">Continuer l’aventure !</span></button>`
}

// --- Fiche de l'explorateur
export const rangApres = (n) => QUETES.slice(0, n).reduce((r, q) => q.rang || r, RANG_DEPART)
const points = (cle, n) => QUETES.slice(0, n).reduce((t, q) => t + (q.gains[cle] || 0), ATTRIBUTS[cle].depart)
const ECLATS = `<span class="eclats" aria-hidden="true">${[...Array(10)].map((_, i) => `<i style="--a:${i * 36}deg"></i>`).join('')}</span>`
// Un chiffre qui monte : il rebondit et passe au suivant dans une gerbe d'éclats.
const chiffre = (avant, apres) => avant === apres ? apres : `<span class="ancien" aria-hidden="true">${avant}</span><span class="apres">${apres}</span>${ECLATS}`
const acquis = (liste, n) => liste.filter((x) => x.depuis <= n)
const icones = (liste, vides = 0) => liste.map((x) => `<button class="icone plein" type="button" data-action="nom" data-nom="${x.nom}" aria-label="${x.nom}"><i aria-hidden="true">${x.icone}</i></button>`).join('')
  + '<div class="icone" aria-hidden="true"><i>◌</i></div>'.repeat(vides)

// n : quêtes accomplies ; gain : la fiche montre la montée de la dernière. Avant la première récompense, ni puzzle ni carnet.
export function ficheHTML({ n, gain = false, recruter = 'pieces' }) {
  const avant = gain ? n - 1 : n, competences = acquis(COMPETENCES, n)
  const attributs = Object.entries(ATTRIBUTS).map(([cle, a]) => {
    const x = points(cle, avant), y = points(cle, n)
    return `<div class="attr${x !== y ? ' gagne' : ''}"><span>${a.nom}</span><b>${chiffre(x, y)}</b></div>`
  }).join('')
  return `<aside class="fiche" aria-label="Fiche de l’explorateur">
    <div class="identite" data-bloc="profil"><button class="portrait" type="button" data-action="histoire" aria-label="Son histoire" title="Son histoire"><i aria-hidden="true">📜</i></button><b>${NOM}</b><small>${rangApres(n)}</small><p class="niveau${gain ? ' gagne' : ''}" aria-label="Niveau ${n + 1}"><small>Niveau</small><b>${chiffre(avant + 1, n + 1)}</b></p></div>
    <p class="bio intro" data-bloc="profil">${INTRO}</p>
    <div class="bloc-attributs" data-bloc="talents"><h3>Attributs</h3><div class="attributs">${attributs}</div></div>
    <div data-bloc="talents"><h3>Compétences</h3><div class="icones capacites">${icones(competences, COMPETENCES.length - competences.length)}</div></div>
    <div class="inventaire" data-bloc="inventaire"><h3>Inventaire<button class="sacoche" type="button" data-action="inventaire" aria-label="Ouvrir l’inventaire complet" title="Inventaire complet">${ic('sacoche')}</button></h3><div class="icones">${icones(acquis(OBJETS, n))}</div><div class="monture"><b>Monture</b>${MONTURES.map((m, i) => `<button class="monture-item" type="button" data-action="monture:${i}">${m.icone} ${m.nom}</button>`).join('')}</div></div>
    <div class="recrue${n ? '' : ' pas-encore'}">${recruterHTML(n, recruter)}<button class="livre" type="button" data-action="carnet" aria-label="Carnet de voyage : les projets" title="Carnet de voyage : les projets">${ic('carnet')}</button></div>
  </aside>`
}

// --- Fenêtres
const voile = (contenu, classes = '') => `<div class="voile ${classes}">${contenu}</div>`
const feuille = (nom, contenu, classes = '', surVoile = '') => voile(`<div class="feuille ${classes}" role="dialog" aria-modal="true" aria-label="${nom}">${contenu}</div>`, surVoile)
const competencesHTML = (liste) => `<div class="competences"><b>Compétences</b><ul>${liste.map((c) => `<li>${c}</li>`).join('')}</ul></div>`

export const familleHTML = (f, premiere) => feuille(f.nom, `${fermer(premiere ? note('Pour fermer, c’est ici !', 'encre vers-droite') : '')}
  <h2>${f.nom}</h2>
  <ul class="details">${f.details.map(([titre, sous]) => `<li><b>${titre}</b><small>${sous}</small></li>`).join('')}</ul>
  ${competencesHTML(f.competences)}
  <p class="recompenses"><b>Récompenses :</b> ${f.recompenses}</p>`)

function gainsHTML(q) {
  const liste = [['⭐', 1, 'Niveau'], ...Object.entries(q.gains).map(([cle, v]) => [ATTRIBUTS[cle].icone, v, ATTRIBUTS[cle].nom]), ['🧩', 1, 'Une pièce du bouton Recruter']]
  return `<button class="btn gains" type="button" data-action="gains" aria-label="Accomplir la quête : ${liste.map(([, v, nom]) => `${nom} +${v}`).join(', ')}">${liste.map(([icone, v, nom]) => `<span title="${nom} +${v}">${icone} +${v}</span>`).join('')}</button>`
}
// Pas de narrateur dans une fenêtre de quête, sauf narre (le tutoriel de la lanterne). premiere : la toute première quête n'a
// pas de croix, seule sa récompense en fait sortir (la croix garde sa place, invisible).
export function queteHTML(q, faite, { premiere = false, narre = false } = {}) {
  const croix = premiere ? '<button class="fermer" type="button" disabled style="visibility:hidden" aria-hidden="true">✕</button>' : fermer(), surVoile = narre ? '' : 'sans-narrateur'
  const bas = q.enCours ? '<p class="deja-accomplie">⏳ Quête en cours…</p>' : faite ? '<p class="deja-accomplie">✓ Cette quête a déjà été accomplie !</p>' : gainsHTML(q)
  const image = q.image ? `<div class="visuel${q.forme === 'recit' ? ' couverture' : ''}"><img src="${q.image[0]}" alt="${q.image[1]}"></div>` : ''
  const texte = q.texte.map((t) => `<p>${t}</p>`).join('')
  if (q.forme === 'recit') return feuille(q.titre, `${croix}<div class="quete-tete"><small>${q.surtitre}</small><h2>${q.titre}</h2></div><div class="quete-corps" tabindex="0">${image}<div class="recit">${texte}</div></div>${bas}`, '', surVoile)
  const titre = q.projet ? `<div class="titre-ligne"><h2>${q.titre}</h2><a class="rond voir-projet" href="${q.projet}" aria-label="Voir le projet" title="Voir le projet">${ic('carnet')}</a></div>` : `<h2>${q.titre}</h2>`
  const personnages = q.personnages ? `<div class="donneurs">${q.personnages.map(([img, nom, dit]) => `<div class="donneur"><img src="/images/portraits/${img}.webp" alt=""><p><b>${nom}</b>${dit}</p></div>`).join('')}</div>` : ''
  return feuille(q.titre, `${croix}<small>${q.surtitre}</small>${titre}<div class="quete-texte">${image}${personnages}${texte}${q.competences ? competencesHTML(q.competences) : ''}</div>${bas}`, '', surVoile)
}

export const inventaireHTML = (n) => feuille('Inventaire', `${fermer()}<h2>Inventaire</h2>
  <div class="icones">${acquis(OBJETS, n).map((o) => `<button class="icone plein" type="button" data-action="origine:${o.nom}"><i aria-hidden="true">${o.icone}</i>${o.nom}</button>`).join('')}</div>
  <p class="recompenses" aria-live="polite">Chaque outil a été gagné en route : touchez-le pour savoir où.</p>`, 'inventaire-complet')

export function histoireHTML(n) {
  const lignes = QUETES.map((q, i) => q.histoire && { h: q.histoire, ecrite: i < n }).filter(Boolean)
  lignes.push({ h: EN_COURS.histoire, ecrite: n >= QUETES.length, enCours: true })
  return feuille('Son histoire', `${fermer()}<small>L’HISTOIRE DE L’EXPLORATEUR</small><h2>Son histoire</h2><ol class="histoire">${lignes.map((l) => l.ecrite
    ? `<li${l.enCours ? ' class="en-cours"' : ''}><small>${l.h[0]}</small><p>${l.h[1]}</p></li>`
    : '<li class="vierge"><small>…</small><p>…</p></li>').join('')}</ol>`)
}

function carteProjet(p, n) {
  if (n < p.depuis) return '<button class="carte-projet cachee" type="button" disabled><span class="visuel">?</span><b class="ruban">À découvrir</b><small class="cartouche">au fil des quêtes</small></button>'
  const dedans = `<span class="visuel"><img src="${p.image}" alt=""></span><b class="ruban">${p.nom}</b><small class="cartouche">${p.sous}</small><i class="med med-type" title="Type de projet">${p.type}</i><i class="med med-annee" title="Année">2026</i>`
  const classes = 'carte-projet' + (p.enCours ? ' en-cours' : '')
  return p.page ? `<a class="${classes}" href="${p.page}">${dedans}</a>` : `<div class="${classes}">${dedans}</div>`
}
export const carnetHTML = (n) => feuille('Carnet de voyage : les projets', `${fermer()}<h2>Carnet de voyage</h2>
  <div class="carrousel" data-i="0">
    <button class="fleche prec" type="button" data-action="carte:-1" aria-label="Projet précédent">‹</button>
    <div class="cartes">${PROJETS.map((p) => `<div class="diapo">${carteProjet(p, n)}</div>`).join('')}</div>
    <button class="fleche suiv" type="button" data-action="carte:1" aria-label="Projet suivant">›</button>
  </div>`)

export const contactHTML = () => feuille('Contact', `${fermer()}<small>RECRUTER L’EXPLORATEUR</small><h2>Contact</h2>${contacts('<p>📍 Région nantaise</p>')}<p></p><a class="btn" href="/cv/cv-thomas-fougerousse.pdf" download>⬇ Télécharger le CV (PDF)</a>`)

const boite = (titre, texte, boutons, pile = false) => `<div class="boite" role="alertdialog" aria-modal="true" aria-label="${titre}"><p><b>${titre}</b></p>${texte ? `<p>${texte}</p>` : ''}<div class="boutons${pile ? ' pile' : ''}">${boutons}</div></div>`
export const confirmerHTML = (titre, texte, oui, action) => voile(boite(titre, texte, `<button class="btn second" type="button" data-action="fermer">Annuler</button><button class="btn" type="button" data-action="${action}">${oui}</button>`), 'centre')
export const accueilHTML = () => voile(boite('Où souhaitez-vous aller ?', '', '<button class="btn" type="button" data-action="vers-fiche">Revenir à la fiche</button><a class="btn second" href="/">Choisir : campagne ou CV</a><button class="btn second" type="button" data-action="fermer">Annuler</button>', true), 'centre sans-narrateur')
