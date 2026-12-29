'use strict';
// Le panneau met la simulation en pause. Le repère reprend la pose réelle à chaque ouverture.
function ouvrirPlan(){
 if(shop.hidden||!live||enSurveillance||panel.open)return;
 const pose=visit.pose?.();
 const zones=[
  ['cafe','Café',65,61],['billets','À gratter',330,61],
  ['counter','Comptoir',200,92],['cold','Frigo',53,180],
  ['rack','Présentoir',326,180],['home','Entrée',200,345],
  ['door','Vitrine',311,289]
 ];
 const repere=pose?`<g transform="translate(${200+pose[0]*31} ${294+pose[1]*31}) rotate(${-pose[2]*180/Math.PI})">
    <path d="M0 0 -29 -46Q0 -62 29 -46Z" fill="url(#angle)"/>
    <circle r="14" fill="#141317" stroke="#fff4e2" stroke-width="2"/>
    <path d="M0 -9 7 7 0 4 -7 7Z" fill="#ff3441"/>
   </g>`:'';
 show('Le kiosque',`<div class="between"><h2 id="heading">Plan du shop</h2><span class="sub">${pose?'Visite libre':'Visite guidée'}</span></div>
 <div id="carte" aria-label="Destinations de la boutique" role="group">
  <svg aria-hidden="true" viewBox="0 0 400 396">
   <defs>
    <pattern id="quadrillage" width="13" height="13" patternUnits="userSpaceOnUse"><path d="M0 13V0H13" stroke="#404044" stroke-width=".7"/></pattern>
    <pattern id="trame" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><path d="M2 0V7" stroke="#7d7777" stroke-width="2"/></pattern>
    <linearGradient id="angle" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#ff2638" stop-opacity="0"/><stop offset="1" stop-color="#ff2638"/></linearGradient>
   </defs>
   <path d="M20 294V27H380V294H236V335H164V294Z" stroke="#ddd4c6" stroke-width="2" fill="url(#quadrillage)"/>
   <g stroke="#c1b6ab" fill="url(#trame)">
    <path d="M125 81H275V115H125Z M22 70H50V244H22Z M350 59H378V244H350Z"/>
    <path d="M129 148H156V224H129Z M244 148H271V224H244Z"/>
    <path d="M58 31H342V53H58Z M87 271H136V286H87Z M264 271H313V286H264Z"/>
   </g>
   <path d="M125 115H275 M50 70V244 M350 59V244 M22 294H163 M237 294H378" stroke="#dc2a36" stroke-width="3"/>
   <path d="M164 331Q164 294 200 294Q236 294 236 331 M200 294V331" stroke="#999" stroke-dasharray="4 4"/>
   ${repere}
  </svg>
  ${zones.map(([id,label,x,y])=>`<button data-aller="${id}" aria-pressed="${route===id}" style="left:${x/4}%;top:${y/3.96}%">${label}</button>`).join('')}
 </div>
 <div id="mode-emploi">
 ${pose?`<span class="sub"><i></i>Ta position</span>
 <p>Choisis un rayon sur le plan, ou touche le sol de la boutique pour y marcher.</p>
 <div class="clavier"><b>ZQSD / WASD</b> Marcher <b>← →</b> Tourner <b>E</b> Toucher <b>Souris vers les bords</b> Regarder</div>
 <div class="tactile">Pousse le joystick pour avancer et glisse sur l’écran pour regarder autour de toi.</div>`:
 '<p>Choisis un rayon pour changer de point de vue. La marche libre nécessite WebGL 2.</p>'}
 </div>
 ${pose?secretsBK.tableau():''}
 ${lienInsta('Suivre @ose.art sur Instagram')}
 <button id="retour-visite" class="primary">Reprendre la visite ${icon('next')}</button>`);
 for(const b of all('[data-aller]'))b.onclick=()=>{
  const cible=b.dataset.aller;
  closePanel();screens();explore(cible)
 };
 $('#retour-visite').onclick=closePanel
}
$('#plan').onclick=ouvrirPlan;
let aideVue=false;
addEventListener('scenechange',()=>{
 if(!shop.hidden&&!aideVue&&!intro&&visit?.pose&&!panel.open){
  aideVue=true;
  const aide=$('#aide');aide.hidden=false;
  const ctrl=new AbortController();
  const fin=()=>{aide.hidden=true;ctrl.abort()};
  for(const k of ['pointerdown','keydown'])window.addEventListener(k,fin,{signal:ctrl.signal,capture:true});
  setTimeout(fin,6000)
 }
});
