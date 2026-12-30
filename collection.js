'use strict';
// Catalogue local. Un article hors décor peut se limiter à deux photos, sans GLB.
// Les noms de fichiers et identifiants sont stables, l'ordre de la liste est libre.
const catalogue=[
 // 28 décembre 2026 : le noir existe imprimé au dos ou imprimé devant, jamais les deux.
 {id:'tee-noir',nom:'T-shirt noir',couleur:'Noir',prix:35,pose:'dos',modele:'tee-noir',version:'au dos',impression:'Au dos ou devant'},
 {id:'tee-blanc',nom:'T-shirt blanc',couleur:'Blanc',prix:39,pose:'dos',modele:'tee-blanc',impression:'Dos et poitrine'},
 {id:'deb-blanc',nom:'Débardeur',couleur:'Blanc',prix:30,pose:'face',modele:'deb-blanc',impression:'Poitrine'},
 {id:'tee-noir-avant',nom:'T-shirt noir',couleur:'Noir',prix:35,pose:'face',modele:'tee-noir-avant',version:'devant',variante:'tee-noir'}
];
// Aucun paiement sur le site : le panier devient un message, oSe répond et gère la vente.
// whatsapp : numéro au format international, chiffres seulement (ex. '41790000000'). Vide, le bouton n'apparaît pas.
const commandeBK=Object.freeze({email:'ose.art.contact@gmail.com',whatsapp:''});
// Abi, 30 décembre 2026 : prix en francs suisses. Une seule ligne à changer pour une autre monnaie.
const monnaie='CHF',montant=n=>(Number.isInteger(n)?String(n):n.toFixed(2).replace('.',','))+' '+monnaie;
if(typeof window!=='undefined')window.montantBK=montant;
// Livraison offerte à partir de ce total, en Suisse comme en Europe.
const livraison=Object.freeze({suisse:10,europe:7.5,offerte:100});
const texteLivraison=t=>t>=livraison.offerte?'Livraison offerte en Suisse et en Europe.':'Livraison : '+montant(livraison.suisse)+' en Suisse, '+montant(livraison.europe)+' en Europe. Offerte dès '+montant(livraison.offerte)+'.';
const rayons={
 // Les vêtements du mur de droite se regardent sans prix.
 portants:['tee-noir','tee-blanc','deb-blanc'],
 // Le prix s'ouvre depuis l'emballage : cartouches au comptoir, canettes dans les frigos.
 cartouches:['tee-noir','tee-blanc'],
 canettes:['deb-blanc','deb-blanc','deb-blanc']
};
// Demande d'Abi du 22 décembre 2026 : les éditions dont le design n'est pas prêt restent
// exposées sans être cliquables. Ajouter 'bleu' ou 'violet' ici le jour où elles sortent.
const editionsDisponibles=['rouge'];
if(typeof window!=='undefined')window.editionsDisponibles=editionsDisponibles;
// Contenu des paquets. Ce n'est pas un article du panier : aucun prix n'a été communiqué.
const stickersBK=Object.freeze({id:'stickers',nom:'3 stickers',couleur:'Violet, rouge, bleu',pose:'face',statut:'demo'});
// Les chips d'Abi. Elles n'existent pas : c'est toute la blague.
const chipsBK=Object.freeze({id:'chips',nom:'Chips Baddies Kill',couleur:'Goût concept',pose:'face',statut:'demo'});
// La chute, une fois la composition lue. Même texte avec ou sans 3D.
const aveuChips='<strong>Haha, tu m’as trouvé.</strong><p>Je suis qu’un concept. J’existe pas vraiment. On a juste poussé le truc un peu loin.</p><small>Aucune chips n’a été maltraitée. Aucune n’a été produite non plus.</small>';
const clips=[
 {id:'prise',title:'De main en main',time:'00:07',desc:'Au comptoir',piece:null},
 {id:'asphalte',title:'Baddies Kill',time:'00:09',desc:'Genève, la nuit',piece:null},
 {id:'regard',title:'Sans détour',time:'00:07',desc:'Le débardeur',piece:'deb-blanc'},
 {id:'surveillance',title:'Surveillance',time:'00:13',desc:'Archives du kiosque',piece:null}
];
const statuts={demo:'Démo',disponible:'Disponible',dernieres_pieces:'Dernières pièces',archive:'Archive',bientot:'Bientôt'};
const enVente=p=>!!p&&['demo','disponible','dernieres_pieces'].includes(p.statut);
const tarif=p=>enVente(p)?montant(p.prix):p?statuts[p.statut]:'Indisponible';
const miniature=p=>'media/'+p.photo+'-'+p.pose+'.webp';
const codeValide=v=>typeof v==='string'&&/^[a-z][a-z0-9-]{0,62}$/.test(v)&&!['constructor','prototype'].includes(v);
const tailleValide=s=>typeof s==='string'&&/^[A-Z0-9-]{1,6}$/.test(s);
function indexer(liste){
 const produits=new Map();
 for(const p of liste){
  const fiche={tailles:['S','M','L','XL'],statut:'demo',photo:p.id,...p};
  if(!codeValide(p.id)||/^(radio|stickers|cart|door|secret|items|sticker|chips|cam04|film\d+|can\d+|case\d+|pack\d+)$/.test(p.id)||
     produits.has(p.id)||!codeValide(fiche.photo)||(p.modele&&!codeValide(p.modele))||
     ![p.nom,p.couleur].every(v=>typeof v==='string'&&v.trim()&&!/[<>"&]/.test(v))||
     !Object.hasOwn(statuts,fiche.statut)||!['dos','face'].includes(p.pose)||
     !Number.isSafeInteger(p.prix)||p.prix<0||p.prix>99999||
     !Array.isArray(fiche.tailles)||!fiche.tailles.length||!fiche.tailles.every(tailleValide)||
     new Set(fiche.tailles).size!==fiche.tailles.length)throw Error('Fiche invalide ou identifiant en double');
  produits.set(p.id,Object.freeze(fiche))
 }
 return produits
}
const pieces=indexer(catalogue);
const emballages=new Map();
for(const [type,ids] of [['pack',['stickers','stickers']],['case',rayons.cartouches],['can',rayons.canettes]]){
 ids.forEach((id,i)=>emballages.set(type+i,Object.freeze({type,id,code:type+i})))
}
emballages.set('chips0',Object.freeze({type:'chips',id:'chips',code:'chips0'}));
if(!rayons.portants.length||new Set(rayons.portants).size!==rayons.portants.length||!rayons.portants.every(codeValide))throw Error('Emplacements distincts requis');
if(rayons.cartouches.length!==2||rayons.canettes.length!==3)throw Error('Deux cartouches et trois frigos requis');
for(const id of [...rayons.cartouches,...rayons.canettes])if(!rayons.portants.includes(id))throw Error('Emballage sans pièce au mur');
// Emballage qui donne le prix d'une pièce, par exemple case0 ou can0.
// Une variante de taille ou de série peut réutiliser un modèle déjà exposé.
for(const p of pieces.values())if(p.emballage){
 const source=pieces.get(emballages.get(p.emballage)?.id);
 if(!source?.modele||p.modele!==source.modele||p.pose!==source.pose)throw Error('Modèle incompatible avec cet emballage')
}
// Les versions d'une même pièce partagent sa carte, sa place au mur et son emballage.
const baseDe=id=>pieces.get(id)?.variante||id;
const versionsDe=id=>{const b=baseDe(id),l=[...pieces.values()].filter(p=>baseDe(p.id)===b);return l.length>1?l:[]};
const libelle=p=>p.nom+(p.version?' imprimé '+p.version:'');
for(const p of pieces.values())if(p.variante&&(!pieces.has(p.variante)||pieces.get(p.variante).variante||!p.version))throw Error('Version sans pièce de base');
const emballageDe=(ref,id=baseDe(ref))=>pieces.get(id)?.emballage||
 (rayons.cartouches.includes(id)?'case'+rayons.cartouches.indexOf(id):
 rayons.canettes[1]===id?'can1':rayons.canettes.includes(id)?'can'+rayons.canettes.indexOf(id):null);
// Seul ce tableau conserve les positions du tag v5-pre-remaster, web/boutique.js.
const legacyV2=Object.freeze(['veste-jean','tee-noir','tee-blanc','deb-blanc']);
const cle='bk.rouge.v3';
const formatDe=ref=>{const id=baseDe(ref);return id==='deb-blanc'?'Canette':id==='tee-noir'||id==='tee-blanc'?'Cartouche':null};
const formule=(id,seul)=>seul||!formatDe(id)?'Vêtement seul':'En '+formatDe(id).toLowerCase()+(formatDe(id)==='Cartouche'?' avec 3 stickers':'');
function restaurer(stock,produits){
 let alerte='',memoire=false,lectureSeule=false;
 const lignes=[],exclure=()=>alerte='Certaines lignes invalides ou indisponibles ont été retirées.';
 let valeur,ancien;
 try{
  valeur=stock.getItem(cle);
  ancien=valeur===null;
  if(ancien)valeur=stock.getItem('bk.rouge.v2')
 }catch{memoire=true}
 if(valeur!==null&&!memoire){
  try{
   if(valeur.length>100000)throw Error();
   const brut=JSON.parse(valeur);
   const liste=ancien?brut:brut?.version===3?brut.lignes:null;
   if(!Array.isArray(liste)||liste.length>1000)throw Error();
   for(const l of liste){
    if(!l||typeof l!=='object'||Array.isArray(l)){exclure();continue}
    const id=ancien?(Number.isInteger(l.i)?legacyV2[l.i]:null):l.id;
    const p=produits.get(id);
    if(!enVente(p)||!p.tailles.includes(l.s)||!Number.isInteger(l.n)||l.n<1||l.n>99){exclure();continue}
    if(l.seul!==undefined&&typeof l.seul!=='boolean'){exclure();continue}
    const seul=!!l.seul;
    const ligne=lignes.find(a=>a.id===id&&a.s===l.s&&!!a.seul===seul);
    if(ligne){
     if(ligne.n+l.n>99)alerte='Quantité limitée à 99 par pièce et par taille.';
     ligne.n=Math.min(99,ligne.n+l.n)
    }else lignes.push({id:p.id,s:p.tailles.find(t=>t===l.s),n:l.n,...(seul?{seul:true}:{})})
   }
  }catch{
   // Une version inconnue reste en place pour permettre sa récupération.
   alerte='Panier illisible. Les données d’origine sont conservées.';
   lectureSeule=!ancien
  }
 }
 // Une enveloppe v3 même vide bloque la réimportation. Un seul setItem, jamais d'écriture sur v2.
 function ecrire(){
  if(!memoire&&!lectureSeule)try{stock.setItem(cle,JSON.stringify({version:3,lignes}))}catch{memoire=true}
 }
 if(valeur!==null&&(ancien||alerte))ecrire();
 return {lignes,ecrire,get message(){return [alerte,lectureSeule?'Format incompatible. Ce panier restera temporaire.':'',memoire?'Stockage indisponible. Panier temporaire.':''].filter(Boolean).join(' ')}}
}
