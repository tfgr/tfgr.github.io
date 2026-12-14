// Posé dans l'en-tête de chaque page, avant l'affichage : le thème suit la lanterne (clair tant qu'elle n'est pas gagnée).
(function () {
  var e = {}
  try { e = JSON.parse(localStorage.getItem('campagne')) || {} } catch (x) {}
  document.documentElement.className = e.lanterne && e.sombre ? 'theme-sombre' : 'theme-clair'
})()
