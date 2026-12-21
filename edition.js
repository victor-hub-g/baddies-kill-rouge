'use strict';
// L'animation est rendue avec les modèles du magasin et se lit même sans WebGL.
const studioBase=p=>'media/catalogue/'+p.id;
// La carte, son survol et la fiche décrivent la même édition.
// Les trois vitrines ont des contenus distincts, brassés au chargement.
const variantesStudio=new Map();
const decalageStudio=Math.floor(Math.random()*4);
function serieStudio(p,nouveau=false){
 const precedent=variantesStudio.get(p.id);
 let i=precedent??(decalageStudio+({'tee-noir':0,'deb-blanc':1,'tee-blanc':2}[p.id]||0))%4;
 if(nouveau){
  i=(i+1+Math.floor(Math.random()*3))%4;
  const carte=document.querySelector('#produits [data-piece="'+p.id+'"] .ensemble');
  if(carte)carte.src=studioBase(p)+(i?'-'+i:'')+'-ouvert.webp'
 }
 variantesStudio.set(p.id,i);
 return studioBase(p)+(i?'-'+i:'')
}
function carteEdition(p,format){
 const dessin=format==='Cartouche'?'<path d="M2 7 15 4l7 3v10l-13 3-7-3ZM2 7l7 3 13-3M9 10v10M6 9l12-3"/>':'<ellipse cx="12" cy="4" rx="6" ry="2"/><path d="M6 4v2L5 8v10c0 4 14 4 14 0V8l-1-2V4M5 9c3 2 11 2 14 0"/>';
 return `<img class="ensemble" loading="lazy" src="${serieStudio(p)}-ouvert.webp" alt="">
 <span class="format-studio"><svg aria-hidden="true" viewBox="0 0 24 24">${dessin}</svg>${format}</span>
 <span class="lecture">${icon('play')}<span>Déballer</span></span>`
}
function animerCarte(b,p){
 const cadre=b.querySelector('.studio');
 let lecteur,delay;
 function stop(){
  clearTimeout(delay);
  if(!lecteur)return;
  lecteur.pause();lecteur.remove();lecteur=null
 }
 function play(){
  if(lecteur||panel.open||reduced.matches||navigator.connection?.saveData)return;
  const v=lecteur=document.createElement('video');v.className='extrait';v.muted=true;v.playsInline=true;
  v.setAttribute('aria-hidden','true');v.src=serieStudio(p)+'.mp4';
  v.onplaying=()=>v.classList.add('visible');
  // Garder le dernier photogramme jusqu'à la sortie du pointeur.
  cadre.prepend(v);v.play().catch(()=>{if(v===lecteur)stop()})
 }
 b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')delay=setTimeout(play,160)});
 b.addEventListener('pointerleave',stop);b.addEventListener('click',stop);
}
function ficheStudio(p,back,choix){
 const format=formatDe(p.id),can=format==='Canette',base=studioBase(p);
 const titre=p.id==='deb-blanc'?'Débardeur blanc':p.nom;
 const achat=enVente(p);
 let taille=choix?.s||null,seul=!!choix?.seul,side=p.pose;
 const complet=can?'En canette':'En cartouche';
 const simple=can?'Débardeur seul':'T-shirt seul';
 show('Collection 01 &nbsp;/&nbsp; Genève',`
 <section class="fiche-studio">
  <div class="objet">
   <div class="stage"></div>
   <div class="angles" role="group" aria-label="Présentation">
    <button data-side="ouverture">${icon('play')} Déballage</button>
    <button data-side="face">Devant</button><button data-side="dos">Dos</button>
    <button data-side="volume">${icon('cube')} 360°</button>
   </div>
  </div>
  <div class="commande">
   <div class="between"><h2 id="heading">${titre}</h2><span class="price">${tarif(p)}</span></div>
   <div class="formules" role="group" aria-label="Présentation de la commande">
    <button data-format="edition"><strong>${complet}</strong><small>2 goodies surprise</small></button>
    <button data-format="seul"><strong>${simple}</strong><small>Sans goodies</small></button>
   </div>
   <div ${achat?'':'hidden'}><div class="between"><h3>Taille</h3><span class="sub">${p.couleur}</span></div>
    <div class="sizes" role="group" aria-label="Choisir la taille">${p.tailles.map(s=>`<button aria-pressed="false">${s}</button>`).join('')}</div>
   </div>
   <div class="end"><button ${achat?'':'hidden'} disabled id="add" class="primary buy">Choisir une taille</button>${avis}</div>
  </div>
 </section>`,back);
 portesBK.studio(p);
 const stage=panel.querySelector('.stage'),addButton=$('#add');
 let figerVolume;
 function presentation(view){
  const instant=view!=='ouverture'&&!reduced.matches?
   (figerVolume?figerVolume():figerStudio(stage.querySelector('video,img'))):null;
  figerVolume=null;
  if(view==='ouverture')side=p.pose;
  stop3D();stopPlayback();
  for(const b of panel.querySelectorAll('[data-side]'))b.setAttribute('aria-pressed',String(b.dataset.side===view));
  if(view==='ouverture'){
   stage.innerHTML=`<video muted playsinline preload="auto" poster="${base}-ferme.webp" src="${serieStudio(p)}.mp4" aria-label="Déballage du ${titre}"></video>
    <button class="rejouer">${icon('play')}<span>Déballer</span></button>
    <input type="range" min="0" max="1000" value="0" class="derouler" aria-label="Avancer ou reculer le déballage">`;
   const v=stage.querySelector('video'),replay=stage.querySelector('.rejouer'),btn=replay.querySelector('span'),slider=stage.querySelector('input');
   v.muted=true;
   const piste=sonBK.film(v,can?'can':'case');
   let terminee=false;
   const maj=()=>{
    if(v.ended)terminee=true;
    slider.value=v.duration?Math.round(v.currentTime/v.duration*1000):0;
    btn.textContent=(v.ended||v.currentTime>=v.duration-.03)?'Rejouer':!v.paused?'Pause':v.currentTime>0?'Reprendre':'Déballer';
    replay.classList.toggle('lecture-active',!v.paused)
   };
   for(const event of ['timeupdate','playing','pause','ended','seeked'])v.addEventListener(event,maj);
   // La formule reste indépendante du contenu tiré. Renouveler la
   // vignette après une lecture complète, y compris à la fermeture.
   v.addEventListener('emptied',()=>{
    if(terminee&&!v.hasAttribute('src')){serieStudio(p,true);terminee=false}
   });
   const demarrer=()=>{
    piste.activer();
    if(v.ended||v.currentTime>=v.duration-.03){terminee=false;v.src=serieStudio(p,true)+'.mp4'}
    v.play().catch(maj)
   };
   v.onerror=()=>{if(stage.contains(v)&&v.hasAttribute('src')){
    stage.innerHTML='<img class="repli" src="'+serieStudio(p)+'-ouvert.webp" alt="'+titre+' avec '+format.toLowerCase()+'">'
   }};
   replay.onclick=()=>v.paused?demarrer():v.pause();
   // Tiroir à droite, languette vers le haut. Une fois saisi, le film suit le geste.
   let geste;
   v.classList.toggle('vertical',can);
   v.title=can?'Glissez vers le haut pour ouvrir':'Glissez vers la droite pour ouvrir';
   const position=e=>can?-e.clientY:e.clientX;
   v.onpointerdown=e=>{
    if(geste||!e.isPrimary||e.button!==0)return;
    piste.activer();
    geste={id:e.pointerId,x:position(e),lecture:!v.paused,temps:v.currentTime,actif:false};
    v.setPointerCapture(e.pointerId)
   };
   v.onpointermove=e=>{
    if(geste?.id!==e.pointerId||!v.duration)return;
    const dx=position(e)-geste.x;
    if(!geste.actif&&Math.abs(dx)<5)return;
    if(!geste.actif){geste.actif=true;v.pause()}
    const d=Math.min(v.clientWidth,v.clientHeight)*.46;
    v.currentTime=Math.max(0,Math.min(v.duration,geste.temps+v.duration*dx/d))
   };
   v.onpointerup=e=>{
    if(geste?.id!==e.pointerId)return;
    const tap=!geste.actif;geste=null;
    if(tap)replay.click()
   };
   v.onlostpointercapture=()=>{
    if(geste?.actif){v.currentTime=geste.temps;if(geste.lecture)demarrer()}
    geste=null
   };
   slider.oninput=()=>{v.pause();if(v.duration)v.currentTime=v.duration*Number(slider.value)/1000};
   if(!reduced.matches&&!navigator.connection?.saveData)demarrer();
   return
  }
  if(view!=='volume')side=view;
  const img=`<img draggable="false" src="media/${p.photo}-${side}.webp" alt="${titre}, ${side}">`;
  control=new AbortController();
  if(view==='volume'){
   figerVolume=rotation(stage,p,side,img,control.signal,{instant,can})
   control.signal.addEventListener('abort',()=>{figerVolume=null},{once:true})
  }else{
   stage.innerHTML=img;
   raccordStudio(stage,stage.querySelector('img'),{instant,can},control.signal)
  }
 }
 function formuleChoisie(){
  for(const b of panel.querySelectorAll('[data-format]'))b.setAttribute('aria-pressed',String((b.dataset.format==='seul')===seul));
  presentation(seul?p.pose:'ouverture')
 }
 for(const b of panel.querySelectorAll('[data-format]'))b.onclick=()=>{seul=b.dataset.format==='seul';formuleChoisie()};
 for(const b of panel.querySelectorAll('[data-side]'))b.onclick=()=>presentation(b.dataset.side);
 function choisirTaille(s){
  taille=s;
  for(const t of panel.querySelectorAll('.sizes button'))t.setAttribute('aria-pressed',String(t.textContent===s));
  addButton.disabled=!taille;addButton.innerHTML=icon('bag')+' Ajouter au panier · '+p.prix+' €'
 }
 for(const b of panel.querySelectorAll('.sizes button'))b.onclick=()=>choisirTaille(b.textContent);
 addButton.onclick=()=>{if(taille)cart(add(p.id,taille,1,seul)?'':limite)};
 if(taille)choisirTaille(taille);
 formuleChoisie()
}
