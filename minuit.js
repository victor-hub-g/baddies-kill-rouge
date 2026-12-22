'use strict';
// Objets de la visite. La photo et le sticker sont créés sur place, sans envoi.
function exporter(surface,nom){
 const lien=document.createElement('a');
 lien.download=nom+'.png';lien.href=surface.toDataURL('image/png');lien.click()
}
let enSurveillance=false,horloge,retour04;
const ecran04=$('#surveillance');
const changerCamera=$('#changer-camera');
let numeroCamera=4;
function choisirCamera(numero){
 numeroCamera=numero;
 visit.camera04(true,numero);
 changerCamera.querySelector('b').textContent='CAM 0'+numero;
 const nom=numero===4?'Passer à CAM 03 en hauteur':'Passer à CAM 04 sur le comptoir';
 changerCamera.title=nom;changerCamera.setAttribute('aria-label',nom)
}
changerCamera.onclick=()=>choisirCamera(numeroCamera===4?3:4);
function date04(){
 return new Date().toLocaleTimeString('fr-CH',{timeZone:'Europe/Zurich',hour12:false})
}
function ouvrirCamera(){
 if(!visit?.camera04||enSurveillance)return;
 retour04=panel.open?$('#soon'):document.activeElement;
 if(panel.open)closePanel();
 enSurveillance=true;
 shop.inert=true;held.clear();shop.classList.add('cctv');
 choisirCamera(4);
 ecran04.hidden=false;
 const tick=()=>$('#surveillance time').textContent=date04();
 tick();horloge=setInterval(tick,1000);$('#sortir04').focus()
}
function fermerCamera(){
 if(!enSurveillance)return;
 enSurveillance=false;clearInterval(horloge);held.clear();
 ecran04.hidden=true;shop.classList.remove('cctv');shop.inert=false;
 visit.camera04(false);retour04?.focus?.({preventScroll:true})
}
$('#sortir04').onclick=fermerCamera;
addEventListener('keydown',e=>{
 if(!enSurveillance)return;
 if(e.key==='Escape'){e.preventDefault();fermerCamera()}
 else if(e.key==='Tab'){
  e.preventDefault();
  const boutons=[changerCamera,$('#sortir04'),$('#export04')];
  boutons[(boutons.indexOf(document.activeElement)+(e.shiftKey?2:1))%3].focus()
 }else if(moves.includes(e.key.toLowerCase()))e.preventDefault()
},true);
$('#export04').onclick=()=>{
 if(!enSurveillance)return;
 // Copie juste après le rendu, avant que le navigateur ne libère le tampon.
 visit.capturer(source=>{
  const c=document.createElement('canvas'),x=c.getContext('2d');
  c.width=1080;c.height=1920;
  x.filter='saturate(30%) contrast(115%)';
  x.drawImage(source,0,0,1080,1920);
  x.filter='none';x.fillStyle='#061d2440';x.fillRect(0,0,1080,1920);
  x.fillStyle='#07121944';for(let y=0;y<1920;y+=6)x.fillRect(0,y,1080,2);
  const grad=x.createLinearGradient(0,0,0,1920);
  for(const [t,col] of [[0,'#000b'],[.19,'#0000'],[.68,'#0000'],[1,'#000e']])grad.addColorStop(t,col);
  x.fillStyle=grad;x.fillRect(0,0,1080,1920);
  x.strokeStyle='#fff9';x.lineWidth=4;
  for(const u of [1,-1])for(const v of [1,-1]){
   x.save();x.translate(u===1?52:1028,v===1?52:1868);x.scale(u,v);
   x.beginPath();x.moveTo(0,92);x.lineTo(0,0);x.lineTo(92,0);x.stroke();x.restore()
  }
  x.fillStyle='#fc2b32';x.beginPath();x.arc(112,126,17,0,Math.PI*2);x.fill();
  x.fillStyle='#fff9ed';x.font='46px Code, monospace';x.fillText('CAM 0'+numeroCamera,156,142);
  x.textAlign='right';x.fillText(date04(),980,142);
  x.font='700 126px BK, sans-serif';x.fillText('BADDIES KILL',988,1730);
  x.font='34px Code, monospace';x.fillText('N I G H T   S H O P    /    0 1',980,1799);
  exporter(c,'BK-CAM0'+numeroCamera)
 })
};
// Les trois visuels de face de la collection, bord blanc de découpe compris.
// Un seul dessin par couleur, commun à la 3D, au paquet guidé et à l'enregistrement.
const tiragesBK={};
function stickerBK(couleur){
 return tiragesBK[couleur]??=(async()=>{
  if(!window.BKstickers)await script('visite/stickers');
  const image=new Image();image.src=window.BKstickers[couleur];await image.decode();
  const c=document.createElement('canvas');c.width=840;c.height=1440;
  const x=c.getContext('2d');
  x.beginPath();x.roundRect(0,0,840,1440,44);x.fillStyle='#fffdf8';x.fill();
  x.save();x.beginPath();x.roundRect(30,30,780,1380,22);x.clip();
  x.drawImage(image,30,30,780,1380);x.restore();
  return c
 })().catch(e=>{delete tiragesBK[couleur];throw e})
}
let bruit;
function froisser(){
 if(!window.AudioContext||document.hidden)return;
 try{
  bruit??=new AudioContext();
  if(bruit.state==='suspended')bruit.resume().catch(()=>{});
  const t=bruit.currentTime,son=bruit.createBufferSource(),gain=bruit.createGain();
  const buf=bruit.createBuffer(1,Math.floor(bruit.sampleRate*.16),bruit.sampleRate),samples=buf.getChannelData(0);
  let prev=0;
  for(let i=0;i<samples.length;i++){
   const k=i/samples.length;
   prev=.52*prev+.48*(Math.random()*2-1);
   samples[i]=prev*(Math.exp(-k*30)+.57*Math.exp(-Math.abs(k-.44)*16))
  }
  son.buffer=buf;gain.gain.value=.18;son.connect(gain);gain.connect(bruit.destination);son.start(t)
 }catch{}
}
function ouvrirPaquet(point){
 show('Baddies Kill &nbsp; / &nbsp; Stickers',`<h2 id="heading">Le paquet</h2>
  <button id="paquet" aria-label="Ouvrir le paquet de stickers" aria-expanded="false">
   <span class="serie">3 STICKERS</span>
   <span class="boite">
    <span class="fond"></span><span class="rabat"><img alt="" src="media/emballages/paquet-face.webp"></span>
    <span class="tirage"></span>
    <span class="etui"><img alt="" src="media/emballages/paquet-face.webp"></span>
   </span>
   <span class="patte" aria-hidden="true">↑</span>
  </button>
  <p id="geste" role="status">Glisse vers le haut ou touche le paquet.</p>
  <div class="couleurs-bk" role="group" aria-label="Sticker" hidden><button class="violet">violet</button><button class="rouge">rouge</button><button class="bleu">bleu</button></div>
  <div class="end"><button id="sauver" class="primary buy" hidden>Enregistrer le sticker</button>
   <button id="ouvrir" class="primary">Ouvrir le paquet</button></div>`);
 depuisRayon(point);
 const zone=$('#paquet'),save=$('#sauver'),action=$('#ouvrir'),guide=$('#geste');
 let debut=null,position=0,ouvert=false,son=false,pret=false,couleur='rouge';
 const couleurs=panel.querySelector('.couleurs-bk'),nomCouleur=()=>'Sticker '+couleur;
 function afficher(v){
  position=Math.min(1,Math.max(0,v));
  const rabat=Math.min(1,position/.4),sortie=Math.max(0,(position-.4)/.6);
  zone.classList.toggle('rabattu',rabat>.61);
  zone.style.setProperty('--pli',(-147*rabat)+'deg');
  zone.style.setProperty('--traction',(-109*sortie)+'%');
  zone.style.setProperty('--recul',(49*sortie)+'%');
  zone.style.setProperty('--angle',(-6+11*sortie)+'deg');
  zone.style.setProperty('--lueur',(-80+220*position)+'%');
  if(position>=.4&&!son){son=true;froisser()}
 }
 function finir(etat){
  debut=null;ouvert=etat;zone.classList.remove('glisse');
  zone.classList.toggle('ouvert',etat);afficher(etat?1:0);son=etat;
  zone.setAttribute('aria-expanded',String(etat));
  zone.setAttribute('aria-label',etat?'Ranger le sticker':'Ouvrir le paquet de stickers');
  save.hidden=!etat||!pret;couleurs.hidden=!etat;action.textContent=etat?'Ranger le sticker':'Ouvrir le paquet';
  action.className=etat?'secondary':'primary';
  guide.textContent=etat?nomCouleur():'Glisse vers le haut ou touche le paquet.'
 }
 function tirer(choix){
  couleur=choix;
  for(const b of couleurs.children)b.setAttribute('aria-pressed',String(b.className===choix));
  return stickerBK(choix).then(c=>{
   if(!zone.isConnected||couleur!==choix)return;
   zone.querySelector('.tirage').replaceChildren(c);pret=true;save.hidden=!ouvert;
   if(ouvert)guide.textContent=nomCouleur();
   save.onclick=()=>exporter(c,'Baddies-Kill-Sticker-'+choix)
  }).catch(()=>{guide.textContent='Sticker indisponible. Rouvre le paquet pour réessayer.';if(!pret)zone.disabled=action.disabled=true})
 }
 for(const b of couleurs.children)b.onclick=()=>tirer(b.className);
 tirer('rouge');
 zone.onpointerdown=e=>{
  if(debut||e.button!==0)return;
  zone.setPointerCapture(e.pointerId);debut={id:e.pointerId,y:e.clientY,d:0};
  if(!reduced.matches)zone.classList.add('glisse')
 };
 zone.onpointermove=e=>{
  if(debut?.id!==e.pointerId)return;
  debut.d=(debut.y-e.clientY)/Math.min(170,zone.clientHeight*.38);
  if(!reduced.matches)afficher(Number(ouvert)+debut.d)
 };
 zone.onpointerup=e=>{
  if(debut?.id!==e.pointerId)return;
  const d=debut.d;
  finir(Math.abs(d)<.055?!ouvert:ouvert?d>-.4:d>=.4)
 };
 zone.onlostpointercapture=zone.onpointercancel=e=>{if(debut?.id===e.pointerId)finir(ouvert)};
 zone.onclick=e=>{if(e.detail===0)finir(!ouvert)};
 action.onclick=()=>finir(!ouvert)
}
$('#pack-pin').onclick=e=>{
 const r=e.currentTarget.getBoundingClientRect();emballage('pack0',{x:r.x+r.width/2,y:r.y-14})
};


