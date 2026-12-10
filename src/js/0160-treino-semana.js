// =============== treino / semana ===============
const cond=()=>{const m=S.me;m.fiMax=Math.max(m.fiMax||0,m.attrs.fi);return clamp(.55*(m.health??60)+.15*Math.min(100,m.fiMax)+30*genE()-(m.wear||0)*1.5,0,100)};
const genE=()=>Math.min(1,(S.me.gen??.5)+(S.me.genB||0));
const PREV=[{id:'forca',e:'💪',n:'Fortalecimento muscular',p:200000,d:'Programa de 1 ano com preparador físico: corpo mais resistente.',g:.1},{id:'bio',e:'🦴',n:'Ajuste biomecânico dos golpes',p:500000,d:'Corrige movimentos que sobrecarregam o corpo: menos lesões.',g:.1},{id:'regen',e:'🩺',n:'Tratamento regenerativo',p:1500000,d:'Recupera parte do desgaste de lesões antigas (só com desgaste acumulado).',g:.1,wear:4}];
function buyPrev(id){const P=PREV.find(x=>x.id===id),m=S.me;m.prev=m.prev||[];if(m.prev.includes(id)||m.money<P.p)return;if(P.wear&&!(m.wear>0))return;m.money-=P.p;m.prev.push(id);m.genB=Math.min(.3,(m.genB||0)+P.g);if(P.wear)m.wear=Math.max(0,m.wear-P.wear);news(`${P.e} ${P.n} concluído: corpo mais resistente.`);TOAST=`${P.e} ${P.n}: genética física melhorou`;save();render()}
const genLbl=g=>g>=.75?['Muito resistente','win']:g>=.5?['Resistente','win']:g>=.25?['Normal','mut']:['Frágil','loss'];
function injure(a,b){const m=S.me;const _hl=1,serious=R()<(.25-.15*genE())+((m.load||0)>70?.25:0)+((m.health??60)<50?.15:0);
 if(serious){m.injury=ri(8,26);m.health=clamp((m.health??60)-8,0,100);m.wear=(m.wear||0)+ri(2,5);m.st.big=(m.st.big||0)+1;
  hl('🏥 Lesão grave e cirurgia');news(`🏥 Lesão grave! Cirurgia e ${m.injury} semanas fora. O corpo sente: a previsão de aposentadoria caiu.`);
  addPost({a:MEDIA[0][0],h:MEDIA[0][1],t:`🏥 ${m.name} sofre lesão grave e deve ficar cerca de ${Math.round(m.injury/4.3)} meses fora das quadras.`,k:'md'});
  fanPost(pick(['força, volta logo! 🙏','que triste... recupera com calma','torcendo pela recuperação 💚']));if(!m.chron&&R()<.35){m.chron={p:pick(['joelho','ombro','costas']),w:S.w};news(`🦴 A lesão deixou sequela: dor crônica no ${m.chron.p}.`)}injChoice()}
 else{m.injury=ri(a,b);m.health=clamp((m.health??60)-1.5,0,100);news(`🚑 Lesão: ${m.injury} semana(s) fora.`)}}
