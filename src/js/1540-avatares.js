// =============== avatares ===============
const SKIN=['#f5d5bd','#e9b994','#d09a6e','#b07848','#8a5634','#5e3a22'];
const HAIRC=['#1c1410','#4a2d1a','#8a5a2b','#d9b064','#a8401f','#9aa0a6'];
const HAIRS={curto:'Curto',raspado:'Raspado',cacheado:'Cacheado',medio:'Médio',longo:'Longo',rabo:'Rabo de cavalo',coque:'Coque'};
const ACC={nada:'Nada',faixa:'Faixa',bone:'Boné',viseira:'Viseira'};
const SHIRT=['#c8f04f','#ffffff','#2f6bff','#ff5fa2','#ff7a3d','#1d1d1d','#7b5cff','#18b39b'];
function seeded(n){let t=n*2654435761>>>0;return()=>{t+=0x6D2B79F5;let x=Math.imul(t^t>>>15,1|t);x^=x+Math.imul(x^x>>>7,61|x);return((x^x>>>14)>>>0)/4294967296}}
function aiAv(p){const r=seeded(p.id*7+3),f=CIRC()==='WTA',pk=a=>a[Math.floor(r()*a.length)];
 return{g:f?'f':'m',ey:Math.floor(r()*5),sk:Math.floor(r()*6),h:f?pk(['rabo','rabo','longo','coque','medio','curto']):pk(['curto','curto','raspado','cacheado','medio']),hc:Math.floor(r()*(f?5:6)),a:pk(['nada','nada','faixa','bone','viseira']),sh:Math.floor(r()*8),bs:f?0:pk([0,0,0,1,1,2,3,4]),ac:Math.floor(r()*8),wb:r()<.35?Math.floor(r()*8):-1,tt:r()<.12}}
