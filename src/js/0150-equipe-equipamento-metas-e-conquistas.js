// =============== equipe, equipamento, metas e conquistas ===============
const STAFF={psy:{n:'Psicólogo esportivo',e:'🧠',L:[['Sem psicólogo',0,''],['Sessões semanais',400,'Derrotas abalam menos a confiança e o comportamento melhora'],['Psicólogo na equipe',1500,'Confiança mais estável, mental cresce e menos explosões em quadra']]},
 nut:{n:'Nutricionista',e:'🥗',L:[['Sem nutricionista',0,''],['Acompanhamento',300,'+energia por semana e menos desgaste físico'],['Nutricionista dedicado',1100,'Recupera melhor, saúde sobe aos poucos e a carreira dura mais']]},
 agt:{n:'Empresário',e:'💼',L:[['Sem empresário',0,'Você negocia sozinho'],['Empresário (8%)',0,'Propostas mais frequentes, +15% nos contratos e melhores negociações'],['Agência de elite (12%)',0,'Muito mais propostas, +30% nos contratos e negociações fortes']]}};
const staffCost=()=>{const f=STF();return STAFF.psy.L[f.psy||0][1]+STAFF.nut.L[f.nut||0][1]+(STAFF.ana?STAFF.ana.L[f.ana||0][1]:0)};
function setStaff(k,v){STF()[k]=v;news(`👥 ${STAFF[k].n}: ${STAFF[k].L[v][0]}.`);save();render()}
function staffWeek(){const m=S.me,f=STF();if(f.psy){m.behav=clamp(m.behav-.12*f.psy,0,100);if(f.psy>=2)m.attrs.me=clamp(m.attrs.me+.015,0,99)}
 if(f.nut){m.energy=clamp(m.energy+1.5*f.nut,0,100);m.load=clamp((m.load||0)-.8*f.nut,0,100);m.health=clamp((m.health??60)+.012*f.nut,0,95)}
 const tgt=50+4*(f.psy||0);m.conf=(m.conf??50)+(tgt-(m.conf??50))*.02}
const EQ={rq:{n:'Raquete',e:'🎾',L:[['Raquete de loja',0,'Sem bônus'],['Raquete profissional',6000,'+0,4 no estilo escolhido'],['Raquete personalizada',35000,'+0,8 no estilo escolhido, feita sob medida']]},
 cd:{n:'Cordas',e:'🧵',L:[['Corda sintética',0,'Sem bônus'],['Multifilamento',1500,'+0,15 saque, +0,2 devolução · troca de cordas $60/sem'],['Tripa natural',9000,'+0,25 saque, +0,35 devolução · troca de cordas $250/sem']]},
 sh:{n:'Tênis',e:'👟',L:[['Tênis comum',0,'Sem bônus'],['Linha performance',2500,'+0,15 devolução e 12% menos lesões em jogo'],['Sob medida',12000,'+0,3 devolução e 24% menos lesões em jogo']]}};
