// =============== histórico de campeões ===============
let HSEL=null,HQ='',HGRP='big';
const chKey=ev=>ev.tier==='OLY'?'Jogos Olímpicos':ev.name;
function pIdx(id){S.chD=S.chD||{};S.chP=S.chP||[];if(S.chD[id]!=null)return S.chD[id];const p=IDX.get(id);if(!p)return -2;S.chP.push([p.n,p.c,p.born]);S.chD[id]=S.chP.length-1;return S.chD[id]}
function chEntry(k,ev){S.ch=S.ch||{};return S.ch[k]||(S.ch[k]={t:ev.tier,s:ev.surf,c:ev.city,i:ev.iso,w:[]})}
function recChamp(ev,id,y){if(id==null)return;const e=chEntry(chKey(ev),ev);y=y||year();if(e.w.some(x=>x[0]===y))return;e.w.push([y,id==='me'?-1:pIdx(id)]);e.w.sort((a,b)=>a[0]-b[0])}
function recTeam(name,label,c,mine){const e=chEntry(name,{tier:'TEAM',surf:'hard',city:'',iso:'UN'});const y=year();if(e.w.some(x=>x[0]===y))return;e.w.push([y,label,c,mine?1:0])}
function chWho(x){if(x.length>2)return{n:x[1],c:x[2],me:!!x[3]};if(x[1]===-1)return{n:S.me.name,c:S.me.c,me:true};const p=(S.chP||[])[x[1]];return p?{n:p[0],c:p[1],me:false}:{n:'—',c:0,me:false}}
function seedHistory(){const y0=2027,yNow=year(),m=S.me;S.ch=S.ch||{};const seen=new Set();
 const big=['GS','FIN','M1000','A500','A250','JGS'];
 for(let k=0;k<52;k++)weekEvents(k).forEach(ev=>{if(!big.includes(ev.tier)||seen.has(chKey(ev)))return;seen.add(chKey(ev));
  const jr=ev.tier==='JGS',sharp={GS:2.2,FIN:2.2,M1000:2.8,A500:3.4,A250:4.2,JGS:3}[ev.tier];
  for(let y=y0-10;y<yNow;y++){if(chEntry(chKey(ev),ev).w.some(x=>x[0]===y))continue;
   const own=m.st.titles.concat(m.st.jrTitles).find(t=>t.y===y&&t.n===ev.name);if(own){recChamp(ev,'me',y);continue}
   const back=yNow-y,pool=S.pro.filter(p=>{const a=ageOf(p)-back;return jr?(a>=16&&a<=18):(a>=19&&a<=34)});if(!pool.length)continue;
   const ws=pool.map(p=>Math.exp((p.r-(jr?0:Math.max(0,(ageOf(p)-back<23?(23-(ageOf(p)-back))*1.5:0))))/sharp));let s=ws.reduce((a,b)=>a+b),r=R()*s,i=0;while(r>ws[i]&&i<ws.length-1){r-=ws[i];i++}
   recChamp(ev,pool[i].id,y)}});
 // títulos do jogador em torneios menores (saves antigos)
 m.st.titles.concat(m.st.jrTitles).forEach(t=>{if(t.tier==='TEAM'||t.tier==='OLY')return;const ev=tierEv(t.tier,t.n);recChamp({...ev,tier:t.tier,name:t.n},'me',t.y)})}