const peakAge=()=>25+4*clamp((cond()-40)/50,0,1);
const retireAge=()=>Math.round(V5CAL.ra+V5CAL.rr*clamp((cond()-40)/45,0,1));
const meAgeF=()=>(S.w-S.me.born)/52;
function ageF(){const a=meAgeF(),pk=peakAge();return a<22?1.25:a<pk-1?1:a<pk+1?.5:.08}
function phase(a,pk){return a<pk-3?['Em evolução','win']:a<=pk+1?['No auge','win']:a<=pk+5?['Começando a cair','mut']:['Em declínio','loss']}
function gain(k,base){const m=S.me,a=m.attrs[k],room=Math.max(Math.pow(Math.max(0,m.pot-a)/m.pot,.7),clamp((m.pot-a)/12,0,1)*.45);const g=base*room*ageF()*(typeof bcCoM==='function'?bcCoM():COACH[m.coach].m)*(m.energy<30?.6:1);m.attrs[k]=Math.min(99,a+g);return g}
function needRemind(act){const m=S.me;if(m.noRemind||S.tour||S.busy===S.w||m.injury>0||m.energy<20||S.modals.length)return false;const ok=weekEvents(S.w).filter(e=>entryStatus(e).ok);if(!ok.length)return false;REMIND={act,ev:ok};render();return true}
const DAYS=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'];
const DOPT=[...ATTR,['geral','Tático/geral'],['rest','Descanso']];
const INT={leve:{n:'Leve',g:.7,e:.6,l:.6,d:'Evolui devagar, quase sem desgaste'},mod:{n:'Moderada',g:1,e:1,l:1,d:'Equilíbrio entre evolução e desgaste'},forte:{n:'Intensa',g:1.3,e:1.6,l:1.7,d:'Evolui rápido, mas cansa e aumenta o risco de lesão'}};
const PRESETS={equil:['Equilibrado',['sv','fh','fi','rest','bh','me','rest']],ataque:['Ataque',['sv','fh','sv','rest','vo','fh','rest']],defesa:['Defesa',['rt','bh','fi','rest','rt','me','rest']],fisico:['Pré-temporada',['fi','fi','sv','rest','fi','geral','rest']],recup:['Recuperação',['rest','geral','rest','me','rest','geral','rest']]};
const wplan=()=>S.me.wplan||(S.me.wplan=PRESETS.equil[1].slice());
function setDay(i,v){wplan()[i]=v;save();render()}
function setPreset(k){S.me.wplan=PRESETS[k][1].slice();save();render()}
function planEst(){const P=wplan(),I=INT[S.me.wint||'mod'];const tr=P.filter(d=>d!=='rest').length,rs=7-tr;return{tr,rs,en:Math.round(rs*9-tr*4*I.e+12+S.me.physio*4),ld:Math.round(tr*1.8*I.l-rs*5-6)}}
function applyPlan(f,quiet){const m=S.me,P=wplan(),I=INT[m.wint||'mod'],C=CENTERS[m.center],mc=myCoach();const b0={};ATTR.forEach(([k])=>b0[k]=m.attrs[k]);
 for(const d of P){if(d==='rest'){m.energy=clamp(m.energy+9*f,0,100);m.load=clamp((m.load||0)-5*f,0,100);continue}
  const mul=.34*I.g*f*C.m*(own('academia')?1.1:1)*(S.cm?(1+.06*(S.cm.acad||0))*(1-.05*((S.cm.pup||[]).length)):1);
  if(d==='geral')ATTR.forEach(([k])=>gain(k,mul*.2));else gain(d,mul*(C.sp===d?1.3:1)*(mc&&mc.sp===d?1.25:1));
  m.energy=clamp(m.energy-4*I.e*f,0,100);m.load=clamp((m.load||0)+1.8*I.l*f,0,100)}
 if(C.sp)gain(C.sp,.03*C.m*f);
 if(f>=1&&ctLv()>=3&&m.coach>=3)potUp(.005,'treino de alto nível');
 if((m.wint==='forte'&&R()<.02+Math.max(0,35-m.energy)*.003)||R()<Math.max(0,25-m.energy)*.002)injure(1,3);
 if(!quiet){const up=ATTR.map(([k,l])=>[l,m.attrs[k]-b0[k]]).filter(x=>x[1]>.05).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([l,v])=>`${l} +${v.toFixed(1)}`).join(', ');news(`💪 Semana de treino (${INT[m.wint||'mod'].n.toLowerCase()}): ${up||'manutenção'}.`)}}
function train(force){
 const m=S.me;if(S.tour||m.injury>0||S.modals.length||S.busy===S.w)return;if(!force&&needRemind('train'))return;REMIND=null;m.wkTr=S.w;
 applyPlan(1,false);endWeek();
}
function rest(force){if(S.tour||S.modals.length)return;if(S.busy===S.w){endWeek();return}if(!force&&needRemind('rest'))return;REMIND=null;S.me.load=clamp((S.me.load||0)-18,0,100);S.me.energy=clamp(S.me.energy+38,0,100);news('🏖️ Semana de folga: corpo recuperado.');endWeek()}
function devAI(p){
 const a=(S.w-p.born)/52,pk=p.pk||28,fit=p.fit??.5;let r;
 if(a<pk){r=(a<19?8.2:a<22?7:a<24?3.8:1.8)*(a<23?clamp(.8+((p.pot||70)-60)/100,.75,1.2):1)*(.95+.04*cq(p));r*=clamp((p.pot-p.r)/4,0,1)}
 else r=-(a-pk<2?.05:(.08+.18*(a-pk-2)))*(1.3-fit*.5);
 p.r+=r/52+gauss()*.05;
}
function fedSupport(){let s=0;const r=myRank('pro'),j=meAge()<=18?myRank('jr'):null;if(r)s+=Math.round(20000/Math.pow(r,.95));if(j&&j<=100)s+=Math.round(2500/Math.sqrt(j));if(meAge()<18)s+=150;return s}
const sponPay=()=>Math.round((S.rules&&S.rules.spon?1.1:1)*(typeof bcPersSp==='function'?bcPersSp():1)*S.me.spons.reduce((s,c)=>s+Math.round(SPONSORS.find(x=>x.id===c.id).pay*(c.mult||1)*(c.pm||1)),0));
const ASSETS=[
 {id:'casa',n:'Casa própria',e:'🏡',p:300000,u:500,d:'Mais conforto em casa: +saúde e +2⚡ por semana.',hl:4,en:2},
 {id:'carro',n:'Carro esportivo',e:'🏎️',p:200000,u:300,d:'Chama atenção: +4% seguidores, imagem um pouco mais ostentadora.',folP:4,behav:2},
 {id:'academia',n:'Academia em casa',e:'🏋️',p:800000,u:1500,d:'Treina melhor: treino ×1,1 e −2 de carga física por semana.',tm:1.1,ld:2},
 {id:'instituto',n:'Instituto social com seu nome',e:'💚',p:1500000,u:3000,d:'Imagem mais limpa (personalidade mais calma) e +5% seguidores.',folP:5,base:-10},
 {id:'escola',n:'Escola de tênis própria',e:'🎾',p:3000000,u:2000,d:'Rende US$ 8 mil por semana e ajuda a imagem.',inc:8000,folP:3,base:-3},
 {id:'mansao',n:'Mansão de luxo',e:'🏰',p:5000000,u:6000,d:'Status: +6% seguidores, +saúde, imagem mais ostentadora.',hl:2,folP:6,behav:3},
 {id:'jato',n:'Jato particular',e:'✈️',p:6000000,u:12000,d:'Viagens sem desgaste: +5⚡ por semana e −3 de carga física.',en:5,ld:3}];