const EQF=()=>S.me.eq||(S.me.eq={rq:0,cd:0,sh:0,rs:'pot'});
const eqWeek=()=>[0,60,250][EQF().cd||0];
function eqBonus(){const q=EQF(),t=[0,.4,.8][q.rq||0];let sv=q.rs==='pot'?t:t*.3,rt=q.rs==='pot'?t*.3:t;sv+=[0,.15,.25][q.cd||0];rt+=[0,.2,.35][q.cd||0]+[0,.15,.3][q.sh||0];return{sv,rt}}
const eqPrice=(k,v)=>{let c=EQ[k].L[v][1];if(k==='rq'&&S.me.spons.some(x=>x.id==='vortex'||(typeof bcSpCat==='function'&&bcSpCat(x)==='rq')))c=Math.round(c*.5);return c};
function buyEq(k,v){const q=EQF(),c=eqPrice(k,v);if(v<=(q[k]||0)||S.me.money<c)return;S.me.money-=c;q[k]=v;news(`${EQ[k].e} Novo equipamento: ${EQ[k].L[v][0]} (${money(c)}).`);if(v===2)addPost({a:S.me.name,h:handleOf(S.me.name),t:`Equipamento novo chegando! ${EQ[k].e} Bora pra quadra 💪`,k:'me',c:S.me.c,ph:'product'});save();render()}
function eqCard(){const q=EQF(),m=S.me;return `<div class="card"><h3>🎒 Equipamento</h3><p class="xs mut" style="margin-top:-4px">Compra única (cordas têm custo semanal de troca). Vale em todas as partidas.${m.spons.some(x=>x.id==='vortex'||(typeof bcSpCat==='function'&&bcSpCat(x)==='rq'))?' Seu patrocínio de raquetes dá 50% de desconto em raquetes.':''}</p>
 <div class="sec-t">Estilo da raquete</div><div class="chips">${[['pot','💥 Potência (saque)'],['ctl','🎯 Controle (devolução)']].map(([k,l])=>`<button class="${q.rs===k?'on':''}" onclick="EQF().rs='${k}';save();render()">${l}</button>`).join('')}</div>
 ${Object.entries(EQ).map(([k,o])=>`<div class="sec-t" style="margin-top:8px">${o.e} ${o.n}</div>${o.L.map(([n,c,d],i)=>{const own=(q[k]||0)>=i,cur=(q[k]||0)===i,pr=eqPrice(k,i);return `<button class="opt ${cur?'on':''}" ${own||m.money<pr?'disabled':''} onclick="buyEq('${k}',${i})">${n} ${cur?'✅':own?'✔':''}<small>${d}${!own&&pr?' · '+money(pr):''}</small></button>`}).join('')}`).join('')}</div>`}
function staffCard(){const f=STF();return `<div class="card"><h3>👥 Equipe técnica</h3><p class="xs mut" style="margin-top:-4px">Treinador e fisioterapia ficam nos cards acima. Aqui estão o resto do time.</p>
 ${Object.entries(STAFF).map(([k,o])=>`<div class="sec-t" style="margin-top:8px">${o.e} ${o.n}</div>${o.L.map(([n,c,d],i)=>`<button class="opt ${(f[k]||0)===i?'on':''}" onclick="setStaff('${k}',${i})">${n} ${(f[k]||0)===i?'✅':''}<small>${d}${c?' · '+money(c)+'/sem':''}</small></button>`).join('')}`).join('')}</div>`}
// ---- negociação de patrocínio ----
function nego(id){const sp=SPONSORS.find(x=>x.id===id),m=S.me,ag=STF().agt||0,base=1+.15*ag;const ch=clamp(.38+.17*ag+((m.app??50)-50)/220+(myRank('pro')&&myRank('pro')<=20?.1:0),.15,.85);
 if(R()<ch){sign(id,base*1.25);news(`🤝 Negociação bem-sucedida com ${sp.n}: contrato 25% maior.`);TOAST=`🤝 ${sp.n} aceitou a contraproposta (+25%)!`}
 else if(R()<.5){S.cool=S.cool||{};S.cool[id]=S.w+26;news(`🚪 ${sp.n} não aceitou a contraproposta e desistiu do acordo.`);TOAST=`🚪 ${sp.n} desistiu do acordo.`}
 else S.modals.push({k:'Proposta de patrocínio',e:sp.e,ti:sp.n,q:`${sp.n} recusou a contraproposta, mas mantém a oferta original: ${money(Math.round(sp.pay*base))}/semana + ${money(Math.round(sp.bon*base))} por título.`,o:[{l:'Aceitar a oferta original',t:'Contrato de 52 semanas',fx:{sign:id,mult:base}},{l:'Recusar',t:'A marca só volta em 6 meses',fx:{cool:id}}]})}
