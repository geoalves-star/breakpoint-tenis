// =============== v4.2: equipe do treinador, volta por cima, treinador do ano ===============
const CMMAX=2;
function cmPups(){const c=S.cm;if(!c)return[];c.pup=(c.pup||[]).filter(x=>IDX.get(x.id));return c.pup}
function cmArchive(m){const c=S.cm;if(!c||!m||m._arch)return;m._arch=1;(c.formed=c.formed||[]).push({n:m.name,c:m.c,from:c.since||0,to:S.w,hi:m.st.hiPro||null,hj:m.st.hiJr||null,t:m.st.titles.length,gs:m.st.titles.filter(t=>t.tier==='GS').length,main:1})}
function cmArchPup(x){const c=S.cm;(c.formed=c.formed||[]).push({n:x.n,c:x.c,from:x.since,to:S.w,hi:x.hi||null,hj:x.hj||null,t:x.t||0,gs:0,main:0})}
function cmAddPup(id){const c=S.cm,p=IDX.get(id);if(!c||!p)return;c.pup=c.pup||[];if(c.pup.length>=(typeof bcSlots==='function'?bcSlots():CMMAX)||c.pup.some(x=>x.id===id))return;c.pup.push({id,since:S.w,r0:p.r,n:p.n,c:p.c,t:0});c.pupN=(c.pupN||0)+1;news(`🧑‍🏫 ${flag(p.c)} ${p.n} agora faz parte da sua equipe.`)}
function cmDrop(id){const c=S.cm;if(!c)return;const x=(c.pup||[]).find(q=>q.id===id);if(!x)return;cmArchPup(x);c.pup=c.pup.filter(q=>q.id!==id);news(`👋 Você dispensou ${x.n} da sua equipe.`);save();render()}
function cmOffer(){const c=S.cm;if(!c||S.ended||c.fired||(c.offW||-99)>S.w-6||S.modals.length||S.tour)return;const pu=cmPups(),rep=cmRep();if(pu.length>=(typeof bcSlots==='function'?bcSlots():CMMAX)||rep<2||R()>.2)return;
 const taken=new Set([S.rival,...pu.map(x=>x.id)]),myO=ovr();
 const pool=S.jr.filter(p=>!taken.has(p.id)&&ageOf(p)>=14&&ageOf(p)<=17&&p.r<myO+4).concat(S.pro.filter(p=>!taken.has(p.id)&&ageOf(p)<=23&&p.r<myO-2&&(RK.pro[p.id]||999)>40));if(!pool.length)return;
 pool.sort((a,b)=>b.pot-a.pot);const top=pool.slice(0,Math.max(8,Math.round(pool.length*(rep>=4?.05:rep>=3?.15:.35))));const p=pick(top);c.offW=S.w;
 S.modals.push({k:'Treinador',e:'🧑‍🏫',ti:`${p.n} quer treinar com você`,q:`${p.n}, ${ageOf(p)} anos (${rkOf(p.id)}, nível ${Math.round(p.r)}), gostou do seu trabalho com ${S.me.name}. Sua equipe pode ter até ${(typeof bcSlots==='function'?bcSlots():CMMAX)+1} atletas. Cada aluno rende US$ 120 por semana, mais bônus por ranking e títulos, mas tira 5% do rendimento do treino de ${S.me.name.split(' ')[0]}.`,o:[{l:'Aceitar o aluno',t:`${flag(p.c)} ${COUNTRIES[p.c][1]} · olheiros: ${scoutTxt(p.pot)}`,fx:{cmPup:p.id}},{l:'Recusar',t:`Foco total em ${S.me.name.split(' ')[0]}`,fx:{cmT:1}}]})}
function cmPupWeek(){const c=S.cm;if(!c||S.ended)return;const keep=[];
 for(const x of(c.pup||[])){const p=IDX.get(x.id);if(!p){cmArchPup(x);news(`👋 ${x.n} deixou o circuito e saiu da sua equipe.`);continue}
  x.n=p.n;x.c=p.c;const rk=RK.pro[p.id]||null,rj=RK.jr[p.id]||null;if(rk&&(!x.hi||rk<x.hi))x.hi=rk;if(rj&&(!x.hj||rj<x.hj))x.hj=rj;
  if(p.r<p.pot)p.r=Math.min(p.pot,p.r+.015*(1+.3*(c.acad||0)));
  c.wallet+=120+(rk&&rk<=20?900:rk&&rk<=100?300:rj&&rj<=20?150:0);keep.push(x)}
 c.pup=keep;if(keep.length)c.trust=clamp(c.trust-.12*keep.length,0,100);cmOffer()}
