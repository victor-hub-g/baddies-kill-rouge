'use strict';
// Le shooting reste séparé des textures WebGL et des films d’ouverture.
const portesBK=(()=>{
 const series={
  'tee-noir':[[5608,28,'Dos du t-shirt noir dans le rayon confiserie'],[3803,66,'Imprimé au dos du t-shirt noir, près de la voiture'],[5557,38,'T-shirts noirs et blancs portés ensemble, à l’entrée']],
  'tee-blanc':[[3744,50,'T-shirt blanc de dos devant les réfrigérateurs'],[5659,59,'Dos du t-shirt blanc porté en rayon'],[5557,96,'T-shirts blancs portés de face et de dos à l’entrée']],
  'deb-blanc':[[5752,50,'Débardeur blanc porté devant les frigos'],[3847,13,'Détail du débardeur blanc dans le kiosque'],[5844,73,'Débardeur blanc porté près de la voiture']]
 };
 const url=(id,fin='')=>'media/portes/'+id+fin+'.webp';
 const galerie=document.createElement('dialog');
 galerie.id='look-bk';galerie.setAttribute('aria-labelledby','nom-look');
 document.body.append(galerie);
 function ouvrir(p,index,leger){
  const serie=series[p.id];
  if(!serie||galerie.open)return;
  const video=panel.querySelector('.stage video'),reprendre=video&&!video.paused&&!video.ended;
  if(reprendre)video.pause();
  galerie.innerHTML='<div class="bar-look"><strong id="nom-look"></strong><button class="fermer-look" autofocus aria-label="Fermer les photos">'+icon('close')+'</button></div>'+
   '<div class="vue-look"><img draggable="false" alt=""><span role="status" hidden>Photo indisponible</span></div>'+
   '<div class="nav-look"><button aria-label="Photo précédente">'+icon('next')+'</button><output aria-live="polite"></output><button aria-label="Photo suivante">'+icon('next')+'</button></div>';
  galerie.querySelector('strong').textContent=p.id==='deb-blanc'?'Débardeur blanc':p.nom;
  const vue=galerie.querySelector('.vue-look'),img=vue.querySelector('img');
  const [avant,apres]=galerie.querySelectorAll('.nav-look button');
  function changer(n){
   index=(n+serie.length)%serie.length;
   const [id,,legende]=serie[index];
   vue.classList.remove('prete');vue.querySelector('span').hidden=true;
   img.alt=legende;img.src=url(id,leger||navigator.connection?.saveData?'-leger':'');
   galerie.querySelector('output').textContent='0'+(index+1)+' / 0'+serie.length
  }
  img.onload=()=>vue.classList.add('prete');
  img.onerror=()=>{vue.querySelector('span').hidden=false};
  avant.onclick=()=>changer(index-1);apres.onclick=()=>changer(index+1);
  galerie.querySelector('.fermer-look').onclick=()=>galerie.close();
  galerie.onkeydown=e=>{
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    e.preventDefault();changer(index+(e.key==='ArrowRight'?1:-1))
   }
  };
  let debut;
  vue.onpointerdown=e=>{
   if(!e.isPrimary){debut=null;return}
   debut={x:e.clientX,y:e.clientY,id:e.pointerId,vide:e.target===vue};
   vue.setPointerCapture(e.pointerId)
  };
  vue.onpointercancel=()=>debut=null;
  vue.onpointerup=e=>{
   if(e.pointerId!==debut?.id)return;
   const dx=e.clientX-debut.x,dy=e.clientY-debut.y;
   if(Math.abs(dx)>40&&Math.abs(dx)>1.4*Math.abs(dy))changer(index+(dx<0?1:-1));
   else if(debut.vide&&Math.hypot(dx,dy)<6)galerie.close();
   debut=null
  };
  galerie.onclose=()=>{
   galerie.replaceChildren();galerie.onkeydown=galerie.onclose=null;
   if(reprendre&&panel.open&&video.isConnected&&video.hasAttribute('src')&&!document.hidden)video.play().catch(()=>{})
  };
  changer(index);galerie.showModal()
 }
 function studio(p){
  const serie=series[p.id];if(!serie)return;
  const ligne=document.createElement('div');ligne.className='ligne-look';
  ligne.setAttribute('role','group');ligne.setAttribute('aria-label','Photos du vêtement porté');
  serie.forEach(([id,point,texte],i)=>{
   const b=document.createElement('button');b.setAttribute('aria-haspopup','dialog');
   b.innerHTML='<img src="'+url(id,'-mini')+'" alt="'+texte+'" style="object-position:'+point+'% center">';
   b.onclick=()=>ouvrir(p,i,false);ligne.append(b)
  });
  const lien=document.createElement('button');
  lien.className='lien-look';lien.setAttribute('aria-haspopup','dialog');
  lien.innerHTML='Voir porté '+icon('next');lien.onclick=()=>ouvrir(p,0,false);ligne.append(lien);
  panel.querySelector('.commande .between').after(ligne)
 }
 function kiosque(p,parent){
  if(!series[p.id])return;
  const b=document.createElement('button');b.className='portee-bk';
  b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-label','Voir les photos du vêtement porté');
  b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 7h5l2-3h6l2 3h5v13H2Z"/><circle cx="12" cy="13" r="4"/></svg>Porté';
  b.onclick=()=>ouvrir(p,0,true);parent.append(b)
 }
 function fermer(){if(galerie.open)galerie.close()}
 window.addEventListener('hashchange',fermer);
 panel.addEventListener('close',fermer);
 return {studio,kiosque,fermer,active:()=>galerie.open}
})();
