// Commun à toutes les pages : la lanterne et le contact.
import { etat, enregistree, changer } from './etat.js'

const LINKEDIN = 'https://www.linkedin.com/in/thomas-fougerousse/'
const EMAIL = ['thomas.fougerousse.pro', 'gmail.com'] // [avant l'arobase, après] : l'adresse n'est assemblée qu'au clic, contre les robots

export const ic = (nom) => `<svg class="ic" aria-hidden="true"><use href="/images/icones.svg#${nom}"/></svg>`
export const boutonLanterne = () =>
  `<button class="jeton" type="button" data-action="lanterne" aria-pressed="${etat.sombre}" aria-label="Lanterne : mode sombre" title="Lanterne"><img class="ic" src="/images/lanterne.webp" alt=""></button>`

// plus : une ligne de plus sous les boutons.
export const contacts = (plus = '') => `<div class="contacts">
  ${LINKEDIN
    ? `<a class="btn second" href="${LINKEDIN}" target="_blank" rel="noopener">in · LinkedIn</a>`
    : '<a class="btn second" aria-disabled="true" title="Profil à venir">in · LinkedIn</a>'}
  <button class="btn second" type="button" data-action="email">✉ Afficher l’e-mail</button>${plus}</div>`

export function basculerLanterne() {
  changer({ sombre: !etat.sombre })
  document.querySelectorAll('[data-action="lanterne"]').forEach((b) => b.setAttribute('aria-pressed', etat.sombre))
}

function afficherEmail(bouton) {
  const p = document.createElement(bouton.classList.contains('btn') ? 'p' : 'span')
  p.className = 'email'
  if (EMAIL[0]) {
    const a = document.createElement('a')
    a.textContent = EMAIL.join('@'); a.href = 'mailto:' + a.textContent
    p.append('✉ ', a)
  } else p.textContent = '✉ adresse à venir'
  bouton.replaceWith(p)
}

// Fiches de projet : la boîte « Me contacter » (Échap, clic à côté ou ✕ la ferment).
function meContacter() {
  const d = document.createElement('dialog')
  d.className = 'boite me-contacter'
  d.setAttribute('aria-label', 'Me contacter')
  d.innerHTML = `<button class="fermer" type="button" aria-label="Fermer">✕</button><p><b>Me contacter</b></p>${contacts()}`
  d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('.fermer')) d.close() })
  d.addEventListener('close', () => d.remove())
  document.querySelector('main').append(d)
  d.showModal()
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-action]')
  if (b?.dataset.action === 'lanterne') basculerLanterne()
  if (b?.dataset.action === 'email') afficherEmail(b)
  if (b?.dataset.action === 'me-contacter') meContacter()
})

// Pages simples (accueil, CV, fiches) : les emplacements se remplissent si la partie est assez avancée.
if (LINKEDIN) document.querySelectorAll('a[data-linkedin]').forEach((a) => { a.href = LINKEDIN; a.target = '_blank'; a.rel = 'noopener'; a.removeAttribute('aria-disabled') })
if (etat.lanterne) document.querySelectorAll('[data-lanterne]').forEach((x) => { x.innerHTML = boutonLanterne(); x.hidden = false })
if (enregistree && !etat.pas) document.querySelectorAll('[data-partie]').forEach((x) => { x.hidden = false })

// ← : la page d'où l'on vient, si elle est sur le site.
document.querySelectorAll('[data-retour]').forEach((a) => a.addEventListener('click', (e) => {
  if (history.length < 2 || !document.referrer.startsWith(location.origin)) return
  e.preventDefault(); history.back()
}))
