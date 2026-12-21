'use strict';
{
 const boutique=$('#shopfront'),entree=$('#entrer'),retour=$('#collection');
 const filtres=all('#categories button'),grille=$('#produits');
 const liens=new Map();
 for(const p of pieces.values()){
  const b=document.createElement('button');
  b.dataset.piece=p.id;
  b.setAttribute('aria-haspopup','dialog');
  const nom=p.nom.toLowerCase().includes(p.couleur.toLowerCase())?p.nom:p.nom+' '+p.couleur.toLowerCase();
  const format=formatDe(p.id);
  const scene=format?carteEdition(p,format):'<img alt="" loading="lazy" src="'+miniature(p)+'">';
  b.innerHTML=`<span class="studio">${scene}</span>
    ${p.id==='deb-blanc'?'<img class="porte" loading="lazy" src="media/catalogue/porte.webp" alt="">':''}
    <span class="modele">
     <strong>${nom}</strong><span>${tarif(p)}</span>
    </span>`;
  if(format)animerCarte(b,p);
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
   b.classList.remove('derniere');
   if(!b.hidden)selection.push(b)
  }
  const n=selection.length;
  grille.dataset.total=n;
  if(n%2)selection.at(-1).classList.add('derniere');
  $('#titre-selection').textContent=cle==='tout'?'Collection 01':filtre.textContent;
  $('#resultats').textContent=n+(n===1?' pièce':' pièces');
  boutique.scrollTop=0
 }
 for(const f of filtres)f.onclick=()=>choisir(f);
 choisir(filtres[0]);
 const marque=$('#marque');
 let origine=entree;
 marque.onclick=e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();entrer(e)};
 $('#panier-classique').onclick=()=>cart();

 // Une seule instance du kiosque. Les deux pages coexistent le temps du geste.
 let demarrage=false,defilement=0,glisse=null,mouvements=[],photo,fondu,vers=null,clavier=false;
 const pages=[boutique,shop];
 const borner=v=>Math.min(1,Math.max(0,v));
 function apercu(){
  if(photo||live)return;
  photo=document.createElement('picture');
  photo.id='apercu-kiosque';
  photo.setAttribute('aria-hidden','true');
  photo.innerHTML='<source media="(max-aspect-ratio: 3/4)" srcset="media/visite/home-mobile.webp"><img alt="" fetchpriority="high" src="media/visite/home.webp">';
  const image=photo.querySelector('img'),debut=performance.now();
  image.onload=()=>{
   if(!reduced.matches&&performance.now()-debut>90)image.animate([{opacity:0},{opacity:1}],{duration:140})
  };
  domRoom.after(photo);
  shop.classList.add('continu')
 }
 function decouvrir(){
  if(!photo||fondu||shop.hidden||document.hidden||panel.open||!live)return;
  const enlever=()=>{photo.remove();photo=fondu=null};
  if(reduced.matches){enlever();return}
  fondu=photo.animate([{opacity:1},{opacity:0}],{id:'passage-photo',duration:250,easing:'ease-out',fill:'forwards'});
  fondu.onfinish=enlever
 }
 addEventListener('scenechange',decouvrir);
 document.addEventListener('visibilitychange',decouvrir);
 // Les raccourcis restent disponibles pendant la préparation de la première vue.
 shop.addEventListener('click',e=>{
  if(live)return;
  const bouton=e.target.closest('[data-zone],#plan,#regard');
  if(!bouton)return;
  vers=bouton;
  if(bouton.dataset.zone)highlight(bouton.dataset.zone)
 },true);
 function position(t){
  return [`translate3d(${-100*t}%,0,0)`,`translate3d(${(1-t)*14}%,0,0) scale(${1+.045*(1-t)})`]
 }
 function effacer(){
  for(const a of mouvements)a.cancel();
  mouvements=[];
  for(const page of pages){
   page.classList.remove('passage-kiosque');
   page.style.removeProperty('transform')
  }
 }
 function preparer(){
  apercu();
  for(const page of pages)page.classList.add('passage-kiosque')
 }
 function placer(t){
  const poses=position(t);
  pages.forEach((page,i)=>page.style.transform=poses[i])
 }
 function avancer(fin,instant=false){
  if(instant||reduced.matches){effacer();return}
  const debut=borner(-boutique.getBoundingClientRect().left/innerWidth);
  const delta=Math.abs(fin-debut);
  if(delta<.003){effacer();return}
  const de=position(debut),a=position(fin);
  for(const anim of mouvements)anim.cancel();
  const duration=Math.round(155+375*Math.sqrt(delta));
  mouvements=pages.map((page,i)=>page.animate(
   [{transform:de[i]},{transform:a[i]}],
   {id:i?'passage-kiosque':'passage-catalogue',duration,easing:'cubic-bezier(.22,.74,.18,1)',fill:'forwards'}
  ));
  mouvements[0].onfinish=e=>{if(e.target===mouvements[0])effacer()}
 }
 function afficher(instant=false){
  const visite=location.hash==='#kiosque';
  if(visite===boutique.hidden)return;
  glisse=null;
  if(panel.open)closePanel();
  annulerPrise();fermerCamera();held.clear();
  if(visite)defilement=boutique.scrollTop;
  else vers=null;
  const depart=boutique.hidden?1:0;
  if(!instant&&!reduced.matches){
   const reprise=boutique.classList.contains('passage-kiosque');
   preparer();
   if(!reprise)placer(depart)
  }else if(visite)apercu();
  document.body.classList.toggle('catalogue',!visite);
  document.title=visite?'Baddies Kill — Le kiosque · Genève':'Baddies Kill — Collection 01 · Genève';
  $('meta[name=theme-color]').content=visite?'#100e0e':'#ffffff';
  boutique.hidden=visite;
  shop.hidden=!visite;
  if(!visite)boutique.scrollTop=defilement;
  avancer(+visite,instant);
  if(visite&&!demarrage){
   demarrage=true;skipped=true;
   ouvrirBoutique().then(()=>{
    if(vers&&!shop.hidden&&!panel.open)vers.click();
    vers=null
   })
  }else{
   screens();
   if(visite){
    if(!visit?.pose)window.dispatchEvent(new Event('resize'));
    decouvrir()
   }
  }
  if(clavier)(visite?retour:origine).focus({preventScroll:true})
 }
 function entrer(e){
  origine=e?.currentTarget===marque?marque:entree;
  if(boutique.hidden||panel.open)return;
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
 afficher(true);

 // À l'aller, balayer le catalogue. Au retour, partir du bouton Collection
 // pour que glisser dans les rayons reste réservé au mouvement de la caméra.
 let ignorer=false;
 function annuler(){
  if(glisse?.active)avancer(+boutique.hidden);
  glisse=null
 }
 document.addEventListener('keydown',()=>clavier=true,true);
 document.addEventListener('pointerdown',e=>{
  ignorer=clavier=false;
  if(!e.isPrimary){annuler();return}
  if(e.pointerType!=='touch'||panel.open||priseEnCours||enSurveillance||mouvements.length)return;
  const zone=boutique.hidden?retour:boutique;
  if(zone.contains(e.target)&&!e.target.closest('input,select,textarea,[data-sans-balayage]'))
   glisse={id:e.pointerId,x:e.clientX,y:e.clientY,sens:boutique.hidden?-1:1}
 },true);
 document.addEventListener('pointermove',e=>{
  if(glisse?.id!==e.pointerId||reduced.matches)return;
  const dx=(glisse.x-e.clientX)*glisse.sens,dy=Math.abs(glisse.y-e.clientY);
  if(!glisse.active){
   if(dx<12||dx<dy*1.6)return;
   glisse.active=true;preparer();
   if(boutique.hidden)boutique.scrollTop=defilement
  }
  const t=borner(dx/innerWidth);
  placer(glisse.sens===1?t:1-t)
 },{passive:true});
 document.addEventListener('pointercancel',annuler);
 document.addEventListener('pointerup',e=>{
  if(glisse?.id!==e.pointerId)return;
  const dx=(glisse.x-e.clientX)*glisse.sens,dy=Math.abs(glisse.y-e.clientY);
  ignorer=glisse.active||Math.hypot(dx,dy)>12;
  if(dx>=Math.max(64,Math.min(innerWidth*.2,130))&&dx>dy*2){
   const aller=glisse.sens===1;glisse=null;
   if(aller)entrer();else sortir()
  }else annuler()
 });
 // Écarter uniquement le clic synthétique du geste qui vient de finir.
 document.addEventListener('click',e=>{
  if(ignorer&&e.detail){e.stopImmediatePropagation();e.preventDefault();ignorer=false}
 },true);
 reduced.addEventListener('change',()=>{
  if(reduced.matches){glisse=null;effacer();fondu?.finish()}
 })
}
