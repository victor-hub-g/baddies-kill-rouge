'use strict';
// Le panneau met la simulation en pause. Le repère reprend la pose réelle à chaque ouverture.
function ouvrirPlan(){
 if(!live||enSurveillance||panel.open)return;
 const pose=visit.pose?.();
 const zones=[
  ['counter','Comptoir',200,49],['cold','Canettes',60,137],
  ['rack','Vêtements',338,183],['home','Entrée',200,361],
  ['door','Jet d’eau',322,322]
 ];
 const repere=pose?`<g transform="translate(${200+pose[0]*39} ${327+pose[1]*39}) rotate(${-pose[2]*180/Math.PI})">
    <path d="M0 0 -29 -46Q0 -62 29 -46Z" fill="url(#angle)"/>
    <circle r="14" fill="#141317" stroke="#fff4e2" stroke-width="2"/>
    <path d="M0 -9 7 7 0 4 -7 7Z" fill="#ff3441"/>
   </g>`:'';
 show('Boutique Rouge',`<div class="between"><h2 id="heading">Plan du shop</h2><span class="sub">${pose?'Visite libre':'Visite guidée'}</span></div>
 <div id="carte" aria-label="Destinations de la boutique" role="group">
  <svg aria-hidden="true" viewBox="0 0 400 396">
   <defs>
    <pattern id="quadrillage" width="13" height="13" patternUnits="userSpaceOnUse"><path d="M0 13V0H13" stroke="#404044" stroke-width=".7"/></pattern>
    <pattern id="trame" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><path d="M2 0V7" stroke="#7d7777" stroke-width="2"/></pattern>
    <linearGradient id="angle" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#ff2638" stop-opacity="0"/><stop offset="1" stop-color="#ff2638"/></linearGradient>
   </defs>
   <path d="M41 327V12H359V327H246V375H154V327Z" stroke="#ddd4c6" stroke-width="2" fill="url(#quadrillage)"/>
   <g stroke="#c1b6ab" fill="url(#trame)">
    <path d="M98 22H302V85H98Z M49 80H79V260H49Z M321 80H351V260H321Z"/>
    <path d="M57 271H138V291H57Z M262 271H343V291H262Z"/>
   </g>
   <path d="M99 88H301 M82 81V260 M318 81V260 M49 319H150 M250 319H351" stroke="#fc2137" stroke-width="4"/>
   <path d="M154 374Q154 328 200 328Q246 328 246 374 M200 328V374" stroke="#999" stroke-dasharray="4 4"/>
   <g fill="#e2dbce"><path d="M191 166 200 160 209 166V170L200 164 191 170ZM191 178 200 172 209 178V182L200 176 191 182Z"/></g>
   ${repere}
  </svg>
  ${zones.map(([id,label,x,y])=>`<button data-aller="${id}" aria-pressed="${route===id}" style="left:${x/4}%;top:${y/3.96}%">${label}</button>`).join('')}
 </div>
 <div id="mode-emploi">
 ${pose?`<span class="sub"><i></i>Ta position</span>
 <p>Choisis un rayon sur le plan, ou touche le sol de la boutique pour y marcher.</p>
 <div class="clavier"><b>ZQSD / WASD</b> Marcher <b>Souris vers les bords</b> Regarder</div>
 <div class="tactile">Pousse le joystick pour avancer et glisse sur l’écran pour regarder autour de toi.</div>`:
 '<p>Choisis un rayon pour changer de point de vue. La marche libre nécessite WebGL 2.</p>'}
 </div>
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
 if(!aideVue&&!intro&&visit?.pose&&!panel.open){
  aideVue=true;
  const aide=$('#aide');aide.hidden=false;
  const ctrl=new AbortController();
  const fin=()=>{aide.hidden=true;ctrl.abort()};
  for(const k of ['pointerdown','keydown'])window.addEventListener(k,fin,{signal:ctrl.signal,capture:true});
  setTimeout(fin,6000)
 }
});
