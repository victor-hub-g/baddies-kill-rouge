'use strict';
// L'animation et le formulaire partagent une seule progression. Aucun prix avant l'étape finale.
const priseUI=$('#prise');
let priseEnCours=null,sonPli=null;
{
 // Certains navigateurs livrent pointerup sans click après un touchcancel et une rotation.
 // Garder le clic natif prioritaire, y compris au clavier et avec un lecteur d'écran.
 let tactile=null,minuterie=0;
 document.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='touch'||!e.isPrimary)return;
  const b=e.target.closest('button:not(:disabled)');
  tactile=b?{b,id:e.pointerId,x:e.clientX,y:e.clientY}:null
 },true);
 document.addEventListener('pointercancel',()=>{tactile=null},true);
 document.addEventListener('pointerup',e=>{
  const t=tactile;if(!t||t.id!==e.pointerId)return;
  tactile=null;
  if(Math.hypot(e.clientX-t.x,e.clientY-t.y)>9)return;
  const cible=document.elementFromPoint(e.clientX,e.clientY);
  if(!t.b.contains(cible))return;
  clearTimeout(minuterie);
  minuterie=setTimeout(()=>{if(t.b.isConnected&&t.b.getClientRects().length&&!t.b.closest('[inert]')&&t.b.contains(document.elementFromPoint(t.x,t.y)))t.b.click()},160)
 },true);
 document.addEventListener('click',()=>clearTimeout(minuterie),true);
}
const gestes={
 mur:{titre:'Sur le portant',action:'Retourner',court:'Voir l’emballage',aide:'Glisse pour tourner',fleche:'↔',lieu:'Collection 01'},
 pack:{titre:'Le paquet',action:'Soulève le rabat',court:'Ouvrir le paquet',aide:'Tire vers le haut',fleche:'↑',lieu:'Comptoir'},
 case:{titre:'La cartouche',action:'Tire le tiroir',court:'Ouvrir la cartouche',aide:'Glisse vers la droite',fleche:'→',lieu:'Comptoir'},
 can:{titre:'La canette',action:'Lève la languette',court:'Ouvrir la canette',aide:'Tire vers le haut',fleche:'↑',lieu:'Cold Store'}
};
function clicMatiere(type){
 const a=sonPli;if(!a||a.state!=='running')return;
 const t=a.currentTime,metal=type==='can',d=metal?.32:.11;
 const source=a.createBufferSource(),tampon=a.createBuffer(1,Math.floor(a.sampleRate*d),a.sampleRate),samples=tampon.getChannelData(0);
 for(let i=0;i<samples.length;i++)samples[i]=(Math.random()*2-1)*Math.pow(1-i/samples.length,metal?2:4);
 const f=a.createBiquadFilter(),v=a.createGain();f.type='bandpass';f.frequency.value=metal?4300:type==='case'?850:1900;
 v.gain.value=.14;source.buffer=tampon;source.connect(f).connect(v).connect(a.destination);source.start();
 for(const freq of metal?[1370,2870]:[type==='case'?128:226]){
  const n=a.createOscillator(),gain=a.createGain();n.frequency.value=freq;
  gain.gain.setValueAtTime(metal?.022:.06,t);gain.gain.exponentialRampToValueAtTime(.0001,t+.083);
  n.connect(gain).connect(a.destination);n.start();n.stop(t+.09)
 }
}
function chocNeon(type){
 const a=sonPli;if(!a||a.state!=='running')return;
 for(const [f,d,v] of [[type==='case'?121:156,.22,.11],[type==='can'?1780:818,.115,.016]]){
  const n=a.createOscillator(),gain=a.createGain(),t=a.currentTime;
  n.frequency.value=f;n.frequency.exponentialRampToValueAtTime(f*.29,t+d);
  gain.gain.value=.0001;gain.gain.exponentialRampToValueAtTime(v,t+.006);
  gain.gain.exponentialRampToValueAtTime(.0001,t+d);n.connect(gain).connect(a.destination);n.start();n.stop(t+d+.01)
 }
}
function annulerPrise(){priseEnCours?.fin()}
function emballage(code,point,id){
 if(priseEnCours||enSurveillance)return;
 const mur=code.startsWith('mur:');
 const fiche=mur?{type:'mur',id:code.slice(4)}:emballages.get(code),p=pieces.get(id||fiche?.id);
 if(!fiche||id&&id!==fiche.id&&p?.emballage!==code)return help('Emballage incompatible');
 if(!p||!live)return help('Pièce indisponible');
 const {type}=fiche,def=gestes[type];
 if(!visit.prendre)return ancienEmballage(code,p.id,point);
 if(panel.open){closePanel();screens()}
 panel.replaceChildren();
 if(intro)endIntro();
 const vue=visit,avant=document.activeElement,ctrl=new AbortController(),opts={signal:ctrl.signal};
 let vol=0,geste=0,cible=0,angle=0,butAngle=0,etat='approche',drag=null,ouvert=false,stop=false,taille=null;
 let zone,refaire=true,trace=false,suivant=null,edition='rouge',inspecter=false,tilt=0;
 let chrono=0,depart=0,frappe=-1,charge=0,retard=false,rebond=0,passer=false,tiltInitial=0;
 const horizontal=type==='case',limiteGeste=horizontal?.27:.21;
 const son=()=>{try{sonPli??=new AudioContext();if(sonPli.state==='suspended')sonPli.resume().catch(()=>{})}catch{}};
 const boite=priseUI;
 boite.innerHTML=`<div id="prise-espace" tabindex="0" role="button" aria-label="${def.action}. ${def.aide} ou appuie sur Entrée">
   <div id="indication"><span>${def.fleche}</span> ${def.aide}</div>
  </div>
  <div id="prise-infos">
   <div class="bord-bk"><span>★ &nbsp; BADDIES KILL</span><small>GENÈVE &nbsp; / &nbsp; CH</small></div>
   <div class="papier-bk">
    <div class="trace-bk"><span>${def.lieu}</span><b id="edition">SÉRIE 01</b></div>
    <h2 id="titre-prise">${def.titre}</h2>
    <div id="prise-choix" aria-live="polite">
     <p>${p.nom}</p>
     <div id="barre-pli" aria-hidden="true"><i></i></div>
     <button id="deballer" disabled class="primary">${def.court} ${icon('next')}</button>
    </div>
    <div class="code-bk" aria-hidden="true"></div>
   </div>
  </div>
  <button id="ranger" aria-label="Ranger et revenir en boutique" class="pill">${icon('close')} <span>Ranger</span></button>`;
 const espace=$('#prise-espace'),choix=$('#prise-choix'),barre=$('#barre-pli i'),action=$('#deballer');
 function mesure(){zone=espace.getBoundingClientRect();refaire=true}
 function phase(e){etat=e;boite.dataset.etat=e}
 function fin(suite){
  if(stop)return;
  stop=true;ctrl.abort();
  try{vue.reposer()}finally{
   priseEnCours=null;held.clear();shop.inert=false;shop.classList.remove('en-main');
   boite.hidden=true;boite.replaceChildren();delete boite.dataset.etat;delete boite.dataset.uid;delete boite.dataset.serie;
   if(avant?.isConnected&&!avant.hidden)avant.focus({preventScroll:true})
  }
  if(suite)suite()
 }
 function ranger(){
  if(etat==='retour')return;
  if(etat==='approche'||reduced.matches){fin(suivant);return}
  drag=null;cible=tilt=butAngle=0;phase('retour');
  $('#prise-infos').inert=true;espace.focus({preventScroll:true})
 }
 function changer(code,couleur=edition){
  if(etat==='retour'||!code||drag)return;
  suivant=()=>emballage(code,{edition:mur||code.startsWith('can')?undefined:couleur},p.id);ranger()
 }
 function boutonEtui(code){
  const b=document.createElement('button');b.id='cartouche';b.className='voir-format';
  b.textContent=mur?'Prendre la cartouche':code.startsWith('pack')?'Passer au paquet':'Passer à la cartouche';
  b.onclick=()=>changer(code);choix.append(b)
 }
 function consulter(){
  ouvert=true;phase('mur');espace.setAttribute('aria-label','Faire tourner '+p.nom+' en glissant ou avec les flèches');
  $('#titre-prise').textContent=p.nom;
  $('#edition').textContent=p.couleur.toUpperCase();
  const code=emballageDe(p.id);
  choix.innerHTML='<button id="retourner" class="secondary">Retourner</button>';
  $('#retourner').onclick=()=>butAngle+=Math.PI;
  if(code){
   const b=document.createElement('button');b.className='primary';b.id='boite';
   b.textContent=code.startsWith('can')?'Prendre la canette':'Prendre le paquet';
   b.onclick=()=>changer(code);choix.append(b);
   if(code.startsWith('pack'))boutonEtui(code.replace('pack','case'))
  }
  mesure()
 }
 function montrer(){
  ouvert=true;phase('piece');espace.setAttribute('aria-label','Faire tourner '+p.nom+' en glissant ou avec les flèches');
  $('#indication').innerHTML='↔ &nbsp; Glisse pour tourner';
  $('#titre-prise').textContent=p.nom;
  choix.innerHTML=`<div class="ligne-prix"><span>${p.couleur}</span><strong class="price">${tarif(p)}</strong></div>
  <div class="sizes" role="group" aria-label="Taille">${p.tailles.map(t=>`<button aria-pressed="false">${t}</button>`).join('')}</div>
  <button id="ajout-prise" disabled class="primary">Choisir une taille</button>
  <div class="detail-prise"><button id="retourner">Retourner</button><button id="rejouer">Replier</button></div>`;
  const ajouter=$('#ajout-prise');
  if(!enVente(p))ajouter.textContent=statuts[p.statut];
  for(const b of choix.querySelectorAll('.sizes button')){
   b.disabled=!enVente(p);
   b.onclick=()=>{
    taille=b.textContent;
    choix.querySelectorAll('.sizes button').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
    ajouter.disabled=false;ajouter.innerHTML=icon('bag')+' Ajouter au panier'
   }
  }
  ajouter.onclick=()=>{if(etat==='piece'&&taille){const ok=add(p.id,taille);fin(()=>cart(ok?'':limite))}};
  $('#retourner').onclick=()=>butAngle+=Math.PI;
  $('#rejouer').onclick=()=>{
   drag=null;ouvert=false;cible=0;tilt=0;butAngle=0;phase('repli');
   choix.replaceChildren();$('#titre-prise').textContent=def.titre;
   $('#indication').innerHTML=`<span>${def.fleche}</span> ${def.aide}`
  };
  if(document.activeElement===document.body)espace.focus({preventScroll:true});
  mesure()
 }
 const debut=choix.firstElementChild,rail=barre.parentElement;
 function armer(){
  phase('pret');trace=false;action.disabled=false;
  espace.setAttribute('aria-label',def.action+'. '+def.aide+' ou appuie sur Entrée');
  choix.replaceChildren(debut,rail,action);taille=null;
  inspecter=false;tilt=0;
  if(type!=='can'){
   const outils=document.createElement('div');outils.className='edition-actions';
   const couleur=fiche.limitee;
   outils.innerHTML=`<button id="examiner" aria-pressed="false">Inspecter 360°</button><button id="variante" class="${edition==='rouge'?couleur:'rouge'}">${edition==='rouge'?'Éd. limitée':'Série rouge'}</button>`;
   choix.append(outils);
   $('#variante').onclick=()=>changer(code,edition==='rouge'?couleur:'rouge');
   $('#examiner').onclick=()=>{
    inspecter=!inspecter;butAngle=inspecter?Math.PI*.61:0;tilt=0;refaire=true;
    $('#examiner').setAttribute('aria-pressed',String(inspecter));
    $('#examiner').textContent=inspecter?'Vue de face':'Inspecter 360°';
    $('#indication').textContent=inspecter?'Glisse pour tourner':def.fleche+'  '+def.aide;
    espace.setAttribute('aria-label',inspecter?'Tourner sur les deux axes':def.action)
   };
   if(p.id===fiche.id)boutonEtui(code.replace(type,horizontal?'pack':'case'))
  }
  if(!boite.contains(document.activeElement))espace.focus({preventScroll:true});
  mesure()
 }
 function ouvrir(){
  if(etat!=='pret'||drag)return;
  inspecter=false;butAngle=0;tiltInitial=tilt;passer=false;
  chrono=0;depart=Math.min(geste,.52);frappe=-1;charge=0;retard=false;
  son();cible=1;phase('ouverture');
  for(const bouton of choix.querySelectorAll('button'))bouton.disabled=true
 }
 function avancement(t){
  const precedent=geste;
  geste=Math.max(0,Math.min(1,t));
  if(!trace&&geste>=.127&&precedent<.127){trace=true;clicMatiere(type)}
  if(geste<.06)trace=false;
  barre.style.transform='scaleX('+geste+')';refaire=true
 }
 action.onclick=ouvrir;
 $('#ranger').onclick=ranger;
 espace.onpointerdown=e=>{
  if(e.button===0&&etat==='ouverture'&&retard){passer=true;return}
  if(e.button!==0||drag||!['pret','piece','mur'].includes(etat))return;
  son();espace.setPointerCapture(e.pointerId);
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,g:geste,a:angle,tilt,bouge:false};
  if(ouvert||inspecter)butAngle=angle
 };
 espace.onpointermove=e=>{
  if(e.pointerId!==drag?.id)return;
  const dx=e.clientX-drag.x,dy=drag.y-e.clientY;
  if(!drag.bouge&&Math.hypot(dx,dy)<5)return;
  drag.bouge=true;
  if(ouvert||inspecter){
   angle=butAngle=drag.a+dx*6.28/zone.width;
   const max=inspecter?1.69:.38;tilt=Math.min(max,Math.max(-max,drag.tilt+dy*3.8/zone.height));refaire=true;return
  }
  const d=horizontal?dx:dy;
  avancement(Math.min(.52,drag.g+.52*d/Math.max(76,Math.min(236,(horizontal?zone.width:zone.height)*.36))));
  cible=geste
 };
 function relacher(e,annule){
  if(e.pointerId!==drag?.id)return;
  const clic=!drag.bouge;drag=null;
  if(ouvert||inspecter){if(clic&&!annule)butAngle+=Math.PI;return}
  if(!annule&&(clic||geste>=limiteGeste))ouvrir();else cible=0
 }
 espace.onpointerup=e=>relacher(e,false);
 espace.onpointercancel=espace.onlostpointercapture=e=>relacher(e,true);
 espace.onclick=e=>{if(etat!=='retour'&&e.detail===0)ouvert?butAngle+=Math.PI:ouvrir()};
 addEventListener('keydown',e=>{
  if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();ranger();return}
  if(e.key==='Tab'){
   const elems=[espace,...boite.querySelectorAll('button:not(:disabled):not([inert] *)')];
   const k=elems.indexOf(document.activeElement);
   e.preventDefault();elems[(k+(e.shiftKey?-1:1)+elems.length)%elems.length]?.focus();return
  }
  if(etat==='ouverture'&&retard&&['Enter',' '].includes(e.key)&&!e.repeat){passer=true;e.preventDefault();return}
  if(e.target!==espace||etat==='retour')return;
  if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!e.repeat)ouvert?butAngle+=Math.PI:ouvrir()}
  if(e.key.startsWith('Arrow')){
   e.preventDefault();
   if((ouvert||inspecter)&&['ArrowLeft','ArrowRight'].includes(e.key))butAngle+=e.key==='ArrowLeft'?-.34:.34;
   else if(inspecter){tilt=e.key==='ArrowUp'?1.26:-1.45;refaire=true}
   else if(!ouvert&&e.key===(horizontal?'ArrowRight':'ArrowUp'))ouvrir()
  }
 },{...opts,capture:true});
 addEventListener('resize',mesure,opts);
 addEventListener('blur',()=>{if(drag){drag=null;if(!ouvert)cible=0}},opts);
 const animation={
  fin,absent(){if(stop)return;fin();help('Approche-toi du rayon pour prendre cet article.')},
  pret(uid,style){
   if(stop)return;
   boite.dataset.uid=uid;
   edition=style;
   boite.dataset.serie=style;
   $('#edition').textContent=style==='bleu'||style==='violet'?'LIMITÉE / '+(style==='bleu'?'AZUR':'VIOLET'):'BK  /  '+style.toUpperCase();
   phase('prise');mesure()
  },
  update(dt){
   if(stop)return null;
   const calme=reduced.matches;
   let change=false;
   if(etat==='prise'){
    vol=calme?1:Math.min(1,vol+dt/.48);change=true;
    if(vol>=1)mur?consulter():armer()
   }
   // Le ticket peut déjà servir pendant que les derniers éclats retombent.
   const finEclat=etat==='piece'&&frappe>=0&&frappe<1;
   if((etat==='ouverture'||finEclat)&&!calme){
    // Retenue, détente, arrêt sur impact puis dépliage et retour élastique.
    const limitee=edition==='bleu'||edition==='violet';
    const choc=limitee?.413:.305,finPause=choc+(limitee?.11:.087);
    const fin=finPause+.396;
    chrono=passer?2:chrono+Math.min(dt,.045);
    const t=chrono,rampe=(a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)));
    if(!finEclat)tilt=tiltInitial*(1-rampe(0,.22));
    charge=rampe(0,choc-.055)**1.35*(1-rampe(choc-.055,choc));
    const a=rampe(0,choc-.055),b=rampe(choc-.055,choc);
    if(finEclat)geste=1;
    else if(t<choc)avancement(depart+(Math.max(depart,.221)-depart)*a+(.55-Math.max(depart,.221))*b*b);
    else if(t<finPause)avancement(.55);
    else avancement(.55+.45*(1-(1-rampe(finPause,fin))**2));
    if(t>=choc&&!retard){
     retard=true;chocNeon(type);
     boite.querySelector('#prise-infos').animate([{transform:'translateY(0)'},{transform:'translateY(5px) rotate(.65deg)',offset:.23},{transform:'translateY(0)'}],{duration:280})
    }
    const age=t-finPause;
    frappe=t<choc?-1:t<finPause?.068:Math.min(1,.068+age/.645);
    const q=rampe(fin-.19,fin+.25);
    rebond=Math.sin(q*Math.PI*2.15)*Math.sin(q*Math.PI)*(1.08-.8*q);
    if(finEclat&&frappe===1){frappe=-1;rebond=0}
    change=true
   }else if(!drag&&geste!==cible){
    const vitesse=cible?1/.75:1/.32;
    const t=calme?cible:geste+Math.sign(cible-geste)*Math.min(Math.abs(cible-geste),vitesse*dt);
    avancement(t);change=true
   }
   if((etat!=='ouverture'&&!finEclat)||calme){frappe=-1;charge=rebond=0;if(calme&&etat==='ouverture')tilt=0}
   if(angle!==butAngle){
    angle=calme||Math.abs(angle-butAngle)<.003?butAngle:angle+(butAngle-angle)*(1-Math.exp(-dt*12));change=true
   }
   if(etat==='retour'&&!geste){
    vol=calme?0:Math.max(0,vol-dt/.36);change=true;
    if(!vol){fin(suivant);return null}
   }else if(etat==='ouverture'&&geste>=.975&&(calme||retard)){
    avancement(1);montrer();change=true
   }
   else if(etat==='repli'&&!geste){armer();change=true}
   change=change||refaire;refaire=false;
   return {vol,geste,angle,tilt,zone,change,frappe,charge,rebond}
  }
 };
 priseEnCours=animation;held.clear();shop.inert=true;shop.classList.add('en-main');
 boite.hidden=false;phase('approche');mesure();espace.focus({preventScroll:true});
 if(!vue.prendre(code,point,animation))fin()
}
