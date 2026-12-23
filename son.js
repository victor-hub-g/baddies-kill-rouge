'use strict';
/* Tous les sons de la boutique passent ici : bruitages courts, ambiance, poste de radio.
   Rien ne se charge avant un premier geste, et le silence choisi est retenu d'une visite à l'autre. */
const sonBK=(()=>{
 let ctx,muet=false,general,salle,chargement=null,ambiance=null,dedans=false;
 try{muet=localStorage.getItem('bk-silence')==='1'}catch{}
 const tampons=new Map(),boutons=new Set(),dernier=new Map();
 // Volume de chaque son dans le mixage. Les prises sont toutes normalisées à la même crête.
 const NIVEAU={ambiance:.085,rideau:.34,chute:.42,cran:.12,carillon:.13,cintre:.16,tissu:.15,carton:.20,paquet:.22,canette:.26,chips:.24,scratch:.20,bus:.17,flash:.20,chat:.17,bip:.05,clic:.035};
 const dispo=()=>!!window.AudioContext&&!document.hidden;
 function demarrer(){
  if(!window.AudioContext)return null;
  // Avant un vrai geste, le navigateur refuserait : on attend le suivant.
  if(!ctx&&navigator.userActivation&&!navigator.userActivation.hasBeenActive)return null;
  if(!ctx)try{
   ctx=new AudioContext({latencyHint:'interactive'});general=ctx.createGain();general.gain.value=muet?0:1;
   const limite=ctx.createDynamicsCompressor();limite.threshold.value=-9;limite.ratio.value=6;limite.attack.value=.004;limite.release.value=.18;
   general.connect(limite).connect(ctx.destination);
   // Petite réverbération de carrelage pour la pièce, fabriquée sur place.
   const n=Math.round(ctx.sampleRate*.42),b=ctx.createBuffer(2,n,ctx.sampleRate);let g=91;for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++){g=(Math.imul(g,1664525)+1013904223)>>>0;d[i]=(g/2147483648-1)*Math.exp(-i/n*7.5)*(i<n*.02?i/(n*.02):1)}}
   salle=ctx.createConvolver();salle.buffer=b;const s=ctx.createGain();s.gain.value=.16;salle.connect(s).connect(general)
  }catch{
   // Sortie audio refusée par l'appareil : la visite continue en silence.
   ctx?.close?.().catch(()=>{});ctx=null;return null
  }
  // Jamais de reprise dans un onglet masqué : le retour à l'écran s'en charge.
  if(ctx.state==='suspended'&&!document.hidden)ctx.resume().catch(()=>{});
  return ctx
 }
 function charger(){
  if(!demarrer())return Promise.resolve();
  return chargement??=(window.BKsons?Promise.resolve():script('visite/sons')).then(()=>Promise.all(Object.entries(window.BKsons).map(async([k,u])=>{
   const t=atob(u.slice(u.indexOf(',')+1)),o=new Uint8Array(t.length);for(let i=0;i<t.length;i++)o[i]=t.charCodeAt(i);
   tampons.set(k,await ctx.decodeAudioData(o.buffer))}))).then(()=>{if(dedans)lancerAmbiance()}).catch(()=>{chargement=null})
 }
 // Petit clic de caisse, synthétisé : trop court pour mériter un fichier.
 function clic(t,v){const o=ctx.createOscillator(),g=ctx.createGain();o.type='square';o.frequency.value=1850;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+.045);o.connect(g).connect(general);o.start(t);o.stop(t+.05)}
 function jouer(nom,{volume=1,vitesse=1,pan=0,delai=0,mini=60}={}){
  if(muet||!dispo()||!ctx||ctx.state==='closed')return null;
  const ici=performance.now();if(ici-(dernier.get(nom)||-1e9)<mini)return null;dernier.set(nom,ici);
  const t=ctx.currentTime+delai;if(nom==='clic'){clic(t,NIVEAU.clic*volume);return null}
  const b=tampons.get(nom);if(!b)return null;
  const s=ctx.createBufferSource(),g=ctx.createGain(),p=ctx.createStereoPanner?.();s.buffer=b;s.playbackRate.value=vitesse;g.gain.value=(NIVEAU[nom]??.2)*volume;
  s.connect(g);let fin=g;if(p){p.pan.value=Math.max(-1,Math.min(1,pan));g.connect(p);fin=p}fin.connect(general);fin.connect(salle);s.start(t);
  const note={arreter(d=.05){try{g.gain.setTargetAtTime(0,ctx.currentTime,d/3);s.stop(ctx.currentTime+d+.05)}catch{}}};
  s.onended=()=>{g.disconnect();p?.disconnect();note.fini?.()};return note
 }
 // Fond continu : deux lectures se relaient en fondu, on n'entend jamais la reprise.
 function lancerAmbiance(){
  const b=tampons.get('ambiance');if(!b||ambiance||!ctx)return;
  const g=ctx.createGain();g.gain.value=0;g.gain.setTargetAtTime(NIVEAU.ambiance,ctx.currentTime,.9);g.connect(general);
  const L=b.duration-1.6;let minuterie=0,arret=false;const voix=new Set();
  const relais=t=>{if(arret)return;const s=ctx.createBufferSource(),v=ctx.createGain();s.buffer=b;v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(1,t+1.4);v.gain.setValueAtTime(1,t+L);v.gain.linearRampToValueAtTime(0,t+L+1.4);s.connect(v).connect(g);s.start(t);s.stop(t+L+1.5);voix.add(s);s.onended=()=>voix.delete(s);
   minuterie=setTimeout(()=>relais(t+L),Math.max(200,(t+L-ctx.currentTime-1)*1000))};
  relais(ctx.currentTime+.05);
  ambiance={arreter(){arret=true;clearTimeout(minuterie);g.gain.setTargetAtTime(0,ctx.currentTime,.25);setTimeout(()=>{for(const s of voix)try{s.stop()}catch{}},1200);ambiance=null},volume(v){g.gain.setTargetAtTime(NIVEAU.ambiance*v,ctx.currentTime,.5)}}
 }
 function entree(oui){dedans=oui;if(oui){if(!muet)charger()?.then?.(()=>{});lancerAmbiance()}else{ambiance?.arreter();posteBK.arreter()}}
 function regler(v){
  muet=v;try{localStorage.setItem('bk-silence',muet?'1':'0')}catch{}
  if(!muet){charger();if(dedans)lancerAmbiance()}
  if(general)general.gain.setTargetAtTime(muet?0:1,ctx.currentTime,.03);
  for(const b of boutons)peindre(b);window.dispatchEvent(new Event('silence-bk'))
 }
 function peindre(b){
  const t=muet?'Activer le son':'Couper le son';b.title=t;b.setAttribute('aria-pressed',String(!muet));
  b.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3Z M16 '+(muet?'9l6 6m0-6-6 6':'9q3 3 0 6M19 6q6 6 0 12')+'"/></svg>'
 }
 function relier(b){boutons.add(b);peindre(b);b.addEventListener('click',e=>{e.stopPropagation();regler(!muet)});return b}
 // Le premier geste ouvre l'audio ; au survol de la bannière les sons sont déjà en route.
 for(const type of ['pointerup','click','keydown'])addEventListener(type,()=>{if(muet)return;if(dedans)charger();else if(ctx?.state==='suspended')ctx.resume().catch(()=>{})},{passive:true,capture:true});
 document.addEventListener('visibilitychange',()=>{if(!ctx)return;if(document.hidden)ctx.suspend().catch(()=>{});else if(!muet)ctx.resume().catch(()=>{})});
 // Déballage : chaque bruit est posé sur un moment du geste, dans les deux sens de lecture.
 const PARTITION={pack:[[.10,'paquet',{}],[.42,'carton',{volume:.5,vitesse:1.5}]],case:[[.045,'carton',{}],[.46,'tissu',{volume:.8}]],can:[[.085,'canette',{}],[.47,'tissu',{volume:.8}]]};
 const sequence=type=>(PARTITION[type]||[]).map(([s,n])=>[s,n]);
 function session(type,parent,signal){
  const notes=PARTITION[type]||[],actifs=new Set();
  const bouton=document.createElement('button');bouton.className='son-bk';bouton.type='button';bouton.setAttribute('aria-label','Son');relier(bouton);
  signal.addEventListener('abort',()=>{boutons.delete(bouton);stop()},{once:true});
  let precedent=0;const joues=new Set();
  function activer(){if(!muet&&!signal.aborted)charger()}
  function stop(){for(const v of actifs)v.arreter(.04);actifs.clear()}
  function suivre(t){
   const avant=precedent;precedent=t;if(t<.012)joues.clear();
   if(t<avant-.002||t>avant+.24){if(t>avant+.24)stop();return}
   if(muet||signal.aborted)return;
   notes.forEach(([seuil,nom,o],i)=>{if(!joues.has(i)&&avant<seuil&&t>=seuil){joues.add(i);const v=jouer(nom,o);if(v){actifs.add(v);v.fini=()=>actifs.delete(v)}}})
  }
  parent.append(bouton);return {activer,suivre,stop}
 }
 function film(v,type){
  const ctrl=new AbortController(),p=session(type,v.parentNode,ctrl.signal);let frame=0;
  function lire(){if(v.paused||ctrl.signal.aborted)return;if(v.duration&&!v.seeking)p.suivre(v.currentTime/v.duration);frame=requestAnimationFrame(lire)}
  v.addEventListener('playing',()=>{cancelAnimationFrame(frame);lire()});
  v.addEventListener('pause',()=>{cancelAnimationFrame(frame);p.stop()});
  v.addEventListener('seeked',()=>{if(v.duration)p.suivre(v.currentTime/v.duration)});
  v.addEventListener('loadstart',()=>p.suivre(0));
  v.addEventListener('emptied',()=>{if(!v.hasAttribute('src'))ctrl.abort()});
  v.addEventListener('error',()=>ctrl.abort());
  return p
 }
 // Le moteur 3D envoie ses bruits par événement : il n'a pas à connaître le mixeur.
 addEventListener('son-bk',e=>jouer(e.detail.nom,e.detail));
 addEventListener('oreille-bk',e=>posteBK.volume(e.detail));
 return {session,film,sequence,jouer,charger,entree,regler,relier,get muet(){return muet},get pret(){return tampons.size>0},get contexte(){return ctx},get sortie(){return general},demarrer}
})();
/* 97.1, la radio de celles qui ne dorment pas. Une boucle, trois interventions, un vieux haut-parleur. */
const posteBK=(()=>{
 let joue=false,noeuds=null,preparation=null,minuterie=0,n=0,essai=0;
 const preparer=()=>preparation??=(async()=>{
  if(!window.BKradioPistes)await script('visite/radio');const c=sonBK.demarrer(),r={};if(!c)throw Error('Audio indisponible');
  for(const [k,u] of Object.entries(window.BKradioPistes)){if(typeof u!=='string'){r[k]=u;continue}const t=atob(u.slice(u.indexOf(',')+1)),o=new Uint8Array(t.length);for(let i=0;i<t.length;i++)o[i]=t.charCodeAt(i);r[k]=await c.decodeAudioData(o.buffer)}
  return r
 })().catch(e=>{preparation=null;throw e});
 async function lancer(){
  // Allumée, éteinte, rallumée pendant le téléchargement : seul le dernier appui compte.
  if(joue)return;const moi=++essai;joue=true;window.BKradio={playing:true};window.dispatchEvent(new Event('radio-bk'));
  try{
   const P=await preparer(),c=sonBK.contexte;if(!joue||moi!==essai)return;
   const g=c.createGain(),hp=c.createBiquadFilter(),lp=c.createBiquadFilter(),pic=c.createBiquadFilter(),mus=c.createGain();
   // Haut-parleur de table : peu de grave, une bosse nasale, pas d'aigu.
   hp.type='highpass';hp.frequency.value=190;lp.type='lowpass';lp.frequency.value=4300;pic.type='peaking';pic.frequency.value=1250;pic.Q.value=.8;pic.gain.value=4.5;
   g.gain.value=0;g.gain.setTargetAtTime(.20,c.currentTime,.25);mus.connect(hp);hp.connect(pic).connect(lp).connect(g).connect(sonBK.sortie);
   const s=c.createBufferSource();s.buffer=P.boucle;s.loop=true;s.loopStart=P.debut;s.loopEnd=P.debut+P.duree;s.connect(mus);s.start(0,P.debut);noeuds={g,s,mus,hp};
   const parler=()=>{if(!noeuds)return;const v=c.createBufferSource(),b=P['voix'+(n++%3+1)];if(b){const gv=c.createGain();gv.gain.value=1.75;v.buffer=b;v.connect(gv).connect(hp);const t=c.currentTime;mus.gain.setTargetAtTime(.34,t,.18);mus.gain.setTargetAtTime(1,t+b.duration,.5);v.start(t+.25)}minuterie=setTimeout(parler,(b?.duration||6)*1000+19000)};
   minuterie=setTimeout(parler,1400)
  }catch{if(moi===essai){joue=false;window.BKradio={playing:false};window.dispatchEvent(new Event('radio-bk'))}}
 }
 function arreter(){if(!joue)return;joue=false;essai++;window.BKradio={playing:false};clearTimeout(minuterie);window.dispatchEvent(new Event('radio-bk'));if(noeuds){const {g,s}=noeuds,c=sonBK.contexte;g.gain.setTargetAtTime(0,c.currentTime,.08);setTimeout(()=>{try{s.stop()}catch{}},600);noeuds=null}}
 return {basculer(){joue?arreter():lancer();return joue},arreter,volume(v){if(noeuds)noeuds.g.gain.setTargetAtTime(.20*v,sonBK.contexte.currentTime,.3)},get joue(){return joue}}
})();
if(typeof module!=='undefined')module.exports=sonBK;