const own=id=>(S.me.assets||[]).includes(id);
const assetSum=k=>(S.me.assets||[]).reduce((s,id)=>s+(ASSETS.find(a=>a.id===id)[k]||0),0);
function buyAsset(id){const a=ASSETS.find(x=>x.id===id),m=S.me;if(own(id)||m.money<a.p)return;m.money-=a.p;(m.assets=m.assets||[]).push(id);
 if(a.folP)m.fol=Math.round(m.fol*(1+a.folP/100));if(a.behav)m.behav=clamp(m.behav+a.behav,0,100);if(a.base)m.base=clamp((m.base??40)+a.base,0,100);
 news(`${a.e} Você comprou: ${a.n}.`);addPost({a:m.name,h:handleOf(m.name),t:pick([`Realizando um sonho: ${a.n.toLowerCase()} ${a.e}`,`Nova conquista fora das quadras ${a.e}`]),k:'me',c:m.c});fixFol();TOAST=`${a.e} ${a.n} comprado`;save();render()}
function sellAsset(id){const a=ASSETS.find(x=>x.id===id),m=S.me;if(!own(id))return;m.assets=m.assets.filter(x=>x!==id);m.money+=Math.round(a.p*.6);if(a.base)m.base=clamp((m.base??40)-a.base,0,100);news(`Você vendeu: ${a.n} (${money(a.p*.6)}).`);save();render()}
function invest(frac){const m=S.me,v=Math.floor(Math.max(0,m.money)*frac);if(v<1000)return;m.money-=v;m.inv=(m.inv||0)+v;news(`📈 Você investiu ${money(v)}.`);save();render()}
function withdraw(){const m=S.me;if(!m.inv)return;m.money+=Math.round(m.inv);news(`💵 Resgate de ${money(m.inv)}.`);m.inv=0;save();render()}
const netWorth=()=>Math.round(S.me.money+(S.me.inv||0)+(S.me.assets||[]).reduce((s,id)=>s+ASSETS.find(a=>a.id===id).p*.6,0)+(S.me.biz||[]).reduce((s,id)=>s+BIZ.find(b=>b.id===id).p*.7,0));
const TAXR=()=>Math.max(0,(S.me.st.prize>200000?.25:S.me.st.prize>20000?.12:0)-(S.me.taxCut?.08:0));
const AGENT=()=>[0,.08,.12][STF().agt||0];
const fameCost=()=>{const m=S.me,inc=m.incEMA||0;return Math.round(Math.min(25000,m.fol*.0008,inc*.12+150)+(LIFE[m.life].c?Math.min(15000,m.fol*.0008,inc*.1):0))};
const weekCost=()=>fameCost()+Math.round((sponPay()+assetSum('inc'))*(AGENT()+TAXR()))+coachSal()+PHYSIO[S.me.physio].c+CENTERS[S.me.center].c+LIFE[S.me.life].c+assetSum('u')+staffCost()+eqWeek()+relCost();
function endWeek(){
 if(S.modals.length)return;if(S.me&&!S.ended&&(S.tour||S.busy===S.w))applyPlan(.35,true);const _r0=myRank('pro'),_m0=S.me.money,_w0=S.w;try{hxRec()}catch(e){}try{wmCheck()}catch(e){}try{cmWeek()}catch(e){}try{cnWeek()}catch(e){console.error(e)}try{dashSnap()}catch(e){}try{fatWeek()}catch(e){}try{bkWeek()}catch(e){}if(S.ended)return;try{travWeekEnd(!!S.tour)}catch(e){}
 for(const e of weekEvents(S.w))if(!S.played[e.key]&&S.draws[e.key])simEventAI(e);
 S.pro.forEach(devAI);S.jr.forEach(devAI);
 const m=S.me,L=LIFE[m.life];
 {const bw=bizWeek(),inc=fedSupport()+sponPay()+assetSum('inc')+Math.max(0,bw)+(m.wkInc||0);m.incEMA=(m.incEMA||inc)*.97+inc*.03;m.wkInc=0;m.money+=fedSupport()+sponPay()+assetSum('inc')+bw-weekCost()+brandInc();}
 m.app=clamp((m.app??50)+(55-(m.app??50))*.004,0,100);
 if(m.inv){const g=m.inv*(.0008+gauss()*.004);m.inv=Math.max(0,m.inv+g);m.invG=(m.invG||0)+g}
 if(m.money<0&&(m.coach||m.physio||m.center)){m.coach=0;m.coachId=null;m.physio=0;m.center=0;news('💸 Sem dinheiro: equipe e academia dispensadas.')}
 m.energy=clamp(m.energy+12+m.physio*4+L.en+assetSum('en'),0,100);
 m.load=clamp((m.load||0)-6-assetSum('ld')-m.physio,0,100);if((m.load||0)>80)m.wear=(m.wear||0)+.3;
 m.behav=clamp(m.behav+L.bh+((m.base??40)-m.behav)*.012,0,100);
 const target=folTarget();
 m.fol=Math.round(m.fol+(target-m.fol)*(target>m.fol?.02:.004)+m.fol*L.fol/100);fixFol();
 if(m.injury>0)m.injury--;
 const hT=clamp(42+16*genE()+L.hl+m.physio*7+(ctLv()===4?5:ctLv()>=2?2:0)+assetSum('hl')-(m.energy<25?8:0)-((m.load||0)>75?6:0),10,100);m.health=clamp((m.health??60)+(hT-(m.health??60))*.02,0,100);
 {const a=meAgeF(),pk=peakAge();if(a>pk){const rate=(.8+.6*(a-pk))*(1.4-cond()/100*.6)/52;ATTR.forEach(([k])=>{if(k!=='me')m.attrs[k]=Math.max(10,m.attrs[k]-rate*(V5AGE[k]||1))})}}
 S.heat=clamp(S.heat-.4,0,100);
 const rv=rival();if(rv&&R()<.12)addPost({a:rv.n,h:handleOf(rv.n),t:S.heat>65?pick(['Tem gente falando demais por aí... 🤐','Foco. O resto é barulho. 🎧','Contando os dias pro próximo confronto 😤']):pick(['Treino feito ✅','Bom dia de trabalho 🎾','Viajando pro próximo torneio ✈️']),k:'rv',c:rv.c});
 aiTeamWeek();
 if((S.w+1)%52===0&&!S.ended)seasonSummary();
 delete S.plan[S.w];
 S.me.conf=(S.me.conf??50)+(50-(S.me.conf??50))*.04;staffWeek();if(myRank('pro')===1)S.me.st.wk1=(S.me.st.wk1||0)+1;else if(ORD.pro[0]!=null&&S.ch){S.n1=S.n1||{};const i=pIdx(ORD.pro[0]);S.n1[i]=(S.n1[i]||0)+1}S.w++;S.tour=null;
 if(S.w%52===0)newYear();
 computeRanks();checkSponsors();checkPro();
 const r2=myRank('pro'),rj=meAge()<=18?myRank('jr'):null;
 if(r2&&(!m.st.hiPro||r2<m.st.hiPro))m.st.hiPro=r2;
 if(rj&&(!m.st.hiJr||rj<m.st.hiJr))m.st.hiJr=rj;
 for(const[lim,txt]of[[1,'Número 1 do mundo'],[10,'Top 10'],[50,'Top 50'],[100,'Top 100'],[200,'Top 200'],[500,'Top 500']])if(r2&&r2<=lim&&!S.ms['p'+lim]){S.ms['p'+lim]=1;news(`📈 ${txt} no ranking ${CIRC()}! (#${r2})`);if(lim<=100)hl(`📈 ${txt} do ranking ${CIRC()}`);if(lim<=100)addPost({a:MEDIA[2][0],h:MEDIA[2][1],t:`📈 ${m.name} ${flag(m.c)} entra no ${txt} do ranking ${CIRC()} pela primeira vez!`,k:'md'});break}
 for(const[lim,txt]of[[1,'Número 1'],[10,'Top 10'],[100,'Top 100']])if(rj&&rj<=lim&&!S.ms['j'+lim]){S.ms['j'+lim]=1;news(`📈 ${txt} do ranking juvenil! (#${rj})`);break}
 if(!S.ended){mentorWeek();checkShots();checkRival();personalWeek();coachWeek();offseason();maybeOffer();maybeEvent();checkAch();checkRecords();genDM();genPoll();genRumor()}
 if(!QUIET&&!S.ended&&(!TOAST||String(TOAST).startsWith('📅'))){const r1=myRank('pro'),dm=S.me.money-_m0;const rk=r1&&_r0?(r1<_r0?` · ranking #${r1} (▲${_r0-r1})`:r1>_r0?` · ranking #${r1} (▼${r1-_r0})`:` · ranking #${r1}`):r1?` · ranking #${r1}`:'';TOAST=`📅 Semana ${(S.w%52)+1}${rk} · ${dm>=0?'+':'−'}${money(Math.abs(dm))}`;setTimeout(()=>{TOAST=null;const el=document.getElementById('toast');if(el)el.remove()},2600)}
 allocWeek();save();if(!QUIET)render();
}
function newYear(){
 const grads=S.jr.filter(p=>ageOf(p)>=19);S.jr=S.jr.filter(p=>ageOf(p)<19);
 grads.sort((a,b)=>b.r-a.r).forEach((p,i)=>{if(i<55||p.r>=44){p.pts=[];S.pro.push(p)}});
 const rkOld={...RK.pro};
 {const rv=rival();if(rv){rv.pot=Math.max(rv.pot,S.me.pot-1);const d=ovr()-rv.r;if(d>3)rv.r+=d*.4;}}
 clubSeason();
 S.pro.filter(p=>ageOf(p)>=(p.rt||38)&&p.r>=80&&R()<.4).forEach(p=>{const c=mkCoach(p.r>=86?5:4);c.n=p.n;c.c=p.c;c.ex=true;c.f=CIRC()==='WTA';S.coaches.push(c)});
 S.pro.forEach(p=>{if(ageOf(p)>=22&&R()<.05){p.r-=ri(2,6);p.rt=Math.max(Math.min(ageOf(p)+1,40),(p.rt||34)-ri(1,3));p.fit=Math.max(0,(p.fit??.5)-.1);const r=rkOld[p.id];if((r&&r<=50)||p.id===S.rival)news(`🏥 ${flag(p.c)} ${p.n}${p.id===S.rival?' (seu rival)':''} sofreu uma lesão grave e perdeu rendimento.`)}});
 const _P=personStats();S.pro=S.pro.filter(p=>{const a=ageOf(p);if(a>=(p.rt||38)){hofCheck(p,_P);const r=rkOld[p.id];if((r&&r<=100)||p.id===S.rival)news(`👋 ${flag(p.c)} ${p.n} anunciou a aposentadoria aos ${a} anos${r?' (#'+r+')':''}.`);if(r&&r<=30)yrRec(year()-1).ret.push(`${p.n} (${a} anos)`);if(r&&r<=30)addPost({a:MEDIA[0][0],h:MEDIA[0][1],t:`👋 Fim de uma era: ${p.n} ${flag(p.c)} se aposenta aos ${a} anos. Obrigado por tudo!`,k:'md'});return false}return true});
 if(S.pro.length>700)S.pro=S.pro.sort((a,b)=>b.r-a.r).slice(0,700);
 if(S.coaches){S.coaches=S.coaches.filter(c=>c.id===S.me.coachId||R()>.04);while(S.coaches.length<560)S.coaches.push(mkCoach(pick([1,1,2,2,2,3,3,3,4,4,5])));COI=new Map();S.coaches.forEach(c=>COI.set(c.id,c));}
 while(S.pro.length<600){const np=mkAI(40+R()*12,19,0);np.pot=clamp(np.r+10+R()*30,45,92);S.pro.push(np)}
 while(S.jr.length<300)S.jr.push(mkAI(25+R()*15,14,0,true));
 const lo=S.w-60;[...S.pro,...S.jr].forEach(p=>p.pts=p.pts.filter(x=>x[0]>lo));
 S.me.ptsPro=S.me.ptsPro.filter(x=>x[0]>lo);S.me.ptsJr=S.me.ptsJr.filter(x=>x[0]>lo);
 if(S.coaches)assignCoaches();
 calMutate();S.season={w0:S.w,rp:myRank('pro'),rj:myRank('jr'),fol:S.me.fol,prize:S.me.st.prize,ovr:ovr(),lw:S.lastW||0,r0:snapR0()};pickWonders();if(!S.ended)mkGoals();
 {const rj=RK.jr.me;if(rj&&meAge()<=20){const m=S.me;m.wc=m.wc||{n:0,gs:0};const add=rj<=3?4:rj<=10?3:rj<=20?2:rj<=50?1:0;if(add){m.wc.n+=add;if(rj<=3)m.wc.gs++;news(`🎟️ Pelo ranking juvenil (#${rj}), a federação e os torneios te deram ${add} convite(s) para ATP/Challengers${rj<=3?' e um para Grand Slam':''}.`)}}}
 if(S.me.bkW==null||S.w-S.me.bkW>=52)news('💾 Dica: baixe um backup da carreira no menu ☰ para não perder o progresso se o navegador for limpo.');
 news(`🎆 Começa a temporada ${year()}. ${S.me.name} agora tem ${meAge()} anos.`);
 if(meAge()===19)news('Você deixou o circuito juvenil de vez.');
 if(S.ended){postYear();return}
 if(meAge()>=retireAge()||(S.me.legEnd&&meAge()>=S.me.legEnd)){if(S.cm&&!S.cm.final){cmFired('idade');return}endCareer('idade');return}
 {const rv=rival(),mr=myRank('pro');if(rv&&mr&&meAge()>=19){const rr=RK.pro[rv.id]||999,gap=Math.abs(Math.log((rr+5)/(mr+5)));if(gap>1.4&&S.heat<60){const old=rv.n;newRival();if(rival()&&rival().n!==old)news(`⚔️ Você e ${old} seguiram caminhos diferentes no ranking. A imprensa elegeu uma nova rivalidade.`)}}}
 if(retireAge()-meAge()===1)news('⏳ Seu corpo dá sinais de cansaço: esta deve ser sua última temporada.');
 else if(Math.round(peakAge())===meAge())news('📊 Você está no auge físico. A partir daqui o rendimento tende a cair aos poucos.');
}
function endCareer(why){
 const m=S.me,st=m.st,tot=st.w+st.l,gs=st.titles.filter(t=>t.tier==='GS').length,m1=st.titles.filter(t=>t.tier==='M1000').length;
 S.ended={w:S.w,age:meAge(),why};
 let lvl;if(gs>=5||st.hiPro===1)lvl='🏛️ Lenda do esporte';else if(gs>=1||(st.hiPro&&st.hiPro<=5))lvl=G('🌟 Campeão de elite','🌟 Campeã de elite');else if(st.hiPro&&st.hiPro<=20)lvl='🎖️ Carreira de destaque';else if(st.hiPro&&st.hiPro<=100)lvl='🎾 Carreira sólida no circuito';else lvl='💪 Carreira de muita batalha';
 S.endHtml=`<p style="margin:0 0 8px;font-weight:700">${lvl}</p>
 <div class="sumg"><div class="pill"><b>${st.w}-${st.l}</b><span>V-D (${tot?Math.round(st.w/tot*100):0}%)</span></div><div class="pill"><b>${st.titles.length}</b><span>Títulos profissionais</span></div>
 <div class="pill"><b>${gs}</b><span>Grand Slams</span></div><div class="pill"><b>${m1}</b><span>Masters/WTA 1000</span></div>
 <div class="pill"><b>${st.hiPro?'#'+st.hiPro:'—'}</b><span>Melhor ranking ${CIRC()}</span></div><div class="pill"><b>${money(st.prize)}</b><span>Prêmios</span></div>
 <div class="pill"><b>${kfmt(m.fol)}</b><span>Seguidores</span></div><div class="pill"><b>${st.jrTitles.length}</b><span>Títulos juvenis</span></div>
 <div class="pill"><b>${money(netWorth())}</b><span>Patrimônio</span></div><div class="pill"><b>${Math.round(m.app??50)}/100</b><span>Aprovação da torcida</span></div><div class="pill"><b>${money(Object.values(m.don||{}).reduce((a,b)=>a+b,0))}</b><span>Doado para causas</span></div><div class="pill"><b>${st.big||0}</b><span>Lesões graves</span></div></div>
 ${st.titles.filter(t=>['GS','FIN','M1000'].includes(t.tier)).slice(0,12).map(t=>`<div class="small">🏆 ${t.y} · ${t.n}</div>`).join('')}`;
 (m.yh=m.yh||[]).push({y:year(),age:meAge(),rp:st.hiPro&&!myRank('pro')?null:myRank('pro'),o:+ovr().toFixed(1)});
 S.cer=1;atAdd();
 try{const L=legacy();if(L.hof){seedHof();S.hof.push({n:m.name,c:m.c,y:year(),gs,tit:st.titles.length,wk1:st.wk1||0,me:1})}}catch(e){}
 news(`👋 ${m.name} encerra a carreira aos ${meAge()} anos.`);
 addPost({a:MEDIA[0][0],h:MEDIA[0][1],t:`👋 ${m.name} ${flag(m.c)} anuncia a aposentadoria aos ${meAge()} anos. ${st.titles.length} títulos e melhor ranking ${st.hiPro?'#'+st.hiPro:'—'}. Obrigado!`,k:'md'});
 save();
}
function retireNow(){if(S.tour)return;if(!CONFIRM_RESET){CONFIRM_RESET='ret';render();return}CONFIRM_RESET=false;endCareer('escolha');render()}
function setOpt(k,v){S.me[k]=v;save();render()}