// ---- metas da temporada ----
const niceN=x=>x<=10?Math.max(1,Math.round(x)):x<=50?Math.round(x/5)*5:x<=200?Math.round(x/10)*10:Math.round(x/50)*50;
function mkGoals(){const m=S.me,pro=isPro()||meAge()>=18,cat=pro?'pro':'jr',r=myRank(cat);const prevW=(S.season&&S.season.lw)||0;
 const rt=r?(r<=2?1:niceN(r*.62)):(pro?400:150);
 const wt=Math.max(pro?12:10,Math.round(prevW*1.08)+2);
 const tt=r&&pro?(r<=8?'big':r<=40?'a500':r<=120?'atp':r<=350?'chal':'any'):'any';
 const TT={big:'um título de Grand Slam, Masters 1000 ou Finals',a500:`um título ${CIRC()} 500 ou maior`,atp:`um título ${CIRC()} (250 ou maior)`,chal:'um título de Challenger ou maior',any:pro?'qualquer título':'um título juvenil'};
 S.goals=[{k:'rank',who:'🧑‍🏫 Treinador',t:`Terminar o ano no top ${rt} do ranking ${pro?CIRC():'juvenil'}`,cat,v:rt,rew:'+6 confiança e evolução extra'},
  {k:'wins',who:m.spons.length?'💼 Patrocinadores':'🏛️ Federação',t:`Vencer ${wt} partidas na temporada`,v:wt,rew:m.spons.length?`bônus de ${money(Math.max(5000,sponPay()*6))}`:`apoio extra de ${money(4000)}`},
  {k:'title',who:'📣 Torcida',t:`Conquistar ${TT[tt]}`,v:tt,rew:'+8% seguidores e +4 aprovação'}];S.goalsY=year()}
const TSET={big:['GS','M1000','FIN'],a500:['GS','M1000','FIN','A500'],atp:['GS','M1000','FIN','A500','A250'],chal:['GS','M1000','FIN','A500','A250','C175','C125','C100','C75','C50']};
function goalProg(g){const m=S.me,y=S.goalsY||year();
 if(g.k==='rank'){const r=myRank(g.cat);return{ok:!!r&&r<=g.v,txt:r?'#'+r:'sem ranking',p:r?clamp(g.v/r,0,1):0}}
 if(g.k==='wins'){const w=S.hist.filter(h=>h.win&&h.w>=(S.season?S.season.w0:0)).length;return{ok:w>=g.v,txt:`${w}/${g.v}`,p:clamp(w/g.v,0,1)}}
 const T=[...m.st.titles,...m.st.jrTitles].filter(t=>t.y===y&&(g.v==='any'||TSET[g.v].includes(t.tier)));return{ok:T.length>0,txt:T.length?T[0].n:'ainda não',p:T.length?1:0}}
function evalGoals(){if(!S.goals)return'';const m=S.me;let ok=0;const rows=S.goals.map(g=>{const pr=goalProg(g);if(pr.ok){ok++;
  if(g.k==='rank'){m.conf=clamp((m.conf??50)+6,10,95);potUp(.15,'meta do treinador cumprida')}
  if(g.k==='wins')m.money+=g.who.includes('Patroc')?Math.max(5000,sponPay()*6):4000;
  if(g.k==='title'){m.fol=Math.round(m.fol*1.08);m.app=clamp((m.app??50)+4,0,100);fixFol()}}
  else{if(g.k==='rank')m.conf=clamp((m.conf??50)-3,10,95);if(g.k==='title')m.app=clamp((m.app??50)-1.5,0,100)}
  return `<div class="small">${pr.ok?'✅':'❌'} ${g.who}: ${g.t} <span class="mut">(${pr.txt})</span>${pr.ok?` <span class="win">· ${g.rew}</span>`:''}</div>`}).join('');
 news(`🎯 Metas da temporada: ${ok}/3 cumpridas.`);S.goals=null;return `<div class="sec-t" style="margin-top:8px">🎯 Metas (${ok}/3)</div>${rows}`}
