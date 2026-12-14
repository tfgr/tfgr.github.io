// Le plateau : la carte, le tracé qui avance de jeton en jeton, la brume.
import { QUETES, EN_COURS, FIN, FAMILLES, INSCRIPTIONS, DESSINS } from './donnees.js'

const JETONS = [...QUETES, EN_COURS, FIN]
const decor = (nom) => `--d:url(/images/decors/${nom}.webp); --dn:url(/images/decors/${nom}-nuit.webp)`

// Avec n quêtes accomplies, on voit les jetons accomplis et le suivant ; à la fin, l'étape en cours et le « ? ».
const visibles = (n) => (n >= QUETES.length ? JETONS.length : n + 1)

// --- Le tracé : une courbe douce (Catmull-Rom) par tous les jetons et les points de courbure, en % du plateau.
const points = [], finDuJeton = [] // finDuJeton[i] : rang du point où se trouve le jeton i
JETONS.forEach((j) => { for (const c of j.courbe || []) points.push(c); finDuJeton.push(points.length); points.push([j.x, j.y]) })
const segments = points.slice(1).map((c, i) => {
  const b = points[i], a = points[i - 1] || b, e = points[i + 2] || c
  return [b, [0, 1].map((k) => b[k] + (c[k] - a[k]) / 6), [0, 1].map((k) => c[k] - (e[k] - b[k]) / 6), c]
})
const entre = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
// Le début d'un segment, jusqu'à t (De Casteljau).
const couper = ([p0, p1, p2, p3], t) => {
  const a = entre(p0, p1, t), b = entre(p1, p2, t), c = entre(p2, p3, t), d = entre(a, b, t), e = entre(b, c, t)
  return [p0, a, d, entre(d, e, t)]
}
const dessin = (liste) => liste.length ? 'M' + liste[0][0].join(' ') + liste.map(([, ...c]) => ' C' + c.map((p) => p.map((v) => v.toFixed(2)).join(' ')).join(' ')).join('') : ''
const trace = (longueur) => {
  const entier = Math.floor(longueur), reste = longueur - entier
  return dessin([...segments.slice(0, entier), ...(reste > 0 && segments[entier] ? [couper(segments[entier], reste)] : [])])
}
const longueurPour = (n) => (n < 0 ? 0 : finDuJeton[visibles(n) - 1])

// --- La brume : soixante nuages en quinconce ; chaque jeton visible écarte les siens.
const IMAGE_NUAGE = '123131223121233123231123131223121233123231123131223121233123' // brume-1, 2 ou 3, nuage par nuage
const nuages = []
for (let rang = 0, n = 1; n <= 60; rang++) {
  const pair = rang % 2 === 0, xs = pair ? [-2, 32, 66, 100] : [15, 49, 83]
  for (const x of xs) if (n <= 60) nuages.push({ n: n++, x, y: rang * 6.5 })
}
const ecartes = (n) => n < 0 ? new Set() : n >= QUETES.length ? new Set(nuages.map((x) => x.n)) : new Set(JETONS.slice(0, visibles(n)).flatMap((j) => j.nuages || []))

function jeton(j, i, n, neuf) {
  const etat = j === FIN ? 'mystere' : j.enCours ? 'en-cours' : i < n ? 'accomplie' : 'suivante'
  const nom = j.nom + (etat === 'accomplie' ? ', accompli' : '')
  return `<button class="etape ${j.lieu ? 'lieu ' : ''}${etat}${neuf ? ' arrive' : ''}" type="button" data-action="quete:${j.id}" style="--x:${j.x}%; --y:${j.y}%${j.decor ? '; ' + decor(j.decor) : ''}" aria-label="${nom}"><i></i>${j.etiquette ? `<small>${j.etiquette}</small>` : ''}</button>`
}

export const boutonsFamilles = (inactives = []) => FAMILLES.map((f) =>
  `<button class="etape famille ${f.id}${inactives.includes(f.id) ? ' inactive' : ''}" type="button" data-action="famille:${f.id}" style="--x:${f.x}%; --y:6%" aria-label="Famille ${f.nom}"><i></i></button>`).join('')

// n : quêtes accomplies montrées (-1 : aucun jeton) ; avant : ce que la carte montrait, si elle doit s'animer.
// zone : la zone de départ avec les familles (sinon, le tiroir).
export function plateauHTML({ n, avant = n, zone = null }) {
  const deja = ecartes(avant), partis = ecartes(n)
  return `<div class="chemin sur-carte"><div class="feuille-carte" aria-hidden="true"><i class="h"></i><i class="m"></i><i class="b"></i></div>
    ${INSCRIPTIONS.filter((t) => n >= t.depuis).map((t) => `<span class="inscription" style="left:${t.x}%; top:${t.y}%; max-width:${t.l}%">${t.texte}</span>`).join('')}
    ${DESSINS.map((d) => `<span class="dessin-carte" aria-hidden="true" style="left:${d.x}%; top:${d.y}%; ${decor(d.nom)}; --t:${d.taille || 1}"></span>`).join('')}
    ${zone ? '<div class="zone-depart" aria-hidden="true"></div>' : '<div class="tiroir"><button type="button" data-action="tiroir" aria-expanded="false" aria-label="Familles de départ" title="Familles de départ">▾</button></div>'}
    <div class="brouillard brume" aria-hidden="true">${nuages.filter((x) => !deja.has(x.n)).map((x) =>
      `<i class="nuage${partis.has(x.n) ? ' part' : ''}" style="--x:${x.x}%; --y:${x.y.toFixed(1)}%; --w:60%; --img:url(/images/decors/brume-${IMAGE_NUAGE[x.n - 1]}.webp)"></i>`).join('')}</div>
    <svg class="trace" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="principal" d="${trace(longueurPour(avant))}"/></svg>
    ${n < 0 ? '' : JETONS.slice(0, visibles(n)).map((j, i) => jeton(j, i, n, avant !== n && i >= (avant < 0 ? 0 : visibles(avant)))).join('')}
    ${zone ? boutonsFamilles(zone.inactives) : ''}</div>`
}

// Le tracé se dessine jusqu'au nouveau jeton.
export function animerTrace(vue, avant, n) {
  const path = vue.querySelector('.trace path'), de = longueurPour(avant), a = longueurPour(n)
  if (!path || a <= de) return
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return path.setAttribute('d', trace(a))
  const duree = 900 + 350 * (a - de), debut = performance.now() + 400
  const image = (t) => {
    if (!path.isConnected) return
    const k = Math.min(1, Math.max(0, (t - debut) / duree))
    path.setAttribute('d', trace(de + (a - de) * (k * (2 - k))))
    if (k < 1) requestAnimationFrame(image)
  }
  requestAnimationFrame(image)
}
