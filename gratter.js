'use strict';
// La carte à gratter d'Abi. En boutique, c'est pour jouer : la vraie est en papier, glissée dans la cartouche.
// Le mot est tracé sur la photo de sa carte, dans ses mesures (1080 × 1700). La couleur découverte est celle du poster.
const motCarte='M218 1284.5H254C284 1284.5 298 1296 298 1316 298 1332 292 1341 280 1345 289 1349 293 1358 293 1371 293 1397 275 1411 243 1411H196ZM249 1315H254C261 1315 264 1319 263 1325 262 1331 257 1333 251 1333H245ZM241 1361H248C255 1361 257.5 1366 256.5 1372 255 1379 249 1381 242 1381H236.5Z'+
 'M348.5 1285.5H395.5L402 1412H365L364 1393.5H339.5L333 1412H296ZM364.5 1325.5V1364.5H351Z'+
 [-115,0].map(x=>`M${553+x} 1286.5H${592+x}C${625+x} 1286.5 ${642+x} 1305 ${642+x} 1337 ${642+x} 1376 ${625+x} 1413 ${582+x} 1413H${531+x}ZM${587+x} 1320H${592+x}C${600+x} 1320 ${603+x} 1328 ${603+x} 1342 ${603+x} 1366 ${594+x} 1381 ${579+x} 1381H${574.5+x}Z`).join('')+
 'M668.7 1288H707.5L684.5 1413.7H647ZM730 1288H798L792.5 1321H762L758.7 1335.5H787L782 1365.7H752.5L750.5 1381.7H783L778 1414H708Z'+
 'M892.5 1297 871 1325C862 1320 853 1318 847 1321 843 1324 845 1329 851 1333 868 1344 879 1352 879 1371 879 1400 857 1419 829 1419 812 1419 798 1413 787 1404L809 1377.5C818 1382 828 1385 836 1382 843 1379 842 1372 836 1367 815 1352 805 1344 805 1328 805 1302 825 1284.5 852 1284.5 867 1284.5 880 1289 892.5 1297Z'+
 'M392.5 1443H432L425 1489.5 460 1443H505L456 1504 484 1570H440L420 1521 409 1570H370ZM512 1444H551L528 1570.5H489Z'+
 [0,85.5].map(x=>`M${574+x} 1444H${613+x}L${597.5+x} 1536H${631+x}L${625+x} 1571H${552+x}Z`).join('');
