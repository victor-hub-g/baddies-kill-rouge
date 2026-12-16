// Tour autour de l'axe vertical. Les vues de repli suivent le même angle que le GLB.
function rotation(stage,p,face,picture,signal){
 const TAU=Math.PI*2;
 let yaw=face==='dos'?Math.PI:0,tilt=0,spin=0,draw3d,raf=0,drag=null,ready=false,used=false;
 stage.innerHTML=`<div class="orbit" tabindex="0" role="group" aria-label="Tourner ${p.nom} par glissement ou avec les flèches">${picture}<div class="atlas" hidden></div></div>
 <div class="directions"><button class="action" aria-label="Tourner à gauche">${icon('next','back')}</button><button class="action" aria-label="Tourner à droite">${icon('next')}</button></div>
 <div class="turn-bar"><span class="angle-note">Glisser pour tourner</span>
 <input aria-label="Angle du vêtement" type="range" min="0" max="360" step="1" value="${face==='dos'?180:0}"><output>0°</output></div>`;
 const pad=stage.querySelector('.orbit'),atlas=pad.querySelector('.atlas'),cover=pad.querySelector('img'),bar=stage.querySelector('input'),note=stage.querySelector('.angle-note');
 const output=stage.querySelector('output');
 const draw=()=>{
   const norm=((yaw/TAU)%1+1)%1,deg=Math.round(norm*360);
   bar.value=deg;output.value=deg+'°';pad.dataset.angle=deg;
   if(draw3d)draw3d(yaw,tilt);
   else if(ready){const i=Math.round(norm*30)%30;atlas.style.backgroundPosition=`${i%6*20}% ${Math.floor(i/6)*25}%`}
 };
 const url='media/'+p.modele+'-tour.webp',sheet=new Image();
 sheet.onload=()=>{if(signal.aborted)return;atlas.style.backgroundImage='url('+url+')';ready=true;if(!draw3d){atlas.hidden=false;cover.hidden=true;draw()}};sheet.src=url;
 const events={signal},stop=()=>{cancelAnimationFrame(raf);raf=0;spin=0};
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
 stage.querySelectorAll('.directions button').forEach((b,j)=>b.onclick=()=>{used=true;go(j?Math.PI/2:-Math.PI/2)});
 bar.oninput=()=>{used=true;stop();yaw=+bar.value*TAU/360;tilt=0;draw();if(yaw===TAU){bar.value=360;output.value='360°'}};
 signal.addEventListener('abort',stop,{once:true});draw();
 const canvas=document.createElement('canvas');
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true});
 if(!gl){note.textContent='Glisser · 360°';return}
 (async()=>{
  try{
   await Promise.all([script('moteur'),script(p.modele)]);
   if(signal.aborted){gl.getExtension('WEBGL_lose_context')?.loseContext();return}
   canvas.style.opacity='0';pad.append(canvas);
   draw3d=await window.viewer(canvas,tissus[p.modele],yaw,signal);
   if(signal.aborted)return;
   draw();canvas.style.opacity='1';cover.hidden=atlas.hidden=true;
   canvas.addEventListener('webglcontextlost',()=>{if(!signal.aborted){draw3d=null;cover.hidden=!ready;atlas.hidden=!ready;canvas.remove();draw()}},events);
   if(!used&&!reduced.matches){
    const from=performance.now(),a=yaw;
    const hint=t=>{if(used||signal.aborted)return;const u=Math.max(0,Math.min(1,(t-from)/840));yaw=a+Math.sin(u*Math.PI)**2*.38;draw();if(u<1)raf=requestAnimationFrame(hint)};
    raf=requestAnimationFrame(hint)
   }
  }catch{if(signal.aborted)return;draw3d=null;canvas.remove();note.textContent='Glisser · 360°';atlas.hidden=!ready;cover.hidden=ready;draw()}
 })();
}
