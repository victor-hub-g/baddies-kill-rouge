'use strict';
const domRoom=$('#room'),canvas=$('#world');
let visit,live=false,route='home';
$('#soon').setAttribute('aria-label','Films de campagne');
function special(back){
 show('BK TV',`<h2 id="heading">Les films</h2><div class="programme">${clips.map((f,i)=>`<button class="teaser" data-film="${f.id}"><img src="media/films/${f.id}.webp" alt=""><div><h3>${f.title}</h3><span class="sub">${f.desc} · ${f.time}</span></div>${icon('play')}</button>`).join('')}</div>
 <div class="end"><button class="primary" id="watch04" ${visit?.camera04?'':'hidden'}>${icon('wide')} CAM 04 · Vue de surveillance</button><button class="secondary" id="available">Explorer la boutique ${icon('scope')}</button></div>`,back);
 all('.teaser').forEach(el=>el.onclick=()=>cinema(el.dataset.film));
 $('#watch04').onclick=ouvrirCamera;
 $('#available').onclick=()=>{closePanel();explore('home')}
}
function cinema(id){
 const f=clips.find(clip=>clip.id===id);if(!f)return;
 const p=pieces.get(f.piece);
 show('BK TV &nbsp;/&nbsp; Boutique Rouge',`<div class="between"><h2 id="heading">${f.title}</h2><span class="sub">${f.time}</span></div>
 <video class="screen" muted controls playsinline preload="none" poster="media/films/${f.id}.webp" src="media/films/${f.id}.mp4"></video>
 <div class="end"><button class="primary" id="worn" ${p?'':'hidden'}>Voir la pièce du film ${icon('next')}</button><button id="film-list">Retour aux films</button></div>`,()=>special());
 const vid=$('.screen');vid.muted=true;vid.play().catch(()=>{});
 $('#worn').onclick=()=>article(f.piece,()=>cinema(id),false);$('#film-list').onclick=()=>special()
}
// Le prix se découvre en ouvrant l'emballage. Les vêtements du mur restent sans prix.
const vuesCanette=[['face','Face'],['dos','Composition'],['tranche','Côté']];
// Visite guidée et stickers. Faire venir le panneau du point touché quand il existe.
function depuisRayon(point){
 if(!point||reduced.matches)return;
 const r=panel.getBoundingClientRect();
 const x=point.x-r.x-r.width/2,y=point.y-r.y-r.height/2;
 panel.animate([{transform:'translate('+x+'px,'+y+'px) scale(.09)',opacity:.28},
  {transform:'none',opacity:1}],{duration:420,easing:'cubic-bezier(.15,.8,.25,1)'})
}
function ancienEmballage(code,id,point){
 const boisson=code.startsWith('can'),num=Number(code.at(-1));
 const p=pieces.get(id||(boisson?rayons.canettes:rayons.paquets)[num]);
 if(!p){help('Pièce indisponible');return}
 const long=code.startsWith('case'),nom=boisson?'La canette':long?'La cartouche':'Le paquet',retour=()=>emballage(code,null,p.id);
 show(boisson?'Cold Store':'Comptoir',`<div class="between"><h2 id="heading">${nom}</h2></div>
 <button class="emballage ${boisson?'canette':'paquet'}" aria-label="Ouvrir ${nom.toLowerCase()}">${boisson?
  '<img src="media/emballages/canette-face.webp" alt="Canette Baddies Kill, face">':
  long?`<span class="etui-guide">BADDIES KILL<small>${p.nom} · GENÈVE</small></span>`:
  '<span class="volume"><i class="dessus"></i><i class="tranche"></i><i class="face"></i></span>'}</button>
 ${boisson?`<div class="angles" role="group" aria-label="Vue de la canette">${vuesCanette.map(([v,t],k)=>`<button data-vue="${v}" aria-pressed="${!k}">${t}</button>`).join('')}</div>`:''}
 <div><h3>${p.nom}</h3><p class="sub">${boisson?'Dans la canette':long?'Dans la cartouche':'Dans le paquet'} · ${p.couleur}</p></div>
 <div class="end"><button class="primary buy" id="deballer">Ouvrir ${nom.toLowerCase()} ${icon('next')}</button>
 ${boisson?'':p.id===emballages.get(code)?.id?`<button class="secondary" id="format">Voir ${long?'le paquet':'la cartouche'}</button><button class="secondary" id="autre">Voir l’autre t-shirt</button>`:''}${avis}</div>`);
 depuisRayon(point);
 if($('#format'))$('#format').onclick=()=>emballage((long?'pack':'case')+num);
 const ouvrir=()=>article(p.id,retour);
 $('.emballage').onclick=ouvrir;$('#deballer').onclick=ouvrir;
 all('[data-vue]').forEach(b=>b.onclick=()=>{
  all('[data-vue]').forEach(t=>t.setAttribute('aria-pressed',String(t===b)));
  const img=$('.emballage img');img.src='media/emballages/canette-'+b.dataset.vue+'.webp';img.alt='Canette Baddies Kill, '+b.textContent.toLowerCase()
 });
 if($('#autre'))$('#autre').onclick=()=>emballage('pack'+(num+1)%rayons.paquets.length)
}
function screens(){
 if(live)visit.suspend(panel.open||document.hidden);
 if(document.hidden)panel.querySelector('video')?.pause()
}
addEventListener('scenechange',screens);
document.addEventListener('visibilitychange',screens);
function highlight(name){
 route=name;
 all('[data-zone]').forEach(b=>{b.classList.toggle('active',b.dataset.zone===name);b.setAttribute('aria-pressed',String(b.dataset.zone===name))})
}
$('#regard').onclick=()=>{
 if(!visit?.regard)return;
 const vue=visit.regard,c=vue.parametres();
 show('Boutique Rouge',`<h2 id="heading">Caméra</h2>
  <div id="commandes">
   <p>Pour tourner sans cliquer, approche la souris du bord de l’écran. Reviens vers le centre pour t’arrêter.</p>
   <label>Rotation aux bords <input id="bords" type="checkbox" ${c.bords?'checked':''}></label>
   <label>Sensibilité <input id="gain" type="range" min="0.5" max="1.8" step="0.1" value="${c.gain}"></label>
   <h3>Écran tactile</h3>
   <label>Inverser gauche / droite <input id="axe-x" type="checkbox" ${c.x<0?'checked':''}></label>
   <label>Inverser haut / bas <input id="axe-y" type="checkbox" ${c.y<0?'checked':''}></label>
   <p>Le joystick sert à marcher. Ces réglages changent uniquement le sens du regard.</p>
  </div><button class="primary" id="retour-visite">Revenir en boutique</button>`);
 $('#commandes').oninput=()=>vue.modifier({bords:$('#bords').checked,gain:Number($('#gain').value),x:$('#axe-x').checked?-1:1,y:$('#axe-y').checked?-1:1});
 $('#retour-visite').onclick=closePanel
};
function selectThing(k,point){
 if(pieces.has(k)){
  if(visit?.prendre&&rayons.portants.includes(k))return emballage('mur:'+k,point);
  article(k,null,false);depuisRayon(point);return
 }
 if(/^(pack|case|can)\d+$/.test(k))return emballage(k,point);
 if(/^film[0-2]$/.test(k))return cinema(clips[Number(k.at(-1))].id);
 switch(k){
  case 'cart':return cart();
  case 'items':return liste();
  case 'secret':return cinema('regard');
  case 'door':return help('Baddies Kill · Les portes vitrées sont fermées.');
  case 'sticker':return ouvrirPaquet(point);
  case 'cam04':return ouvrirCamera();
  default:help('Pièce indisponible')
 }
}
function help(t){
 const g=$('#guide');clearTimeout(g.hide);g.textContent=t;g.hide=setTimeout(()=>g.textContent='',5100)
}
const held=new Set();
addEventListener('keyup',e=>held.delete(e.key.toLowerCase()));
addEventListener('blur',()=>held.clear());

