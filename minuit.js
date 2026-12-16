'use strict';
// Objets de la visite. La photo et le sticker sont créés sur place, sans envoi.
function exporter(surface,nom){
 const lien=document.createElement('a');
 lien.download=nom+'.png';lien.href=surface.toDataURL('image/png');lien.click()
}
let enSurveillance=false,horloge,retour04;
const ecran04=$('#surveillance');
function date04(){
 return new Date().toLocaleTimeString('fr-FR',{hour12:false})
}
function ouvrirCamera(){
 if(!visit?.camera04||enSurveillance)return;
 retour04=panel.open?$('#soon'):document.activeElement;
 if(panel.open)closePanel();
 enSurveillance=true;
 shop.inert=true;held.clear();shop.classList.add('cctv');
 visit.camera04(true);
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
  e.preventDefault();(document.activeElement===$('#sortir04')?$('#export04'):$('#sortir04')).focus()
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
  x.fillStyle='#fff9ed';x.font='46px Code, monospace';x.fillText('CAM 04',156,142);
  x.textAlign='right';x.fillText(date04(),980,142);
  x.font='italic 700 126px BK, sans-serif';x.fillText('BADDIES KILL',988,1730);
  x.font='34px Code, monospace';x.fillText('N I G H T   S H O P    /    0 1',980,1799);
  exporter(c,'BK-CAM04')
 })
};
// L'imprimé provient des deux masques de la collection déjà inclus dans le magasin.
async function imprimer(){
 if(!window.BKdata)await script('visite/donnees');
 const [portrait,lettres]=await Promise.all(['portrait','lettres'].map(async nom=>{
  const image=new Image();image.src=window.BKdata[nom+'.webp'];await image.decode();return image
 }));
 const c=document.createElement('canvas');c.width=840;c.height=1160;
 const x=c.getContext('2d'),creme='#faf3e6',noir='#121011';
 x.beginPath();x.roundRect(16,16,808,1128,43);x.fillStyle=creme;x.fill();
 x.fillStyle=noir;x.fillRect(48,48,744,1064);
 x.fillStyle='#ed1c29';x.fillRect(68,68,704,670);
 x.save();x.beginPath();x.rect(68,68,704,670);x.clip();
 x.drawImage(portrait,71,77,698,811);x.restore();
 x.fillStyle=creme;x.fillRect(68,756,704,336);
 const masque=document.createElement('canvas');masque.width=640;masque.height=294;
 const m=masque.getContext('2d');m.drawImage(lettres,0,0,640,294);
 m.globalCompositeOperation='source-in';m.fillStyle=noir;m.fillRect(0,0,640,294);
 x.drawImage(masque,100,777);
 x.fillStyle=creme;x.beginPath();x.moveTo(708,68);x.lineTo(772,68);x.lineTo(772,132);x.fill();
 return c
}
let carte,bruit;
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
 show('Boutique Rouge &nbsp; / &nbsp; Série 01',`<h2 id="heading">Le paquet</h2>
  <button id="paquet" aria-label="Ouvrir le paquet de stickers" aria-expanded="false">
   <span class="serie">BK—01 &nbsp; / &nbsp; STICKER</span>
   <span class="boite">
    <span class="fond"></span><span class="rabat"><span>★ &nbsp; ROUGE &nbsp; ★</span></span>
    <span class="tirage"></span>
    <span class="etui"><strong>BADDIES<br>KILL<span>★</span></strong>
    <i></i><small>01 &nbsp; / &nbsp; ROUGE</small></span>
   </span>
   <span class="patte" aria-hidden="true">↑</span>
  </button>
  <p id="geste" role="status">Glisse vers le haut ou touche le paquet.</p>
  <div class="end"><button id="sauver" class="primary buy" hidden>Enregistrer le sticker</button>
   <button id="ouvrir" class="primary">Ouvrir le paquet</button></div>`);
 depuisRayon(point);
 const zone=$('#paquet'),save=$('#sauver'),action=$('#ouvrir'),guide=$('#geste');
 let debut=null,position=0,ouvert=false,son=false,pret=false;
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
  save.hidden=!etat||!pret;action.textContent=etat?'Ranger le sticker':'Ouvrir le paquet';
  action.className=etat?'secondary':'primary';
  guide.textContent=etat?'Sticker 01  /  Portrait':'Glisse vers le haut ou touche le paquet.'
 }
 (carte??=imprimer()).then(c=>{
  if(!zone.isConnected)return;
  zone.querySelector('.tirage').append(c);pret=true;save.hidden=!ouvert;
  save.onclick=()=>exporter(c,'Baddies-Kill-Sticker-01')
 }).catch(()=>{carte=null;guide.textContent='Imprimé indisponible. Rouvre le paquet pour réessayer.';zone.disabled=action.disabled=true});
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
 const r=e.currentTarget.getBoundingClientRect();ouvrirPaquet({x:r.x+r.width/2,y:r.y+r.height/2})
};
ouvrirBoutique()