// Trois trouvailles de rayon. Aucune ligne de panier et aucune donnée envoyée.
function billetOr(){
 show('Genève',`<h2 id="heading">Le billet d’or</h2>
  <div id="dorure"><canvas width="840" height="1440" aria-label="Sticker doré Baddies Kill"></canvas></div>
  <p>Un sticker caché dans le chocolat suisse.</p>
  <div class="end"><button class="primary" id="garder-or" disabled>Enregistrer le sticker</button>
  <button class="secondary" id="ranger-or">Retour aux rayons</button></div>`);
 const surface=$('#dorure canvas'),g=surface.getContext('2d'),save=$('#garder-or');
 $('#ranger-or').onclick=closePanel;
 stickerBK('rouge').then(source=>{
  if(!surface.isConnected)return;
  g.drawImage(source,0,0);
  const a=g.getImageData(0,0,840,1440),d=a.data;
  for(let i=0;i<d.length;i+=4){
   const x=(i/4)%840,y=Math.floor(i/3360);
   const v=d[i]*.66+d[i+1]*.23+d[i+2]*.11;
   const onde=Math.cos((x*.97+y*.63)/106);
   const feuille=(.79+.18*onde+.03*Math.sin(x*114+y*71))*(v/255);
   d[i]=12+feuille*295;d[i+1]=10+feuille*236;d[i+2]=7+feuille*(120+onde*42)
  }
  g.putImageData(a,0,0);
  save.disabled=false;save.onclick=()=>exporter(surface,'Baddies-Kill-Geneve-Or')
 }).catch(()=>{save.textContent='Sticker indisponible'})
}
function minuitGeneve(){
 show('Genève &nbsp; / &nbsp; 00 h 00',`<h2 id="heading">La sortie du kiosque</h2>
  <video class="screen" loop controls playsinline muted src="media/films/minuit.mp4"></video>
  <div class="end"><button class="primary" id="ranger-montre">Retour aux rayons</button></div>`);
 $('#ranger-montre').onclick=closePanel;
 const film=panel.querySelector('video');film.muted=true;
 if(!reduced.matches)film.play().catch(()=>{})
}
// Le sachet de chips d'Abi. Un objet de décor : on le retourne, on le croque, il n'est pas en vente.
function sachetChips(point){
 show('Rayon salé',`<h2 id="heading">Chips Baddies Kill</h2>
  <button id="sachet" aria-label="Croquer une chips"><span class="tour-chips"><img alt="Sachet de chips Baddies Kill, face" src="media/emballages/chips-face.webp"><img alt="Composition et effets secondaires" src="media/emballages/chips-dos.webp"></span></button>
  <p id="croque" role="status">Touche le sachet pour en croquer une.</p>
  <div class="end"><button class="primary" id="tourner-chips">Lire la composition</button><button class="secondary" id="ranger-chips">Retour aux rayons</button></div>`);
 depuisRayon(point);
 const zone=$('#sachet'),texte=$('#croque'),tourner=$('#tourner-chips');
 const effets=['Confiance excessive : +10 %.','Paroles non filtrées : c’est parti.','Absence de remords confirmée.','Risque d’addiction : élevé. Encore une ?','Le sachet est vide. Fais comme si de rien n’était.'];
 let n=0,dos=false;
 zone.onclick=()=>{
  texte.textContent=effets[n];n=(n+1)%effets.length;
  froisser();
  if(reduced.matches)return;
  zone.firstElementChild.animate([{rotate:'0deg'},{rotate:'-3deg',scale:'.97'},{rotate:'2.4deg',scale:'1.02'},{rotate:'0deg'}],{duration:330,easing:'ease-out'});
  for(let i=0;i<9;i++){
   const c=document.createElement('i'),a=Math.PI*(1.12+.76*Math.random()),d=90+110*Math.random();
   zone.append(c);
   c.animate([{transform:'translate(-50%,-50%) scale(.4)',opacity:1},
    {transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px) rotate(${200*Math.random()}deg)`,opacity:1,offset:.45},
    {transform:`translate(${Math.cos(a)*d*1.5}px,${Math.sin(a)*d+260}px) rotate(${500*Math.random()}deg)`,opacity:0}],
    {duration:900+300*Math.random(),easing:'cubic-bezier(.2,.6,.5,1)'}).onfinish=()=>c.remove()
  }
 };
 tourner.onclick=()=>{dos=!dos;zone.classList.toggle('dos',dos);tourner.textContent=dos?'Voir la face':'Lire la composition'};
 $('#ranger-chips').onclick=closePanel
}