const CAUSES=[
 {id:'edu',e:'🎓',n:'Educação',d:'Escolas e bolsas de estudo. A torcida ama.',app:4,folP:2},
 {id:'saude',e:'🏥',n:'Hospital infantil',d:'Saúde para quem precisa. Grande aprovação.',app:5,folP:1.5},
 {id:'clima',e:'🌳',n:'Meio ambiente',d:'Reflorestamento e energia limpa. Atrai marcas tradicionais.',app:3.5,folP:1.5,base:-1},
 {id:'base',e:'🎾',n:'Tênis de base no seu país',d:'Quadras públicas e projetos. Surgem novos talentos do seu país no circuito.',app:3.5,folP:1.5,spawn:1},
 {id:'espaco',e:'🚀',n:'Programa espacial',d:'Satélites e pesquisa. Muito hype nas redes, pouca aprovação.',app:1,folP:6},
 {id:'politica',e:'🏛️',n:'Financiar campanha política',d:'Ganha influência (menos impostos por 2 anos), mas a torcida não gosta e a imagem fica polêmica.',app:-7,folP:1,behav:5,tax:1}];
const DSIZE=[1e6,5e6,25e6],DMUL=[1,2.4,5];
function donate(id,k){const c=CAUSES.find(x=>x.id===id),m=S.me,v=DSIZE[k],mul=DMUL[k];if(m.money<v)return;m.money-=v;m.don=m.don||{};m.don[id]=(m.don[id]||0)+v;
 const fx={app:c.app*mul,folP:c.folP*mul};if(c.behav)fx.behav=c.behav*mul;applyFx(fx);if(c.base)m.base=clamp((m.base??40)+c.base*mul,0,100);
 if(c.tax)m.taxCut=S.w+104;
 if(c.spawn){const n=[2,5,10][k];for(let i=0;i<n;i++){const j=mkAI(24+R()*10,14,0,true);j.c=m.c;j.n=genName(m.c,CIRC()==='WTA');j.pot=clamp(j.pot+8,50,95);j.fs=favSurfIdx(COUNTRIES[m.c][0]);S.jr.push(j)}news(`🎾 Seu projeto revelou ${n} jovens talentos ${G('','')}de ${COUNTRIES[m.c][1]} no circuito juvenil.`)}
 const txt={edu:`🎓 ${m.name} doa ${money(v)} para educação: ${Math.round(v/2500)} bolsas de estudo.`,saude:`🏥 ${m.name} financia ${k===2?'um hospital infantil inteiro':'uma ala de hospital infantil'} com ${money(v)}.`,clima:`🌳 ${m.name} investe ${money(v)} em reflorestamento: ${fmt(v/10)} árvores plantadas.`,base:`🎾 ${m.name} investe ${money(v)} em quadras públicas e projetos de base em ${COUNTRIES[m.c][1]}.`,espaco:`🚀 ${m.name} investe ${money(v)} em um programa espacial.${k===2?' Um satélite vai levar seu nome!':''}`,politica:`🏛️ ${m.name} financia campanha política com ${money(v)} e divide opiniões.`}[id];
 news(txt);addPost({a:MEDIA[0][0],h:MEDIA[0][1],t:txt,k:'md'});fanPost(c.app>0?pick(['que orgulho desse cara 💚','isso sim é ídolo','exemplo dentro e fora da quadra']):pick(['atleta devia ficar fora de política 😒','perdeu um fã','que decepção...']));
 TOAST=`${c.e} ${fxText(fx)}`;save();render()}