const moves=['z','q','s','d','w','a','arrowleft','arrowright','arrowdown','arrowup'];
async function initRoom(){
 const gl=canvas.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'});
 if(!gl)return stillRoom();
 // Le décodage et la compilation peuvent rester en attente après une perte du contexte.
 let perdu=false;
 const perte=new Promise(resolve=>{
  canvas.addEventListener('webglcontextlost',event=>{
   event.preventDefault();perdu=true;performance.mark('perte-webgl');
   if(live&&visit?.camera04){annulerPrise();visit.suspend(true);fermerCamera()}
   panel.querySelector('video')?.pause();
   if($('#watch04'))$('#watch04').hidden=true;
   if($('#guided'))return;
   const secours=stillRoom();
   $('#aide').hidden=true;
   if(panel.open&&$('#carte'))closePanel();
   if(live){visit=secours;visit.start('counter')}else resolve(secours);
   help('Visite guidée activée. Rechargez la page pour réessayer la 3D.')
  },{once:true})
 });
 async function preparer(){
  await Promise.all([script('visite/donnees'),script('visite/portraits').catch(()=>{}),script('visite/ombres').catch(()=>{}),window.construireSonde?script('visite/ville'):null,script('visite/sonde').catch(()=>{}),script('moteur'),document.fonts.load('700 36px BK'),document.fonts.load('12px Code')]);
  if(perdu)return perte;
  return window.creerBoutique({canvas,plateau:creerPlateau(),stick:$('#stick'),spots:$('#spots'),items:pieces,rayons,clips,selectThing,highlight,help,reduced,held,perdu:()=>perdu,basketState:()=>[panier.reduce((a,l)=>a+l.n,0),total()+" €"]})
 }
 return Promise.race([preparer(),perte])
}
async function ouvrirBoutique(){
 try{
  visit=await initRoom();
  domRoom.hidden=false;live=true;
  visit.start('home',0);
  visit.suspend(false)
 }catch(err){
  console.warn('Visite guidée',err.message);
  domRoom.hidden=false;live=true;visit=stillRoom();visit.start('counter')
 }
 performance.mark('scene');
 // Rien ne s'intercale entre cette première image et la marche.
 window.scenePrete=true;
 // Charger les trois plans après l'ouverture. Garder la vitre teintée si la rue est illisible.
 if(visit.chargerVille&&!window.construireSonde){
  // En fichier local, le navigateur exige une texture vidéo intégrée à la page.
  if(location.protocol==='file:'){
   const lireEcrans=()=>{
    if(!reduced.matches&&!navigator.connection?.saveData)script('visite/tele').catch(()=>console.warn('BK TV en images fixes'))
   };
   lireEcrans();reduced.addEventListener('change',lireEcrans)
  }
  const scene=visit;
  (window.villeBK?Promise.resolve():script('visite/ville'))
   .then(()=>scene===visit&&scene.chargerVille())
   .catch(()=>{performance.mark('rue-indisponible');console.warn('Vitrine sans décor extérieur')})
   // Le mouvement des t-shirts passe en dernier. Sans lui, ils restent fixes.
   .then(()=>{
    if(scene!==visit||!scene.balancer||reduced.matches||navigator.connection?.saveData)return;
    return script('visite/balancement').then(()=>scene===visit&&scene.balancer(window.BKbalancement))
     .then(()=>performance.mark('tissu'))
   }).catch(()=>{performance.mark('tissu-indisponible');console.warn('T-shirts fixes')})
 }
 if(skipped||reduced.matches)endIntro();
 else{
  skip.hidden=false;
  requestAnimationFrame(()=>{if(intro){
   shop.classList.add('reveal');
   setTimeout(endIntro,850)
  }})
 }
 screens()
}
function explore(name){
 if(!live)return;
 if(intro)endIntro();
 visit.go(name)
}
function auComptoir(){explore('counter')}
all('[data-zone]').forEach(b=>b.onclick=()=>explore(b.dataset.zone));
addEventListener('keydown',e=>{
 if(e.defaultPrevented||priseEnCours||enSurveillance||panel.open||e.altKey||e.ctrlKey||e.metaKey)return;
 const k=e.key.toLowerCase();
 if(k==='m'&&live&&!e.repeat){e.preventDefault();ouvrirPlan();return}
 if(k==='escape'&&live){auComptoir();return}
 if(moves.includes(k)){e.preventDefault();if(intro)endIntro();held.add(k)}
});
// Visite guidée sur les navigateurs où aucun contexte WebGL 2 n'est disponible.
function stillRoom(){
 $('#spots').replaceChildren();
 performance.mark("guide");canvas.hidden=true;$('#stick').hidden=true;$('#regard').hidden=true;$('#near').hidden=true;
 const layer=document.createElement('div');layer.id='guided';domRoom.prepend(layer);
 const views=['cold','counter','rack','door','home'];let current='counter',start;
 const controls={
   cold:[['can0','Canettes',25,48],['can1','Canettes',45,48],['can2','Canettes',76,48]],
   counter:[...rayons.paquets.map((id,i)=>['pack'+i,pieces.get(id)?.nom||'Indisponible',[33,67][i],31]),['film0','Film 01',12,44],['film1','Film 02',88,44],['cart','Panier',79,70]],
   home:[['can1','Canettes',12,49],['pack0','Paquets',41,32],[rayons.portants[1],'Vêtements',88,52],['cart','Panier',65,46],['film1','Film 02',71,43]],
   rack:rayons.portants.map((id,i)=>[id,pieces.get(id)?.nom||'Indisponible',[27,49,71][i],55]),
   door:[['film2','Film 03',92,32],['door','Entrée',50,46]]
 };
 const track=document.createElement('div');track.id='panorama';
 layer.append(track);
 const nav=document.createElement('div');nav.id='stepView';
 nav.innerHTML=`<button aria-label="Vue précédente">${icon('next','back')}</button><span></span><button aria-label="Vue suivante">${icon('next')}</button>`;
 domRoom.append(nav);
 nav.firstChild.onclick=()=>slide(-1);nav.lastChild.onclick=()=>slide(1);
 const center=()=>{layer.scrollLeft=(track.offsetWidth-layer.clientWidth)/2};
 function go(n){
  current=n;highlight(n);$('#pack-pin').hidden=n!=='counter';track.style.backgroundImage=`url(media/visite/${n}.webp)`;
  track.innerHTML=controls[n].map(([id,t,x,y])=>`<button data-id="${id}" style="top:${y}%;left:${x}%">${t}</button>`).join('');
  track.querySelectorAll('button').forEach(b=>b.onclick=()=>{
   const r=b.getBoundingClientRect();
   selectThing(b.dataset.id,{x:r.x+r.width/2,y:r.y+r.height/2})
  });
  nav.children[1].textContent=({counter:'Comptoir',home:'Boutique',cold:'Canettes',rack:'Vêtements',door:'Jet d’eau'})[n];
  center()
 }
 function slide(d){go(views[(views.indexOf(current)+d+views.length)%views.length])}
 layer.onpointerdown=e=>{
  if(e.target.closest('button'))return;
  layer.setPointerCapture(e.pointerId);
  start={x:e.clientX,scroll:layer.scrollLeft}
 };
 layer.onpointermove=e=>{if(start)layer.scrollLeft=start.scroll+start.x-e.clientX};
 layer.onpointerup=e=>{
  if(!start)return;
  const delta=start.x-e.clientX-(layer.scrollLeft-start.scroll);
  start=null;
  if(Math.abs(delta)>50)slide(Math.sign(delta))
 };
 layer.onpointercancel=()=>start=null;
 addEventListener('resize',()=>{if(live)center()});
 addEventListener('keydown',e=>{if(live&&!panel.open&&moves.includes(e.key.toLowerCase()))slide(['q','a','ArrowLeft','s','ArrowDown'].includes(e.key)?-1:1)});
 return {go,start:go,suspend(){}}
}
