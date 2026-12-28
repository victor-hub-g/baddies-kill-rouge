'use strict';
/* Sept choses à trouver dans la boutique. Aucun repère ne les signale : seuls les règlements et les tags
   donnent des indices. Le compte est gardé sur l'appareil, le plan l'affiche. */
const secretsBK=(()=>{
 const LISTE={chat:'Cartouche, le chat',radio:'97.1, la radio',chapka:'La chapka qui mord',mur:'Le mur des clichés',chips:'L’aveu des chips',lingot:'Le lingot',montre:'La montre de 3 h 17'},cles=Object.keys(LISTE),cle='bk-secrets';
 const vus=new Set();try{for(const k of [].concat(JSON.parse(localStorage.getItem(cle)||'[]')))if(cles.includes(k))vus.add(k)}catch{}
 // Texte à placer devant un message, vide si la trouvaille est déjà connue.
 function noter(k){
  if(!cles.includes(k)||vus.has(k))return '';vus.add(k);try{localStorage.setItem(cle,JSON.stringify([...vus]))}catch{}
  if(vus.size===cles.length)setTimeout(final,2600);
  return 'Secret '+vus.size+' / '+cles.length+'. '
 }
 // Pour les trouvailles qui ouvrent un panneau : l'annonce attend sa fermeture.
 function annoncer(k,phrase){const t=noter(k);if(!t)return;const dire=()=>help(t+phrase);if(panel.open)panel.addEventListener('close',()=>setTimeout(dire,250),{once:true});else dire()}
 function final(){
  if(shop.hidden||panel.open||priseEnCours){setTimeout(final,1500);return}
  sonBK.jouer('carillon');
  show('La maison',`<h2 id="heading">T’es de la maison.</h2><p>Sept secrets sur sept. Cartouche a hoché la tête, et il ne le fait jamais.</p><p>Ta fiche au mur des clichés a droit à son tampon doré.</p><div class="end"><button class="primary" id="fiche-or">Tirer ma fiche dorée</button><button class="secondary" id="fin-secrets">Rester dans la boutique</button></div>`);
  $('#fiche-or').onclick=()=>clichesBK();$('#fin-secrets').onclick=closePanel
 }
 const tableau=()=>`<div class="secrets-bk"><div class="between"><h3>Secrets</h3><strong>${vus.size} / ${cles.length}</strong></div><ul>${cles.map(k=>vus.has(k)?`<li class="vu">${LISTE[k]}</li>`:'<li>???</li>').join('')}</ul></div>`;
 return {noter,annoncer,tableau,get nombre(){return vus.size},get complet(){return vus.size===cles.length}}
})();
