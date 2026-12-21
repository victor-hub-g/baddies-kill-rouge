'use strict';
// Sons originaux, repères normalisés sur le travelling commun du film et du geste.
const sonBK=(()=>{
 const hz=32000,tau=2*Math.PI;
 const sequence=type=>[
  [type==='can'?.081:.025,type],[.257,type==='can'?'gaz':'butee'],
  [.37,'coton'],[.602,'dos'],[.766,'cle'],[.821,'badge']
 ];
 function fabriquer(nom){
  const piste=new Float32Array(hz),metal=nom==='can';
  let graine=7519,fin=0;
  function couche(debut,duree,signal){
   const n=Math.floor(hz*duree),offset=Math.floor(hz*debut);
   for(let i=0;i<n;i++)piste[offset+i]+=signal(i/hz,i/n)*Math.min(1,i/16,(n-i)/110);
   fin=Math.max(fin,offset+n)
  }
  function coup(t,f,v,d,glisse=0){
   couche(t,d,(s,x)=>v*Math.sin(tau*(f*s+glisse*.02*(1-Math.exp(-s*50))))*Math.exp(-6*x))
  }
  // Différence de deux passe-bas. La rugosité suit la pression du frottement.
  function bruit(t,d,v,bas,haut,forme){
   let a=0,b=0;
   const k=1-Math.exp(-tau*haut/hz),l=1-Math.exp(-tau*bas/hz);
   couche(t,d,(s,x)=>{
    graine=(Math.imul(graine,1664525)+1013904223)>>>0;
    const r=graine/2147483648-1;
    a+=k*(r-a);b+=l*(r-b);
    return v*(a-b)*forme(x,s)
   })
  }
  function frappe(t,f,v){
   coup(t,f,v,.164,f*.85);coup(t,f*2.35,v*.42,.067);
   bruit(t,.055,v,340,5400,x=>Math.exp(-8*x))
  }
  if(metal){
   frappe(0,421,.21);coup(.007,1912,.096,.105);
   bruit(.094,.085,.68,1500,10800,x=>Math.exp(-7*x));
   frappe(.097,163,.38);
   for(const [f,v,d] of [[807,.11,.25],[1273,.088,.32],[2927,.06,.18],[4383,.039,.12]])coup(.1,f,v,d,-36);
   bruit(.105,.47,.29,2300,9600,x=>Math.exp(-2.8*x)*(1-x))
  }else if(nom==='gaz'){
   bruit(0,.52,.082,2200,8800,x=>Math.sin(Math.PI*x)*Math.exp(-2*x));
   coup(.032,786,.043,.19,-150)
  }else if(nom==='case'||nom==='pack'){
   const long=nom==='case';
   frappe(0,long?173:283,.21);
   bruit(.009,long?.61:.38,.39,310,2360,(x,s)=>Math.sin(Math.PI*x)**.72*(.82+.13*Math.cos(s*87)+.09*Math.sin(s*155)));
   for(const t of [.034,.05,.083,.167,.246,.284])bruit(t,.041,.19,900,7400,x=>Math.exp(-5*x));
   if(!long)frappe(.22,303,.16)
  }else if(nom==='butee'){
   frappe(0,115,.32);frappe(.036,214,.12);
   bruit(.026,.29,.19,480,5000,x=>Math.sin(Math.PI*x)**2)
  }else if(nom==='coton'||nom==='dos'){
   const ample=nom==='coton';
   bruit(0,ample?.67:.44,.55,74,ample?890:580,x=>Math.sin(Math.PI*x)**2);
   bruit(.09,.34,.14,560,3600,x=>Math.sin(Math.PI*x)**3);
   coup(.145,ample?74:58,.13,.38,50)
  }else{
   const f=nom==='cle'?1175:1760;
   frappe(0,f/5,.17);coup(.002,f,.064,.26);coup(.004,f*2.64,.027,.16);
   bruit(.03,.032,.144,960,7700,x=>Math.exp(-4*x))
  }
  return piste.slice(0,fin).map(x=>.84*Math.tanh(1.37*x))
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
  let precedent=0;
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
   if(t<avant-.002||t>avant+.24){stop();return}
   if(document.hidden||muet||signal.aborted||ctx?.state!=='running')return;
   for(const [seuil,nom] of notes)if(avant<seuil&&t>=seuil&&sons.has(nom)){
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