const BIZ=[
 {id:'imoveis',e:'🏢',n:'Imóveis para alugar',p:10e6,d:'Renda estável de cerca de US$ 9 mil por semana.',inc:()=>9000},
 {id:'marca',e:'👟',n:'Marca própria de roupas',p:8e6,d:'Fatura conforme seus seguidores. +aprovação.',inc:()=>Math.min(60000,S.me.fol*.0025),app:2},
 {id:'esports',e:'🎮',n:'Time de e-sports',p:3e6,d:'Público jovem: +8% seguidores. Renda irregular.',inc:()=>ri(-3000,12000),folP:8},
 {id:'startup',e:'💡',n:'Startup de tecnologia',p:5e6,d:'Aposta: em 2 a 5 anos pode valer 10×… ou nada.',inc:()=>0},
 {id:'apostas',e:'🎰',n:'Sócio de site de apostas',p:2e6,d:'Dinheiro fácil (US$ 15 mil/sem), mas a torcida detesta e marcas tradicionais se afastam.',inc:()=>15000,app:-10,behav:4},
 {id:'clube',e:'⚽',n:'Clube de futebol',p:40e6,d:'Paixão nacional: +12% seguidores, +aprovação. O resultado muda a cada temporada.',inc:()=>ri(-40000,90000),folP:12,app:5},
 {id:'torneio',e:'🏆',n:'Torneio próprio no seu país',p:25e6,d:'Cria um torneio 250 no calendário, na sua casa. Renda e torcida a favor.',inc:()=>ri(20000,50000),app:4}];
