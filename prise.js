'use strict';
// L'animation et le formulaire partagent une seule progression. Aucun prix avant l'étape finale.
const priseUI=$('#prise');
let priseEnCours=null;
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
 mur:{titre:'Sur le portant',action:'Retourner',court:'Voir l’emballage',aide:'Glisse pour tourner',fleche:'↔',lieu:'Au mur'},
 pack:{titre:'Le paquet',contenu:'Trois stickers à l’intérieur',action:'Soulève le rabat',court:'Ouvrir le paquet',aide:'Tire vers le haut',fleche:'↑',lieu:'Comptoir'},
 case:{titre:'La cartouche',action:'Tire le tiroir',court:'Ouvrir la cartouche',aide:'Glisse vers la droite',fleche:'→',lieu:'Comptoir'},
 chips:{titre:'Chips Baddies Kill',contenu:'125 g, paraît-il',action:'Croquer',court:'Lire la composition',aide:'Glisse pour tourner',fleche:'↔',lieu:'La dalle'},
 can:{titre:'La canette',action:'Lève la languette',court:'Ouvrir la canette',aide:'Tire vers le haut',fleche:'↑',lieu:'Cold Store'}
};
function annulerPrise(){priseEnCours?.fin()}
function emballage(code,point,id){
 if(priseEnCours||enSurveillance)return;
 const mur=code.startsWith('mur:');
 const fiche=mur?{type:'mur',id:code.slice(4)}:emballages.get(code),tirage=fiche?.type==='pack',sac=fiche?.type==='chips';let p=tirage?stickersBK:sac?chipsBK:pieces.get(id||fiche?.id);
 if(!fiche||id&&id!==fiche.id&&p?.emballage!==code&&p?.variante!==fiche.id)return help('Emballage incompatible');
 if(!p||!live)return help('Pièce indisponible');
 const {type}=fiche,def=gestes[type];
 // Sans moteur, ou sans le fichier du sachet, la fiche à plat prend le relais.
 if(!visit.prendre||sac&&!window.BKchips)return ancienEmballage(code,p.id,point);
 if(panel.open){closePanel();screens()}
 panel.replaceChildren();
 if(intro)endIntro();
 const vue=visit,avant=document.activeElement,ctrl=new AbortController(),opts={signal:ctrl.signal};
 let vol=0,geste=0,cible=0,angle=0,butAngle=0,etat='approche',drag=null,ouvert=false,stop=false,taille=null,seul=false;
 let zone,refaire=true,suivant=null,devant=1,rangs=[-1,0,1],inspecter=false,tilt=0;
 let lecture=0,butLecture=0,concept=0,butConcept=0,secousse=0,lu=false,dosVu=0,bouchees=0;
 let chrono=0,depart=0,retard=false,passer=false,tiltInitial=0,sansBoite=0;
 const horizontal=type==='case',limiteGeste=horizontal?.27:.21;
 const boite=priseUI;
 boite.innerHTML=`<div id="prise-espace" tabindex="0" role="button" aria-label="${def.action}. ${def.aide} ou appuie sur Entrée">
   <div id="indication"><span>${def.fleche}</span> ${def.aide}</div>
  </div>
  <div id="prise-infos">
   <div class="bord-bk"><span>BADDIES KILL</span><small>GENÈVE &nbsp; / &nbsp; CH</small></div>
   <div class="papier-bk">
    <div class="trace-bk"><span>${def.lieu}</span><b id="edition">GENÈVE</b></div>
    <h2 id="titre-prise">${def.titre}</h2>
    <div id="prise-choix" aria-live="polite">
     <p>${def.contenu||p.nom+(type==='case'?', 3 stickers et une carte à gratter':'')}</p>
     <button id="deballer" disabled class="primary">${def.court} ${icon('next')}</button>
    </div>
    <div class="code-bk" aria-hidden="true"></div>
   </div>
  </div>
  <button id="ranger" aria-label="Ranger et revenir en boutique" class="pill">${icon('close')} <span>Ranger</span></button>`;
 portesBK.kiosque(p,boite);
 const piste=sonBK.session(type,boite,ctrl.signal),son=piste.activer;
 const espace=$('#prise-espace'),choix=$('#prise-choix'),action=$('#deballer');
 function mesure(){zone=espace.getBoundingClientRect();refaire=true}
 function phase(e){etat=e;boite.dataset.etat=e}
 function fin(suite){
  if(stop)return;
  stop=true;portesBK.fermer();ctrl.abort();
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
  drag=null;cible=tilt=butAngle=0;phase('retour');if(mur)sonBK.jouer('cintre',{volume:.8,vitesse:.93,delai:.22});
  $('#prise-infos').inert=true;espace.focus({preventScroll:true})
 }
 function changer(code){
  if(etat==='retour'||!code||drag)return;
  suivant=()=>emballage(code,null,p.id);ranger()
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
   b.textContent=code.startsWith('can')?'Prendre la canette':'Prendre la cartouche';
   b.onclick=()=>changer(code);choix.append(b)
  }
  mesure()
 }
 // Le sachet : on croque, on lit, et la composition finit par avouer.
 const dansLeSachet=['Confiance excessive : +10 %.','Paroles non filtrées. C’est parti.','Absence de remords confirmée.','Risque d’addiction : élevé. Encore une ?','Le sachet est vide. Il l’était déjà.'];
 const composition=[['Arrogante','80 %'],['Dangereuse','60 %'],['Charismatique','90 %'],['Imprévisible','85 %'],['Addictive','100 %'],['Total','415 %'],['Pommes de terre','0 %'],['Existence','0 %']];
 function deguster(){
  ouvert=true;phase('mur');espace.setAttribute('aria-label','Sachet de chips. Entrée pour en croquer une, flèches pour tourner');
  $('#titre-prise').textContent=p.nom;$('#edition').textContent='GOÛT CONCEPT';
  choix.innerHTML='<p id="croque" role="status">Touche le sachet pour en croquer une.</p><button id="lire" class="primary">Lire la composition</button><button id="croquer" class="secondary">En croquer une</button>';
  $('#lire').onclick=lireComposition;$('#croquer').onclick=croquer;mesure()
 }
 function croquer(){
  if(etat!=='mur')return;
  const t=$('#croque');if(t)t.textContent=dansLeSachet[bouchees++%dansLeSachet.length];
  sonBK.jouer('chips',{vitesse:.94+.12*Math.random()});if(reduced.matches)return;
  secousse=1;refaire=true;
  for(let i=0;i<10;i++){
   const c=document.createElement('i'),a=Math.PI*(1.12+.76*Math.random()),d=90+120*Math.random();c.className='miette';espace.append(c);
   c.animate([{transform:'translate(-50%,-50%) scale(.4)',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px) rotate(${200*Math.random()}deg)`,opacity:1,offset:.45},{transform:`translate(${Math.cos(a)*d*1.5}px,${Math.sin(a)*d+280}px) rotate(${520*Math.random()}deg)`,opacity:0}],{duration:900+300*Math.random(),easing:'cubic-bezier(.2,.6,.5,1)'}).onfinish=()=>c.remove()
  }
 }
 const attendre=ms=>new Promise(r=>setTimeout(r,reduced.matches?0:ms));
 async function lireComposition(){
  if(lu||etat!=='mur')return;lu=true;
  const tour=Math.PI*2;butAngle=Math.round((angle-Math.PI)/tour)*tour+Math.PI;tilt=0;butLecture=1;refaire=true;
  $('#edition').textContent='CONTRÔLE QUALITÉ';
  choix.innerHTML='<ul id="compo" aria-label="Composition vérifiée"></ul><div id="aveu" role="status"></div>';mesure();
  await attendre(620);
  for(const [i,[nom,part]] of composition.entries()){
   if(stop||etat!=='mur')return;
   const l=document.createElement('li');l.innerHTML='<span>'+nom+'</span><b>'+part+'</b>';if(i>4)l.className=i===5?'total':'suspect';$('#compo').append(l);sonBK.jouer('clic');
   await attendre(i<4?170:i===4?420:i===5?700:620)
  }
  if(stop||etat!=='mur')return;
  await attendre(260);if(stop||etat!=='mur')return;
  butLecture=0;butConcept=1;setTimeout(()=>{const t=secretsBK.noter('chips');if(t)help(t+'Les chips ont avoué.')},stop?0:200);sonBK.jouer('scratch');
  $('#aveu').innerHTML=aveuChips;
  const garder=document.createElement('button'),encore=document.createElement('button');garder.className='primary';garder.textContent='Promis, je dis rien';garder.onclick=ranger;encore.className='secondary';encore.textContent='En croquer une quand même';
  encore.onclick=()=>{butConcept=0;butAngle=Math.round(angle/tour)*tour;lu=false;dosVu=-1e9;deguster();croquer()};
  choix.append(garder,encore);mesure();
  await attendre(3400);if(!stop&&etat==='mur'){butConcept=.0;refaire=true}
 }
 function montrer(){
  ouvert=true;phase('piece');espace.setAttribute('aria-label','Faire tourner '+p.nom+' en glissant ou avec les flèches');
  $('#indication').innerHTML='↔ &nbsp; Glisse pour tourner';
  $('#titre-prise').textContent=p.nom;
  if(tirage){montrerStickers();return}
  choix.innerHTML=`<div class="ligne-prix"><span>${p.couleur}</span><strong class="price">${tarif(p)}</strong></div>
  ${versionsDe(p.id).length?'<div class="deux-choix">'+choixFormat(p.id,seul).replace(' avec 3 stickers','')+'<select class="format-achat" id="version-prise" aria-label="Côté imprimé">'+versionsDe(p.id).map(v=>'<option value="'+v.id+'" '+(v===p?'selected':'')+'>Imprimé '+v.version+'</option>').join('')+'</select></div>':choixFormat(p.id,seul)}
  <div class="sizes" role="group" aria-label="Taille">${p.tailles.map(t=>`<button aria-pressed="false">${t}</button>`).join('')}</div>
  <button id="ajout-prise" disabled class="primary">Choisir une taille</button>
  <div class="detail-prise"><button id="retourner">Retourner</button>${type==='case'?'<button id="voir-stickers">Stickers</button><button id="voir-carte">Carte</button>':''}<button id="rejouer">Replier</button></div>`;
  // Les photos portées montrent la version imprimée au dos.
  const porte=boite.querySelector('.portee-bk');if(porte)porte.hidden=!!p.variante;
  if($('#voir-stickers'))$('#voir-stickers').onclick=()=>{if(etat==='retour')return;suivant=()=>emballage('pack0');ranger()};
  if($('#voir-carte'))$('#voir-carte').onclick=()=>{if(etat==='retour')return;suivant=()=>carteAGratter();ranger()};
  if($('#version-prise'))$('#version-prise').onchange=e=>{
   // Demi-tour vers le côté imprimé de l'autre version. La taille et la formule choisies restent.
   const s=taille;p=pieces.get(e.target.value);angle-=Math.PI;taille=null;refaire=true;montrer();
   if(s)[...choix.querySelectorAll('.sizes button')].find(b=>b.textContent===s)?.click();$('#version-prise').focus({preventScroll:true})
  };
  const ajouter=$('#ajout-prise'),format=choix.querySelector('.format-achat:not(#version-prise)');
  if(format)format.onchange=()=>{seul=format.value==='seul';refaire=true};
  if(!enVente(p))ajouter.textContent=statuts[p.statut];
  for(const b of choix.querySelectorAll('.sizes button')){
   b.disabled=!enVente(p);
   b.onclick=()=>{
    taille=b.textContent;
    choix.querySelectorAll('.sizes button').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
    ajouter.disabled=false;ajouter.innerHTML=icon('bag')+' Ajouter au panier'
   }
  }
  ajouter.onclick=()=>{if(etat==='piece'&&taille){const ok=add(p.id,taille,1,seul);fin(()=>cart(ok?'':limite))}};
  $('#retourner').onclick=()=>butAngle+=Math.PI;
  $('#rejouer').onclick=replier;
  if(document.activeElement===document.body)espace.focus({preventScroll:true});
  mesure()
 }
 // Trois stickers. Le choix d'une couleur l'amène devant, l'image s'enregistre en PNG.
 const teintes=['violet','rouge','bleu'];
 function montrerStickers(){
  choix.innerHTML=`<div class="couleurs-bk" role="group" aria-label="Sticker">${teintes.map(t=>`<button class="${t}">${t}</button>`).join('')}</div>
  <button id="sauver-sticker" class="primary">Enregistrer le sticker</button>
  <div class="detail-prise"><button id="retourner">Retourner</button><button id="rejouer">Replier</button></div>`;
  const boutons=[...choix.querySelectorAll('.couleurs-bk button')];
  const choisir=i=>{devant=i;refaire=true;boutons.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)))};
  boutons.forEach((b,i)=>b.onclick=()=>choisir(i));choisir(devant);
  const sauver=$('#sauver-sticker');
  sauver.onclick=()=>{const teinte=teintes[devant];stickerBK(teinte).then(c=>exporter(c,'Baddies-Kill-Sticker-'+teinte))
   .catch(()=>{sauver.textContent='Sticker indisponible, réessayer'})};
  $('#retourner').onclick=()=>butAngle+=Math.PI;$('#rejouer').onclick=replier;
  if(document.activeElement===document.body)espace.focus({preventScroll:true});
  mesure()
 }
 function replier(){
   drag=null;ouvert=false;cible=0;tilt=0;butAngle=0;phase('repli');
   choix.replaceChildren();$('#titre-prise').textContent=def.titre;
   $('#indication').innerHTML=`<span>${def.fleche}</span> ${def.aide}`
 }
 const debut=choix.firstElementChild;
 function armer(){
  phase('pret');action.disabled=false;
  espace.setAttribute('aria-label',def.action+'. '+def.aide+' ou appuie sur Entrée');
  choix.replaceChildren(debut,action);taille=null;
  inspecter=false;tilt=0;
  if(type!=='can'){
   const outils=document.createElement('div');outils.className='edition-actions';
   outils.innerHTML='<button id="examiner" aria-pressed="false">Inspecter 360°</button>';
   choix.append(outils);
   $('#examiner').onclick=()=>{
    inspecter=!inspecter;butAngle=inspecter?Math.PI*.61:0;tilt=0;refaire=true;
    $('#examiner').setAttribute('aria-pressed',String(inspecter));
    $('#examiner').textContent=inspecter?'Vue de face':'Inspecter 360°';
    $('#indication').textContent=inspecter?'Glisse pour tourner':def.fleche+'  '+def.aide;
    espace.setAttribute('aria-label',inspecter?'Tourner sur les deux axes':def.action)
   };
  }
  if(!boite.contains(document.activeElement))espace.focus({preventScroll:true});
  mesure()
 }
 function ouvrir(){
  if(etat!=='pret'||drag)return;
  inspecter=false;butAngle=0;tiltInitial=tilt;passer=false;
  chrono=0;depart=Math.min(geste,.52);retard=false;
  son();cible=1;phase('ouverture');
  for(const bouton of choix.querySelectorAll('button'))bouton.disabled=true
 }
 function avancement(t){
  geste=Math.max(0,Math.min(1,t));
  piste.suivre(geste);
  refaire=true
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
  if(ouvert||inspecter){if(clic&&!annule){if(sac){if(!lu)croquer()}else butAngle+=Math.PI}return}
  if(!annule&&(clic||geste>=limiteGeste))ouvrir();else cible=0
 }
 espace.onpointerup=e=>relacher(e,false);
 espace.onpointercancel=espace.onlostpointercapture=e=>relacher(e,true);
 espace.onclick=e=>{if(etat!=='retour'&&e.detail===0)sac?croquer():ouvert?butAngle+=Math.PI:ouvrir()};
 addEventListener('keydown',e=>{
  if(portesBK.active())return;
  if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();ranger();return}
  if(e.key==='Tab'){
   const elems=[espace,...[...boite.querySelectorAll(':is(button,select):not(:disabled):not([inert] *)')].filter(b=>b.getClientRects().length)];
   const k=elems.indexOf(document.activeElement);
   e.preventDefault();elems[(k+(e.shiftKey?-1:1)+elems.length)%elems.length]?.focus();return
  }
  if(etat==='ouverture'&&retard&&['Enter',' '].includes(e.key)&&!e.repeat){passer=true;e.preventDefault();return}
  if(e.target!==espace||etat==='retour')return;
  if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!e.repeat)sac?croquer():ouvert?butAngle+=Math.PI:ouvrir()}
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
   boite.dataset.serie=style;
   $('#edition').textContent='BK  /  '+style.toUpperCase();
   phase('prise');mesure();
   if(mur)sonBK.jouer('cintre');else if(sac)sonBK.jouer('chips',{volume:.5,vitesse:.8});else sonBK.jouer('paquet',{volume:.5,vitesse:.8})
  },
  update(dt){
   if(stop)return null;
   const calme=reduced.matches;
   let change=false;
   if(etat==='prise'){
    vol=calme?1:Math.min(1,vol+dt/.48);change=true;
    if(vol>=1)mur?consulter():sac?deguster():armer()
   }
   if(etat==='ouverture'&&!calme){
    chrono+=Math.min(.056,dt);tilt=tiltInitial*(1-Math.min(1,chrono/.28));
    const t=passer?1:Math.min(1,depart+chrono/(type==='can'?2.78:2.65));
    avancement(t);retard=t>.43;change=true
   }else if(!drag&&geste!==cible){
    const vitesse=etat==='pret'?1/.32:1/.86;
    const t=calme?cible:geste+Math.sign(cible-geste)*Math.min(Math.abs(cible-geste),vitesse*dt);
    avancement(t);change=true
   }
   if(calme&&etat==='ouverture')tilt=0;
   if(angle!==butAngle){
    angle=calme||Math.abs(angle-butAngle)<.003?butAngle:angle+(butAngle-angle)*(1-Math.exp(-dt*12));change=true
   }
   if(etat==='retour'&&!geste){
    vol=calme?0:Math.max(0,vol-dt/.36);change=true;
    if(!vol){fin(suivant);return null}
   }else if(etat==='ouverture'&&geste>=.9999&&(calme||retard)){
    avancement(1);montrer();change=true
   }
   else if(etat==='repli'&&!geste){armer();change=true}
   const seulEnMain=seul&&etat==='piece'?1:0;
   if(sansBoite!==seulEnMain){
    sansBoite=calme?seulEnMain:sansBoite+Math.sign(seulEnMain-sansBoite)*Math.min(dt/.26,Math.abs(seulEnMain-sansBoite));
    change=true
   }
   if(tirage)for(let i=0;i<3;i++){
    // De la gauche vers la droite, la couleur choisie au milieu.
    const but=(i-devant+4)%3-1,ecart=but-rangs[i];
    if(ecart){rangs[i]=calme||Math.abs(ecart)<.004?but:rangs[i]+ecart*(1-Math.exp(-dt*9));change=true}
   }
   if(sac){
    const vers=(x,b,v)=>calme||Math.abs(b-x)<.004?b:x+(b-x)*(1-Math.exp(-dt*v));
    if(etat==='retour')butLecture=butConcept=0;
    if(lecture!==butLecture){lecture=vers(lecture,butLecture,7);change=true}
    if(concept!==butConcept){concept=vers(concept,butConcept,2.6);change=true}
    if(concept>.01)change=true;
    if(secousse){secousse=Math.max(0,secousse-dt*2.8);change=true}
    // Retourné à la main et laissé de dos : on a compris que tu lisais.
    if(!lu&&!drag&&etat==='mur'&&Math.cos(angle)<-.8){dosVu+=dt;change=true;if(dosVu>1.3)lireComposition()}else if(dosVu>0)dosVu=0
   }
   change=change||refaire;refaire=false;
   return {vol,geste,angle,tilt,zone,change,sansBoite,rangs,lecture,concept,secousse,...(type==='case'?{modele:p.modele,pose:p.pose}:{})}
  }
 };
 priseEnCours=animation;held.clear();shop.inert=true;shop.classList.add('en-main');
 boite.hidden=false;phase('approche');mesure();espace.focus({preventScroll:true});
 if(!vue.prendre(code,point,animation))fin()
}
