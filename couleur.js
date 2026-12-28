'use strict';
/* Aperçu des éditions à venir, jamais lié depuis le site : ?edition=bleu ou ?edition=violet.
   Une autre femme tient la boutique et tout prend sa couleur. Rien n'y est en vente. */
window.editionBK=(e=>['bleu','violet'].includes(e)?e:null)(new URLSearchParams(location.search).get('edition'));
if(window.editionBK)document.documentElement.dataset.edition=window.editionBK;
window.nomEditionBK={bleu:'bleue',violet:'violette'}[window.editionBK]||'rouge';