function goalsCard(){if(!S.goals||S.ended)return'';return `<div class="card"><h3>🎯 Metas da temporada ${S.goalsY}</h3>${S.goals.map(g=>{const pr=goalProg(g);return `<div style="margin:6px 0"><div class="row sb small"><span>${g.who}: ${g.t}</span><b class="${pr.ok?'win':''}">${pr.ok?'✅':pr.txt}</b></div><div class="bar" style="margin-top:4px"><i style="width:${Math.round(pr.p*100)}%"></i></div><div class="xs mut">Prêmio: ${g.rew}</div></div>`}).join('')}</div>`}
// ---- conquistas ----
const ACH=[
 ['w1','🎾','Primeira vitória','Vença sua primeira partida',m=>m.st.w>=1],['w50','💪','50 vitórias','Vença 50 partidas',m=>m.st.w>=50],['w200','🔥','200 vitórias','Vença 200 partidas',m=>m.st.w>=200],['w500','👑','500 vitórias','Vença 500 partidas',m=>m.st.w>=500],
 ['jt1','🥇','Campeão juvenil','Ganhe um título juvenil',m=>m.st.jrTitles.length>=1],['jgs','🌟','Slam juvenil','Ganhe um Grand Slam juvenil',m=>m.st.jrTitles.some(t=>t.tier==='JGS')],['jr1','🔝','Nº 1 juvenil','Chegue ao topo do ranking juvenil',m=>m.st.hiJr===1],
 ['pro','🚀','Profissional','Ingresse no circuito profissional',m=>!!m.pro],['t1','🏆','Primeiro título','Ganhe um título profissional',m=>m.st.titles.length>=1],['t10','🏆','10 títulos','Ganhe 10 títulos profissionais',m=>m.st.titles.length>=10],['t30','🏛️','30 títulos','Ganhe 30 títulos profissionais',m=>m.st.titles.length>=30],
 ['atp','⭐','Título de elite','Ganhe um título 250 ou maior',m=>m.st.titles.some(t=>['A250','A500','M1000','GS','FIN'].includes(t.tier))],['m1000','💎','Masters','Ganhe um Masters 1000',m=>m.st.titles.some(t=>t.tier==='M1000')],
 ['gs1','🏆','Grand Slam','Ganhe um Grand Slam',m=>m.st.titles.some(t=>t.tier==='GS')],['gs5','👑','5 Grand Slams','Ganhe 5 Grand Slams',m=>m.st.titles.filter(t=>t.tier==='GS').length>=5],['cgs','🌍','Career Slam','Ganhe os 4 Grand Slams',m=>new Set(m.st.titles.filter(t=>t.tier==='GS').map(t=>t.n)).size>=4],
 ['fin','🎆','Finals','Ganhe o torneio de fim de ano',m=>m.st.titles.some(t=>t.tier==='FIN')],['top100','📈','Top 100','Entre no top 100',m=>m.st.hiPro&&m.st.hiPro<=100],['top10','📈','Top 10','Entre no top 10',m=>m.st.hiPro&&m.st.hiPro<=10],['n1','🥇','Número 1','Seja o número 1 do mundo',m=>m.st.hiPro===1],['wk52','🗓️','Um ano no topo','52 semanas como nº 1',m=>(m.st.wk1||0)>=52],
 ['oly','🏅','Ouro olímpico','Ganhe o ouro nas Olimpíadas',m=>(m.st.medals||[]).some(x=>x.k.startsWith('ouro'))],['team','🛡️','Pela seleção','Ganhe a competição por equipes',m=>m.st.titles.some(t=>t.tier==='TEAM')],
 ['rv10','⚔️','Dono da rivalidade','Vença o rival 10 vezes',m=>S.hist.filter(h=>h.rv&&h.win).length>=10],['five','🧱','Batalha de 5 sets','Vença uma partida em 5 sets',m=>S.hist.some(h=>h.win&&h.s.split(' ').length>=5)],
 ['ace1k','🎯','Mil aces','Some 1.000 aces na carreira',m=>m.st.cs&&m.st.cs.ace>=1000],['fol1m','📱','1 milhão','Chegue a 1 milhão de seguidores',m=>m.fol>=1e6],['mil','💰','Milionário','Tenha US$ 1 milhão',m=>m.money>=1e6],['cause','💚','Mudando o mundo','Doe para uma causa',m=>Object.keys(m.don||{}).length>0],['csl','📅','Calendar Slam','Os 4 Grand Slams no mesmo ano',m=>{const c={};m.st.titles.filter(t=>t.tier==='GS').forEach(t=>c[t.y]=(c[t.y]||0)+1);return Object.values(c).some(v=>v>=4)}],['gold','🌟','Golden Slam','4 Slams e o ouro olímpico no mesmo ano',m=>{const c={};m.st.titles.filter(t=>t.tier==='GS').forEach(t=>c[t.y]=(c[t.y]||0)+1);return (m.st.medals||[]).some(x=>x.k==='ouro'&&c[x.y]>=4)}],['stk50','⚡','Imparável','50 vitórias seguidas',m=>(m.st.stkB||0)>=50],['ten','🔟','Dono da casa','10 títulos no mesmo torneio',m=>Object.values(S.ch||{}).some(e=>myCount(e)>=10)],['mara','🌙','Maratona','Vença uma partida de mais de 4h30',m=>!!m.st.marathon],['magic','🪄','Mágico','Desbloqueie todos os golpes especiais',m=>SPEC.every(x=>(m.shots||{})[x[0]])],['ldance','🦁','A última dança','Ganhe um Grand Slam no modo lenda',m=>!!m.leg&&m.st.titles.some(t=>t.tier==='GS'&&t.y>=2027)],['brand','👕','Empresário','Tenha uma marca completa',m=>((m.brand||{}).lv||0)>=3],['eq','🎒','Tudo sob medida','Tenha o melhor equipamento',m=>{const q=EQF();return q.rq===2&&q.cd===2&&q.sh===2}]];
