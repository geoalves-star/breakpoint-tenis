// =============== brasões dos torneios (desenhos originais) ===============
const SURFC={hard:['#3f7fd6','#173c75'],clay:['#e0763f','#7a3214'],grass:['#4fb062','#1d5a2a']};
const TIERC={GS:'#f5c84c',FIN:'#f5c84c',OLY:'#f5c84c',M1000:'#c9b3ff',A500:'#7fe0f0',A250:'#d9e3ea',C175:'#b9c4cc',C125:'#b9c4cc',C100:'#b9c4cc',C75:'#a9b3ba',C50:'#a9b3ba',M25:'#c79a6a',M15:'#c79a6a',JGS:'#f5c84c',J500:'#9be26a',J300:'#9be26a',J200:'#9be26a',J100:'#9be26a',J60:'#9be26a',J30:'#9be26a',TEAM:'#f5c84c'};
function monogram(ev){const nm=(ev.name||'').replace(/ Juvenil$/,'');const OV={'US Open':'USO','Wimbledon':'W','Roland Garros':'RG','Nitto ATP Finals':'F','WTA Finals':'F','Australian Open':'AO'};if(OV[nm])return OV[nm];
 if(/^(Challenger|ITF|WTA 125|J\d)/.test(nm)){const c=(ev.city||nm.split(' ').slice(-1)[0]).replace(/[^A-Za-zÀ-ú]/g,'');return c.slice(0,2).toUpperCase()}
 if(ev.tier==='OLY')return'JO';
 if(['M1000','A500','A250'].includes(ev.tier)&&ev.city&&!(S&&S.me&&S.me.ownT&&S.me.ownT.name===nm)){const cw=ev.city.replace(/^'s-/,'').split(/[\s\-]+/).filter(x=>x&&!/^(de|do|da|des|la|le)$/i.test(x));return (cw.length>1?cw.slice(0,2).map(x=>x[0]).join(''):cw[0].normalize('NFD').replace(/[\u0300-\u036f]/g,'').slice(0,3)).toUpperCase()}
 const w=nm.split(/[\s\-']+/).filter(x=>x&&!/^(de|do|da|d|the|of|e|ATP|WTA|Nitto|Rolex|Mutua|\(J500\))$/i.test(x));
 if(w.length===1)return w[0].slice(0,2).toUpperCase();return w.slice(0,3).map(x=>x[0]).join('').toUpperCase()}
function emblemSVG(ev,sz){const t=ev.tier,sf=SURFC[ev.surf]||SURFC.hard,rc=TIERC[t]||'#d9e3ea',mono=monogram(ev),id='e'+t+ev.surf,fs=mono.length>=3?24:mono.length===2?30:38,jr=t.startsWith('J');
 let shape;
 if(t==='GS'||t==='JGS'){const leaves=Array.from({length:9},(_,i)=>{const a=(200+i*16)*Math.PI/180,x=50+40*Math.cos(a),y=52+40*Math.sin(a);return `<ellipse cx="${x}" cy="${y}" rx="6" ry="2.6" transform="rotate(${200+i*16+90} ${x} ${y})" fill="${rc}"/><ellipse cx="${100-x}" cy="${y}" rx="6" ry="2.6" transform="rotate(${-(200+i*16+90)} ${100-x} ${y})" fill="${rc}"/>`}).join('');shape=`<circle cx="50" cy="50" r="33" fill="url(#g${id})" stroke="${rc}" stroke-width="3"/>${leaves}`}
 else if(t==='FIN'){const pts=Array.from({length:10},(_,i)=>{const r=i%2?22:44,a=-Math.PI/2+i*Math.PI/5;return(50+r*Math.cos(a)).toFixed(1)+','+(52+r*Math.sin(a)).toFixed(1)}).join(' ');shape=`<polygon points="${pts}" fill="url(#g${id})" stroke="${rc}" stroke-width="3" stroke-linejoin="round"/>`}
 else if(t==='M1000')shape=`<path d="M50 6 L88 18 L84 58 C80 76 66 88 50 95 C34 88 20 76 16 58 L12 18Z" fill="url(#g${id})" stroke="${rc}" stroke-width="3.5"/>`;
 else if(t==='A500')shape=`<polygon points="50,6 89,28 89,72 50,94 11,72 11,28" fill="url(#g${id})" stroke="${rc}" stroke-width="3.5" stroke-linejoin="round"/>`;
 else if(t==='A250')shape=`<rect x="10" y="10" width="80" height="80" rx="22" fill="url(#g${id})" stroke="${rc}" stroke-width="3.5"/>`;
 else if(t==='OLY')shape=`<path d="M34 4 L50 30 L66 4" fill="none" stroke="#3f7fd6" stroke-width="9"/><circle cx="50" cy="60" r="34" fill="url(#g${id})" stroke="${rc}" stroke-width="4"/><circle cx="50" cy="60" r="26" fill="none" stroke="${rc}" stroke-width="1.5" opacity=".6"/>`;
 else shape=`<circle cx="50" cy="50" r="42" fill="url(#g${id})" stroke="${rc}" stroke-width="${t.startsWith('C')?3:2.5}"/>`;
 const ty=t==='OLY'?60:t==='M1000'?52:52;
 return `<svg viewBox="0 0 100 100" width="${sz}" height="${sz}"><defs><linearGradient id="g${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sf[0]}"/><stop offset="1" stop-color="${sf[1]}"/></linearGradient></defs>${shape}
 <path d="M${t==='M1000'?22:18} ${ty+18} Q50 ${ty+30} ${t==='M1000'?78:82} ${ty+18}" stroke="#ffffff" stroke-width="1.6" fill="none" opacity=".35"/>
 <text x="50" y="${ty}" text-anchor="middle" dominant-baseline="central" font-family="system-ui,sans-serif" font-weight="900" font-size="${fs}" fill="#ffffff" style="paint-order:stroke" stroke="#0005" stroke-width="2">${esc(mono)}</text>
 ${jr?`<text x="50" y="${ty+24}" text-anchor="middle" font-size="10" font-weight="800" fill="${rc}" font-family="system-ui">JR</text>`:''}${t==='FIN'?'':''}</svg>`}
const emb=(ev,sz=40)=>ev?`<div class="emb" style="width:${sz}px;height:${sz}px">${emblemSVG(ev,sz)}<span class="embf">${isoFlag(ev.iso||'UN')}</span></div>`:'';
function tierEv(t,name){const ev=findEvByName(name);return ev||{tier:t,name,surf:'hard',iso:'UN',city:''}}
function findEvByName(name){S._evc=S._evc||{};if(S._evc[name])return S._evc[name];for(let k=0;k<52;k++){const e=weekEvents(k).find(x=>x.name===name);if(e){S._evc[name]={tier:e.tier,name:e.name,surf:e.surf,iso:e.iso,city:e.city};return S._evc[name]}}return null}


const MAJOR={GS:['GRAND SLAM','gs'],M1000:[null,'m1'],FIN:['FINAL DA TEMPORADA','fin'],OLY:['JOGOS OLÍMPICOS','oly'],JGS:['GRAND SLAM JUVENIL','gs']};
const majTag=t=>{const M=MAJOR[t];if(!M)return'';return M[0]||(CIRC()==='WTA'?'WTA 1000':'MASTERS 1000')};
const isMaj=t=>!!MAJOR[t];


