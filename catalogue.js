'use strict';
{
 const boutique=$('#shopfront'),entree=$('#entrer'),retour=$('#collection');
 const filtres=all('#categories button'),grille=$('#produits');
 const liens=new Map();
 for(const p of pieces.values()){
  if(p.variante)continue;
  const b=document.createElement('button');
  b.dataset.piece=p.id;
  b.setAttribute('aria-haspopup','dialog');
  const nom=p.nom.toLowerCase().includes(p.couleur.toLowerCase())?p.nom:p.nom+' '+p.couleur.toLowerCase();
  const format=formatDe(p.id);
  // Chaque pièce est un paquet : couvercle, vêtement, étiquette. Le couvercle s'ouvre au survol.
  const scene='<i class="creux"></i><i class="couvercle"></i><img class="habit" alt="" loading="lazy" src="'+(format?'media/catalogue/paquet-'+p.id+(window.editionBK&&p.id!=='deb-blanc'?'-'+window.editionBK:'')+'.webp':miniature(p))+'">';
  b.innerHTML=`<span class="studio">${scene}</span>
    <span class="modele">
     <strong>${nom}${p.impression?'<small class="deux-versions">'+p.impression+'</small>':''}</strong><span>${tarif(p)}</span>
    </span>`;
  b.onclick=()=>article(p.id);
  liens.set(p,b);
  grille.append(b)
 }
 function choisir(filtre){
  for(const f of filtres)f.setAttribute('aria-pressed',String(f===filtre));
  const cle=filtre.dataset.filter;
  const selection=[];
  for(const [p,b] of liens){
   b.hidden=cle!=='tout'&&cle!==(p.categorie||(p.modele||p.id).split('-')[0]);
   if(!b.hidden)selection.push(b)
  }
  const n=selection.length;
  grille.dataset.total=n;
  $('#titre-selection').textContent=cle==='tout'?'Collection '+window.nomEditionBK:filtre.textContent;
  $('#resultats').textContent=n+(n===1?' pièce':' pièces');
  boutique.scrollTop=0
 }
 for(const f of filtres)f.onclick=()=>choisir(f);
 // Trois pièces tiennent d'un regard : les filtres reviennent avec le reste de la collection.
 $('#categories').hidden=pieces.size<5;
 choisir(filtres[0]);
 if(window.editionBK)$('.mot-bk').innerHTML='Aperçu.<br>Pas encore en vente.';
 const marque=$('#marque');
 let origine=entree;
 marque.onclick=e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();entrer(e)};
 $('#panier-classique').onclick=()=>cart();

 // Une seule instance du kiosque, préparée dès que le visiteur s'y intéresse.
 let kiosque=null,dessinee=false,defilement=0,photo,fondu,vers=null,clavier=false,premier=true;
 const attendre=ms=>new Promise(r=>setTimeout(r,ms));
 function preparer(){
  if(kiosque)return kiosque;
  skipped=true;
  return kiosque=ouvrirBoutique()
 }
 // Le premier regard appelle le premier téléchargement : survol, doigt posé, focus. Sinon, au repos.
 // Au téléphone le distributeur passe d'abord : le kiosque 3D attend qu'on lève le rideau.
 for(const type of ['pointerenter','touchstart','focus'])entree.addEventListener(type,()=>{if(!distributeurBK.prioritaire())preparer()},{once:true,passive:true});
 function anticiper(){
  const reseau=navigator.connection;
  // Sur ordinateur seulement : au téléphone, aucun fichier 3D ne part avant que le doigt se pose sur la façade.
  if(location.hash==='#kiosque'||kiosque||!matchMedia('(hover:hover) and (pointer:fine)').matches||reseau?.saveData||reseau&&reseau.effectiveType&&reseau.effectiveType!=='4g')return;
  // Au repos on ne prend que les fichiers. La construction attend un vrai signe d'intérêt.
  const repos=window.requestIdleCallback||(f=>setTimeout(f,300));
  repos(()=>Promise.all(['moteur','visite/donnees','visite/vetements','visite/emballages','visite/photos','visite/chat','visite/portraits','visite/chips','visite/produits','visite/ombres','visite/mots','visite/facade','visite/sonde'].map(f=>script(f).catch(()=>{}))).then(async()=>{
   // Machine à l'aise et visiteur immobile devant la façade : la boutique se construit derrière le rideau.
   if((navigator.hardwareConcurrency||0)<8||(navigator.deviceMemory||8)<8||reduced.matches)return;
   let dernier=performance.now();const bouge=()=>{dernier=performance.now()};
   for(const type of ['scroll','wheel','keydown','pointerdown'])addEventListener(type,bouge,{passive:true,capture:true});
   while(!kiosque){
    await attendre(400);
    if(document.hidden||panel.open||location.hash==='#kiosque')continue;
    const r=entree.getBoundingClientRect();if(performance.now()-dernier>2600&&r.bottom>innerHeight*.2)repos(()=>preparer())
   }
  }))
 }
 if(document.readyState==='complete')setTimeout(anticiper,900);else addEventListener('load',()=>setTimeout(anticiper,900),{once:true});
 // Tant qu'aucune image du moteur n'a été montrée, l'aperçu tient l'ouverture : construite au repos derrière
 // le site, la boutique est prête mais son canevas est encore noir.
 function apercu(){
  if(photo||dessinee||window.editionBK)return;
  photo=document.createElement('picture');
  photo.id='apercu-kiosque';
  photo.setAttribute('aria-hidden','true');
  photo.innerHTML='<source media="(max-aspect-ratio: 3/4)" srcset="media/visite/home-mobile.webp"><img alt="" fetchpriority="high" src="media/visite/home.webp">';
  domRoom.after(photo);
  shop.classList.add('continu')
 }
 function decouvrir(){
  if(!photo||fondu||shop.hidden||document.hidden||panel.open||!live||seuilBK.actif)return;
  const enlever=()=>{photo.remove();photo=fondu=null};
  if(reduced.matches){enlever();return}
  fondu=photo.animate([{opacity:1},{opacity:0}],{id:'passage-photo',duration:250,easing:'ease-out',fill:'forwards'});
  fondu.onfinish=enlever
 }
 addEventListener('scenechange',()=>{if(live&&!shop.hidden&&!seuilBK.actif)dessinee=true;decouvrir()});
 document.addEventListener('visibilitychange',decouvrir);
 // Les raccourcis restent disponibles pendant la préparation de la première vue.
 shop.addEventListener('click',e=>{
  if(live)return;
  const bouton=e.target.closest('[data-zone],#plan,#regard');
  if(!bouton)return;
  vers=bouton;
  if(bouton.dataset.zone)highlight(bouton.dataset.zone)
 },true);
 function echanger(visite){
  if(visite===!shop.hidden)return;
  if(visite)defilement=boutique.scrollTop;
  document.body.classList.toggle('catalogue',!visite);
  document.title=visite?'Baddies Kill — Le kiosque · Genève':'Baddies Kill · Genève';
  $('meta[name=theme-color]').content='#0c0b0c';
  boutique.hidden=visite;shop.hidden=!visite;
  if(!visite)boutique.scrollTop=defilement
 }
 // Sur le seuil, la boutique ne se dessine pas : le rideau a toute la machine pour lui.
 function finir(visite){
  screens();
  sonBK.entree(visite);
  if(visite){if(!visit?.pose)window.dispatchEvent(new Event('resize'));decouvrir();if(vers&&!panel.open)vers.click();vers=null}
  if(clavier)(visite?retour:origine).focus({preventScroll:true})
 }
 async function afficher(){
  try{await passer()}catch(err){
   // Quoi qu'il arrive derrière le rideau, le visiteur retrouve un écran utilisable.
   console.warn('Passage interrompu',err?.message);const visite=location.hash==='#kiosque';
   seuilBK.annuler();echanger(visite);finir(visite)
  }
 }
 async function passer(){
  const visite=location.hash==='#kiosque';
  if(visite===!shop.hidden&&!seuilBK.actif)return;
  if(panel.open)closePanel();
  annulerPrise();fermerCamera();held.clear();
  const direct=premier;premier=false;
  if(reduced.matches){
   seuilBK.annuler();if(visite)apercu();echanger(visite);if(visite)await preparer();
   if(location.hash==='#kiosque'===visite)finir(visite);return
  }
  if(visite){
   apercu();
   const ok=await seuilBK.entrer({direct,echanger:()=>{echanger(true);if(live)visit.suspend(true)},pret:async()=>{
    // Laisser la façade s'installer avant de construire : rien ne saccade.
    await preparer();if(live)visit.suspend(true);await attendre(30)}});
   if(ok&&location.hash==='#kiosque')finir(true)
  }else{
   vers=null;if(live)visit.suspend(true);
   if(shop.hidden){seuilBK.annuler();finir(false);return}
   const ok=await seuilBK.sortir({echanger:()=>echanger(false)});
   if(ok&&location.hash!=='#kiosque')finir(false)
  }
 }
 function entrer(e){
  origine=e?.currentTarget===marque?marque:entree;
  // Entrée maintenue ou double appui : une seule visite, un seul pas dans l'historique.
  if(boutique.hidden||panel.open||location.hash==='#kiosque'||distributeurBK.ouvert)return;
  if(distributeurBK.prioritaire()){distributeurBK.ouvrir();return}
  history.pushState({depuisCatalogue:true},'','#kiosque');
  afficher()
 }
 function sortir(){
  if(history.state?.depuisCatalogue)history.back();
  else{
   history.replaceState(null,'','#collection');
   afficher()
  }
 }
 retour.onclick=sortir;
 entree.onclick=entrer;
 addEventListener('hashchange',()=>afficher());
 if(location.hash==='#kiosque')afficher();else premier=false;
 distributeurBK.demarrer();
 // La façade du téléphone mène au distributeur, celle de l'ordinateur au rideau.
 const nommer=()=>{const d=distributeurBK.prioritaire();entree.querySelector('.visite').lastChild.textContent=d?' Se servir':' Lever le rideau';entree.setAttribute('aria-label',d?'Se servir au distributeur Baddies Kill, Genève':'Lever le rideau et visiter la boutique Baddies Kill, Genève')};
 nommer();addEventListener('resize',nommer);
 // Au doigt : glisser vers la gauche sur la page ouvre le kiosque, depuis le bouton Collection on revient.
 let glisse=null,ignorer=false;
 document.addEventListener('keydown',()=>clavier=true,true);
 document.addEventListener('pointerdown',e=>{
  ignorer=clavier=false;
  if(!e.isPrimary){glisse=null;return}
  if(e.pointerType!=='touch'||panel.open||priseEnCours||enSurveillance||seuilBK.actif)return;
  const zone=boutique.hidden?retour:boutique;
  if(zone.contains(e.target)&&!e.target.closest('input,select,textarea,[data-sans-balayage]'))
   glisse={id:e.pointerId,x:e.clientX,y:e.clientY,sens:boutique.hidden?-1:1}
 },true);
 document.addEventListener('pointercancel',()=>glisse=null);
 document.addEventListener('pointerup',e=>{
  if(glisse?.id!==e.pointerId)return;
  const dx=(glisse.x-e.clientX)*glisse.sens,dy=Math.abs(glisse.y-e.clientY),aller=glisse.sens===1;glisse=null;
  ignorer=Math.hypot(dx,dy)>12;
  if(dx>=Math.max(64,Math.min(innerWidth*.2,130))&&dx>dy*2)aller?entrer():sortir()
 });
 document.addEventListener('click',e=>{if(ignorer){ignorer=false;e.preventDefault();e.stopImmediatePropagation()}},true)
}
