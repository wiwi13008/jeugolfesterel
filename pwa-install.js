/* Le jeu s'installe via le menu du navigateur (Chrome n'autorise plus les
   sites à ouvrir la fenêtre d'installation eux-mêmes).
   Ici on ne fait qu'enregistrer le service worker pour le mode hors ligne.
   On ne recharge la page que lorsqu'une *mise à jour* prend la main, jamais
   lors de la première installation (sinon le jeu se relance au mauvais moment). */
(function () {
  if (!('serviceWorker' in navigator)) return;
  var hadController = !!navigator.serviceWorker.controller;
  var refreshing = false;
  navigator.serviceWorker.addEventListener('controllerchange', function () {
    if (!hadController || refreshing) return;
    refreshing = true;
    location.reload();
  });
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(function () {});
  });
})();