const HGROUPS=[['big','⭐ Principais',['GS','FIN','OLY','M1000']],['atp','ATP/WTA 500 e 250',['A500','A250']],['team','🇺🇳 Equipes',['TEAM']],['chal','Challengers e ITF',['C175','C125','C100','C75','C50','M25','M15']],['jr','🎓 Juvenil',['JGS','J500','J300','J200','J100','J60','J30']],['mine','🏆 Meus títulos',null]];
function myCount(e){return e.w.filter(x=>chWho(x).me).length}
function topChamps(e){const c={};e.w.forEach(x=>{const w=chWho(x);const k=w.n;c[k]=c[k]||{...w,n:k,k:0};c[k].k++});return Object.values(c).sort((a,b)=>b.k-a.k)}
function histView(){S.ch||seedHistory();const ord=['GS','FIN','OLY','M1000','A500','A250','TEAM','C175','C125','C100','C75','C50','M25','M15','JGS','J500','J300','J200','J100','J60','J30'];
 if(HSEL&&S.ch[HSEL]){const e=S.ch[HSEL],ev=e.t==='TEAM'?null:tierEv(e.t,HSEL),mc=myCount(e),top=topChamps(e).slice(0,5),L=e.w.slice().reverse();
  return `<button class="sec" onclick="HSEL=null;render()">← Todos os torneios</button>
  <div class="card" style="margin-top:10px"><div class="row" style="gap:12px">${ev?emb({...ev,tier:e.t,name:HSEL},60):'<span style="font-size:44px">🇺🇳</span>'}<div style="flex:1;min-width:0"><h3 style="margin:0">${esc(HSEL)}</h3><div class="xs mut">${e.c?esc(e.c)+' · ':''}${chipT(e.t)} ${e.t!=='TEAM'?chipS(e.s):''}</div></div></div>
  <div class="g3" style="margin-top:12px"><div class="pill"><b class="${mc?'win':''}">${mc}×</b><span>Seus títulos</span></div><div class="pill"><b>${e.w.length}</b><span>Edições</span></div><div class="pill"><b style="font-size:13px">${top[0]?esc(top[0].n.split(' ').slice(-1)[0])+' ('+top[0].k+')':'—'}</b><span>Maior campeão</span></div></div></div>
  ${top.length?`<div class="card"><h3>👑 Maiores campeões</h3>${top.map((w,i)=>`<div class="row sb" style="padding:5px 0;${w.me?'color:var(--acc);font-weight:800':''}"><span>${i+1}. ${flag(w.c)} ${esc(w.n)}${w.me?' (você)':''}</span><b>${w.k} título${w.k>1?'s':''}</b></div>`).join('')}</div>`:''}
  <div class="card"><h3>📜 Campeões ano a ano</h3><table>${L.map(x=>{const w=chWho(x);return `<tr style="${w.me?'background:color-mix(in srgb,var(--acc) 18%,transparent)':''}"><td class="mut">${x[0]}</td><td>${flag(w.c)} ${esc(w.n)}${w.me?' <b class="win">🏆 você</b>':''}</td></tr>`}).join('')}</table>${L.some(x=>x[0]<2027)?'<p class="xs mut">Edições antes de 2027 são a história do circuito quando sua carreira começou.</p>':''}</div>`}
 const g=HGROUPS.find(x=>x[0]===HGRP)||HGROUPS[0];let keys=Object.keys(S.ch).filter(k=>{const e=S.ch[k];return g[2]?g[2].includes(e.t):myCount(e)>0});
 if(HQ)keys=keys.filter(k=>k.toLowerCase().includes(HQ.toLowerCase()));
 keys.sort((a,b)=>ord.indexOf(S.ch[a].t)-ord.indexOf(S.ch[b].t)||(g[0]==='mine'?myCount(S.ch[b])-myCount(S.ch[a]):0)||a.localeCompare(b));
 const tot=Object.values(S.ch).reduce((s,e)=>s+myCount(e),0);
 return tip('champ')+`<div class="card"><h3>📜 Histórico de campeões</h3><p class="xs mut" style="margin-top:-4px">Todos os torneios com os campeões de cada ano. Você já venceu ${tot} torneio${tot===1?'':'s'}.</p>
  <input placeholder="🔍 Buscar torneio" value="${esc(HQ)}" oninput="HQ=this.value;clearTimeout(window._hq);window._hq=setTimeout(()=>{render();const i=document.querySelector('#hq');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}},350)" id="hq" style="width:100%;margin-bottom:8px">
  <div class="chips">${HGROUPS.map(([k,l])=>`<button class="${HGRP===k?'on':''}" onclick="HGRP='${k}';render()">${l}</button>`).join('')}</div></div>
  <div class="card">${keys.slice(0,150).map(k=>{const e=S.ch[k],last=e.w[e.w.length-1],w=last?chWho(last):null,mc=myCount(e),mj=['GS','FIN','OLY','M1000'].includes(e.t);
   return `<div class="ev ${mj?'majrow '+(MAJOR[e.t]?MAJOR[e.t][1]:''):''}" style="cursor:pointer" onclick="HSEL='${esc(String(k).replace(/'/g,"\\'"))}';render();window.scrollTo(0,0)">${e.t==='TEAM'?'<span style="font-size:32px;width:42px;text-align:center">🇺🇳</span>':emb({...tierEv(e.t,k),tier:e.t,name:k},mj?50:40)}<div class="info"><b>${esc(k)}</b><div class="xs mut">${chipT(e.t)} · ${e.w.length} ediç${e.w.length===1?'ão':'ões'}</div><div class="xs" style="margin-top:2px">Último: ${w?`${flag(w.c)} ${esc(w.n)} (${last[0]})`:'—'}</div></div>${mc?`<span class="chip" style="background:var(--acc);color:var(--acctxt);font-weight:800">🏆 ${mc}×</span>`:'<span class="mut">›</span>'}</div>`}).join('')||'<div class="mut">Nenhum torneio aqui ainda.</div>'}${keys.length>150?`<p class="xs mut">Mostrando 150 de ${keys.length}. Use a busca.</p>`:''}</div>`}
function chipMine(ev){const e=S.ch&&S.ch[chKey(ev)];const n=e?myCount(e):0;if(!e||!e.w.length)return'';const l=e.w[e.w.length-1],w=chWho(l);return ` <span class="xs ${n?'win':'mut'}">${n?`🏆 você ${n}×`:`atual: ${flag(w.c)} ${esc(w.n.split(' ').slice(-1)[0])}`}</span>`}
function pastChampsCard(ev){S.ch||seedHistory();const e=S.ch[chKey(ev)];if(!e||!e.w.length)return'';const L=e.w.slice(-5).reverse(),mc=myCount(e),top=topChamps(e)[0];
 return `<div class="card"><h3>📜 Campeões anteriores <span class="xs mut" style="cursor:pointer" onclick="HSEL='${esc(String(chKey(ev)).replace(/'/g,"\\'"))}';TOURTAB='hist';S._hb=1;render();window.scrollTo(0,0)">Ver tudo ›</span></h3>${L.map(x=>{const w=chWho(x);return `<div class="row sb small" style="padding:3px 0;${w.me?'color:var(--acc);font-weight:800':''}"><span>${x[0]} · ${flag(w.c)} ${esc(w.n)}</span>${w.me?'<span>🏆 você</span>':''}</div>`}).join('')}
 <div class="xs mut" style="margin-top:6px">${mc?`Você já venceu aqui ${mc} vez${mc>1?'es':''}.`:'Você ainda não venceu este torneio.'}${top&&top.k>1?` Maior campeão: ${esc(top.n)} (${top.k}).`:''}</div></div>`}

