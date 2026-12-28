'use strict';
/* Le seuil. Le paquet géant sur le quai (sources/facade.py) sert de bannière, puis de porte :
   elle remplit l'écran, le rideau de fer monte, on avance dans la boutique. Tant que le kiosque
   n'est pas prêt le rideau reste baissé et se soulève d'un cran à chaque étape chargée.
   Au retour, on recule et le rideau retombe. */
const seuilBK=(()=>{
 const F={"facade": {"l": 2720, "h": 1530, "x0": 0.43161764705882355, "y0": 0.5098039215686274, "x1": 0.5683823529411764, "y1": 0.8679738562091504, "yo": 0.7119140989729226, "ox": 0.33, "ol": 0.34, "vy": 0.78713, "flou": "data:image/webp;base64,UklGRtIAAABXRUJQVlA4IMYAAADwBACdASowABsAPu1mqk6ppaiiKqwBMB2JQBYdiVjhtFEif/5miwsfEhFZ7PFl45AA/vWZyON9OaP7nqjuMn/hOlpjyZMeuKjhabUM2/oQt4lgSAHlyZnnDZHc4oQyhs/CZ3WcfAEy0g9GwM0ODg0P6C8YIiufbkKs2+9r8wkkWHQmGeXOIMLZPamVySLkawG+4HQ/y/bY+VGTBnAUAjnQGpbEBXE8vvk0tm/tUDKpop2UwheZXZS2U758FICOPjHkTibAAAA="}, "mobile": {"l": 1170, "h": 2536, "x0": 0.23675213675213674, "y0": 0.5098580441640379, "x1": 0.7632478632478632, "y1": 0.8679022082018928, "yo": 0.7118972510139703, "ox": 0, "ol": 1, "vy": 0.78713, "flou": "data:image/webp;base64,UklGRuACAABXRUJQVlA4INQCAAAQEACdASowAGgAPu1orVCppaQirDQLETAdiWYAx2Rnxc2M0C4/Z2HrsqwJFwKXiNxjRcZsGzBziZ+wDyrkZ0GDSCS4s5mJnSDCyQbCv+f7/s5IRyrDTzKROB24TThR/rkce/ALO+4MrSSMS3CItzQw1wCenTka2YSCP8z6GFu5TiW9KKo/Yo4KAAD+98zXtiVnH8cMMf+03lUBUfNht1j2qNnDxE0hAkYjCieTiUwxjHr5oKECjeHQY5DwpwkJABHD6IjqqQ+/aNCXfditcwtRMpOMcP5j9hWmyTIlkUVH/pQxTw4FBSvQNtQEeHWHwg0D7spA0E/8cPUByHShWviplRiez86OQvigw4hIl3vs8gKvBARCudrH4gPJm+BN3Jc+ilb6JjDwdxUkgm0jjk5j9dXzIvRy0sC39g8fsY6h/BtAQrEpiycECgUvBHiofbRLVvFBkgAbFo2GQ7ZbF5NtnOQMKQDK7ZmY1XDnb8vEjss5mjYat0CHjRmuHO1+gt/qNiqsbzqhb8zOyl3CYLFHxGJ8XcL22XrvM8CMTGmhM3a52PfDdZplJ5xeAaDv6NPZF6+ln2l6H/nMTMVgBHUvz5zTJHajaXpW5KOL2p+Ga7UhwlohCe4l+USTUJwb57B4D9fGT7s8yQ1+ZrRvWWJ8FfcKxkvADWTNHs1jhwMyf/+6lV3+JpOj3rKGE1Gm4Rz8L1wkQXiRXrEvB6idQxiYAhUSeHksiP/qxJbsRn+P96Z7m71sYK6aSh4sYJxGhIPU74Ceg6SzYPwy6scMQlWClP6AyRpcCFwFrqYDdOhKniDDQxUjcqmCgAIvpF4isSfaa/yApdRslDYHnYBg71hp0KWH84C4Pr0d+eMu4FvqbNiusbJwbEL7H65tIzH3wdpGgvjnI5IJqKR7lJ3PJA+0IQUPyeIkBFCB2jYPtwi4ZdMNlh9d07D5CV8JKEVxggtk0AAA"}};
 const chemin=window.editionBK?'media/editions/'+window.editionBK+'/':'media/seuil/',D=14,HORIZON=.44,TELEPHONE=.62;
 const calme=()=>reduced.matches;
 const format=()=>innerWidth/innerHeight<TELEPHONE?'mobile':'facade';
 const borner=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t;
 const doux=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2;
 function monter(hote,avecSalle){
  let f=null,nom=null;
  const el=document.createElement('span');el.className='devanture';el.setAttribute('aria-hidden','true');hote.prepend(el);
  function choisir(){
   if(nom===format())return f;nom=format();f=F[nom];
   const pc=v=>(v*100).toFixed(4)+'%';
   el.innerHTML='<span class="pierre" style="background-image:url('+f.flou+')"><img class="mur" alt="" decoding="async" fetchpriority="high" src="'+chemin+nom+'.webp"><img class="leve" alt="" decoding="async" '+(avecSalle?'loading="lazy" ':'')+'src="'+chemin+nom+'-ouvert.webp" style="left:'+pc(f.ox)+';width:'+pc(f.ol)+'">'+'<i class="volutes"><i></i><i></i></i>'+'</span><span class="baie" style="left:'+pc(f.x0)+';top:'+pc(f.y0)+';width:'+pc(f.x1-f.x0)+';height:'+pc(f.y1-f.y0)+'">'+(avecSalle?'<img class="salle" alt="" loading="lazy" src="'+chemin+'salle.webp"><i class="lueur"></i>':'')+'<img class="fer" alt="" decoding="async" src="'+chemin+nom+'-rideau.webp"></span>';
   return f
  }
  return {el,choisir,get nom(){return nom},get f(){return f},$:s=>el.querySelector(s)}
 }
 // Bannière : toute la largeur de la façade, de l'enseigne au trottoir.
 const bouton=$('#entrer'),banniere=monter(bouton,true);
 function cadrerBanniere(){
  const f=banniere.choisir(),r=bouton.getBoundingClientRect();if(!r.width)return;
  const mob=banniere.nom==='mobile',haut=mob?.10:.02,bas=.99,l=Math.max(r.width,(mob?0:r.height/(.94-.10)*f.l/f.h)),h=l*f.h/f.l;
  // Si la bannière est plus haute que la zone utile, on centre ; sinon l'enseigne prime sur le trottoir.
  const libre=r.height-(bas-haut)*h;let y=-haut*h+(libre>0?libre/2:0);if(libre<0)y=-haut*h+libre;
  banniere.cadre={x:(r.width-l)/2,y:borner(y,r.height-h,0),l,h};
  Object.assign(banniere.el.style,{width:l+'px',height:h+'px',transform:'translate('+banniere.cadre.x+'px,'+banniere.cadre.y+'px)'})
 }
 cadrerBanniere();addEventListener('resize',cadrerBanniere);
 // Plein écran
 const seuil=document.createElement('div');seuil.id='seuil';seuil.hidden=true;
 seuil.innerHTML='<div class="cadre"><div class="averse"><i class="pluie-bk"></i><i class="pluie-bk"></i></div></div><p id="attente-bk" role="status"></p><button type="button" id="renoncer" hidden>Retour à la collection</button>';
 document.body.append(seuil);
 const cadre=seuil.firstElementChild,scene=monter(cadre,false),message=$('#attente-bk');
 let plein=null,tour=0,anims=[],levee=0,actif=false,vite=false;
 function cadrerPlein(){
  const f=scene.choisir(),a=f.l/f.h,h=Math.max(innerHeight*(scene.nom==='mobile'?1.04:1.26),innerWidth/a),l=h*a,milieu=(f.y0+f.y1)/2;
  plein={l,h,x:(innerWidth-l)/2,y:borner(innerHeight*(scene.nom==='mobile'?.60:.62)-h*milieu,innerHeight-h,0)};
  Object.assign(scene.el.style,{width:l+'px',height:h+'px',transform:poser(1,plein.y+f.vy*h)});
  // L'ouverture est percée dans la façade : la boutique se voit à travers.
  const p=(x,y)=>(x*100).toFixed(3)+'% '+(y*100).toFixed(3)+'%';
  scene.$('.pierre').style.clipPath='polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,'+[p(f.x0,f.y0),p(f.x1,f.y0),p(f.x1,f.y1),p(f.x0,f.y1),p(f.x0,f.y0)].join(',')+')';
  return plein
 }
 // Façade à l'échelle s, son point de fuite posé à la hauteur v de l'écran.
 function poser(s,v){return 'translate3d('+(innerWidth/2-plein.l*s/2)+'px,'+(v-scene.f.vy*plein.h*s)+'px,0) scale('+s+')'}
 const jouer=(el,kf,o)=>{const a=el.animate(kf,{fill:'both',...o});if(vite)a.playbackRate=3.2;anims.push(a);return a};
 const fini=a=>a.finished.catch(()=>{});
 function vider(){for(const a of anims)a.cancel();anims=[]}
 // Rectangle visible de la bannière. Hors champ : l'entrée tombe du haut de l'écran.
 function depuisBanniere(){
  cadrerBanniere();const r=bouton.getBoundingClientRect(),t=$('#shopfront header').getBoundingClientRect().bottom,haut=Math.max(r.top,t),bas=Math.min(r.bottom,innerHeight);
  if(!banniere.cadre||bas-haut<r.height*.35||banniere.nom!==scene.nom)return {clip:'inset(0 0 100% 0)',t:poser(1,plein.y+scene.f.vy*plein.h)};
  const c=banniere.cadre,s=c.l/plein.l;
  return {clip:'inset('+haut+'px '+(innerWidth-r.right)+'px '+(innerHeight-bas)+'px '+r.left+'px)',t:'translate3d('+(r.left+c.x)+'px,'+(r.top+c.y)+'px,0) scale('+s+')'}
 }
 // Le rideau s'arrête à mi-hauteur : le nom de la marque reste au-dessus de l'entrée.
 const course=(f,n)=>'translate3d(0,'+(-n*100*(f.y1-f.yo)/(f.y1-f.y0)).toFixed(3)+'%,0)';
 const pleinEcran=()=>({clip:'inset(0 0 0 0)',t:poser(1,plein.y+scene.f.vy*plein.h)});
 function soulever(n,duree,courbe='cubic-bezier(.3,.05,.2,1)'){
  const fer=scene.$('.fer'),lum=scene.$('.leve'),de=levee;levee=n;
  jouer(lum,{opacity:[borner(de*2.2),borner(n*2.2)]},{duration:duree,easing:'ease-out'});
  return jouer(fer,{transform:[course(scene.f,de),course(scene.f,n)]},{duration:duree,easing:courbe})
 }
 // Avancée : la façade s'écarte autour du point de fuite pendant que la salle vient à nous.
 function avancee(duree,sens,delai=0){
  const f=scene.f,y0=plein.y+f.vy*plein.h,y1=innerHeight*HORIZON,large=(f.x1-f.x0)*plein.l/innerWidth,s0=borner(Math.max(.44,large*1.05),.44,.985),N=44,A=[],B=[];
  for(let i=0;i<=N;i++){const t=i/N,e=doux(t),d=Math.max(.24,D*(1-e)),z=D/d,q=borner(e*2),v=Math.max(mix(y0,y1,q*q*(3-2*q)),innerHeight-(1-f.vy)*plein.h*z); // le quai couvre toujours le bas de l'écran
   // La salle couvre toujours l'ouverture, bord compris : jamais de noir autour d'elle.
   const cote=Math.min(1,large*z),haut=Math.min(v,(f.vy-f.yo)*plein.h*z)/y1,bas=Math.min(innerHeight-v,(f.y1-f.vy)*plein.h*z)/(innerHeight-y1);
   const s=i===N?1:Math.max(mix(s0,1,e**1.15),cote*1.01,haut*1.01,bas*1.01);
   A.push({transform:poser(D/d,v),offset:t});B.push({transform:'translate3d(0,'+(v-y1)+'px,0) scale('+s+')',offset:t})}
  if(sens<0){for(const K of [A,B]){K.reverse();K.forEach((k,i)=>k.offset=i/N)}}
  shop.style.transformOrigin='50% '+y1+'px';
  // Il pleut dehors, pas dedans.
  jouer(seuil.querySelector('.averse'),{opacity:sens>0?[1,1,0]:[0,1,1],offset:sens>0?[0,.42,.72]:[.28,.58,1]},{duration:duree,delay:delai,easing:'linear'});
  jouer(shop,B,{duration:duree,delay:delai,easing:'linear'});
  return jouer(scene.el,A,{duration:duree,delay:delai,easing:'linear'})
 }
 const phrases=['Elle est sortie fumer.','Elle revient dans 5 minutes.','Servez-vous, qu’elle a dit.','Le chat garde la caisse.','C’est ouvert. Enfin, presque.'];
 let horloge=0,porte=0;
 function patienter(oui){
  clearInterval(horloge);horloge=0;clearTimeout(porte);$('#renoncer').hidden=true;message.classList.remove('visible');if(!oui){message.textContent='';return}
  let n=0;const dire=()=>{message.textContent=phrases[n++%phrases.length];message.classList.add('visible')};
  horloge=setInterval(()=>{message.classList.remove('visible');setTimeout(()=>horloge&&dire(),260)},2600);setTimeout(()=>{if(horloge&&!message.textContent)dire()},850);
  // Réseau lent : on n'enferme personne derrière un rideau.
  porte=setTimeout(()=>{if(horloge)$('#renoncer').hidden=false},5200)
 }
 // On ressort toujours par la salle : le lac de la vitrine ne doit pas apparaître dans l'encadrement de la porte.
 function salleDerriere(){
  if(!(Math.cos(visit?.pose?.()?.[2]??0)<.9))return;
  const s=new Image();s.className='retour-salle';s.alt='';s.src=chemin+'salle.webp';shop.append(s);
  jouer(s,{opacity:[0,1]},{duration:240,easing:'ease-out'})
 }
 const oublierSalle=()=>shop.querySelector('.retour-salle')?.remove();
 function montrer(){
  vider();oublierSalle();vite=false;seuil.hidden=false;cadrerPlein();levee=0;actif=true;
  scene.$('.fer').style.transform='';scene.$('.leve').style.opacity='';seuil.style.opacity=''
 }
 function cacher(){vider();oublierSalle();patienter(false);seuil.hidden=true;seuil.classList.remove('noir');shop.classList.remove('sous-seuil');shop.style.removeProperty('transform-origin');actif=false;vite=false}
 // Étapes du chargement : chacune donne un cran au rideau, jamais plus d'un cinquième.
 let etapes=0;const TOTAL=11;
 function cran(){etapes++;if(actif&&seuil.dataset.phase==='attente'&&levee<.19){soulever(Math.min(.19,.03+.16*etapes/TOTAL),620);sonBK.jouer('cran',{vitesse:.92+.16*Math.random(),mini:240})}}
 addEventListener('etape-bk',cran);
 // Animations réduites demandées en cours de route : on arrive tout de suite.
 reduced.addEventListener('change',()=>{if(reduced.matches)for(const a of anims)a.finish()});
 $('#renoncer').onclick=()=>$('#collection').onclick();
 seuil.addEventListener('pointerdown',e=>{if(!actif||e.target.id==='renoncer')return;vite=true;for(const a of anims)a.playbackRate=3.2});
 return {format,get actif(){return actif},cran,
  // echanger : remplacer le site par la boutique, une fois l'écran couvert. pret : promesse du kiosque.
  async entrer({echanger,pret,direct=false}){
   const n=++tour,valable=()=>n===tour;montrer();seuil.classList.toggle('noir',direct);
   const fer=scene.$('.fer');await Promise.race([Promise.all([scene.$('.mur').decode(),fer.decode()]).catch(()=>{}),new Promise(r=>setTimeout(r,direct?1500:260))]);
   if(!valable())return false;
   if(!direct){
    const a=depuisBanniere(),b=pleinEcran();sonBK.charger();
    jouer(scene.el,{transform:[a.t,b.t]},{duration:560,easing:'cubic-bezier(.45,.02,.12,1)'});
    await fini(jouer(cadre,{clipPath:[a.clip,b.clip]},{duration:560,easing:'cubic-bezier(.45,.02,.12,1)'}));if(!valable())return false
   }
   shop.classList.add('sous-seuil');echanger();seuil.classList.remove('noir');seuil.dataset.phase='attente';patienter(true);
   if(etapes)soulever(Math.min(.12,.03+.16*etapes/TOTAL),420);
   // Sans nouvelle d'une étape, le rideau continue de céder très lentement.
   const lent=setTimeout(()=>{if(valable()&&seuil.dataset.phase==='attente')soulever(Math.max(levee,.15),2600,'linear')},700);
   await pret();clearTimeout(lent);if(!valable())return false;
   patienter(false);seuil.dataset.phase='ouverture';sonBK.jouer('rideau');sonBK.jouer('carillon',{delai:1.02});
   soulever(1,860,'cubic-bezier(.5,.0,.25,1)');
   await fini(avancee(1240,1,330));if(!valable())return false;
   delete seuil.dataset.phase;cacher();return true
  },
  async sortir({echanger}){
   const n=++tour,valable=()=>n===tour,ferme=seuil.dataset.phase==='attente';
   if(ferme){
    // Demi-tour avant l'ouverture : le rideau redescend, la façade reprend sa place.
    patienter(false);seuil.dataset.phase='sortie';soulever(0,200);
   }else{
   montrer();shop.classList.add('sous-seuil');levee=1;
   scene.$('.fer').style.transform=course(scene.f,1);scene.$('.leve').style.opacity=1;seuil.dataset.phase='sortie';
   salleDerriere();const recul=avancee(720,-1);await new Promise(r=>setTimeout(r,vite?120:430));if(!valable())return false;
   sonBK.jouer('chute',{delai:.09});const chute=soulever(0,330,'cubic-bezier(.6,.0,.9,.6)');await Promise.all([fini(recul),fini(chute)]);if(!valable())return false;
   }
   if(!ferme)jouer(scene.$('.fer'),{transform:['translate3d(0,0,0)','translate3d(0,-1.6%,0)','translate3d(0,0,0)']},{duration:170});
   echanger();shop.classList.remove('sous-seuil');
   const a=pleinEcran(),b=depuisBanniere();
   jouer(scene.el,{transform:[a.t,b.t]},{duration:520,delay:90,easing:'cubic-bezier(.5,.02,.12,1)'});
   await fini(jouer(cadre,{clipPath:[a.clip,b.clip]},{duration:520,delay:90,easing:'cubic-bezier(.5,.02,.12,1)'}));if(!valable())return false;
   delete seuil.dataset.phase;cacher();return true
  },
  annuler(){tour++;delete seuil.dataset.phase;cacher()}
 }
})();
