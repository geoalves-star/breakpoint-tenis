// =============== recordes e lendas ===============
function chBorn(i){const p=(S.chP||[])[i];if(!p)return null;if(p[2]!=null)return p[2];const q=S.pro.find(x=>x.n===p[0]&&x.c===p[1]);if(q){p[2]=q.born;return q.born}return null}
const yBorn=b=>2027+Math.floor(b/52);
function seedRecords(){if(S.rec)return;const L=legends(3);S.rec={stk:{n:L[0]?L[0].n:genName(pickCountry(),CIRC()==='WTA'),c:L[0]?L[0].c:0,v:ri(29,41)}};S.n1=S.n1||{};
 const gs={};Object.values(S.ch||{}).forEach(e=>{if(e.t==='GS')e.w.forEach(x=>{if(x.length===2&&x[1]>=0)gs[x[1]]=(gs[x[1]]||0)+1})});Object.entries(gs).forEach(([i,k])=>{S.n1[i]=(S.n1[i]||0)+k*ri(12,26)})}
let PSC=null;function personStats(){const k=S.w+'_'+Object.keys(S.ch||{}).length+'_'+(S.chP||[]).length+'_'+(S.me.st.wk1||0)+'_'+(S.me.st.titles.length)+'_'+(S.me.st.stkB||0);if(PSC&&PSC.k===k&&PSC.s===S)return PSC.v;const v=personStats0();PSC={k,v,s:S};return v}
function personStats0(){const P={},key=w=>w.me?'me':w.n+'|'+w.c;const add=(w,f,v)=>{const k=key(w);P[k]=P[k]||{n:w.n,c:w.c,me:w.me,gs:0,m1000:0,fin:0,tit:0,jgs:0,same:0,sameN:'',wk1:0,young:null,old:null,gsY:[],titY:[]};P[k][f]+=v;return P[k]};
 for(const[name,e]of Object.entries(S.ch||{})){if(e.t==='TEAM')continue;const cnt={};e.w.forEach(x=>{const w=chWho(x);if(!w||w.n==='—')return;const big=['GS','FIN','M1000','A500','A250','OLY'].includes(e.t);
  const p=add(w,'tit',big?1:0);if(e.t==='GS'){p.gs++;p.gsY.push(x[0]);let b=w.me?S.me.born:(x.length===2?chBorn(x[1]):null);if(b!=null){const a=x[0]-yBorn(b);if(p.young==null||a<p.young)p.young=a;if(p.old==null||a>p.old)p.old=a}}
  if(big)p.titY.push(x[0]);if(e.t==='M1000')p.m1000++;if(e.t==='FIN')p.fin++;if(e.t==='JGS')p.jgs++;if(big){const k=key(w);cnt[k]=(cnt[k]||0)+1;if(cnt[k]>p.same){p.same=cnt[k];p.sameN=name}}})}
 Object.entries(S.n1||{}).forEach(([i,v])=>{const p=(S.chP||[])[i];if(p){const q=add({n:p[0],c:p[1],me:false},'wk1',v)}});
 const me=add({n:S.me.name,c:S.me.c,me:true},'wk1',S.me.st.wk1||0);me.stk=S.me.st.stkB||0;return P}
