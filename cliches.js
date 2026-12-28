'use strict';
/* Le mur des clichés. La visiteuse remplit la pancarte du shooting et repart avec sa fiche, au format
   d'une story ou d'une publication. Tout se dessine dans la page : rien n'est envoyé nulle part. */
const delitsBK=['BEING BAD','TROP DE STYLE','VOL DE REGARDS','EXCÈS DE CONFIANCE','REFUS DE SOURIRE','RÉCIDIVE','PORT DE CHAPKA EN ÉTÉ','A EU RAISON TROP TÔT'];
async function planchesCliche(){
 if(!window.BKdata)await script('visite/donnees');
 const im=async u=>{const i=new Image();i.src=u;await i.decode();return i};
 return Promise.all([im(window.BKdata['portrait.webp']),im(window.BKdata['couronne.webp']),document.fonts.load('700 60px BK').catch(()=>{}),document.fonts.load('20px Code').catch(()=>{})])
}
function dessinerCliche(c,[portrait,couronne],{nom,objet,format}){
 const W=1080,H=format==='story'?1920:1350,x=c.getContext('2d');c.width=W;c.height=H;let g=971200;const r=()=>((g=(g*16807)%2147483647)-1)/2147483646;
 const N='#141014',mot=(s,a,b,k,t,l,al='left',pol='BK')=>{x.fillStyle=t;x.textAlign=al;x.font='700 '+k+'px "'+pol+'"';x.fillText(s,a,b,l)};
 // Mur gris lilas et toise du shooting, éclairés au flash.
 x.fillStyle='#aaa4b2';x.fillRect(0,0,W,H);
 const pas=H/(format==='story'?26:20);for(let i=0;i<40;i++){const y=pas*.7+i*pas,gros=i%2===0;if(y>H)break;x.fillStyle=N;x.fillRect(gros?150:64,y-(gros?4:1.5),W-2*(gros?150:64),gros?8:3);if(gros){const v=String(210-i*5);mot(v,40,y+17,48,N,96,'left','Arial');mot(v,W-40,y+17,48,N,96,'right','Arial')}}
 for(let i=0;i<9000;i++){x.fillStyle=i%2?'#ffffff12':'#1a141c12';x.fillRect(r()*W,r()*H,1+r()*3,1+r()*2)}
 const f=x.createRadialGradient(W*.5,H*.40,80,W*.5,H*.45,H*.62);f.addColorStop(0,'#ffffff66');f.addColorStop(.45,'#ffffff00');f.addColorStop(1,'#0b060dcc');x.fillStyle=f;x.fillRect(0,0,W,H);
 // Le portrait officiel, sans retouche, avec son ombre de flash décalée sur le mur.
 const story=format==='story',l=W*(story?.97:.87),h=l*portrait.height/portrait.width,px=(W-l)/2,py=story?205:16;
 const o=document.createElement('canvas');o.width=portrait.width;o.height=portrait.height;const z=o.getContext('2d');z.drawImage(portrait,0,0);z.globalCompositeOperation='source-in';z.fillStyle='#0a060c';z.fillRect(0,0,o.width,o.height);
 x.save();x.filter='blur(16px)';x.globalAlpha=.42;x.drawImage(o,px+34,py+22,l,h);x.restore();x.drawImage(portrait,px,py,l,h);
 // Bandeau noir du visuel officiel : le portrait s'y arrête net, comme sur le paquet.
 x.fillStyle='#100f10';x.fillRect(0,py+h-3,W,H-py-h+3);
 // Pancarte, tenue sous le menton : le visage reste entier.
 const bw=W*(story?.80:.665),bh=bw*.655,bx=(W-bw)/2,by=H-bh-(story?212:34);
 x.save();x.translate(bx+bw/2,by+bh/2);x.rotate(-.022);x.translate(-bw/2,-bh/2);x.shadowColor='#000b';x.shadowBlur=44;x.shadowOffsetY=20;x.fillStyle='#1b191a';x.fillRect(0,0,bw,bh);x.shadowColor='transparent';
 for(let i=0;i<3800;i++){x.fillStyle=['#ffffff0f','#00000045','#8a6a4a24'][i%3];x.fillRect(r()*bw,r()*bh,1+r()*8,1+r()*2)}
 x.strokeStyle='#a98f73';x.lineWidth=7;x.strokeRect(13,13,bw-26,bh-26);
 const B='#f0ebe0';mot('GENÈVE',bw/2,bh*.165,bh*.155,B,bw*.8,'center');mot('POLICE DEPARTMENT',bw/2,bh*.292,bh*.112,B,bw*.86,'center');
 const d=new Date(),date=[d.getDate(),d.getMonth()+1,d.getFullYear()].map(v=>String(v).padStart(2,'0')).join('/');
 [['NOM :',nom||'………………'],['DATE :',date+'   3 H 17'],['OBJET :',objet]].forEach(([a,v],i)=>{const y=bh*.355+i*bh*.155;x.fillStyle=B;x.fillRect(bw*.05,y,bw*.90,4);mot(a,bw*.07,y+bh*.118,bh*.096,B,bw*.22);mot(v,bw*.32,y+bh*.118,bh*.104,B,bw*.61)});
 x.fillStyle=B;x.fillRect(bw*.05,bh*.82,bw*.90,4);mot('N° 971200',bw*.07,bh*.93,bh*.078,B,bw*.4);mot('@oSe.art',bw*.93,bh*.93,bh*.078,B,bw*.4,'right');x.restore();
 // Signature : la couronne, tamponnée.
 const q=document.createElement('canvas');q.width=couronne.width;q.height=couronne.height;const k=q.getContext('2d');k.drawImage(couronne,0,0);k.globalCompositeOperation='source-in';k.fillStyle=secretsBK.complet?'#d9a441':'#d8100c';k.fillRect(0,0,q.width,q.height);
 x.save();x.translate(W-190,format==='story'?250:190);x.rotate(.16);x.globalAlpha=.94;x.drawImage(q,-62,-99,124,197);x.restore();
 if(format==='story'){x.fillStyle='#d8100c';x.fillRect(0,H-150,W,150);mot('BADDIES KILL',W/2,H-46,120,'#fff6e8',W*.8,'center')}
}
async function clichesBK(){
 show('Le mur des clichés',`<h2 id="heading">Ton cliché</h2>
  <div class="cliche-bk"><canvas id="cliche" aria-label="Aperçu de ta fiche"></canvas><i class="eclair-bk" aria-hidden="true"></i></div>
  <div class="fiche-cliche">
   <label>Ton nom ou ton blaze<input id="nom-cliche" maxlength="18" autocomplete="off" spellcheck="false" placeholder="LA BADDIE DU 1200"></label>
   <label>Objet<select id="objet-cliche">${(secretsBK.complet?['EST DE LA MAISON',...delitsBK]:delitsBK).map(d=>`<option>${d}</option>`).join('')}<option value="">Autre chose…</option></select></label>
   <label id="autre-cliche" hidden>À toi d’avouer<input maxlength="24" autocomplete="off" spellcheck="false"></label>
   <div class="angles" role="group" aria-label="Format"><button data-format="portrait" aria-pressed="true">Publication</button><button data-format="story" aria-pressed="false">Story</button></div>
  </div>
  <div class="end"><button class="primary" id="tirer">Tirer le cliché</button><p class="note">L’image reste sur ton appareil. Rien n’est envoyé.</p>${lienInsta('Tu la publies ? Identifie @ose.art')}</div>`);
 const c=$('#cliche'),nom=$('#nom-cliche'),objet=$('#objet-cliche'),autre=$('#autre-cliche'),etat={format:'portrait'};let P;
 const majuscules=s=>s.toLocaleUpperCase('fr').replace(/[^\p{L}\p{N} .,'’!?&#@*+-]/gu,'');
 const peindre=()=>P&&c.isConnected&&dessinerCliche(c,P,{nom:majuscules(nom.value.trim()),objet:objet.value||majuscules(autre.querySelector('input').value.trim())||'………………',format:etat.format});
 try{P=await planchesCliche()}catch{if(c.isConnected)$('.note').textContent='Le mur est indisponible pour le moment.';return}
 if(!c.isConnected)return;peindre();
 nom.oninput=peindre;autre.querySelector('input').oninput=peindre;objet.onchange=()=>{autre.hidden=!!objet.value;if(!objet.value)autre.querySelector('input').focus();peindre()};
 all('[data-format]').forEach(b=>b.onclick=()=>{etat.format=b.dataset.format;all('[data-format]').forEach(t=>t.setAttribute('aria-pressed',String(t===b)));c.parentNode.classList.toggle('story',etat.format==='story');peindre()});
 $('#tirer').onclick=()=>{
  sonBK.jouer('flash');visit?.eclair?.();const e=$('.eclair-bk');if(!reduced.matches)e.animate([{opacity:0},{opacity:1,offset:.08},{opacity:0}],{duration:620,easing:'ease-out'});
  peindre();exporter(c,'Baddies-Kill-Cliche-'+(majuscules(nom.value.trim()).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Z0-9]+/g,'-').replace(/^-|-$/g,'')||'Anonyme'))
 }
}