const ownB=id=>(S.me.biz||[]).includes(id);
function buyBiz(id){const b=BIZ.find(x=>x.id===id),m=S.me;if(ownB(id)||m.money<b.p)return;m.money-=b.p;(m.biz=m.biz||[]).push(id);
 const fx={};if(b.folP)fx.folP=b.folP;if(b.app)fx.app=b.app;if(b.behav)fx.behav=b.behav;applyFx(fx);
 if(id==='startup')m.startup={w:S.w+ri(104,260)};
 if(id==='torneio'){const iso=COUNTRIES[m.c][0],cal=CIRC()==='WTA'?CAL_WTA:CAL_ATP,wk=[37,22,27,3,10,12,36,17,32].find(x=>!cal[x])??37;m.ownT={wk,name:`${m.name.split(' ').slice(-1)[0]} Open`,city:CAPITAL[iso]||COUNTRIES[m.c][1],iso,surf:CLAYC.includes(iso)?'clay':'hard'};news(`🏆 Seu torneio, o ${m.ownT.name}, entra no calendário na semana ${wk+1}, em ${m.ownT.city}.`)}
 news(`${b.e} Você comprou: ${b.n}.`);addPost({a:MEDIA[1][0],h:MEDIA[1][1],t:`${b.e} ${m.name} agora é ${G('dono','dona')} de: ${b.n.toLowerCase()}.`,k:'md'});TOAST=`${b.e} ${b.n}${fxText(fx)?': '+fxText(fx):''}`;save();render()}