const RECS=[['gs','🏆','Mais Grand Slams','títulos',1],['wk1','🥇','Mais semanas como nº 1','semanas',1],['m1000','💎','Mais Masters 1000','títulos',1],['fin','🎆','Mais títulos de Finals','títulos',1],['tit','⭐','Mais títulos (250 ou maior)','títulos',1],['same','🔁','Mais títulos no mesmo torneio','títulos',1],['stk','🔥','Maior sequência de vitórias','vitórias',1],['jgs','🎓','Mais Grand Slams juvenis','títulos',1],['young','🐣','Campeão de Grand Slam mais jovem','anos',-1],['old','🧓','Campeão de Grand Slam mais velho','anos',1]];
function records(){S.ch||seedHistory();seedRecords();const P=Object.values(personStats()),me=P.find(p=>p.me);return RECS.map(([k,e,t,u,dir])=>{
 let best=null;for(const p of P){const v=k==='stk'?(p.me?p.stk:null):p[k];if(v==null||(dir>0&&v<=0))continue;if(!best||(dir>0?v>best.v:v<best.v))best={n:p.n,c:p.c,me:p.me,v,x:k==='same'?p.sameN:''}}
 if(k==='stk'){const r=S.rec.stk;if(!best||r.v>best.v)best={n:r.n,c:r.c,me:false,v:r.v}}
 const mv=k==='stk'?(me?me.stk:0):me?me[k]:0;const tie=best&&!best.me&&mv!=null&&mv===best.v&&(dir>0?mv>0:true);return{k,e,t,u,dir,best,mv,tie}})}
function checkRecords(){if(S.ended||QUIETREC)return;const L=records();S.recA=S.recA||{};for(const r of L){if(!r.best||r.mv==null||(r.dir>0&&r.mv<=0))continue;const mine=r.best.me,prev=S.recA[r.k];
  if(mine&&prev!=='own'+r.mv){const first=!String(prev||'').startsWith('own');S.recA[r.k]='own'+r.mv;if(first||r.k!=='young'){news(`🏅 ${first?'NOVO RECORDE':'Recorde ampliado'}: ${r.t} (${r.mv} ${r.u})!`);if(first){hl(`🏅 Recorde: ${r.t}`);addPost({a:MEDIA[2][0],h:MEDIA[2][1],t:`📊 HISTÓRICO! ${S.me.name} ${flag(S.me.c)} agora tem o recorde de ${r.t.toLowerCase()}: ${r.mv} ${r.u}.`,k:'md'});if(!TOAST)TOAST=`🏅 NOVO RECORDE: ${r.t}!`}}}
  else if(r.tie&&prev!=='tie'+r.mv&&!String(prev||'').startsWith('own')){S.recA[r.k]='tie'+r.mv;news(`🏅 Você igualou o recorde de ${r.t.toLowerCase()} de ${r.best.n} (${r.mv} ${r.u}).`)}}}
let QUIETREC=false;
function recView(){const L=records();return `<div class="card"><h3>🏅 Recordes do circuito ${CIRC()}</h3><p class="xs mut" style="margin-top:-4px">Contam desde 2017 (história do circuito) até hoje. Quando você bate um recorde, sai na imprensa.</p>
 ${L.map(r=>{const b=r.best,pr=b&&r.mv!=null&&b.v?clamp(r.dir>0?r.mv/b.v:(r.mv?b.v/r.mv:0),0,1):0;return `<div class="rec ${b&&b.me?'own':''}"><div class="row sb"><b>${r.e} ${r.t}</b><b class="${b&&b.me?'win':''}">${b?b.v+' '+r.u:'—'}</b></div>
 <div class="xs">${b?`${flag(b.c)} ${esc(b.n)}${b.me?' <b class="win">(você)</b>':''}${b.x?' · '+esc(b.x):''}`:'Ninguém ainda'}</div>
 ${!(b&&b.me)?`<div class="row sb xs mut" style="margin-top:4px"><span>Você: ${r.mv!=null&&(r.dir<0?r.mv:r.mv>0)?r.mv+' '+r.u:'—'}${r.tie?' · empatado!':''}</span><span>${r.dir>0&&b?Math.round(pr*100)+'% do recorde':''}</span></div>${r.dir>0?`<div class="bar" style="margin-top:3px"><i style="width:${Math.round(pr*100)}%"></i></div>`:''}`:''}</div>`}).join('')}</div>`}
