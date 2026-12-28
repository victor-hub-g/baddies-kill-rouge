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
window.seuilBK={format:()=>'facade',actif:false,cran(){},annuler(){},async entrer({echanger,pret}){echanger();await pret();return true},async sortir({echanger}){echanger();return true}};
window.distributeurBK={ouvrir(){},fermer(){},prioritaire:()=>false,ouvert:false,demarrer(){}};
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
// Seule adresse du compte pour tous les panneaux. L'accueil porte la sienne dans index.html.
const lienInsta=(texte,cls='insta-bk')=>`<a class="${cls}" href="https://www.instagram.com/ose.art/" target="_blank" rel="noopener noreferrer">${icon('insta')}${texte}</a>`;
const avis='<p class="note">Prix indicatifs · Rien à payer sur le site</p>';
// Dos ou devant : deux impressions d'une même pièce, au choix.
function choixVersion(p){
 const l=versionsDe(p.id);if(!l.length)return '';
 return '<div class="versions"><div class="between"><h3>Imprimé</h3>'+(p.variante?'<span class="sub">Aperçu 3D, photos à venir</span>':'')+'</div><div class="deux-choix" role="group" aria-label="Côté imprimé">'+l.map(v=>`<button data-version="${v.id}" aria-pressed="${v===p}">${v.version==='devant'?'Devant':'Au dos'}</button>`).join('')+'</div></div>'
}
function lierVersions(zone,suite){
 for(const b of zone.querySelectorAll('[data-version]'))b.onclick=()=>{if(b.getAttribute('aria-pressed')==='true')return;suite(b.dataset.version);zone.querySelector('[data-version="'+b.dataset.version+'"]')?.focus({preventScroll:true})}
}
function liste(){
 show('Boutique Rouge',`<h2 id="heading">Les pièces</h2>
  <div class="shelf">${[...pieces.values()].filter(p=>!p.variante).map(p=>`<button class="entry" data-piece="${p.id}"><div><img loading="lazy" src="${miniature(p)}" alt=""></div><h3>${p.nom}</h3><span class="sub">${p.couleur}</span></button>`).join('')}</div>
  <div class="end"><button id="special" class="secondary">${icon('play')} Les films</button></div>`);
 all('.entry').forEach(el=>el.onclick=()=>article(el.dataset.piece,liste,false));$('#special').onclick=()=>special(liste)
}
// Le programme de la boutique est défini dans nuit.js.
window.tissus={};const promises=Object.create(null);
function script(name){
 if(window.editionBK&&name==='visite/sonde')return Promise.resolve();
 if(!promises[name])promises[name]=new Promise((resolve,reject)=>{
  const s=document.createElement('script');s.src='media/'+name+(window.editionBK&&/ombres|facade/.test(name)?'-'+window.editionBK:'')+'.js'+(location.protocol==='https:'?'?bk=18':'');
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
 show(p.statut==='demo'?'Genève':statuts[p.statut],`<div class="between"><h2 id="heading">${p.nom}</h2>${vente?`<span class="price">${tarif(p)}</span>`:''}</div>
 <div class="stage"></div>
 <div class="angles" role="group" aria-label="Vue du vêtement">
 <button data-side="face">Devant</button><button data-side="dos">Dos</button><button ${p.modele?'':'hidden'} data-side="volume">${icon('cube')} 360°</button></div>
 ${choixVersion(p)}<div ${achat?'':'hidden'}>${achat?choixFormat(id,choix?.seul):''}<div class="between"><h3>Taille</h3><span class="sub">${p.couleur}</span></div>
 <div class="sizes" role="group" aria-label="Choisir la taille">${p.tailles.map(s=>`<button aria-pressed="false">${s}</button>`).join('')}</div></div>
 <div class="end"><button ${achat?'':'hidden'} disabled id="add" class="primary buy">Choisir une taille</button>
 ${!vente&&boite?`<button id="boite" class="primary">${boite.startsWith('can')?'Voir la canette':'Voir la cartouche'} ${icon('next')}</button>`:''}${vente?avis:''}</div>`,back);
 if($('#boite'))$('#boite').onclick=()=>emballage(boite,null,p.id);
 const stage=$('.stage');
 const picture=()=>`<img src="media/${p.photo}-${side}.webp" alt="${libelle(p)}, vu de ${side}">`;
 function angle(view){
  stop3D();
  all('.angles [data-side]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.side===view)));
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
 all('.angles [data-side]').forEach(b=>b.onclick=()=>angle(b.dataset.side));lierVersions(panel,v=>article(v,back,vente,{...choix,s:taille}));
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
  <div><div class="between"><h3>${p.nom}${p.version?`<small class="detail-format">Imprimé ${p.version}</small>`:''}</h3><span class="price">${n*p.prix} €</span></div>
  ${choixFormat(id,seul)}
  <div class="row"><select class="taille-achat" aria-label="Taille ${p.nom}">${p.tailles.map(t=>`<option ${t===s?'selected':''}>${t}</option>`).join('')}</select>
  <div class="step"><button aria-label="Diminuer" ${n===1?'disabled':''}>−</button>${n}<button aria-label="Augmenter" ${n===99?'disabled':''}>+</button></div>
  <button class="remove">Retirer</button></div></div></div>`
 }).join('');
 show('Baddies Kill',`<h2 id="heading">Panier</h2><p id="basket-info" role="status" hidden></p>${list?`<div>${list}</div>
 <div class="end"><div class="between"><span class="grand">Total indicatif</span><strong class="grand">${total()} €</strong></div>
 <button class="primary buy" id="checkout">Commander ${icon('next')}</button>
 <button class="secondary return">${retourLibelle()}</button>${avis}</div>`:`<div class="empty">${icon('bag')}<h3>Ton panier est vide</h3></div><div class="end"><button class="primary return">${retourLibelle()}</button></div>`}`);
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
// La commande part par message, écrit ici et envoyé par la personne depuis sa propre messagerie.
// Le site n'envoie rien, n'enregistre ni le prénom ni la ville, et n'encaisse rien.
function messageCommande({prenom='',ville=''}={}){
 const propre=v=>v.replace(/\s+/g,' ').trim().slice(0,80);
 const lignes=panier.map(l=>{const p=pieces.get(l.id);return '- '+l.n+' × '+libelle(p)+', taille '+l.s+', '+formule(l.id,l.seul).toLowerCase()+' ('+p.prix*l.n+' €)'});
 return ['Bonjour oSe,','','Je voudrais commander :',...lignes,'','Total indicatif : '+total()+' €',...(propre(prenom)?['Prénom : '+propre(prenom)]:[]),...(propre(ville)?['Ville et pays : '+propre(ville)]:[]),'','Peux-tu me confirmer le prix, le paiement et la livraison ?','Merci !'].join('\n')
}
function adressesCommande(texte){
 const e=encodeURIComponent,sujet=e('Commande Baddies Kill');
 return {gmail:'https://mail.google.com/mail/?view=cm&fs=1&to='+e(commandeBK.email)+'&su='+sujet+'&body='+e(texte),
  mail:'mailto:'+commandeBK.email+'?subject='+sujet+'&body='+e(texte.replace(/\n/g,'\r\n')),
  whatsapp:/^[1-9]\d{7,14}$/.test(commandeBK.whatsapp)?'https://wa.me/'+commandeBK.whatsapp+'?text='+e(texte):null}
}
function checkout(){
 if(!panier.length)return cart();
 const ticket=`<div class="receipt"><h3>Baddies Kill · Genève</h3>
 ${panier.map(l=>`<div class="between"><span>${l.n} × ${libelle(pieces.get(l.id))} · ${l.s}<small class="detail-format">${formule(l.id,l.seul)}</small></span><b>${pieces.get(l.id).prix*l.n} €</b></div>`).join('')}
 <div class="between grand"><span>Total indicatif</span><span>${total()} €</span></div></div>`;
 // Au téléphone, le lien d'adresse ouvre l'application de messagerie. Sur ordinateur, Gmail s'ouvre dans un onglet.
 const doigt=matchMedia('(pointer:coarse)').matches,wa=!!adressesCommande('').whatsapp;
 const bouton=(id,texte,cls,onglet)=>`<a class="${cls}" id="${id}" href="#" ${onglet?'target="_blank" rel="noopener noreferrer"':''}>${texte}</a>`;
 const mail=c=>bouton('par-mail',doigt?'Envoyer par e-mail':'Autre messagerie',c),gmail=c=>bouton('par-gmail',doigt?'Gmail sur le web':'Envoyer par Gmail',c,true),whats=wa?bouton('par-whatsapp','Envoyer par WhatsApp','primary buy',true):'';
 show('Commande',`<h2 id="heading">Ta commande</h2>${ticket}
 <p class="texte-commande">Pas de paiement ici. Ta commande part dans un message à oSe, qui te répond pour le prix, le paiement et la livraison.</p>
 <div class="coordonnees"><label>Prénom <input id="prenom" maxlength="80" autocomplete="given-name" placeholder="Facultatif"></label><label>Ville et pays <input id="ville" maxlength="80" autocomplete="off" placeholder="Facultatif"></label></div>
 <div class="end">${whats}${doigt?mail(wa?'secondary':'primary buy')+gmail('secondary'):gmail(wa?'secondary':'primary buy')+mail('secondary')}
 <button class="secondary" id="copier">Copier le message</button><p class="note" id="etat-commande" role="status"></p><button class="lien-commande modify">Modifier le panier</button></div>`,cart);
 const saisie=()=>messageCommande({prenom:$('#prenom').value,ville:$('#ville').value});
 const lier=()=>{const a=adressesCommande(saisie());$('#par-mail').href=a.mail;$('#par-gmail').href=a.gmail;if(wa)$('#par-whatsapp').href=a.whatsapp};
 lier();$('#prenom').oninput=$('#ville').oninput=lier;
 $('.modify').onclick=cart;
 for(const a of all('#par-mail,#par-gmail,#par-whatsapp'))a.addEventListener('click',()=>{const texte=saisie();setTimeout(()=>commandePrete(texte),500)});
 $('#copier').onclick=async()=>{
  const texte=saisie();
  try{await navigator.clipboard.writeText(texte);$('#etat-commande').textContent='Message copié. Colle-le dans un e-mail à '+commandeBK.email+' ou en message privé à @ose.art.'}
  catch{afficherMessage(texte)}
 }
}
// Copie refusée par le navigateur : le texte s'affiche, déjà sélectionné.
function afficherMessage(texte){
 let z=$('#texte-brut');if(!z){z=document.createElement('textarea');z.id='texte-brut';z.readOnly=true;z.rows=8;z.setAttribute('aria-label','Message de commande');$('#copier').after(z)}
 z.value=texte;z.focus();z.select();$('#etat-commande').textContent='Copie ce texte et envoie-le à '+commandeBK.email+'.'
}
function commandePrete(texte){
 if(!panel.open||!$('#copier'))return;
 show('Commande',`<h2 id="heading">Encore un geste</h2><p class="texte-commande">Le message est prêt dans ta messagerie. Il ne part que quand tu appuies sur Envoyer. Ensuite, oSe te répond.</p>
 <div class="end"><button class="primary buy" id="partie">C’est envoyé, vider le panier</button><button class="secondary modify">Rien ne s’est ouvert</button>${lienInsta('Écrire à @ose.art','secondary')}</div>`,checkout);
 $('.modify').onclick=()=>{checkout();afficherMessage(texte)};
 $('#partie').onclick=()=>{
  panier.length=0;save();
  show('Commande',`<h2 id="heading">Merci !</h2><p class="texte-commande">oSe te répond par message. En attendant, la suite se passe sur Instagram.</p><div class="end">${lienInsta('Suivre @ose.art','primary')}<button class="secondary return">${retourLibelle()}</button></div>`);
  $('.return').onclick=retourAchat
 }
}