function cmCands(){try{computeRanks()}catch(e){}const c=S.cm,rep=cmRep(),L=[];cmPups().forEach(x=>L.push({id:x.id,pup:1}));
 const taken=new Set([S.rival,...L.map(x=>x.id)]);const pool=S.jr.filter(p=>!taken.has(p.id)&&ageOf(p)>=14&&ageOf(p)<=16).sort((a,b)=>b.pot-a.pot);
 const lo=Math.floor(pool.length*(rep>=4?0:rep>=3?.08:rep>=2?.25:.45));const sl=pool.slice(lo,lo+40);const pk=[];const same=sl.filter(p=>p.c===S.me.c);if(same.length)pk.push(pick(same));
 let g=0;while(pk.length<3&&sl.length&&g++<50){const p=pick(sl);if(!pk.includes(p))pk.push(p)}pk.forEach(p=>L.push({id:p.id}));return L.filter(x=>IDX.get(x.id)).slice(0,4)}
function cmFired(why){const c=S.cm,m=S.me;if(!c||c.fired)return;c.fired=why;if(c.born!=null&&ageOf(c)>=70){endCareer('cmapos');return}
 const L=cmCands();const fired=why==='demitido';
 S.modals.push({k:'Treinador',e:'🧑‍🏫',ti:fired?`${m.name} decidiu trocar de treinador`:`${m.name} se aposentou`,q:fired?'A confiança chegou ao fim. Mas o seu trabalho não passou despercebido: chegaram propostas de outros atletas. Quem você quer treinar agora?':`Fim de uma bela jornada juntos. Agora é hora de escolher o próximo talento.`,
  o:L.map(x=>{const p=IDX.get(x.id);return{l:`${x.pup?'Seu aluno: ':''}${p.n}`,t:`${flag(p.c)} ${ageOf(p)} anos · ${rkOf(p.id)} · nível ${Math.round(p.r)} · olheiros: ${scoutTxt(p.pot)}`,fx:{cmNew:p.id}}}).concat([{l:'Encerrar a carreira de treinador',t:'Fim de jogo, com a sua história registrada',fx:{cmQuit:why}}])})}
function cmTake(id){const c=S.cm,old=S.me,p=IDX.get(id);if(!c||!p)return;cmArchive(old);const back=c.fired==='demitido';
 c.pup=(c.pup||[]).filter(x=>x.id!==id);const ag=ageOf(p),jr=S.jr.includes(p);S.jr=S.jr.filter(x=>x!==p);S.pro=S.pro.filter(x=>x!==p);for(const k in(S.draws||{}))if(Array.isArray(S.draws[k]))S.draws[k]=S.draws[k].filter(q=>q!==id);if(old.ment===id)old.ment=null;
 const a={};ATTR.forEach(([k])=>a[k]=clamp(p.r+gauss()*1.8,15,95));const style=p.b>=2?'sacador':p.b<=-1?'contra':pick(['fundo','completo']);const pers=pick([15,40,40,65]);
 S.me={name:p.n,g:old.g,av:{...aiAv(p),g:old.g},c:p.c,hand:R()<.12?'canhoto':'destro',style,attrs:a,gen:+R().toFixed(2),pot0:0,pot:Math.max(p.pot,p.r+4),energy:100,money:4000,coach:0,physio:0,center:0,life:'equil',injury:0,born:p.born,ptsPro:jr?[]:p.pts.slice(),ptsJr:jr?p.pts.slice():[],focus:'geral',tac:'equil',health:60,load:0,wear:0,assets:[],inv:0,base:pers,behav:pers,fol:300+Math.max(0,ag-14)*400,spons:[],st:{w:0,l:0,titles:[],jrTitles:[],hiPro:null,hiJr:null,prize:0}};
 const m=S.me;m.fs=p.fs??favSurfIdx(COUNTRIES[p.c][0]);m.app=50;m.biz=[];m.don={};m.pro=jr?0:1;m.ach=old.ach||{};['pmode','noRemind','wint'].forEach(k=>{if(old[k]!=null)m[k]=old[k]});
 S.hist=[];S.results=[];S.plan={};S.tour=null;S.busy=-1;S.rvRev=null;S.heat=25;S.rival=null;computeRanks();{const o=ovr(),pool=(ag<=18?S.jr.filter(q=>Math.abs(ageOf(q)-ag)<=1):S.pro.filter(q=>Math.abs(ageOf(q)-ag)<=2)).filter(q=>q.c!==m.c||R()<.3).sort((x,y)=>Math.abs(x.r-o)-Math.abs(y.r-o));const rv=pool[0];if(rv){S.rival=rv.id;rv.pot=Math.max(rv.pot,m.pot-1);news(`⚔️ A imprensa já aponta ${flag(rv.c)} ${rv.n} como ${G('o rival','a rival')} de ${m.name}.`)}}computeRanks();
 S.season={w0:S.w,rp:myRank('pro'),rj:ag<=18?myRank('jr'):null,fol:m.fol,prize:0,ovr:ovr()};
 c.trust=60;c.since=S.w;c.fired=0;c.warn=0;c.lt=null;c.lp=0;if(back)c.backs=(c.backs||0)+1;
 try{mkGoals()}catch(e){}try{checkPro()}catch(e){}try{autoPlan('eq',0)}catch(e){}
 news(`🧑‍🏫 Novo capítulo: ${c.n} agora treina ${flag(m.c)} ${m.name}, ${ag} anos.`);hl(`🧑‍🏫 Começou a treinar ${m.name}`);TAB='home'}