// ---- lendas ----
function legends(n){const P=Object.values(personStats()).filter(p=>!p.me&&p.gs>0).sort((a,b)=>b.gs-a.gs||b.tit-a.tit);return P.slice(0,n||3)}
let LEGK='gs';
function legendChart(){const m=S.me,L=legends(3),born=yBorn(m.born),me=personStats()[Object.keys(personStats()).find(k=>k==='me')]||{gsY:[],titY:[]};
 const series=[{n:m.name,me:1,ys:(LEGK==='gs'?me.gsY:me.titY),b:born,col:'var(--acc)'}];
 L.forEach((p,i)=>{const pi=(S.chP||[]).findIndex(x=>x[0]===p.n&&x[1]===p.c);const b=pi>=0?chBorn(pi):null;if(b==null)return;{const q=S.pro.find(x=>x.n===p.n&&x.c===p.c);series.push({n:p.n,c:p.c,ys:LEGK==='gs'?p.gsY:p.titY,b:yBorn(b),end:q?ageOf(q):null,col:['#ff5fa2','#39c0ff','#f5c84c'][i]})}});
 const a0=16,a1=40,W=320,H=170,px=a=>28+(a-a0)/(a1-a0)*(W-38),maxY=Math.max(3,...series.map(s=>s.ys.length));const py=v=>H-20-v/maxY*(H-34);
 const lines=series.map(s=>{const ag=s.ys.map(y=>y-s.b).sort((a,b)=>a-b);let pts=[[a0,0]],c=0;ag.forEach(a=>{pts.push([a,c]);c++;pts.push([a,c])});const end=s.me?Math.min(a1,meAge()):Math.min(a1,s.end!=null?s.end:(ag.length?ag[ag.length-1]+2:a1));pts.push([Math.max(end,pts[pts.length-1][0]),c]);
  return `<polyline points="${pts.map(([a,v])=>px(clamp(a,a0,a1)).toFixed(1)+','+py(v).toFixed(1)).join(' ')}" fill="none" stroke="${s.col}" stroke-width="${s.me?3:2}" ${s.me?'':'stroke-dasharray="5 3"'}/>`}).join('');
 const grid=[0,Math.round(maxY/2),maxY].map(v=>`<line x1="28" x2="${W-10}" y1="${py(v)}" y2="${py(v)}" stroke="#ffffff1a"/><text x="22" y="${py(v)+3}" font-size="9" fill="#8fa596" text-anchor="end">${v}</text>`).join('')+[16,20,25,30,35,40].map(a=>`<text x="${px(a)}" y="${H-6}" font-size="9" fill="#8fa596" text-anchor="middle">${a}</text>`).join('');
 return `<div class="card"><h3>🏛️ Você contra as lendas</h3><div class="chips"><button class="${LEGK==='gs'?'on':''}" onclick="LEGK='gs';render()">Grand Slams</button><button class="${LEGK==='tit'?'on':''}" onclick="LEGK='tit';render()">Títulos 250+</button></div>
 ${series.length<2?'<p class="small mut">Ainda não há lendas com títulos de Grand Slam para comparar.</p>':''}
 <svg viewBox="0 0 ${W} ${H}" style="width:100%">${grid}${lines}</svg><div class="xs mut" style="text-align:center">idade →</div>
 <div style="margin-top:6px">${series.map(s=>`<div class="row sb small"><span><i style="display:inline-block;width:14px;height:3px;background:${s.col};vertical-align:middle;margin-right:6px"></i>${s.me?'<b>'+esc(s.n)+' (você)</b>':flag(s.c)+' '+esc(s.n)}</span><b>${s.ys.length}</b></div>`).join('')}</div>
 ${series.length>1?`<p class="xs mut">${(()=>{const me=series[0],a=meAge(),L2=series.slice(1).map(s=>[s.n,s.ys.filter(y=>y-s.b<=a).length]);const ahead=L2.filter(x=>me.ys.length>x[1]).map(x=>x[0].split(' ').slice(-1)[0]);return ahead.length?`Aos ${a} anos você já tem mais que ${ahead.join(', ')} tinha na mesma idade.`:`Aos ${a} anos, as lendas já tinham mais. Ainda dá tempo!`})()}</p>`:''}</div>`}