const encresCarte={violet:'#5f57a5',rouge:'#d11400',bleu:'#0079c8'},tirageCarte=['violet','rouge','bleu'];
let cartesGrattees=0;
function carteAGratter(point){
 const couleur=tirageCarte[cartesGrattees%3],Z={x:64,y:981.6,l:744,h:322.4};
 show('À gratter',`<h2 id="heading">Gratte, on sait jamais</h2>
  <div id="gratte" data-etat="attente">
   <div class="carte-bk"><div class="faces">
    <div class="recto"><canvas width="864" height="1360" role="img" aria-label="Carte à gratter Baddies Kill"></canvas><canvas class="pellicule" width="744" height="323" aria-hidden="true"></canvas></div>
    <img class="verso" alt="Dos de la carte. Composition Baddie : arrogante 80 %, dangereuse 60 %, charismatique 90 %, imprévisible 85 %, addictive 100 %.">
   </div></div>
   <img class="poster-bk" alt="" src="media/carte/poster-${couleur}.webp">
  </div>
  <p id="mot-carte" role="status">Frotte la bande grise.</p>
  <p class="regle-carte"><b>Ici, c’est pour jouer.</b> La vraie carte est en papier, dans la cartouche des t-shirts. C’est elle qui fait gagner un poster : envoie sa photo, grattée, à <a href="mailto:${commandeBK.email}?subject=${encodeURIComponent('Carte à gratter Baddies Kill')}">oSe</a>.</p>
  <div class="end"><button class="primary" id="gratter-tout" disabled>Gratter d’un coup</button><button class="secondary" id="tourner-carte" aria-pressed="false" disabled>Voir le dos</button></div>`);
 depuisRayon(point);
 const jeu=$('#gratte'),[fond,film]=jeu.querySelectorAll('canvas'),tout=$('#gratter-tout'),dos=$('#tourner-carte'),f=film.getContext('2d');
 // Une grille suffit pour savoir où le doigt est passé, sans relire les pixels.
 const C=24,R=10,vus=new Set();let dernier=null,fini=false,bruit=0;
 (async()=>{
  if(!window.BKcarteHD)await script('visite/carte-hd');
  const recto=new Image();recto.src=BKcarteHD.recto;await recto.decode();if(!fond.isConnected)return;
  jeu.querySelector('.verso').src=BKcarteHD.verso;
  const g=fond.getContext('2d');g.drawImage(recto,0,0);g.scale(.8,.8);g.fillStyle=encresCarte[couleur];g.fill(new Path2D(motCarte),'evenodd');
  const gris=f.createLinearGradient(0,0,744,430);[[0,'#96979e'],[.3,'#7f8087'],[.52,'#a9aab2'],[.74,'#85868d'],[1,'#9a9ba2']].forEach(([p,t])=>gris.addColorStop(p,t));f.fillStyle=gris;f.fillRect(0,0,744,323);
  for(let i=0;i<5200;i++){f.fillStyle=i%2?'#ffffff1c':'#0000001c';f.fillRect(Math.random()*744,Math.random()*323,2,2)}
  f.globalCompositeOperation='destination-out';f.fillStyle='#000';
  jeu.dataset.etat='pret';tout.disabled=dos.disabled=false
 })().catch(()=>{if(fond.isConnected){$('#mot-carte').textContent='La carte est coincée. Réessaie dans un instant.'}});
 // Une pièce arrache la pellicule par éclats : un trait net, des bords cassés.
 function eclat(x,y,angle,l){
  f.save();f.translate(x,y);f.rotate(angle);f.beginPath();
  const n=9;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,r=.72+.42*Math.random();f.lineTo(Math.cos(a)*l*.62*r,Math.sin(a)*l*r)}
  f.fill();f.restore()
 }
 function frotter(x,y,l=43){
  const de=dernier||{x:x-1,y},d=Math.hypot(x-de.x,y-de.y),angle=Math.atan2(y-de.y,x-de.x);
  for(let s=0;s<=d;s+=11){
   const k=d?s/d:1,X=de.x+(x-de.x)*k,Y=de.y+(y-de.y)*k;eclat(X,Y,angle,l);
   for(let i=0;i<C;i++)for(let j=0;j<R;j++)if(Math.hypot((i+.5)*744/C-X,(j+.5)*323/R-Y)<l*.86)vus.add(i+j*C)
  }
  dernier={x,y};const t=performance.now();
  if(t-bruit>120){bruit=t;sonBK.jouer('chips',{volume:.3,vitesse:1.55+.3*Math.random(),mini:90});poussiere(x,y)}
  if(vus.size>C*R*.62)gagner()
 }
 function poussiere(x,y){
  if(reduced.matches)return;
  for(let n=0;n<3;n++){
   const c=document.createElement('i');c.style.left=(Z.x+x)/8.64+'%';c.style.top=(Z.y+y)/13.6+'%';film.parentNode.append(c);
   c.animate([{transform:'translate(0,0)',opacity:1},{transform:`translate(${(Math.random()-.5)*60}px,${50+70*Math.random()}px) rotate(${400*Math.random()}deg)`,opacity:0}],{duration:520+260*Math.random(),easing:'cubic-bezier(.3,.1,.8,.6)'}).onfinish=()=>c.remove()
  }
 }
 function gagner(){
  if(fini)return;fini=true;dernier=null;cartesGrattees++;jeu.dataset.etat='decouvert';
  $('#mot-carte').innerHTML='<b style="color:'+encresCarte[couleur]+'">Poster '+couleur+'.</b> Dommage, celle-ci est fausse.';
  jeu.querySelector('.poster-bk').alt='Poster Baddies Kill '+couleur;sonBK.jouer('bip');
  tout.textContent='Une autre carte';jeu.scrollIntoView({block:'nearest',behavior:reduced.matches?'auto':'smooth'})
 }
 const lieu=e=>{const r=film.getBoundingClientRect();return [(e.clientX-r.left)/r.width*744,(e.clientY-r.top)/r.height*323]};
 film.onpointerdown=e=>{if(fini||jeu.dataset.etat!=='pret'||e.button)return;film.setPointerCapture(e.pointerId);dernier=null;frotter(...lieu(e))};
 film.onpointermove=e=>{if(!film.hasPointerCapture(e.pointerId)||fini)return;for(const q of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e]){if(fini)break;frotter(...lieu(q))}};
 film.onpointerup=film.onpointercancel=()=>{dernier=null};
 tout.onclick=()=>{
  if(fini)return carteAGratter();
  retourner(false);if(reduced.matches)return gagner();
  tout.disabled=true;let k=0;const pas=()=>{if(!film.isConnected)return;if(fini){tout.disabled=false;return}k+=.022;const y=30+k*265;frotter(372+330*Math.cos(k*Math.PI*7),y,54);if(k>=1)gagner();requestAnimationFrame(pas)};pas()
 };
 const retourner=v=>{jeu.classList.toggle('dos',v);dos.setAttribute('aria-pressed',v);dos.textContent=v?'Voir la face':'Voir le dos'};
 dos.onclick=()=>{retourner(!jeu.classList.contains('dos'));sonBK.jouer('carton',{volume:.5})}
}
