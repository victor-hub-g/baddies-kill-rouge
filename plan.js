'use strict';
// Le panneau met la simulation en pause. Le repère reprend la pose réelle à chaque ouverture.
function ouvrirPlan(){
 if(shop.hidden||!live||enSurveillance||panel.open)return;
 const pose=visit.pose?.();
 // Repère du plan : 26 pixels par mètre, entrée du kiosque en (228, 272).
 const X=x=>228+x*26,Z=z=>272+z*26;
 const zones=[['counter','Comptoir',X(0),Z(-7.15)],['rack','Vêtements',X(3.15),Z(-4.6)],['home','Entrée',X(0),Z(.35)],['door','Dehors',X(-3.6),Z(2.7)]];
 const repere=pose?`<g transform="translate(${X(pose[0])} ${Z(pose[1])}) rotate(${-pose[2]*180/Math.PI})">
    <path d="M0 0 -29 -46Q0 -62 29 -46Z" fill="url(#angle)"/>
    <circle r="12" fill="#141317" stroke="#fff4e2" stroke-width="2"/>
    <path d="M0 -8 6 6 0 3 -6 6Z" fill="#ff3441"/>
   </g>`:'';
 show('Le kiosque',`<div class="between"><h2 id="heading">Plan du shop</h2><span class="sub">${pose?'Visite libre':'Visite guidée'}</span></div>
 <div id="carte" aria-label="Destinations de la boutique" role="group">
  <svg aria-hidden="true" viewBox="0 0 400 396">
   <defs>
    <pattern id="quadrillage" width="13" height="13" patternUnits="userSpaceOnUse"><path d="M0 13V0H13" stroke="#404044" stroke-width=".7"/></pattern>
    <pattern id="trame" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><path d="M2 0V7" stroke="#7d7777" stroke-width="2"/></pattern>
    <linearGradient id="angle" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#ff2638" stop-opacity="0"/><stop offset="1" stop-color="#ff2638"/></linearGradient>
   </defs>
   <path d="M0 0H400V${Z(-10.7)}H0Z" fill="#10233f"/><path d="M12 6q9 -5 18 0t18 0M70 9q9 -5 18 0t18 0M300 6q9 -5 18 0t18 0" stroke="#3d5f92" fill="none"/>
   <path d="M0 ${Z(-10.7)}H400V396H0Z" fill="url(#quadrillage)"/>
   <path d="M${X(-2.6)} ${Z(0)}V${Z(-9.9)}H${X(2.6)}V${Z(0)}" stroke="#d41606" stroke-width="5" fill="#2a0604"/>
   <g stroke="#c1b6ab" fill="url(#trame)"><path d="M${X(-1.62)} ${Z(-8.35)}H${X(1.62)}V${Z(-7.55)}H${X(-1.62)}Z"/>
    ${[-3.45,-4.95,-6.45].map(z=>`<path d="M${X(2.42)} ${Z(z-.56)}h13V${Z(z+.56)}h-13Z"/>`).join('')}
    ${[-4.20,-2.35].map(z=>`<path d="M${X(-2.55)} ${Z(z-.56)}h13V${Z(z+.56)}h-13Z"/>`).join('')}
    ${[-4.35,2.6].map(x=>`<path d="M${X(x)} ${Z(-1.25)}h45.5V${Z(-.16)}h-45.5Z"/>`).join('')}
    <path d="M${X(-5.68)} ${Z(-.6)}h28.6V${Z(-.06)}h-28.6Z"/><circle cx="${X(-6.75)}" cy="${Z(.95)}" r="9"/><circle cx="${X(-6.25)}" cy="${Z(.42)}" r="4.5"/></g>
   <path d="M${X(-2.2)} ${Z(-9.4)}H${X(2.2)}" stroke="#f6efdf" stroke-width="4" stroke-dasharray="9 2"/>
   <path d="M${X(-2.3)} ${Z(0)}H${X(2.3)}" stroke="#999" stroke-dasharray="4 4"/>
   ${repere}
  </svg>
  ${zones.map(([id,label,x,y])=>`<button data-aller="${id}" aria-pressed="${route===id}" style="left:${x/4}%;top:${y/3.96}%">${label}</button>`).join('')}
 </div>
 <div id="mode-emploi">
 ${pose?`<span class="sub"><i></i>Ta position</span>
 <p>Choisis un endroit sur le plan, ou touche le sol pour y marcher.</p>
 <div class="clavier"><b>ZQSD / WASD</b> Marcher <b>← →</b> Tourner <b>E</b> Toucher <b>Souris vers les bords</b> Regarder</div>
 <div class="tactile">Pousse le joystick pour avancer et glisse sur l’écran pour regarder autour de toi.</div>`:
 '<p>Choisis un endroit pour changer de point de vue. La marche libre nécessite WebGL 2.</p>'}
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