function sellBiz(id){const b=BIZ.find(x=>x.id===id),m=S.me;if(!ownB(id))return;m.biz=m.biz.filter(x=>x!==id);m.money+=Math.round(b.p*.7);if(id==='torneio')m.ownT=null;news(`Você vendeu: ${b.n} (${money(b.p*.7)}).`);save();render()}
const CAPITAL={BR:'São Paulo',AR:'Buenos Aires',ES:'Valência',IT:'Florença',FR:'Lyon',US:'Charlotte',RS:'Belgrado',DE:'Colônia',GB:'Manchester',AU:'Perth',CZ:'Ostrava',CL:'Viña del Mar',JP:'Osaka',CA:'Vancouver',NO:'Oslo',DK:'Copenhague',PT:'Lisboa',CO:'Medellín',PL:'Varsóvia',GR:'Tessalônica',NL:'Amsterdã',CH:'Zurique',KR:'Seul',MX:'Guadalajara',HR:'Zagreb',BE:'Antuérpia',SE:'Gotemburgo',CN:'Shenzhen',KZ:'Astana',UA:'Kiev',AT:'Salzburgo',HU:'Budapeste',RU:'São Petersburgo',IN:'Mumbai',RO:'Bucareste'};
function bizWeek(){const m=S.me;let inc=0;(m.biz||[]).forEach(id=>{inc+=BIZ.find(b=>b.id===id).inc()});
 if(ownB('apostas'))m.app=clamp((m.app??50)-.05,0,100);
 if(m.startup&&S.w>=m.startup.w){const x=R();const mult=x<.45?0:x<.8?1.5:x<.95?4:10;const v=5e6*mult;m.money+=v;m.biz=m.biz.filter(b=>b!=='startup');m.startup=null;news(mult===0?'💡 Sua startup quebrou. O investimento virou pó.':`💡 Sua startup foi vendida por ${money(v)} (${mult}× o investido)!`);if(mult>=4)addPost({a:MEDIA[2][0],h:MEDIA[2][1],t:`💡 A startup de ${m.name} foi vendida por ${money(v)}!`,k:'md'})}
 if(m.taxCut&&S.w>m.taxCut)m.taxCut=0;
 return Math.round(inc)}
function clubSeason(){const m=S.me;if(!ownB('clube'))return;const r=R();if(r<.15){m.app=clamp((m.app??50)+4,0,100);m.fol=Math.round(m.fol*1.04);news('⚽ Seu clube foi campeão nacional! A torcida está em festa.');addPost({a:MEDIA[4][0],h:MEDIA[4][1],t:`⚽ O clube de ${m.name} é campeão!`,k:'md'})}else if(r>.88){m.app=clamp((m.app??50)-4,0,100);news('⚽ Seu clube foi rebaixado. Os torcedores culpam a diretoria.')}else news('⚽ Temporada normal do seu clube.')}



