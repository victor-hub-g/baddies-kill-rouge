'use strict';
// Un seul froissement au départ du geste, commun au film et au kiosque.
const sonBK=(()=>{
 const hz=32000;
 const sequence=type=>[[type==='can'?.105:.065,type]];
 function fabriquer(nom){
  const can=nom==='can',carton=nom==='case';
  const duree=can?.164:carton?.315:.216;
  const piste=new Float32Array(Math.round(hz*duree));
  const filtre=f=>1-Math.exp(-2*Math.PI*f/hz);
  const bas=filtre(can?520:185),haut=filtre(can?2300:carton?1250:1610);
  let seed=9034,a=0,b=0,c=0,pic=0;
  for(let i=0;i<piste.length;i++){
   seed=(Math.imul(seed,1664525)+1013904223)>>>0;
   const x=i/(piste.length-1),bruit=seed/2147483648-1;
   a+=haut*(bruit-a);b+=bas*(bruit-b);c+=haut*(a-b-c);
   const pression=Math.sin(Math.PI*x)**1.5*Math.exp(-(can?5.5:2.6)*x);
   piste[i]=c*pression*(1+.07*Math.cos(23*x));
   pic=Math.max(pic,Math.abs(piste[i]))
  }
  // Crête plafonnée à -25 dBFS pour le carton et -28 dBFS pour la canette.
  const gain=(can?.04:.056)/pic;
  return piste.map(x=>gain*x)
 }
 let ctx,muet=false;
 try{muet=localStorage.getItem('bk-silence')==='1'}catch{}
 const sons=new Map();
 function session(type,parent,signal){
  if(type==='mur'||!window.AudioContext)return {activer(){},suivre(){},stop(){}};
  const notes=sequence(type),actifs=new Set();
  const bouton=document.createElement('button');
  bouton.className='son-bk';bouton.type='button';
  bouton.setAttribute('aria-label','Son du déballage');
  function afficher(){
   bouton.title=muet?'Activer le son':'Couper le son';
   bouton.setAttribute('aria-pressed',String(!muet));
   bouton.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3Z M16 '+(muet?'9l6 6m0-6-6 6':'9q3 3 0 6M19 6q6 6 0 12')+'"/></svg>'
  }
  let precedent=0,joue=false;
  function activer(){
   if(muet||signal.aborted)return;
   try{
    ctx??=new AudioContext();
    if(ctx.state==='suspended')ctx.resume().catch(()=>{});
    for(const [,nom] of notes)if(!sons.has(nom)){
     const pcm=fabriquer(nom),buf=ctx.createBuffer(1,pcm.length,hz);
     buf.copyToChannel(pcm,0);sons.set(nom,buf)
    }
   }catch{}
  }
  function stop(){
   for(const {src,gain} of actifs){
    gain.gain.setTargetAtTime(0,ctx.currentTime,.004);src.stop(ctx.currentTime+.024)
   }
   actifs.clear()
  }
  function suivre(t){
   const avant=precedent;precedent=t;
   if(t<.012)joue=false;
   if(t<avant-.002||t>avant+.24){stop();return}
   if(document.hidden||muet||signal.aborted||ctx?.state!=='running')return;
   for(const [seuil,nom] of notes)if(!joue&&avant<seuil&&t>=seuil&&sons.has(nom)){
    joue=true;
    const src=ctx.createBufferSource(),gain=ctx.createGain(),voix={src,gain};
    src.buffer=sons.get(nom);src.connect(gain).connect(ctx.destination);
    actifs.add(voix);src.onended=()=>actifs.delete(voix);src.start()
   }
  }
  bouton.onclick=()=>{
   muet=!muet;afficher();if(muet)stop();else activer();
   try{localStorage.setItem('bk-silence',muet?'1':'0')}catch{}
  };
  afficher();parent.append(bouton);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()},{signal});
  signal.addEventListener('abort',stop,{once:true});
  return {activer,suivre,stop}
 }
 function film(v,type){
  const ctrl=new AbortController(),p=session(type,v.parentNode,ctrl.signal);
  let frame=0;
  function lire(){
   if(v.paused||ctrl.signal.aborted)return;
   if(v.duration&&!v.seeking)p.suivre(v.currentTime/v.duration);
   frame=requestAnimationFrame(lire)
  }
  v.addEventListener('playing',()=>{cancelAnimationFrame(frame);lire()});
  v.addEventListener('pause',()=>{cancelAnimationFrame(frame);p.stop()});
  v.addEventListener('seeked',()=>{if(v.duration)p.suivre(v.currentTime/v.duration)});
  v.addEventListener('loadstart',()=>p.suivre(0));
  v.addEventListener('emptied',()=>{if(!v.hasAttribute('src'))ctrl.abort()});
  v.addEventListener('error',()=>ctrl.abort());
  return p
 }
 return {session,film,sequence,fabriquer,hz}
})();
if(typeof module!=='undefined')module.exports=sonBK;
