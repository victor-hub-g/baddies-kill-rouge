// Garder le vrai photogramme, y compris les deux souvenirs choisis pour ce film.
// Une copie suffit, même quand WebGL tarde à démarrer. Aucun décodage vidéo en fond.
function figerStudio(source){
 if(!source)return;
 const film=source instanceof HTMLVideoElement,photo=source instanceof HTMLImageElement;
 const w=film?source.videoWidth:photo?source.naturalWidth:source.width;
 if(!w||film&&source.readyState<2)return;
 const toile=document.createElement('canvas');
 toile.width=toile.height=w;toile.className='instant';toile.setAttribute('aria-hidden','true');
 const g=toile.getContext('2d');if(!g)return;
 g.fillStyle='#f2f2f2';g.fillRect(0,0,w,w);
 try{g.drawImage(source,0,0,w,w)}catch{return}
 return {toile,ouvert:film?source.currentTime>=.84*source.duration:source.classList.contains('repli')}
}
function raccordStudio(stage,photo,{instant,can},signal){
 if(reduced.matches)return;
 const pad=stage.querySelector('.orbit'),cible=pad||photo;
 const boutons=stage.querySelectorAll('.directions,.turn-bar');
 const copie=instant?.toile;
 if(copie)stage.append(copie);
 for(const b of boutons)b.style.opacity='0';
 let montre=false,delai;
 const retirer=()=>{if(copie){copie.remove();copie.width=0}};
 function afficher(){
  if(montre||signal.aborted)return;
  montre=true;clearTimeout(delai);
  for(const b of boutons){
   b.style.opacity='';
   b.animate([{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'none'}],
    {duration:230,delay:copie?110:0,fill:'backwards',easing:'ease-out'})
  }
  if(!copie)return;
  if(instant.ouvert){
   // Projection de deplier(t=1) sur le portrait de studio.js. La courbure du torse
   // décale la sérigraphie par rapport au pivot. Corrections mesurées sur les films.
   const cote=Math.min(cible.clientWidth,cible.clientHeight);
   const echelle=can?.686*.984/.80:.647*.987/.80;
   const dx=can?-.039:0,dy=.019/.9684*echelle-(can?.104:.117);
   const pose='translate('+dx*cote+'px,'+dy*cote+'px) scale('+echelle+')';
   cible.animate([{transform:pose},{transform:pose,offset:.29,easing:'cubic-bezier(.27,.5,.28,1)'},{transform:'none'}],350)
  }
  copie.animate([{opacity:1},{opacity:0}],{duration:instant.ouvert?104:145,fill:'forwards'}).onfinish=retirer
 }
 signal.addEventListener('abort',()=>{clearTimeout(delai);retirer()},{once:true});
 if(!copie)afficher();
 else photo.decode().then(()=>{
  // Sur réseau lent, la photo HD prend le relais sans attendre le moteur.
  if(!montre&&!signal.aborted)delai=setTimeout(afficher,pad?140:0)
 }).catch(afficher);
 return afficher
}
// Tour autour de l'axe vertical. Les vues de repli suivent le même angle que le GLB.
function rotation(stage,p,face,picture,signal,studio){
 const TAU=Math.PI*2;
 let yaw=face==='dos'?Math.PI:0,tilt=0,spin=0,draw3d,raf=0,drag=null,ready=false,used=false;
 stage.innerHTML=`<div class="orbit" tabindex="0" role="group" aria-label="Tourner ${p.nom} par glissement ou avec les flèches">${picture}<div class="atlas" hidden></div></div>
 <div class="directions"><button class="action" aria-label="Tourner à gauche">${icon('next','back')}</button><button class="action" aria-label="Tourner à droite">${icon('next')}</button></div>
 <div class="turn-bar"><span class="angle-note">Glisser pour tourner</span>
 <input aria-label="Angle du vêtement" type="range" min="0" max="360" step="1" value="${face==='dos'?180:0}"><output>0°</output></div>`;
 const pad=stage.querySelector('.orbit'),atlas=pad.querySelector('.atlas'),cover=pad.querySelector('img'),bar=stage.querySelector('input'),note=stage.querySelector('.angle-note');
 const output=stage.querySelector('output');
 const afficher=studio&&raccordStudio(stage,cover,studio,signal);
 const draw=()=>{
   const norm=((yaw/TAU)%1+1)%1,deg=Math.round(norm*360);
   bar.value=deg;output.value=deg+'°';pad.dataset.angle=deg;
   if(draw3d)draw3d(yaw,tilt);
   else if(ready&&(!studio||used||cover.complete&&!cover.naturalWidth)){
    const i=Math.round(norm*30)%30;atlas.style.backgroundPosition=`${i%6*20}% ${Math.floor(i/6)*25}%`;
    atlas.hidden=false;cover.hidden=true;afficher?.()
   }
 };
 const url='media/'+p.modele+'-tour.webp',sheet=new Image();
 sheet.onload=()=>{if(signal.aborted)return;atlas.style.backgroundImage='url('+url+')';ready=true;if(!draw3d)draw()};sheet.src=url;
 const events={signal},stop=()=>{cancelAnimationFrame(raf);raf=0;spin=0};
 cover.addEventListener('error',draw,events);
 const go=delta=>{
  stop();const a=yaw,from=performance.now();
  function frame(t){
   const u=reduced.matches?1:Math.min(1,Math.max(0,(t-from)/290));
   yaw=a+delta*(1-(1-u)**3);draw();if(u<1)raf=requestAnimationFrame(frame)
  }
  raf=requestAnimationFrame(frame)
 };
 function press(e){
  if(e.button!==0||drag)return;
  used=true;stop();pad.setPointerCapture(e.pointerId);
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,a:yaw,b:tilt,last:e.clientX,t:performance.now()};
  pad.classList.add('turning')
 }
 pad.addEventListener('pointerdown',press,events);
 pad.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const now=performance.now(),k=TAU/(Math.max(210,pad.clientWidth)*.83);
  yaw=drag.a+(e.clientX-drag.x)*k;
  tilt=Math.min(.59,Math.max(-.59,drag.b+(e.clientY-drag.y)*.006));
  const speed=(e.clientX-drag.last)*k/Math.max(6,now-drag.t);
  spin=Math.max(-.008,Math.min(.008,spin*.35+speed*.65));
  drag.last=e.clientX;drag.t=now;
  if(!raf)raf=requestAnimationFrame(()=>{raf=0;draw()})
 },events);
 function release(e){
  if(!drag||drag.id!==e.pointerId)return;
  const flick=e.type==='pointerup'&&performance.now()-drag.t<65&&!reduced.matches?spin:0;
  pad.classList.remove('turning');drag=null;stop();draw();if(Math.abs(flick)>.001)go(flick*92)
 }
 for(const evt of ['pointerup','pointercancel','lostpointercapture'])pad.addEventListener(evt,release,events);
 pad.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){used=true;go(e.key==='ArrowRight'?Math.PI/4:-Math.PI/4);e.preventDefault()}},events);
 stage.querySelectorAll('.directions button').forEach((b,j)=>b.addEventListener('click',()=>{used=true;go(j?Math.PI/2:-Math.PI/2)},events));
 bar.addEventListener('input',()=>{used=true;stop();yaw=+bar.value*TAU/360;tilt=0;draw();if(yaw===TAU){bar.value=360;output.value='360°'}},events);
 signal.addEventListener('abort',()=>{stop();sheet.onload=null;sheet.removeAttribute('src')},{once:true});draw();
 const canvas=document.createElement('canvas');
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true});
 if(!gl){note.textContent='Glisser · 360°';return}
 const moteur=new AbortController();
 function liberer(){
  if(moteur.signal.aborted)return;
  moteur.abort();draw3d=null;canvas.remove();
  if(!gl.isContextLost())gl.getExtension('WEBGL_lose_context')?.loseContext()
 }
 function repli(){
  if(signal.aborted||moteur.signal.aborted)return;
  liberer();note.textContent='Glisser · 360°';atlas.hidden=true;cover.hidden=false;draw()
 }
 signal.addEventListener('abort',liberer,{once:true});
 canvas.addEventListener('webglcontextlost',repli,{signal:moteur.signal});
 (async()=>{
  try{
   await Promise.all([script('moteur'),script('visite/vetements'),script('visite/vetements-hd')]);
   if(moteur.signal.aborted)return;
   canvas.style.opacity='0';pad.append(canvas);
   draw3d=await window.viewer(canvas,p.modele,yaw,moteur.signal,!!studio);
   if(moteur.signal.aborted)return;
   draw();canvas.style.opacity='1';cover.hidden=atlas.hidden=true;afficher?.();
   if(!studio&&!used&&!reduced.matches){
    const from=performance.now(),a=yaw;
    const hint=t=>{if(used||signal.aborted)return;const u=Math.max(0,Math.min(1,(t-from)/840));yaw=a+Math.sin(u*Math.PI)**2*.38;draw();if(u<1)raf=requestAnimationFrame(hint)};
    raf=requestAnimationFrame(hint)
   }
  }catch{repli()}
 })();
 if(studio)return ()=>{
  if(!draw3d)return figerStudio(cover);
  draw3d(yaw,tilt);
  return figerStudio(canvas)
 }
}
