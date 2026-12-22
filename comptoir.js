'use strict';
// Cette liste accepte aussi des capsules et des films sans modifier la scène 3D.
// Ex. selectionComptoir.push({id:'film0',nom:'De main en main',visuel:'media/films/prise.webp',action:'Voir le film'}).
const selectionComptoir=[{id:'pack0',nom:'Stickers',visuel:'media/emballages/paquet-face.webp',action:'Ouvrir le paquet'},
 ...rayons.cartouches.map((id,i)=>({p:pieces.get(id),i})).filter(a=>a.p)
 .map(({p,i})=>({id:'case'+i,nom:p.nom,visuel:miniature(p),action:'Ouvrir la cartouche'}))];
function creerPlateau(){
 const el=$('#near');
 el.innerHTML=`<div class="choix" aria-label="Pièces" role="group"></div><button id="focusArticle"><span><small></small><strong></strong></span><i>${icon('next')}</i></button><button id="replier" aria-label="Replier la sélection">${icon('close')}</button>`;
 const choix=$('.choix'),buttons=[];
 let current=-1,fold=false;
 function pick(i){
  if(current===i||i<0)return;
  current=i;const p=selectionComptoir[i];
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  $('#focusArticle small').textContent='BK / '+String(i+1).padStart(2,'0')+'   ·   '+p.action;
  $('#focusArticle strong').textContent=p.nom;
 }
 for(const [i,p] of selectionComptoir.entries()){
  const b=document.createElement('button');b.title=p.nom;b.setAttribute('aria-label',p.nom);
  const img=new Image();img.alt='';img.loading='lazy';img.dataset.src=p.visuel;b.append(img);
  b.onmouseenter=()=>pick(i);b.onfocus=()=>pick(i);
  b.onclick=()=>{pick(i);selectThing(p.id)};
  choix.append(b);buttons.push(b)
 }
 $('#focusArticle').onclick=()=>selectThing(selectionComptoir[current].id);
 $('#replier').onclick=()=>{fold=true;el.hidden=true};
 const update=(near,id)=>{
  if(id==='pack1')id='pack0';
  if(!near){fold=false;el.hidden=true;return}
  if(fold||!buttons.length)return;
  if(el.hidden){
   el.hidden=false;
   for(const img of el.querySelectorAll('img[data-src]')){img.src=img.dataset.src;delete img.dataset.src}
   pick(Math.max(0,selectionComptoir.findIndex(p=>p.id===id)))
  }
  if(id&&!el.matches(':hover,:focus-within'))pick(selectionComptoir.findIndex(p=>p.id===id))
 }
 update.selection=()=>!el.hidden&&el.matches(':hover,:focus-within')?selectionComptoir[current]?.id:null;
 return update
}
