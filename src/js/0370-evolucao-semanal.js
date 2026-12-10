// =============== evolução semanal ===============
let EVOM='rank',EVOD=null;
function hxRec(){const m=S.me;if(!m||S.ended)return;const h=m.hx=m.hx||[];const row=[S.w,myRank('pro')||0,meAge()<=18?(myRank('jr')||0):0,Math.round(ovr()*10)];if(h.length&&h[h.length-1][0]===S.w)h[h.length-1]=row;else h.push(row)}
function evoSeries(){const m=S.me;let H=(m.hx||[]).map(r=>({w:r[0],rp:r[1]||null,rj:r[2]||null,o:r[3]/10}));
 const Y=(m.yh||[]).map(x=>({w:(x.y-2027)*52+51,rp:x.rp||null,rj:x.rj||null,o:x.o,a:x.a}));const w0=H.length?H[0].w:1e9;H=Y.filter(x=>x.w<w0).concat(H);return{H,Y}}
function evoChart(){const {H,Y}=evoSeries(),modes=[['rank','Ranking'],['o','Nível geral']].concat(ATTR.map(([k,l])=>[k,l]));
 const chips=`<div class="chips">${modes.map(([k,l])=>`<button class="${EVOM===k?'on':''}" onclick="EVOM='${k}';render()">${l}</button>`).join('')}</div>`;
 let pts=[],series2=[],inv=false,fmtV=v=>Math.round(v);
 if(EVOM==='rank'){pts=H.filter(x=>x.rp).map(x=>({w:x.w,v:x.rp}));series2=H.filter(x=>x.rj).map(x=>({w:x.w,v:x.rj}));inv=true;fmtV=v=>'#'+Math.round(v)}
 else if(EVOM==='o')pts=H.filter(x=>x.o).map(x=>({w:x.w,v:x.o}));else pts=Y.filter(x=>x.a&&x.a[EVOM]!=null).map(x=>({w:x.w,v:x.a[EVOM]}));
 const all=pts.concat(series2);if(all.length<2)return `<div class="card"><h3>📈 Evolução</h3>${chips}<p class="small mut">O gráfico aparece depois de algumas semanas de carreira${EVOM!=='rank'&&EVOM!=='o'?' (atributos: a cada fim de temporada)':''}.</p></div>`;
 const W=340,Ht=180,L=34,Rr=10,T0=14,B=24,w0=Math.min(...all.map(p=>p.w)),w1=Math.max(...all.map(p=>p.w),w0+1);
 let v0,v1,py;if(inv){v0=1;v1=Math.max(10,...all.map(p=>p.v));const lg=v=>Math.log10(v);py=v=>T0+(lg(v)-lg(v0))/((lg(v1)-lg(v0))||1)*(Ht-T0-B)}else{v0=Math.max(0,Math.min(...all.map(p=>p.v))-3);v1=Math.min(100,Math.max(...all.map(p=>p.v))+3);py=v=>Ht-B-(v-v0)/((v1-v0)||1)*(Ht-T0-B)}
 const px=w=>L+(w-w0)/(w1-w0)*(W-L-Rr);const line=a=>a.map((p,i)=>(i?'L':'M')+px(p.w).toFixed(1)+' '+py(p.v).toFixed(1)).join('');
 const ticks=inv?[1,10,100,1000].filter(v=>v<=v1*1.01):[v0,(v0+v1)/2,v1];const yrs=[];for(let y=2027+Math.ceil(w0/52);y<=2027+Math.floor(w1/52);y++)yrs.push(y);const ystep=Math.ceil(yrs.length/6);
 EVOD={pts:pts.length?pts:series2,px,py,fmtV,W,inv,j:series2,lbl:EVOM==='rank'?CIRC():''};
 const best=inv&&pts.length?pts.reduce((a,b)=>b.v<a.v?b:a):null;
 return `<div class="card"><h3>📈 Evolução</h3>${chips}<div style="position:relative"><svg id="evosvg" viewBox="0 0 ${W} ${Ht}" style="width:100%;touch-action:none;cursor:crosshair" onpointerdown="evoTap(event)" onpointermove="if(event.buttons||event.pointerType==='mouse')evoTap(event)">
 ${ticks.map(v=>`<line x1="${L}" x2="${W-Rr}" y1="${py(v)}" y2="${py(v)}" stroke="currentColor" opacity=".12"/><text x="${L-5}" y="${py(v)+3}" font-size="9" fill="currentColor" opacity=".55" text-anchor="end">${inv?'#'+v:Math.round(v)}</text>`).join('')}
 ${yrs.filter((y,i)=>i%ystep===0).map(y=>{const x=px((y-2027)*52);return x>=L&&x<=W-Rr?`<text x="${x}" y="${Ht-6}" font-size="9" fill="currentColor" opacity=".55" text-anchor="middle">${y}</text>`:''}).join('')}
 ${series2.length>1?`<path d="${line(series2)}" fill="none" stroke="var(--gold)" stroke-width="2" stroke-dasharray="4 3"/>`:''}
 ${pts.length>1?`<path d="${line(pts)}" fill="none" stroke="var(--acc)" stroke-width="2.5" stroke-linejoin="round"/>`:''}
 ${best?`<circle cx="${px(best.w)}" cy="${py(best.v)}" r="4" fill="var(--acc)"/><text x="${px(best.w)>W-70?px(best.w)-6:px(best.w)+6}" text-anchor="${px(best.w)>W-70?'end':'start'}" y="${py(best.v)-7}" font-size="9.5" font-weight="700" fill="var(--acc)">melhor #${best.v}</text>`:''}
 <line id="evoln" x1="0" x2="0" y1="${T0}" y2="${Ht-B}" stroke="currentColor" opacity="0" stroke-width="1"/><circle id="evodot" r="5" fill="var(--txt)" opacity="0"/></svg>
 <div id="evotip" class="small" style="min-height:20px;margin-top:4px;color:var(--mut)">Toque no gráfico para ver os valores.</div></div>
 ${EVOM==='rank'&&series2.length?`<div class="xs mut">Linha cheia: ranking ${CIRC()} · tracejada: ranking juvenil.</div>`:''}</div>`}
function evoTap(e){const svg=document.getElementById('evosvg');if(!svg||!EVOD)return;const r=svg.getBoundingClientRect(),xs=(e.clientX-r.left)/r.width*EVOD.W;const P=EVOD.pts.concat(EVOD.pts===EVOD.j?[]:EVOD.j);let b=null,bd=1e9;for(const p of P){const d=Math.abs(EVOD.px(p.w)-xs);if(d<bd){bd=d;b=p}}if(!b)return;
 const ln=document.getElementById('evoln'),dt=document.getElementById('evodot'),tp=document.getElementById('evotip'),x=EVOD.px(b.w),y=EVOD.py(b.v);ln.setAttribute('x1',x);ln.setAttribute('x2',x);ln.setAttribute('opacity',.35);dt.setAttribute('cx',x);dt.setAttribute('cy',y);dt.setAttribute('opacity',1);
 const age=Math.floor((b.w-S.me.born)/52),jr=EVOD.j.includes(b);tp.innerHTML=`<b style="color:var(--txt)">${EVOD.fmtV(b.v)}${EVOD.inv?(jr?' juvenil':' '+EVOD.lbl):''}</b> · ${dateOf(b.w)} · ${age} anos`}
