// =============== duplas ===============
function partnerOf(){if(S.me.dpart&&IDX.get(S.me.dpart))return IDX.get(S.me.dpart);const m=S.me,pool=ORD.pro.map(id=>IDX.get(id)).filter(p=>p.c===m.c);const mr=myRank('pro')||600;return pool.sort((a,b)=>Math.abs((RK.pro[a.id]||700)-mr)-Math.abs((RK.pro[b.id]||700)-mr))[0]||IDX.get(ORD.pro[Math.min(ORD.pro.length-1,mr)])}
function dblRankEst(){return (RK.dbl&&RK.dbl.me)||null}
function doublesRun(ev){const T=S.tour,m=S.me;if(!T||!T.dbl||T.dblDone)return;T.dblDone=1;const t=TIERS[ev.tier];
 const pt=partnerOf();if(!pt)return;const d=S.draws[ev.key]||[];const field=d.length?d.reduce((s,id)=>s+(id==='me'?ovr():IDX.get(id).r),0)/d.length:60;
 const chem=((m.chem||{})[pt.id]||0),team=(ovr()*.7+m.attrs.vo*.3+pt.r)/2+(myCoach()?myCoach().q*.2:0)+chem*.025+DFORM[m.dform||'cls'][2](m.attrs)*.5,L=t.pts.length,R0=bcDblRounds(ev);let won=0;
 won=bcDblUserRun(ev,pt,team,R0);
 m.chem=m.chem||{};m.chem[pt.id]=clamp((m.chem[pt.id]||0)+4+won*2,0,100);if(!m.dpart)m.dpart=pt.id;
 const champ=won===R0,idx=champ?0:Math.min(L-1,R0-won);const v=ev.tier==='OLY'?0:bcDblUserPts(ev,won,R0),pr=Math.round(((t.prize||[])[idx]||0)*.16);
 if(v>0)(m.ptsDbl=m.ptsDbl||[]).push([S.w,v]);m.money+=pr;m.st.prize+=pr;
 const lbl=champ?'🏆 Campeões':bcDblRN(R0,won);
 T.log.push({c:champ?'win':'mut',t:`👥 Duplas com ${flag(pt.c)} ${pt.n}: ${lbl}${v?' · +'+v+' pts':''}${pr?' · '+money(pr):''}`});
 if(champ){(m.st.dblT=m.st.dblT||[]).push({y:year(),n:ev.name,p:pt.n,tier:ev.tier});news(`👥 Título de duplas em ${ev.name} ao lado de ${pt.n}!`);m.fol=Math.round(m.fol*1.01);if(ev.tier==='OLY')medal('ouro (duplas)',ev)}
}
function hl(t){const m=S.me;(m.hl=m.hl||[]).push({w:S.w,y:year(),age:meAge(),t});m.hl=m.hl.slice(-60)}
function medal(kind,ev){const m=S.me;hl(`${kind.startsWith('ouro')?'🥇':kind.startsWith('prata')?'🥈':'🥉'} Medalha de ${kind} nos ${ev.name}`);(m.st.medals=m.st.medals||[]).push({y:year(),k:kind});const big=kind.startsWith('ouro');m.app=clamp((m.app??50)+(big?10:6),0,100);m.fol=Math.round(m.fol*(big?1.2:1.1));fixFol();
 const e=kind.startsWith('ouro')?'🥇':kind.startsWith('prata')?'🥈':'🥉';news(`${e} Medalha de ${kind} para ${COUNTRIES[m.c][1]} nas Olimpíadas!`);addPost({a:MEDIA[0][0],h:MEDIA[0][1],t:`${e} ${m.name} ${flag(m.c)} conquista a medalha de ${kind} nos ${ev.name}!`,k:'md'});fanPost(pick(['QUE ORGULHO 🥹','chorando com o hino 😭','é do '+COUNTRIES[m.c][1]+'!!!']))}

