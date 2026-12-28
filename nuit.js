'use strict';
const domRoom=$('#room'),canvas=$('#world');
let visit,live=false,route='home';
$('#soon').setAttribute('aria-label','Films de campagne');
const archivesBK=[
 {id:'court',title:'Le kiosque',time:'00:30',desc:'Montage court'},
 {id:'long',title:'La virée',time:'00:52',desc:'Version longue'},
 {id:'details',title:'Détails',time:'00:10',desc:'Plans rapprochés'}
];
function anciensFilms(){
 show('BK TV &nbsp;/&nbsp; Archives',`<h2 id="heading">Les anciens clips</h2><div class="programme">${archivesBK.map(f=>`<button class="teaser" data-film="${f.id}"><img src="media/films/${f.id}.webp" alt=""><div><h3>${f.title}</h3><span class="sub">${f.desc} · ${f.time}</span></div>${icon('play')}</button>`).join('')}</div><div class="end"><button id="recent">Films de campagne</button></div>`,()=>special());
 all('.teaser').forEach(el=>el.onclick=()=>cinema(el.dataset.film));
 $('#recent').onclick=()=>special()
}
function special(back){
 show('BK TV',`<h2 id="heading">Les films</h2><div class="programme">${clips.map((f,i)=>`<button class="teaser" data-film="${f.id}"><img src="media/films/${f.id}.webp" alt=""><div><h3>${f.title}</h3><span class="sub">${f.desc} · ${f.time}</span></div>${icon('play')}</button>`).join('')}</div>
 <div class="end"><button class="primary" id="watch04" ${visit?.camera04?'':'hidden'}>${icon('wide')} CAM 04 · Prendre une photo</button><button class="secondary" id="anciens">Anciens clips</button><button class="secondary" id="available">Explorer la boutique ${icon('scope')}</button></div>`,back);
 all('.teaser').forEach(el=>el.onclick=()=>cinema(el.dataset.film));
 $('#anciens').onclick=anciensFilms;
 $('#watch04').onclick=ouvrirCamera;
 $('#available').onclick=()=>{closePanel();explore('home')}
}
function cinema(id){
 const ancien=archivesBK.find(f=>f.id===id);
 const f=ancien||clips.find(clip=>clip.id===id);if(!f)return;
 const retour=ancien?anciensFilms:()=>special();
 const p=pieces.get(f.piece);
 show('BK TV &nbsp;/&nbsp; Boutique Rouge',`<div class="between"><h2 id="heading">${f.title}</h2><span class="sub">${f.time}</span></div>
 <video class="screen" loop muted controls playsinline preload="none" poster="media/films/${f.id}.webp" src="media/films/${f.id}.mp4"></video>
 <div class="end">${id==='surveillance'&&visit?.camera04?'<button class="primary" id="photo-rayons">Photo du kiosque en 3D</button>':''}<button class="primary" id="worn" ${p?'':'hidden'}>Voir la pièce du film ${icon('next')}</button><button id="film-list">Retour aux films</button></div>`,retour);
 if($('#photo-rayons'))$('#photo-rayons').onclick=ouvrirCamera;
 const vid=$('.screen');if(id==='surveillance')vid.classList.add('archives');
 vid.muted=true;vid.play().catch(()=>{});
 $('#worn').onclick=()=>article(f.piece,()=>cinema(id),false);$('#film-list').onclick=retour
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
 if(code.startsWith('pack'))return ouvrirPaquet(point);
 if(code.startsWith('chips'))return sachetChips(point);
 const boisson=code.startsWith('can'),num=Number(code.at(-1));
 const p=pieces.get(id||(boisson?rayons.canettes:rayons.cartouches)[num]);
 if(!p){help('Pièce indisponible');return}
 const nom=boisson?'La canette':'La cartouche',retour=()=>emballage(code,null,p.id);
 show(boisson?'Cold Store':'Comptoir',`<div class="between"><h2 id="heading">${nom}</h2></div>
 <button class="emballage ${boisson?'canette':'cartouche'}" aria-label="Ouvrir ${nom.toLowerCase()}">${boisson?
  '<img src="media/emballages/canette-face.webp" alt="Canette Baddies Kill, face">':
  '<img src="media/emballages/cartouche.webp" alt="Cartouche Baddies Kill">'}</button>
 ${boisson?`<div class="angles" role="group" aria-label="Vue de la canette">${vuesCanette.map(([v,t],k)=>`<button data-vue="${v}" aria-pressed="${!k}">${t}</button>`).join('')}</div>`:''}
 <div><h3>${p.nom}</h3><p class="sub">${boisson?'Dans la canette':'Dans la cartouche'} · ${p.couleur}</p></div>
 <div class="end"><button class="primary buy" id="deballer">Ouvrir ${nom.toLowerCase()} ${icon('next')}</button>
 ${boisson?'':p.id===emballages.get(code)?.id?`<button class="secondary" id="autre">Voir l’autre t-shirt</button>`:''}${avis}</div>`);
 depuisRayon(point);
 const ouvrir=()=>article(p.id,retour);
 $('.emballage').onclick=ouvrir;$('#deballer').onclick=ouvrir;
 all('[data-vue]').forEach(b=>b.onclick=()=>{
  all('[data-vue]').forEach(t=>t.setAttribute('aria-pressed',String(t===b)));
  const img=$('.emballage img');img.src='media/emballages/canette-'+b.dataset.vue+'.webp';img.alt='Canette Baddies Kill, '+b.textContent.toLowerCase()
 });
 if($('#autre'))$('#autre').onclick=()=>emballage('case'+(num+1)%rayons.cartouches.length)
}
function screens(){
 if(live)visit.suspend(panel.open||document.hidden||shop.hidden);
 if(document.hidden)panel.querySelector('video')?.pause()
}
addEventListener('scenechange',screens);
document.addEventListener('visibilitychange',screens);
function highlight(name){
 route=name;
 all('[data-zone]').forEach(b=>{b.classList.toggle('active',b.dataset.zone===name);b.setAttribute('aria-pressed',String(b.dataset.zone===name))})
}
const held=new Set();
sonBK.relier($('#son'));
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
 if(/^(pack|case|can|chips)\d+$/.test(k))return emballage(k,point);
 if(/^film[0-2]$/.test(k))return cinema(clips[Number(k.at(-1))].id);
 switch(k){
  case 'automate':return distributeurBK.ouvrir();
  case 'frigo':return help(['Change d’addiction, prends ta dose d’art.','Tout est frais. Rien n’est à vendre.','La Bad Dose ne donne pas d’ailes. Du caractère, oui.'][frais++%3]);
  case 'rayon':return help(['100 % addictive. 0 % à vendre.','Le vrai sachet est dehors, sur la table.'][paquets++%2]);
  case 'bonbons':return help(['Un bonbon pour la route. Offert par la maison.','Prends-en un deuxième, personne ne regarde. Sauf le chat.','Pas à vendre. Les t-shirts, si.'][douceurs++%3]);
  case 'mot':return help(['C’est son écriture. Elle dit ça à chaque fois.','Cinq minutes à elle, c’est plus long.','Servez-vous. C’est écrit.'][lectures++%3]);
  case 'tasse':return help(secretsBK.noter('tasse')+['Encore tiède. Le rouge, c’est le sien.','Elle l’a posée là et elle est sortie.','Pas de sucre. Jamais.'][gorgees++%3]);
  case 'terrasse':return help('Sa table. Il reste un café et un sachet de chips.');
  case 'sticker-or':clichesBK();return;
  case 'cart':sonBK.jouer('carillon',{volume:.9,vitesse:1.5,mini:200});return cart();
  case 'items':return liste();
  case 'secret':return cinema('regard');
  case 'radio':return help(secretsBK.noter('radio')+(posteBK.basculer()?sonBK.muet?'97.1 FM, en silence. Rallume le son en haut pour l’entendre.':'97.1 FM. La radio de celles qui ne dorment pas.':'Radio éteinte. Le silence aussi est louche.'));
  case 'chat':return caresser();
  case 'mugshot':clichesBK();return secretsBK.annoncer('mur','On t’a dans le fichier, maintenant.');
  case 'chapka':return help(secretsBK.noter('chapka')+['On ne touche pas la chapka.','Elle a mordu quelqu’un en 2024. Il l’avait cherché.','Pas à vendre. Elle est de la famille.'][morsures++%3]);
  case 'door':return help('Baddies Kill · Les portes vitrées sont fermées.');
  case 'sticker':return emballage('pack0',point);
  case 'cam04':return cinema('surveillance');
  default:help('Pièce indisponible')
 }
}
// Le chat de la maison. Quand elle sort, c'est lui le patron.
const avisDuChat=['Cartouche te juge.','Cartouche te tolère.','Cartouche a déjà mangé. Deux fois.','Cartouche demande à voir la direction. C’est lui, la direction.','Cartouche garde la caisse. Ne le sous-estime pas.'];let caresses=0,frais=0,paquets=0,douceurs=0,morsures=0,lectures=0,gorgees=0;
// Elle repasse au bout de cinq vraies minutes (sources/visite/patronne.js).
addEventListener('patronne-bk',e=>{if(e.detail==='pas'){sonBK.jouer('cintre',{volume:1.2,vitesse:.7,mini:0});help('Des pas, côté comptoir.');return}help(secretsBK.noter('patronne')+'Elle est passée prendre ses clés. Encore 5 minutes.')});
function caresser(){sonBK.jouer('chat',{vitesse:.96+.08*Math.random(),mini:1600});visit?.reveiller?.();help(secretsBK.noter('chat')+avisDuChat[caresses++%avisDuChat.length])}
function help(t){
 const g=$('#guide');clearTimeout(g.hide);g.textContent=t;g.hide=setTimeout(()=>g.textContent='',5100)
}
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
   const ancienne=visit;
   if(live){visit=secours;visit.start('counter');setTimeout(()=>ancienne?.liberer?.(),0)}else resolve(secours);
   help('Visite guidée activée. Rechargez la page pour réessayer la 3D.')
  },{once:true})
 });
 async function preparer(){
  await Promise.all([script('visite/donnees'),script('visite/vetements'),script('visite/emballages'),script('visite/photos').catch(()=>{}),script('visite/chat').catch(()=>{}),script('visite/portraits').catch(()=>{}),script('visite/chips').catch(()=>{}),script('visite/produits').catch(()=>{}),script('visite/ombres').catch(()=>{}),script('visite/mots').catch(()=>{}),script('visite/facade').catch(()=>{}),window.construireSonde?script('visite/ville'):null,script('visite/sonde').catch(()=>{}),script('moteur'),document.fonts.load('700 36px BK').catch(()=>{}),document.fonts.load('12px Code').catch(()=>{})]);
  if(perdu)return perte;
  return window.creerBoutique({canvas,plateau:creerPlateau(),stick:$('#stick'),spots:$('#spots'),items:pieces,rayons,selectThing,highlight,help,reduced,held,perdu:()=>perdu,basketState:()=>[panier.reduce((a,l)=>a+l.n,0),total()+" €"]})
 }
 return Promise.race([preparer(),perte])
}
async function ouvrirBoutique(){
 try{
  visit=await initRoom();
  domRoom.hidden=false;live=true;
  visit.start('home',0);
  if(skipped)visit.finish?.();
  screens()
 }catch(err){
  console.warn('Visite guidée',err.message);
  domRoom.hidden=false;live=true;visit=stillRoom();visit.start('counter')
 }
 performance.mark('scene');performance.mark('tissu');
 // Rien ne s'intercale entre cette première image et la marche.
 window.scenePrete=true;
 // La rade se charge après l'ouverture. Si l'image manque, la nuit reste noire et la visite continue.
 if(visit.chargerVille&&!window.construireSonde){
  const scene=visit;
  (window.villeBK?Promise.resolve():script('visite/ville'))
   .then(()=>scene===visit&&scene.chargerVille())
   .catch(()=>{performance.mark('rue-indisponible');console.warn('Vitrine sans décor extérieur')})
   // Articles détaillés d'abord : le premier clic doit répondre tout de suite.
   .then(()=>{if(scene===visit&&!navigator.connection?.saveData)return scene.prechauffer?.()})
   .catch(()=>console.warn('Articles chargés à la demande'))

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
 if(shop.hidden||!live)return;
 if(intro)endIntro();
 visit.go(name)
}
function auComptoir(){explore('counter')}
all('[data-zone]').forEach(b=>b.onclick=()=>explore(b.dataset.zone));
addEventListener('keydown',e=>{
 if(shop.hidden||e.defaultPrevented||priseEnCours||enSurveillance||panel.open||e.altKey||e.ctrlKey||e.metaKey)return;
 const k=e.key.toLowerCase();
 if(k==='m'&&live&&!e.repeat){e.preventDefault();ouvrirPlan();return}
 if(k==='escape'&&live){auComptoir();return}
 if(moves.includes(k)){e.preventDefault();if(intro)endIntro();held.add(k);guetter()}
 if(k==='e'&&live&&!e.repeat&&visit.toucher){e.preventDefault();guetter();visit.toucher()}
});
/* Marche au clavier : une touche E se pose sur ce qui est à portée. C'est aussi le seul chemin vers les secrets
   sans souris. Le premier mouvement de souris ou de doigt la retire. */
let guet=0;
const toucheE=document.createElement('kbd');toucheE.id='touche-e';toucheE.textContent='E';toucheE.hidden=true;toucheE.setAttribute('aria-hidden','true');domRoom.append(toucheE);
function guetter(){
 if(guet||!visit?.devant)return;
 guet=setInterval(()=>{
  const c=!shop.hidden&&live&&!panel.open&&!priseEnCours&&!enSurveillance&&visit.devant?.();toucheE.hidden=!c;
  if(c)toucheE.style.transform='translate('+Math.round(c.x)+'px,'+Math.round(c.y)+'px) translate(-50%,-50%)'
 },110)
}
for(const type of ['pointermove','pointerdown'])addEventListener(type,()=>{if(guet){clearInterval(guet);guet=0;toucheE.hidden=true}},{passive:true});
// Visite guidée sur les navigateurs où aucun contexte WebGL 2 n'est disponible.
function stillRoom(){
 $('#pack-pin').style.removeProperty('top');
 $('#spots').replaceChildren();
 performance.mark("guide");canvas.hidden=true;$('#stick').hidden=true;$('#regard').hidden=true;$('#near').hidden=true;
 const layer=document.createElement('div');layer.id='guided';domRoom.prepend(layer);
 const views=['home','counter','rack','door'];let current='counter',start;
 const controls={
   counter:[['pack0','Stickers',88,66],...rayons.cartouches.map((id,i)=>['case'+i,pieces.get(id)?.nom||'Indisponible',[78,44][i],[32,48][i]]),['cart','Panier',80,56]],
   home:[[rayons.portants[1],pieces.get(rayons.portants[1])?.nom||'Vêtements',17,80],[rayons.portants[0],pieces.get(rayons.portants[0])?.nom||'Vêtements',83,80],['pack0','Comptoir',50,52]],
   rack:rayons.portants.map((id,i)=>[id,pieces.get(id)?.nom||'Indisponible',[31,50,69][i],66]),
   door:[['automate','Le distributeur',66,86]]
 };
 const track=document.createElement('div');track.id='panorama';
 layer.append(track);
 const nav=document.createElement('div');nav.id='stepView';
 nav.innerHTML=`<button aria-label="Vue précédente">${icon('next','back')}</button><span></span><button aria-label="Vue suivante">${icon('next')}</button>`;
 domRoom.append(nav);
 nav.firstChild.onclick=()=>slide(-1);nav.lastChild.onclick=()=>slide(1);
 const center=()=>{layer.scrollLeft=(track.offsetWidth-layer.clientWidth)/2};
 function go(n){
  if(!controls[n])return;
  current=n;highlight(n);$('#pack-pin').hidden=n!=='counter';track.style.backgroundImage=`url(media/visite/${n}.webp)`;
  track.innerHTML=controls[n].map(([id,t,x,y])=>`<button data-id="${id}" style="top:${y}%;left:${x}%">${t}</button>`).join('');
  track.querySelectorAll('button').forEach(b=>b.onclick=()=>{
   const r=b.getBoundingClientRect();
   selectThing(b.dataset.id,{x:r.x+r.width/2,y:r.y+r.height/2})
  });
  nav.children[1].textContent=({counter:'Comptoir',home:'Entrée',rack:'Vêtements',door:'Dehors'})[n];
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
 addEventListener('keydown',e=>{if(!shop.hidden&&live&&!panel.open&&moves.includes(e.key.toLowerCase()))slide(['q','a','ArrowLeft','s','ArrowDown'].includes(e.key)?-1:1)});
 return {go,start:go,suspend(){}}
}
