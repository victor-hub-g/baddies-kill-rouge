'use strict';
/* Le distributeur, sur le flanc du kiosque. Au téléphone, c'est lui qui sert : on tire une poignée,
   le paquet tombe dans le bac et la fiche s'ouvre. Image et découpes : sources/distributeur.py. */
const distributeurBK=(()=>{
 const B={"vitres": [[0.16405, 0.40257, 0.18431, 0.22684], [0.40784, 0.40257, 0.18627, 0.22684], [0.65229, 0.40257, 0.18562, 0.22684]], "trou": [[0.12549, 0.65368, 0.24314, 0.10404], [0.37124, 0.65368, 0.24314, 0.10404], [0.61699, 0.65368, 0.24314, 0.10404]], "poignee": [[0.12836, 0.67391, 0.20588, 0.07684], [0.37412, 0.67391, 0.20588, 0.07684], [0.61987, 0.67391, 0.20588, 0.07684]], "bac": [0.18105, 0.84154, 0.8183, 0.91691]};
 const chemin=window.editionBK?'media/editions/'+window.editionBK+'/':'media/distributeur/',ORDRE=['tee-noir','tee-blanc','deb-blanc'],COURSE=64;
 const produits=ORDRE.map(id=>pieces.get(id)).filter(p=>enVente(p)||window.editionBK);
 const pose=([x,y,l,h])=>'left:'+x*100+'%;top:'+y*100+'%;width:'+l*100+'%;height:'+h*100+'%';
 const paquet=p=>chemin+(formatDe(p.id)==='Canette'?'canette':'cartouche')+'.webp';
 const adresse='#distributeur';
 let el=null,ouvert=false,occupe=false,avant=null,minuterie=0;
 // Au doigt et en hauteur seulement : sur ordinateur on entre directement par le rideau.
 const prioritaire=()=>seuilBK.format()==='mobile'&&matchMedia('(pointer:coarse)').matches;
 function construire(){
  el=document.createElement('section');el.id='distributeur';el.hidden=true;el.setAttribute('aria-label','Le distributeur Baddies Kill');el.dataset.sansBalayage='';
  el.innerHTML='<div class="machine"><img class="corps" alt="" src="'+chemin+'machine.webp">'+
   produits.map((p,i)=>'<span class="vitre" style="'+pose(B.vitres[ORDRE.indexOf(p.id)])+'"><img alt="" src="'+paquet(p)+'"></span>').join('')+
   '<span class="bac" style="'+pose([B.bac[0],B.bac[1],B.bac[2]-B.bac[0],B.bac[3]-B.bac[1]])+'"></span>'+
   produits.map((p,i)=>{const k=ORDRE.indexOf(p.id),t=B.trou[k],s=B.poignee[k];
    return '<button type="button" class="tirette" data-piece="'+p.id+'" aria-label="Tirer la poignée 0'+(k+1)+' : '+p.nom.toLowerCase()+', '+tarif(p)+'" style="'+pose(t)+'"><img class="trou" alt="" src="'+chemin+'trou.webp"><span class="face" style="'+pose([(s[0]-t[0])/t[2],(s[1]-t[1])/t[3],s[2]/t[2],s[3]/t[3]])+'"><img alt="" src="'+chemin+'poignee.webp"></span><i class="prix">'+tarif(p)+'</i></button>'}).join('')+
   '</div><div class="haut"><button type="button" class="retour"><span class="sigle-bk">BADDIES<br>KILL</span></button><button type="button" class="sac">Panier <span></span></button></div>'+
   '<div class="bas"><p role="status"></p><button type="button" class="lever">'+icon('next')+'<span></span></button></div>';
  document.body.append(el);
  for(const b of el.querySelectorAll('.tirette'))poignee(b);
  el.querySelector('.retour').onclick=fermer;el.querySelector('.sac').onclick=()=>cart();
  el.querySelector('.lever').onclick=()=>{
   if(!shop.hidden){fermer();return}
   history.replaceState({depuisCatalogue:true},'','#kiosque');cacher();dispatchEvent(new Event('hashchange'))
  }
 }
 const dire=t=>{el.querySelector('.bas p').textContent=t};
 // Façade mobile de la poignée, de 0 (fermée) à 1 (tirée à fond).
 const tirer=(b,q)=>{b.style.setProperty('--q',q.toFixed(3));b.classList.toggle('ouverte',q>.004)};
 function glisser(b,de,a,ms){
  if(reduced.matches){tirer(b,a);return Promise.resolve()}
  return new Promise(fin=>{const t0=performance.now();(function pas(t){const u=Math.min(1,Math.max(0,(t-t0)/ms)),e=1-(1-u)**3;tirer(b,de+(a-de)*e);u<1?requestAnimationFrame(pas):fin()})(t0)})
 }
 function poignee(b){
  let y0=0,q=0,id=null,cran=0;
  b.addEventListener('pointerdown',e=>{if(occupe||!e.isPrimary)return;id=e.pointerId;y0=e.clientY;q=0;cran=0;b.setPointerCapture(id);clearTimeout(minuterie);el.classList.remove('invite');sonBK.charger();tirer(b,.05)});
  b.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;q=Math.max(.05,Math.min(1,(e.clientY-y0)/COURSE));tirer(b,q);const c=Math.floor(q*4);if(c>cran){sonBK.jouer('cran',{vitesse:1.1+.12*c,mini:40});navigator.vibrate?.(6)}cran=c});
  const lacher=e=>{if(e.pointerId!==id)return;id=null;if(e.type==='pointercancel'||q>.12&&q<.5)glisser(b,q,0,170);else{b.dataset.geste='1';servir(b,q)}};
  b.addEventListener('pointerup',lacher);b.addEventListener('pointercancel',lacher);
  // Clavier et lecteur d'écran.
  b.addEventListener('click',()=>{if(b.dataset.geste){delete b.dataset.geste;return}servir(b,0)})
 }
 const attendre=ms=>new Promise(r=>setTimeout(r,reduced.matches?0:ms));
 async function servir(b,q){
  if(occupe)return;occupe=true;
  const p=pieces.get(b.dataset.piece),can=formatDe(p.id)==='Canette',i=produits.indexOf(p),vitre=el.querySelectorAll('.vitre')[i],bac=el.querySelector('.bac'),x=[-.55,0,.55][i];
  await glisser(b,q,1,q>.6?60:150);sonBK.jouer('cran',{volume:2.4,vitesse:.8,mini:0});navigator.vibrate?.(16);dire(p.nom+'.');
  bac.innerHTML='';const objet=vitre.querySelector('img'),mouvement=!reduced.matches;
  if(mouvement){objet.animate([{transform:'translate(-50%,0) rotate(0)'},{transform:'translate(-50%,9%) rotate('+(can?0:-2.5)+'deg)',offset:.28},{transform:'translate(-50%,190%) rotate('+(can?8:-7)+'deg)'}],{duration:330,easing:'cubic-bezier(.5,0,.9,.6)',fill:'forwards'})}
  await attendre(400);
  const n=document.createElement('img');n.alt='';n.src=paquet(p);n.className=can?'can':'';bac.append(n);
  if(mouvement){const r=can?90:0;n.animate([{transform:`translate(${-50+x*24}%,-150%) rotate(${r-9}deg)`},{transform:`translate(-50%,0) rotate(${r+2.5}deg)`,offset:.52,easing:'ease-out'},{transform:`translate(-50%,-13%) rotate(${r-1}deg)`,offset:.72,easing:'ease-in'},{transform:`translate(-50%,0) rotate(${r}deg)`}],{duration:430,easing:'cubic-bezier(.55,0,1,.7)'})}
  sonBK.jouer(can?'canette':'carton',{delai:.20,volume:1.5,mini:0});sonBK.jouer('chute',{delai:.20,volume:.30,vitesse:1.7,mini:0});
  setTimeout(()=>navigator.vibrate?.(28),210);el.classList.add('servi');
  glisser(b,1,0,420);await attendre(700);
  article(p.id);occupe=false;
  // Le suivant descend dans la vitrine pendant qu'on lit la fiche.
  setTimeout(()=>{for(const a of objet.getAnimations())a.cancel();if(mouvement)objet.animate([{transform:'translate(-50%,-260%)'},{transform:'translate(-50%,0)'}],{duration:360,easing:'cubic-bezier(.3,.7,.4,1.12)'})},500);
  panel.addEventListener('close',()=>{el.classList.remove('servi');for(const o of bac.children)(mouvement?o.animate([{opacity:1},{opacity:0}],{duration:200}).finished:Promise.resolve()).then(()=>o.remove()).catch(()=>{});compter();dire('')},{once:true})
 }
 function compter(){el.querySelector('.sac span').textContent='('+$('#quantite').textContent+')'}
 function montrer(){
  if(ouvert)return;if(!el)construire();ouvert=true;avant=document.activeElement;compter();
  const dansSalle=!shop.hidden;if(dansSalle&&live)visit.suspend(true);
  el.querySelector('.lever span').textContent=dansSalle?'Revenir au kiosque':'Lever le rideau';
  el.querySelector('.retour').setAttribute('aria-label',dansSalle?'Revenir au kiosque':'Baddies Kill, retour à la collection');
  el.hidden=false;dire('');
  if(!reduced.matches)el.animate(dansSalle?[{opacity:0,scale:'1.05'},{opacity:1,scale:'1'}]:[{transform:'translateX(-100%)'},{transform:'none'}],{duration:dansSalle?220:430,easing:'cubic-bezier(.2,.8,.2,1)'});
  minuterie=setTimeout(()=>{el.classList.add('invite');dire('Tire une poignée.')},900);
  el.querySelector(clavierBK?'.tirette':'.retour').focus({preventScroll:true})
 }
 function cacher(){
  if(!ouvert)return;ouvert=false;clearTimeout(minuterie);el.classList.remove('invite');el.hidden=true;if(!shop.hidden&&live)visit.suspend(false);
  avant?.focus?.({preventScroll:true})
 }
 let clavierBK=false;document.addEventListener('keydown',()=>clavierBK=true,true);document.addEventListener('pointerdown',()=>clavierBK=false,true);
 function ouvrir(){if(location.hash===adresse){montrer();return}history.pushState({depuisCatalogue:true,machine:true},'',adresse);montrer()}
 function fermer(){if(history.state?.machine)history.back();else{history.replaceState(null,'',shop.hidden?'#collection':'#kiosque');cacher()}}
 addEventListener('hashchange',()=>location.hash===adresse?montrer():cacher());
 addEventListener('popstate',()=>{if(location.hash!==adresse)cacher()});
 document.addEventListener('keydown',e=>{if(ouvert&&e.key==='Escape'&&!panel.open){e.preventDefault();e.stopImmediatePropagation();fermer()}},true);
 return {ouvrir,fermer,prioritaire,get ouvert(){return ouvert},demarrer(){if(location.hash===adresse)montrer()}}
})();
