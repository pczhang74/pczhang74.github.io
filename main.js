/* Minimal enhancement (v5): year in the footer. The page is fully usable
   without JavaScript. */

(function () {
  'use strict';
  var clock = document.getElementById('clock');
  if (clock) {
    clock.textContent = String(new Date().getFullYear());
  }
}());