function shade(hex,f){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const t=f<0?0:255,p=Math.abs(f);r=Math.round((t-r)*p+r);g=Math.round((t-g)*p+g);b=Math.round((t-b)*p+b);return'#'+((1<<24)|(r<<16)|(g<<8)|b).toString(16).slice(1)}
const EYEC=['#5a3a22','#2b1b10','#5d7a3a','#3c6aa6','#7d5c2c'];
const ACCC=['#ffffff','#1d1d1d','#e8312f','#2f6bff','#ffd400','#18b39b','#ff5fa2','#7b5cff'];
const BEARDS={0:'Sem barba',1:'Por fazer',2:'Cheia',3:'Cavanhaque',4:'Bigode'};
function avSVG(c,lite){
 const f=c.g==='f',sk=SKIN[c.sk]||SKIN[1],hc=HAIRC[c.hc]||HAIRC[0],sh=SHIRT[c.sh]||SHIRT[0],ey=EYEC[c.ey||0],ac=ACCC[c.ac??(c.sh===1?2:0)]||'#fff';
 const bs=f?0:(c.bs!=null?c.bs:(c.bd?2:0));const wb=c.wb!=null&&c.wb>=0?ACCC[c.wb]:null;
 const id='v'+[c.sk,c.hc,c.sh,c.ey||0,f?1:0,c.h,c.a,c.ac??'',bs,c.wb??'',c.tt?1:0,lite?1:0].join('_').replace(/[^a-z0-9_]/gi,'');
 const D=v=>shade(sk,v),H=v=>shade(hc,v),SH=v=>shade(sh,v);
 const soft=lite?'':`filter="url(#bl${id})"`,soft2=lite?'':`filter="url(#bl2${id})"`;
 // head geometry
 const head=f?'M33 44 C33 27.5 40.5 19.5 50 19.5 C59.5 19.5 67 27.5 67 44 C67 53.5 64.6 60.6 60 65.6 C56.8 69 53.4 70.6 50 70.6 C46.6 70.6 43.2 69 40 65.6 C35.4 60.6 33 53.5 33 44Z'
  :'M32.2 43.5 C32.2 26.8 40 19 50 19 C60 19 67.8 26.8 67.8 43.5 C67.8 51.8 66.4 57.8 63.2 62.4 C59.8 67.4 55 70.6 50 70.6 C45 70.6 40.2 67.4 36.8 62.4 C33.6 57.8 32.2 51.8 32.2 43.5Z';
 const HR=`url(#hr${id})`;let back='',front='';
 const tex=(d,o)=>`<path d="${d}" stroke="${H(.28)}" stroke-width=".5" fill="none" opacity="${o||.45}" stroke-linecap="round"/>`,dk=(d)=>`<path d="${d}" stroke="${H(-.35)}" stroke-width=".55" fill="none" opacity=".5" stroke-linecap="round"/>`;
 if(c.h==='longo')back=`<path d="M30.5 42 C28.5 20 39 14 50 14 C61 14 71.5 20 69.5 42 C71 58 74.5 74 78 90 C66 95 34 95 22 90 C25.5 74 29 58 30.5 42Z" fill="${HR}"/>`+tex('M33 50 Q31 70 27 88 M67 50 Q69 70 73 88 M36 56 Q35 72 32 86 M64 56 Q65 72 68 86')+dk('M31 60 Q29 75 25 89 M69 60 Q71 75 75 89');
 if(c.h==='medio')back=`<path d="M30.6 43 C29 20.5 39 14.2 50 14.2 C61 14.2 71 20.5 69.4 43 C70 54 71.2 62 72.2 68 C62 72.5 38 72.5 27.8 68 C28.8 62 30 54 30.6 43Z" fill="${HR}"/>`+tex('M32 50 Q31 60 29.5 67 M68 50 Q69 60 70.5 67');
 if(c.h==='rabo')back=`<path d="M62 27 C78 26 83 44 80 62 C79 70 76 78 72 84 C73 72 71 60 66 50 C63.5 44 62 36 62 27Z" fill="${HR}"/>`+tex('M66 32 Q77 40 76 60 M69 34 Q79 48 74 74')+`<path d="M62.5 28.5 Q66 31 64.5 35.5" stroke="${ac}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
 if(c.h==='coque')back=`<ellipse cx="50" cy="14.5" rx="8.2" ry="7" fill="${HR}"/>`+tex('M44.5 13 Q50 9.5 55.5 13 M45.5 16 Q50 13 54.5 16');
 // shirt & body
 const body=`<path d="M4 101 C6 88 14 81.5 25.5 78.6 C31 77.2 36.5 75.8 41 73.6 L59 73.6 C63.5 75.8 69 77.2 74.5 78.6 C86 81.5 94 88 96 101Z" fill="url(#sh${id})"/>
 <path d="M25.5 78.6 C29 84 30 92 29.5 101 M74.5 78.6 C71 84 70 92 70.5 101" stroke="${SH(-.25)}" stroke-width=".7" fill="none" opacity=".55"/>
 <path d="M40.5 73.4 Q50 83 59.5 73.4 L61.5 75 Q50 87.5 38.5 75Z" fill="${SH(-.18)}"/><path d="M38.5 75 Q50 87.5 61.5 75" stroke="${SH(-.4)}" stroke-width=".8" fill="none"/>
 <path d="M44 79.5 L44 86 M56 79.5 L56 86" stroke="${SH(-.3)}" stroke-width=".5" opacity=".5"/>
 <path d="M14 90 Q30 84 50 88 Q70 84 86 90" stroke="#000" stroke-width="5" opacity=".07" fill="none" ${soft}/>`;
 // neck
 const neck=`<path d="M${f?42.8:41.2} 58 C${f?42.6:41} 64 ${f?42:40.4} 69 ${f?40.5:39} 74.2 Q50 80 ${f?59.5:61} 74.2 C${f?58:59.6} 69 ${f?57.4:59} 64 ${f?57.2:58.8} 58Z" fill="url(#nk${id})"/>
 <path d="M41 62 Q50 71.5 59 62 L59 66 Q50 74 41 66Z" fill="${D(-.38)}" opacity=".55" ${soft}/>${!f?`<path d="M45.5 70 Q50 72.5 54.5 70" stroke="${D(-.3)}" stroke-width=".6" fill="none" opacity=".5"/>`:''}`;
 // ears
 const ex=f?33.4:32.4;const ears=`<path d="M${ex} 41 C${ex-4.6} 39.6 ${ex-5.4} 46 ${ex-4.2} 50.5 C${ex-3.4} 53.6 ${ex-1.4} 55 ${ex+.4} 54.6Z" fill="${D(-.06)}"/><path d="M${ex-1.2} 43.5 C${ex-3.4} 43.2 ${ex-3.6} 47.5 ${ex-2.4} 50.4" stroke="${D(-.32)}" stroke-width=".7" fill="none"/>
 <path d="M${100-ex} 41 C${100-ex+4.6} 39.6 ${100-ex+5.4} 46 ${100-ex+4.2} 50.5 C${100-ex+3.4} 53.6 ${100-ex+1.4} 55 ${100-ex-.4} 54.6Z" fill="${D(-.12)}"/><path d="M${100-ex+1.2} 43.5 C${100-ex+3.4} 43.2 ${100-ex+3.6} 47.5 ${100-ex+2.4} 50.4" stroke="${D(-.36)}" stroke-width=".7" fill="none"/>
 ${f?`<circle cx="${ex-3}" cy="54" r=".9" fill="#f0dc96"/><circle cx="${100-ex+3}" cy="54" r=".9" fill="#f0dc96"/>`:''}`;
 // face shading
 const shadeF=`<path d="${head}" fill="url(#sk${id})"/>
 <path d="M${f?35:34} 47 C${f?36:35} 56 ${f?39:38.5} 62 ${f?44:43.5} 66.5 L${f?41:40} 66 C${f?36:35} 61 ${f?33.6:32.8} 54 ${f?33.4:32.6} 47Z" fill="${D(-.3)}" opacity=".35" ${soft}/>
 <path d="M${f?65:66} 47 C${f?64:65} 56 ${f?61:61.5} 62 ${f?56:56.5} 66.5 L${f?59:60} 66 C${f?64:65} 61 ${f?66.4:67.2} 54 ${f?66.6:67.4} 47Z" fill="${D(-.35)}" opacity=".45" ${soft}/>
 <ellipse cx="37.5" cy="52.5" rx="4" ry="2.4" fill="${D(-.25)}" opacity=".22" ${soft}/><ellipse cx="62.5" cy="52.5" rx="4" ry="2.4" fill="${D(-.3)}" opacity=".28" ${soft}/>
 <ellipse cx="38.5" cy="55.5" rx="4.5" ry="2.6" fill="${f?'#d9707a':D(-.08)}" opacity="${f?.16:.12}" ${soft}/><ellipse cx="61.5" cy="55.5" rx="4.5" ry="2.6" fill="${f?'#d9707a':D(-.08)}" opacity="${f?.16:.12}" ${soft}/>
 <ellipse cx="45" cy="30" rx="9" ry="5" fill="#fff" opacity=".12" ${soft2}/><ellipse cx="50" cy="66.8" rx="4" ry="1.6" fill="#fff" opacity=".1" ${soft}/>
 <ellipse cx="42" cy="44.8" rx="5.6" ry="3" fill="${D(-.3)}" opacity=".28" ${soft}/><ellipse cx="58" cy="44.8" rx="5.6" ry="3" fill="${D(-.34)}" opacity=".32" ${soft}/>`;
 // eyes (realistic proportions)
 const eye=(x,s)=>{const w=f?3.9:3.6,y=45.6;return `<path d="M${x-w} ${y} Q${x-.6} ${y-2.6} ${x+w} ${y-.2} Q${x+.4} ${y+1.9} ${x-w} ${y}Z" fill="#efe9e2"/>
 <clipPath id="ec${s}${id}"><path d="M${x-w} ${y} Q${x-.6} ${y-2.6} ${x+w} ${y-.2} Q${x+.4} ${y+1.9} ${x-w} ${y}Z"/></clipPath>
 <g clip-path="url(#ec${s}${id})"><circle cx="${x+.15}" cy="${y-.2}" r="1.75" fill="url(#ir${id})"/><circle cx="${x+.15}" cy="${y-.2}" r=".78" fill="#0d0907"/><path d="M${x-w} ${y-2.2} L${x+w} ${y-2.2} L${x+w} ${y-.9} Q${x} ${y-2.2} ${x-w} ${y-.6}Z" fill="#000" opacity=".22"/></g>
 <circle cx="${x+.8}" cy="${y-.9}" r=".42" fill="#fff" opacity=".9"/>
 <path d="M${x-w-.2} ${y+.1} Q${x-.6} ${y-2.9} ${x+w+.2} ${y-.3}" stroke="#1d130d" stroke-width="${f?.95:.75}" fill="none" stroke-linecap="round"/>${f?`<path d="M${x+(s==='l'?-w:w)} ${y+(s==='l'?.1:-.3)} l${s==='l'?-1.2:1.2} -.9" stroke="#1d130d" stroke-width=".6" stroke-linecap="round"/>`:''}
 <path d="M${x-w+.6} ${y-2.2} Q${x} ${y-4.6} ${x+w-.2} ${y-2.5}" stroke="${D(-.32)}" stroke-width=".55" fill="none" opacity=".7"/>
 <path d="M${x-w+.8} ${y+1.1} Q${x} ${y+2.4} ${x+w-.6} ${y+.8}" stroke="${D(-.28)}" stroke-width=".45" fill="none" opacity=".55"/>`};
 const brow=(x,s)=>{const d=s==='l'?-1:1,b=f?.9:1.5;return `<path d="M${x-4.6*-d*-1} ${f?40.6:40.3} C${x-1.5*d} ${f?38.6:38.4} ${x+2*d} ${f?38.4:38.3} ${x+4.8*d} ${f?39.6:39.4} L${x+4.6*d} ${(f?39.6:39.4)+b*.55} C${x+2*d} ${(f?38.4:38.3)+b} ${x-1.5*d} ${(f?38.6:38.4)+b} ${x-4.6*-d*-1} ${(f?40.6:40.3)+b*.7}Z" fill="${H(-.15)}" opacity=".92"/>`};
 // nose
 const nose=`<path d="M48.6 46 C48.2 50 46.6 53.8 45.8 55.8 C45.4 57 46.4 58.2 47.8 57.9 Q50 58.9 52.2 57.9 C53.6 58.2 54.6 57 54.2 55.8 C53.4 53.8 51.8 50 51.4 46" fill="${D(-.06)}" opacity=".35"/>
 <path d="M48.8 46.5 C48.4 50.5 47 54 46.4 55.6" stroke="${D(-.3)}" stroke-width=".9" fill="none" opacity=".5" ${soft}/><path d="M51.4 47 C51.7 50 52 52.6 52.6 54.6" stroke="#fff" stroke-width=".9" fill="none" opacity=".18" ${soft}/>
 <path d="M46.2 56.6 Q47.4 55.4 48.6 56.8 M51.4 56.8 Q52.6 55.4 53.8 56.6" stroke="${D(-.45)}" stroke-width=".7" fill="none" stroke-linecap="round" opacity=".75"/>
 <ellipse cx="50" cy="55.6" rx="1.6" ry="1" fill="#fff" opacity=".14"/><path d="M45.6 58.4 Q50 60 54.4 58.4" stroke="${D(-.3)}" stroke-width="1.2" fill="none" opacity=".25" ${soft}/>`;
 // mouth
 const lipc=f?shade('#b5586a',-(c.sk/14)):D(-.26),mw=f?5:5.4,my=62.2;
 const mouth=`<path d="M48.6 59 Q50 60.4 51.4 59" stroke="${D(-.25)}" stroke-width=".5" fill="none" opacity=".5"/>
 <path d="M${50-mw} ${my} Q${50-mw/2} ${my-1.6} 50 ${my-.9} Q${50+mw/2} ${my-1.6} ${50+mw} ${my} Q50 ${my+.4} ${50-mw} ${my}Z" fill="${shade(lipc,-.08)}"/>
 <path d="M${50-mw+.4} ${my} Q50 ${my+3.2} ${50+mw-.4} ${my} Q50 ${my+.7} ${50-mw+.4} ${my}Z" fill="${shade(lipc,.12)}"/>
 <path d="M${50-mw} ${my} Q50 ${my+.6} ${50+mw} ${my}" stroke="${shade(lipc,-.45)}" stroke-width=".55" fill="none"/>
 <ellipse cx="50.6" cy="${my+1.4}" rx="1.6" ry=".45" fill="#fff" opacity=".25"/><path d="M47 ${my+3.6} Q50 ${my+4.6} 53 ${my+3.6}" stroke="${D(-.28)}" stroke-width=".8" fill="none" opacity=".35" ${soft}/>`;
 // beard
 let beard='';
 if(bs===1)beard=`<path d="M34 50 C34.5 60 41 69.6 50 70.4 C59 69.6 65.5 60 66 50 C64 58 58 63 50 63.6 C42 63 36 58 34 50Z" fill="${hc}" opacity=".28" ${soft}/><path d="M44.5 60.2 Q50 58.4 55.5 60.2 Q50 59.6 44.5 60.2Z" fill="${hc}" opacity=".35"/>`;
 if(bs===2)beard=`<path d="M33.2 47 C33 60 40 70.8 50 71.6 C60 70.8 67 60 66.8 47 C65 55 60.5 59.4 56 60.4 Q50 58.4 44 60.4 C39.5 59.4 35 55 33.2 47Z" fill="url(#hr${id})" opacity=".92"/>${tex('M38 58 Q40 64 44 67 M62 58 Q60 64 56 67 M46 66 Q50 68 54 66',.35)}<path d="M44 60.6 Q50 57.4 56 60.6 L55 61.4 Q50 59.6 45 61.4Z" fill="${H(-.1)}"/><path d="M${50-mw+.6} ${my} Q50 ${my+2.6} ${50+mw-.6} ${my}" fill="${shade(lipc,.05)}"/>`;
 if(bs===3)beard=`<path d="M44.5 60.4 Q50 57.8 55.5 60.4 L54.8 61.3 Q50 59.6 45.2 61.3Z" fill="${hc}" opacity=".9"/><path d="M45.5 65.4 C46 69 48 71 50 71.2 C52 71 54 69 54.5 65.4 Q50 66.8 45.5 65.4Z" fill="${hc}" opacity=".88"/>`;
 if(bs===4)beard=`<path d="M43.8 60.6 Q50 57.2 56.2 60.6 L55.4 61.6 Q50 59.6 44.6 61.6Z" fill="${hc}" opacity=".92"/>`;
 // front hair
 if(c.h==='curto')front=`<path d="M31.6 44 C30.4 26 39 16.5 50.5 16.5 C61.5 16.5 70 25.5 68.4 44 C67.8 37 66 32.4 63.4 29.8 C58 31.8 49 31 41.5 28.6 C37 30.6 33.4 35.6 31.6 44Z" fill="${HR}"/>`+tex('M38 24 Q45 20.5 53 21.4 M47 19.2 Q56 18.6 62.5 22.6 M41 27 Q48 24.4 56 25.6 M58 28 Q63 26.6 66 30')+dk('M40 28.4 Q47 30 55 29.8');
 if(c.h==='raspado')front=`<path d="M32.4 41.5 C32.4 26 40.5 19.6 50 19.6 C59.5 19.6 67.6 26 67.6 41.5 C65.6 32.6 58.5 27.6 50 27.6 C41.5 27.6 34.4 32.6 32.4 41.5Z" fill="${hc}" opacity=".5"/><path d="M32.4 41.5 C32.4 26 40.5 19.6 50 19.6 C59.5 19.6 67.6 26 67.6 41.5" fill="none" stroke="${hc}" stroke-width=".6" opacity=".4" stroke-dasharray=".6 .6"/>`;
 if(c.h==='cacheado')front=[[34,37,6],[38,28.5,6.5],[45,23,6.8],[53,22,6.8],[61,25.5,6.6],[66.4,33.5,6],[42,30,4.6],[50,28.8,4.6],[58,30,4.6],[32.4,44,4],[67.6,44,4]].map(([x,y,r],i)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${HR}"/><path d="M${x-r*.6} ${y} q${r*.3} ${-r*.7} ${r*.8} ${-r*.2} q${r*.4} ${r*.4} ${r*.1} ${r*.7}" stroke="${H(.3)}" stroke-width=".55" fill="none" opacity=".5"/><path d="M${x-r*.2} ${y+r*.5} q${r*.4} ${r*.2} ${r*.6} ${-r*.3}" stroke="${H(-.4)}" stroke-width=".5" fill="none" opacity=".5"/>`).join('');
 if(c.h==='medio')front=`<path d="M31 47 C29.6 24 39 15 50.4 15 C62 15 70.6 24 69 47 C68.4 39 66.4 32.6 63 29 C56 33.8 44 31.6 37.6 27.6 C34 31.8 31.8 38.6 31 47Z" fill="${HR}"/>`+tex('M37 24 Q47 19.6 58 22.6 M40 28 Q50 25.6 60 28 M63 29 Q66.6 35 68 43')+dk('M37.6 27.6 Q47 31.8 62 29.4');
 if(c.h==='longo')front=`<path d="M32 49 C30 24 39.5 15 50 15 C60.5 15 70 24 68 49 C66.8 37 62 27 50 25.8 C38 27 33.2 37 32 49Z" fill="${HR}"/>`+tex('M50 16 L50 25 M45 17.6 Q40.6 23 37.6 31 M55 17.6 Q59.4 23 62.4 31 M42 21 Q37 28 34 40 M58 21 Q63 28 66 40');
 if(c.h==='rabo'||c.h==='coque')front=`<path d="M32.6 43.5 C31.6 25.6 40 17 50 17 C60 17 68.4 25.6 67.4 43.5 C65.4 32.4 59.6 27 50 26.6 C40.4 27 34.6 32.4 32.6 43.5Z" fill="${HR}"/>`+tex('M36.5 28 Q42.5 21.6 50 21 M63.5 28 Q57.5 21.6 50 21 M40 26 Q45 23 50 22.6 M60 26 Q55 23 50 22.6');
 {const _bh=typeof bcHair==='function'?bcHair(c,{HR,H,hc,ac,f}):null;if(_bh){back=_bh.back;front=_bh.front}}
 // accessories
 let acc='';
 if(c.a==='faixa')acc=`<path d="M31.6 34.8 Q50 27.4 68.4 34.8 L68.8 40.4 Q50 33 31.2 40.4Z" fill="${ac}"/><path d="M31.6 34.8 Q50 27.4 68.4 34.8" stroke="#000" stroke-width=".4" opacity=".2" fill="none"/><path d="M31.2 40.4 Q50 33 68.8 40.4" stroke="#000" stroke-width=".8" opacity=".18" fill="none"/>`;
 if(c.a==='bone')acc=`<path d="M30.4 38.4 C30.4 20 39.6 13 50 13 C60.4 13 69.6 20 69.6 38.4 Q50 31.8 30.4 38.4Z" fill="url(#cp${id})"/><path d="M50 13 L50 32.2 M40 15.6 Q41.6 25 41.4 33.4 M60 15.6 Q58.4 25 58.6 33.4" stroke="${shade(ac,-.25)}" stroke-width=".45" fill="none"/><circle cx="50" cy="13.4" r="1.3" fill="${shade(ac,-.3)}"/>
 <path d="M30.4 38.4 Q50 31.8 69.6 38.4 Q52 37 30.4 40.4Z" fill="${shade(ac,-.35)}"/><path d="M47 37.2 Q70 33.2 84 39.8 Q72 44.2 49 40.2Z" fill="${shade(ac,-.2)}"/><path d="M49 40.2 Q72 44.2 84 39.8" stroke="${shade(ac,-.45)}" stroke-width=".6" fill="none"/><path d="M34 44 Q50 39 66 44" stroke="#000" stroke-width="3" opacity=".14" fill="none" ${soft}/>`;
 if(c.a==='viseira')acc=`<path d="M31.6 33.6 Q50 26 68.4 33.6 L68.6 38.6 Q50 31.4 31.4 38.6Z" fill="${ac}"/><path d="M47 36.2 Q70 32.6 83 39.4 Q71 43.4 48.6 39.4Z" fill="${shade(ac,-.22)}"/><path d="M34 43 Q50 38.6 66 43" stroke="#000" stroke-width="2.6" opacity=".13" fill="none" ${soft}/>`;
 // racket + arm
 const rcol=shade(sh,-.15);
 const rq=`<g transform="translate(76 30) rotate(9)"><ellipse cx="0" cy="0" rx="11.5" ry="15" fill="none" stroke="#17171c" stroke-width="2.4"/><ellipse cx="0" cy="0" rx="11.5" ry="15" fill="none" stroke="${rcol}" stroke-width="1"/>${lite?'':`<clipPath id="rc${id}"><ellipse cx="0" cy="0" rx="10.6" ry="14.1"/></clipPath><g clip-path="url(#rc${id})" stroke="#f0f0f0" stroke-width=".26" opacity=".65">${Array.from({length:10},(_,i)=>`<line x1="${-9.5+i*2.1}" y1="-16" x2="${-9.5+i*2.1}" y2="16"/>`).join('')}${Array.from({length:13},(_,i)=>`<line x1="-12" y1="${-12.6+i*2.1}" x2="12" y2="${-12.6+i*2.1}"/>`).join('')}</g>`}<path d="M-4 14.2 L-1.6 24 L1.6 24 L4 14.2" fill="none" stroke="#17171c" stroke-width="1.5"/><rect x="-1.7" y="23.6" width="3.4" height="34" rx="1.2" fill="#202026"/><rect x="-1.7" y="44" width="3.4" height="13.6" rx="1.2" fill="#e9e9e9"/><path d="M-1.7 46 l3.4 1.4 M-1.7 49 l3.4 1.4 M-1.7 52 l3.4 1.4" stroke="#999" stroke-width=".35"/></g>`;
 const arm=`<path d="M100 100 L100 84 C96 82.6 89 80 83.6 78.6 C80 77.8 77 80 77.6 83 C78.2 85.6 80.6 86.8 83.4 87.6 C88.4 89 92 94 93.4 100Z" fill="url(#arm${id})"/>
 <path d="M83.6 78.6 C89 80 96 82.6 100 84" stroke="${D(-.32)}" stroke-width=".6" fill="none" opacity=".5"/>
 ${wb?`<path d="M85.4 79.2 L91 81 L89.8 88.6 L84.2 87.2Z" fill="${wb}"/><path d="M85.4 79.2 L91 81 M84.2 87.2 L89.8 88.6" stroke="#000" stroke-width=".35" opacity=".22"/>`:''}
 ${c.tt?`<g stroke="${D(-.55)}" stroke-width=".55" fill="none" opacity=".8"><path d="M93 86.4 q2.4 -1.4 4.4 .4 q-1.4 2 -4 1.6 M94.6 90.8 l3 2.2 M92.6 93 q3 .8 5.2 3.4 M96 88.6 l1.8 -.6"/></g>`:''}
 <path d="M73.4 79.6 C73 76.8 75.2 75 78 75.4 C81.2 75.8 84 77.6 84.6 80.4 C85.2 83 83.6 85.6 80.6 85.8 C77.4 86 74 83.4 73.4 79.6Z" fill="url(#hd${id})"/>
 <path d="M74.6 77.4 Q78.4 77 81.6 78.8 M74 79.6 Q77.8 79.4 81.4 81.2 M74.2 81.8 Q77.6 82 80.6 83.6" stroke="${D(-.34)}" stroke-width=".5" fill="none" opacity=".75"/>
 <path d="M80.8 78 C83 77.4 85 78.6 85.2 80.6" stroke="${D(-.25)}" stroke-width=".6" fill="none"/>`;
 return `<svg viewBox="0 0 100 100"><defs>
 <radialGradient id="bg${id}" cx=".5" cy=".3" r=".85"><stop offset="0" style="stop-color:var(--avbg1)"/><stop offset="1" style="stop-color:var(--avbg2)"/></radialGradient>
 <radialGradient id="sk${id}" cx=".4" cy=".38" r=".7"><stop offset="0" stop-color="${D(.12)}"/><stop offset=".55" stop-color="${sk}"/><stop offset="1" stop-color="${D(-.2)}"/></radialGradient>
 <linearGradient id="nk${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${D(-.12)}"/><stop offset=".45" stop-color="${D(-.04)}"/><stop offset="1" stop-color="${D(-.28)}"/></linearGradient>
 <linearGradient id="arm${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${D(.02)}"/><stop offset="1" stop-color="${D(-.25)}"/></linearGradient>
 <linearGradient id="hr${id}" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stop-color="${H(.2)}"/><stop offset=".5" stop-color="${hc}"/><stop offset="1" stop-color="${H(-.32)}"/></linearGradient>
 <linearGradient id="sh${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${SH(.12)}"/><stop offset=".6" stop-color="${sh}"/><stop offset="1" stop-color="${SH(-.3)}"/></linearGradient>
 <linearGradient id="cp${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${shade(ac,.12)}"/><stop offset="1" stop-color="${shade(ac,-.25)}"/></linearGradient>
 <linearGradient id="hd${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${D(.08)}"/><stop offset="1" stop-color="${D(-.2)}"/></linearGradient>
 <radialGradient id="ir${id}"><stop offset="0" stop-color="${shade(ey,.25)}"/><stop offset=".7" stop-color="${ey}"/><stop offset="1" stop-color="${shade(ey,-.45)}"/></radialGradient>
 ${lite?'':`<filter id="bl${id}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation=".9"/></filter><filter id="bl2${id}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.2"/></filter>`}</defs>
 <rect width="100" height="100" fill="url(#bg${id})"/><g transform="translate(50 47) scale(1.2) translate(-50 -47)">${back}${body}${rq}${neck}${ears}${shadeF}${beard}${brow(42,'l')}${brow(58,'r')}${eye(42,'l')}${eye(58,'r')}${nose}${mouth}${front}${acc}<g transform="translate(-10 0)">${arm}</g></g></svg>`}

function av(name,c,cls='',cfg){
 if(!cfg)return `<div class="av ${cls}">${esc(initials(name))}<span class="fl">${flag(c)}</span></div>`;
 return `<div class="av svgav ${cls}">${avSVG(cfg,OPTS.eco||/xs|sm/.test(cls))}<span class="fl">${flag(c)}</span></div>`;
}
const myAv=()=>({...S.me.av,g:S.me.g});
const pAv=p=>p.avc||aiAv(p);


let PCARD=null;
function openP(id){PCARD=id;render()}
function closeP(){PCARD=null;if(NEDBACK){NEDBACK=false;INMENU='names'}render()}
function saveP(id){const p=IDX.get(id),n=document.getElementById('pN').value.trim(),c=+document.getElementById('pC').value;if((n&&n!==p.n)||c!==p.c)renameP(p,n||p.n,c);PCARD=null;if(NEDBACK){NEDBACK=false;INMENU='names';TOAST='Jogador atualizado.'}save();render()}
