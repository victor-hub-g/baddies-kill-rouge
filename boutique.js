'use strict';
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const icon=(name,cls='')=>`<svg aria-hidden="true" class="${cls}"><use href="#${name}"/></svg>`;
const shop=$('#shop'),panel=$('#panel'),skip=$('#skip');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
// Son, rideau, clichés et secrets sont des plus : si l'un de ces fichiers manque, la boutique s'ouvre quand même.
// Chaque module, une fois chargé, prend la place de son double ci-dessous.
const muetBK={activer(){},suivre(){},stop(){}};
window.sonBK={session:()=>muetBK,film:()=>muetBK,sequence:()=>[],jouer:()=>null,charger:()=>Promise.resolve(),entree(){},regler(){},relier:b=>{b.hidden=true;return b},demarrer:()=>null,muet:true,pret:false,contexte:null,sortie:null};
window.posteBK={basculer:()=>false,arreter(){},volume(){},joue:false};
window.seuilBK={actif:false,cran(){},annuler(){},async entrer({echanger,pret}){echanger();await pret();return true},async sortir({echanger}){echanger();return true}};
window.secretsBK={noter:()=>'',annoncer(){},tableau:()=>'',nombre:0,complet:false};
window.clichesBK=()=>help('Le mur est indisponible pour le moment.');
let intro=true,skipped=reduced.matches;
function endIntro(){
 skipped=true;
 if(!intro||!window.scenePrete)return;
 intro=false;skip.hidden=true;visit?.finish?.();
 shop.classList.remove('intro','reveal');
 $('#entrance').hidden=true;
 performance.mark('entree');
 window.dispatchEvent(new Event('scenechange'))
}
skip.onclick=endIntro;
document.addEventListener('keydown',e=>{if(!shop.hidden&&intro&&(e.key==='Escape'||e.key==='Tab'))endIntro()});
reduced.addEventListener('change',()=>{if(intro&&reduced.matches)endIntro()});
// État du panier et persistance facultative
const stockage=restaurer({
 getItem:k=>localStorage.getItem(k),
 setItem:(k,v)=>localStorage.setItem(k,v)
},pieces);
const panier=stockage.lignes;
function save(ecrire=true){
 const qty=panier.reduce((a,l)=>a+l.n,0);
 $('#count').textContent=qty;
 $('#quantite').textContent=qty;
 $('#count').classList.toggle('live',!!qty);
 if(ecrire)stockage.ecrire()
}
save(false);
function add(id,s,n=1,seul=false){
 sonBK.jouer('bip');
 const p=pieces.get(id);
 if(!enVente(p)||!p.tailles.includes(s)||!Number.isInteger(n)||n<1||n>99)return;
 const l=panier.find(l=>l.id===id&&l.s===s&&!!l.seul===seul);
 if(l&&l.n+n>99)return false;
 if(l)l.n+=n;else panier.push({id,s,n,...(seul?{seul:true}:{})});
 save();return true
}
function total(){return panier.reduce((a,l)=>a+l.n*pieces.get(l.id).prix,0)}
let control;
function stop3D(){control?.abort();control=null}
function stopPlayback(){const v=panel.querySelector('video[src]');if(v){v.pause();v.removeAttribute('src');v.load()}}
function closePanel(){stop3D();stopPlayback();panel.close()}
panel.addEventListener('close',()=>{if(!panel.open){stop3D();stopPlayback();window.dispatchEvent(new Event('scenechange'))}});
panel.addEventListener('click',e=>{if(e.target===panel&&e.clientX<panel.getBoundingClientRect().left)closePanel()});
function show(section,html,back){
 if(intro&&!shop.hidden)endIntro();stop3D();stopPlayback();
 panel.innerHTML=`<div class="sheet"><div class="bar">${back?`<button class="action prev" aria-label="Retour">${icon('next','back')}</button>`:''}<span class="kicker">BK &nbsp;/&nbsp; ${section}</span><button class="action close" aria-label="Fermer">${icon('close')}</button></div>${html}</div>`;
 $('.close').onclick=closePanel;
 if(back)$('.prev').onclick=back;
 if(!panel.open)panel.showModal();window.dispatchEvent(new Event('scenechange'));
 panel.scrollTop=0;$('.close').focus({preventScroll:true})
}
const avis='<p class="note">Démo · Prix et tailles fictifs</p>';
function liste(){
 show('Boutique Rouge',`<h2 id="heading">Collection 01</h2>
  <div class="shelf">${[...pieces.values()].map(p=>`<button class="entry" data-piece="${p.id}"><div><img loading="lazy" src="${miniature(p)}" alt=""></div><h3>${p.nom}</h3><span class="sub">${p.couleur}</span></button>`).join('')}</div>
  <div class="end"><button id="special" class="secondary">${icon('play')} Les films</button></div>`);
 all('.entry').forEach(el=>el.onclick=()=>article(el.dataset.piece,liste,false));$('#special').onclick=()=>special(liste)
}
// Le programme de la boutique est défini dans nuit.js.
window.tissus={};const promises=Object.create(null);
function script(name){
 if(!promises[name])promises[name]=new Promise((resolve,reject)=>{
  const s=document.createElement('script');s.src='media/'+name+'.js'+(location.protocol==='https:'?'?bk=16':'');
  s.onload=()=>{resolve();window.dispatchEvent(new Event('etape-bk'))};s.onerror=()=>{delete promises[name];reject(Error('Ressource indisponible'))};document.head.append(s)
 });
 return promises[name]
}
// vente=false : consultation depuis le mur ou la collection, sans prix ni taille.
function choixFormat(id,seul=false){
 if(!formatDe(id))return '';
 return '<select class="format-achat" aria-label="Formule '+pieces.get(id).nom+'"><option value="edition" '+(seul?'':'selected')+'>'+formule(id,false)+'</option><option value="seul" '+(seul?'selected':'')+'>'+formule(id,true)+'</option></select>'
}
function article(id,back,vente=true,choix){
 if(vente&&shop.hidden&&formatDe(id))return ficheStudio(pieces.get(id),back,choix);
 const p=pieces.get(id);if(!p){help('Pièce indisponible');return}
 let taille=null,side=p.pose;
 const achat=vente&&enVente(p),boite=emballageDe(id);
 show('Collection 01 &nbsp;/&nbsp; '+(p.statut==='demo'?'Genève':statuts[p.statut]),`<div class="between"><h2 id="heading">${p.nom}</h2>${vente?`<span class="price">${tarif(p)}</span>`:''}</div>
 <div class="stage"></div>
 <div class="angles" role="group" aria-label="Vue du vêtement">
 <button data-side="face">Devant</button><button data-side="dos">Dos</button><button ${p.modele?'':'hidden'} data-side="volume">${icon('cube')} 360°</button></div>
 <div ${achat?'':'hidden'}>${achat?choixFormat(id,choix?.seul):''}<div class="between"><h3>Taille</h3><span class="sub">${p.couleur}</span></div>
 <div class="sizes" role="group" aria-label="Choisir la taille">${p.tailles.map(s=>`<button aria-pressed="false">${s}</button>`).join('')}</div></div>
 <div class="end"><button ${achat?'':'hidden'} disabled id="add" class="primary buy">Choisir une taille</button>
 ${!vente&&boite?`<button id="boite" class="primary">${boite.startsWith('can')?'Voir la canette':'Voir la cartouche'} ${icon('next')}</button>`:''}${vente?avis:''}</div>`,back);
 if($('#boite'))$('#boite').onclick=()=>emballage(boite,null,p.id);
 const stage=$('.stage');
 const picture=()=>`<img src="media/${p.photo}-${side}.webp" alt="${p.nom} de ${side}, vue studio">`;
 function angle(view){
  stop3D();
  all('.angles button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.side===view)));
  if(view!=='volume'){
    side=view;if(!p.modele||shop.hidden){stage.innerHTML=picture();return}stage.innerHTML=picture()+`<button class="static-spin">${icon('cube')} Tourner à 360°</button>`;
    stage.querySelector('button').onclick=()=>angle('volume');
    stage.querySelector('img').draggable=false;
    stage.querySelector('img').onpointerdown=e=>{if(e.button===0){angle('volume');stage.querySelector('.orbit').dispatchEvent(new PointerEvent('pointerdown',e))}};
    return
  }
  control=new AbortController();
  rotation(stage,p,side,picture(),control.signal);
 }
 angle(!shop.hidden&&p.modele?'volume':p.pose);
 all('.angles button').forEach(b=>b.onclick=()=>angle(b.dataset.side));
 all('.sizes button').forEach(b=>b.onclick=()=>{
  taille=b.textContent;all('.sizes button').forEach(t=>t.setAttribute('aria-pressed',String(b===t)));
  $('#add').disabled=false;$('#add').innerHTML=`${icon('bag')} Ajouter au panier · ${p.prix} €`
 });
 $('#add').onclick=()=>{if(taille)cart(add(id,taille,1,panel.querySelector('.format-achat')?.value==='seul')?'':limite)}
}
$('#soon').onclick=()=>special();
$('#basket').onclick=()=>cart();

performance.mark("catalogue");
const limite='Limite de 99 par taille et par formule. Le panier reste inchangé.';
function retourAchat(){
 closePanel();
 if(!shop.hidden)auComptoir()
}
const retourLibelle=()=>shop.hidden?'Retour à la collection':'Retour au comptoir';
function cart(message=''){
 const list=panier.map(({id,s,n,seul})=>{
  const p=pieces.get(id);
  return `<div class="line"><button class="inspect" aria-label="Voir ${p.nom}"><img src="${miniature(p)}" alt=""></button>
  <div><div class="between"><h3>${p.nom}</h3><span class="price">${n*p.prix} €</span></div>
  ${choixFormat(id,seul)}
  <div class="row"><select class="taille-achat" aria-label="Taille ${p.nom}">${p.tailles.map(t=>`<option ${t===s?'selected':''}>${t}</option>`).join('')}</select>
  <div class="step"><button aria-label="Diminuer" ${n===1?'disabled':''}>−</button>${n}<button aria-label="Augmenter" ${n===99?'disabled':''}>+</button></div>
  <button class="remove">Retirer</button></div></div></div>`
 }).join('');
 show('Baddies Kill',`<h2 id="heading">Panier</h2><p id="basket-info" role="status" hidden></p>${list?`<div>${list}</div>
 <div class="end"><div class="between"><span class="grand">Total</span><strong class="grand">${total()} €</strong></div>
 <button class="primary buy" id="checkout">Passer à la caisse ${icon('next')}</button>
 <button class="secondary return">${retourLibelle()}</button>${avis}</div>`:`<div class="empty">${icon('bag')}<h3>Votre panier est vide</h3></div><div class="end"><button class="primary return">${retourLibelle()}</button></div>`}`);
 const info=$('#basket-info');info.textContent=[typeof message==='string'?message:'',stockage.message].filter(Boolean).join(' ');info.hidden=!info.textContent;
 $('.return').onclick=retourAchat;
 if(!list)return;
 $('#checkout').onclick=checkout;
 all('.line').forEach((el,j)=>{
   const l=panier[j];
   const refresh=sel=>{const y=panel.scrollTop;save();cart();panel.scrollTop=y;all('.line')[Math.min(j,panier.length-1)]?.querySelector(sel)?.focus({preventScroll:true})};
   el.querySelector('.inspect').onclick=()=>article(l.id,cart,true,l);
   el.querySelector('.remove').onclick=()=>{panier.splice(j,1);refresh('.remove')};
   for(const select of el.querySelectorAll('select'))select.onchange=()=>{
    const taille=el.querySelector('.taille-achat').value;
    const seul=el.querySelector('.format-achat')?.value==='seul';
    const autre=panier.find(a=>a!==l&&a.id===l.id&&a.s===taille&&!!a.seul===seul);
    if(!pieces.get(l.id).tailles.includes(taille)||(autre&&autre.n+l.n>99)){
     select.value=select.matches('.taille-achat')?l.s:l.seul?'seul':'edition';
     info.textContent=limite;info.hidden=false;return
    }
    if(autre){autre.n+=l.n;panier.splice(j,1)}
    else{l.s=taille;if(seul)l.seul=true;else delete l.seul}
    refresh('.'+select.className)
   };
   el.querySelectorAll('.step button').forEach((b,k)=>b.onclick=()=>{l.n+=k?1:-1;refresh(k?'.step button:last-child':'.step button')})
 })
}
function checkout(){
 const ticket=`<div class="receipt"><h3>Baddies Kill · Genève</h3>
 ${panier.map(l=>`<div class="between"><span>${l.n} × ${pieces.get(l.id).nom} · ${l.s}<small class="detail-format">${formule(l.id,l.seul)}</small></span><b>${pieces.get(l.id).prix*l.n} €</b></div>`).join('')}
 <div class="between grand"><span>Total</span><span>${total()} €</span></div></div>`;
 const disclaimer='<p class="sub">Simulation. Aucun paiement, aucune commande envoyée.</p>';
 show('Caisse fictive',`<h2 id="heading">Récapitulatif</h2>${ticket}${disclaimer}<div class="end"><button class="primary buy" id="simulate">Simuler l’achat ${icon('next')}</button><button class="secondary modify">Modifier le panier</button></div>`,cart);
 $('.modify').onclick=cart;
 $('#simulate').onclick=()=>{
   panier.length=0;save();
   show('Ticket de démonstration',`<h2 id="heading">Achat simulé</h2>${ticket}${disclaimer}<div class="end"><button class="primary return">${retourLibelle()}</button></div>`);
   $('.return').onclick=retourAchat
 }
}