function cmQuit(why){const c=S.cm;if(c)c.final=1;endCareer(why==='idade'?'idade':'demitido')}
function cmTeamCard(){const c=S.cm;if(!c)return'';const pu=cmPups(),F=c.formed||[],f1=esc(S.me.name.split(' ')[0]);const mr=myRank('pro'),mj=myRank('jr');
 return `<div class="card"><h3>👥 Sua equipe <span class="xs mut">${pu.length+1}/${(typeof bcSlots==='function'?bcSlots():CMMAX)+1}</span></h3>
 <div class="spn">${av(S.me.name,S.me.c,'sm',myAv())}<div style="flex:1;min-width:0"><b>${esc(S.me.name)}</b> <span class="xs" style="color:var(--acc)">principal</span><div class="xs mut">${meAge()} anos · ${mr?'#'+mr+' '+CIRC():mj?'#'+mj+' JR':'s/ rank'} · nível ${Math.round(ovr())}</div></div></div>
 ${pu.map(x=>{const p=IDX.get(x.id);const d=p.r-x.r0;return `<div class="spn"><span onclick="openP(${p.id})" style="cursor:pointer">${av(p.n,p.c,'sm',pAv(p))}</span><div style="flex:1;min-width:0;cursor:pointer" onclick="openP(${p.id})"><b>${esc(p.n)}</b><div class="xs mut">${ageOf(p)} anos · ${rkOf(p.id)} · nível ${Math.round(p.r)} <span class="${d>=0?'win':'loss'}">(${d>=0?'+':''}${d.toFixed(1)})</span>${x.t?` · 🏆 ${x.t}`:''}</div></div><button class="ghost" onclick="cmDrop(${p.id})">Dispensar</button></div>`}).join('')}
 <p class="xs mut" style="margin:8px 0 0">${pu.length?`Cada aluno rende US$ 120 por semana, mais bônus por ranking e títulos. Em troca, ${f1} perde 5% do rendimento no treino e um pouco de confiança.`:cmRep()>=2?'Com a sua reputação, outros atletas podem pedir para treinar com você.':'Com ★★ de reputação, outros atletas vão pedir para treinar com você.'}</p>
 ${F.length?`<div class="sec-t" style="margin-top:10px">Atletas que você formou</div>${F.slice(-8).reverse().map(f=>`<div class="small" style="padding:3px 0">${flag(f.c)} ${esc(f.n)} <span class="xs mut">${f.main?'principal':'aluno'} · ${2027+Math.floor(f.from/52)}–${2027+Math.floor(f.to/52)} · melhor ${f.hi?'#'+f.hi:f.hj?'#'+f.hj+' JR':'—'}${f.t?' · '+f.t+' título(s)':''}${f.gs?' · '+f.gs+' Slam(s)':''}</span></div>`).join('')}`:''}
 ${(c.awards||[]).length?`<div class="sec-t" style="margin-top:10px">🏅 Treinador do Ano</div><div class="small">${c.awards.join(' · ')}</div>`:''}</div>`}
function cmLegacyHtml(){const c=S.cm;if(!c)return'';const F=c.formed||[];return `<div class="sec-t" style="margin-top:12px">🧑‍🏫 A carreira de ${esc(c.n)}${c.born!=null?` (${ageOf(c)} anos)`:''}</div><div class="small">${F.length} atleta(s) formado(s) · ${(c.awards||[]).length} prêmio(s) de Treinador do Ano · ${ACADL[c.acad||0][0]}</div>${F.slice(-6).map(f=>`<div class="xs mut">${flag(f.c)} ${esc(f.n)}: melhor ${f.hi?'#'+f.hi:f.hj?'#'+f.hj+' JR':'—'}${f.t?', '+f.t+' título(s)':''}</div>`).join('')}`}