function checkAch(){const m=S.me;m.ach=m.ach||{};for(const[id,e,n,d,f]of ACH){if(m.ach[id])continue;let ok=false;try{ok=f(m)}catch(x){}if(ok){m.ach[id]=S.w+1;news(`🏅 Conquista desbloqueada: ${e} ${n}!`);if(!QUIET&&!TOAST)TOAST=`🏅 Conquista: ${e} ${n}`}}}
function achCardOld(){const m=S.me,A=m.ach||{},n=Object.keys(A).length;return `<div class="card"><h3>🏅 Conquistas <span class="xs mut">${n}/${ACH.length}</span></h3><div class="achg">${ACH.map(([id,e,nm,d])=>`<div class="ach ${A[id]?'on':''}" title="${d}" style="${A[id]?`border-color:${RARL[RARE[id]??1][1]}`:''}"><div class="ae">${A[id]?e:'🔒'}</div><b>${nm}</b><span>${A[id]?year0(A[id]):d}</span><i class="rar" style="color:${RARL[RARE[id]??1][1]}">${RARL[RARE[id]??1][0]}</i></div>`).join('')}</div></div>`}
const year0=w=>2027+Math.floor(w/52);
// ---- verbete da carreira ----
function slamNames(){const base=S.w-S.w%52,s=[];for(let k=0;k<52;k++)weekEvents(base+k).forEach(e=>{if(e.tier==='GS'&&!s.includes(e.name))s.push(e.name)});return s}
function bestRes(L){const ord=['Campeão','Vice-campeão','Semifinal','Quartas','Oitavas'];let b=null,bi=99;L.forEach(r=>{const i=ord.indexOf(r.r);const j=i<0?(r.r.startsWith('R')?10-Math.log2(+r.r.slice(1)||128):50):i;if(j<bi){bi=j;b=r.r}});return b}
function bioCard(){const m=S.me,st=m.st,cn=COUNTRIES[m.c][1],by=2027+Math.floor(m.born/52),py=m.proW!=null?year0(m.proW):null,gs=st.titles.filter(t=>t.tier==='GS'),k1=st.titles.filter(t=>t.tier==='M1000');
 let t=`<b>${esc(m.name)}</b> ${flag(m.c)} (${cn}, ${by}) é ${G('um tenista','uma tenista')} ${m.hand==='canhoto'?'canhot'+G('o','a'):'destr'+G('o','a')} ${S.ended?'aposentad'+G('o','a'):'em atividade'} do circuito ${CIRC()}.`;
 if(py)t+=` Profissional desde ${py}.`;if(st.hiJr)t+=` No juvenil chegou a #${st.hiJr}${st.jrTitles.length?` e ganhou ${st.jrTitles.length} título${st.jrTitles.length>1?'s':''}`:''}.`;
 if(st.hiPro)t+=` Seu melhor ranking profissional é #${st.hiPro}${st.wk1?`, com ${st.wk1} semana${st.wk1>1?'s':''} como número 1 do mundo`:''}.`;
 if(st.titles.length)t+=` Soma ${st.titles.length} título${st.titles.length>1?'s':''} profissiona${st.titles.length>1?'is':'l'}${gs.length?`, incluindo ${gs.length} Grand Slam${gs.length>1?'s':''}`:''}${k1.length?` e ${k1.length} Masters 1000`:''}.`;
 t+=` Na carreira tem ${st.w} vitórias e ${st.l} derrotas.`;
 const rv=rival();if(rv){const[w,l]=h2h(rv.id);if(w+l)t+=` Sua maior rivalidade é com ${rv.n} ${flag(rv.c)} (${w}-${l} no confronto direto).`}
 const sl=slamNames();const gsRes=sl.map(n=>{const L=S.results.filter(r=>r.n===n);return[n,bestRes(L),L.filter(r=>r.r==='Campeão').length,L.length]});
 const opp={};S.hist.forEach(h=>{const o=opp[h.o]=opp[h.o]||{n:h.on,c:h.oc,w:0,l:0,rv:h.rv};h.win?o.w++:o.l++});const top=Object.entries(opp).sort((a,b)=>(b[1].w+b[1].l)-(a[1].w+a[1].l)).slice(0,6);
 const rvH=rv?S.hist.filter(h=>h.o===rv.id):[],memo=rvH.filter(h=>/Final|Semi/.test(h.rd)||h.tier==='GS').slice(0,4);
 return `<div class="card wiki"><div class="mk">📖 Verbete</div><h2 style="margin:4px 0 8px">${esc(m.name)}</h2><p class="small" style="line-height:1.55;margin:0">${t}</p>
 <div class="sec-t" style="margin-top:10px">Grand Slams (melhor resultado)</div><table>${gsRes.map(([n,b,c,p])=>`<tr><td>${n}</td><td class="${c?'win':''}">${c?`🏆 ${c}×`:b||'—'}</td><td class="xs mut" style="text-align:right">${p} part.</td></tr>`).join('')}</table>
 ${top.length?`<div class="sec-t" style="margin-top:10px">Confrontos mais frequentes</div><table>${top.map(([id,o])=>`<tr><td>${flag(o.c)} ${o.n}${+id===S.rival?' ⚔️':''}</td><td style="text-align:right"><b class="${o.w>=o.l?'win':'loss'}">${o.w}-${o.l}</b></td></tr>`).join('')}</table>`:''}
 ${rvH.length?`<div class="sec-t" style="margin-top:10px">⚔️ Rivalidade com ${rv.n}</div><div class="small">Confronto direto: <b>${rvH.filter(h=>h.win).length}-${rvH.filter(h=>!h.win).length}</b> · primeiro jogo em ${year0(rvH[rvH.length-1].w)}</div>${memo.map(h=>`<div class="small">${h.win?'✅':'❌'} ${year0(h.w)} · ${h.e} (${h.rd}) · ${h.s}</div>`).join('')}${rvH.slice(0,5).map(h=>`<span class="wl ${h.win?'w':'l'}" style="display:inline-flex;margin:6px 4px 0 0">${h.win?'V':'D'}</span>`).join('')}`:''}</div>`}

