// =============== estado ===============
let S=null,IDX=new Map(),RK={pro:{},jr:{}},PTS={pro:{},jr:{}},ORD={pro:[],jr:[]};
let REMIND=null,REMIND_OK=false,QUIET=false,CALALL=false,TOURTAB='week',TAB='home',RKTAB='pro',CONFIRM_RESET=false,PROFTAB='stats',SEEN_FEED=0;
const year=()=>2027+Math.floor(S.w/52);
const ageOf=p=>Math.floor((S.w-p.born)/52);
const meAge=()=>ageOf(S.me);
const ovr=()=>ATTR.reduce((s,[k])=>s+S.me.attrs[k],0)/ATTR.length;
const rating=id=>id==='me'?ovr():IDX.get(id).r;
const flag=c=>isoFlag(COUNTRIES[c][0]);
const myRank=cat=>RK[cat].me||null;
const dateOf=w=>`${MONTHS[Math.min(11,Math.floor((w%52)/4.34))]} ${2027+Math.floor(w/52)}`;
const rival=()=>S.rival!=null?IDX.get(S.rival):null;
function news(t){S.news.unshift({w:S.w,t});S.news=S.news.slice(0,40)}
function behavLbl(b){return b<20?['Exemplar','#3ddc97']:b<40?['Tranquilo','#9be26a']:b<60?['Temperamental','#f5c84c']:b<80?['Polêmico','#ff9a5f']:[G('Bad boy','Bad girl'),'#ff4d6d']}
function potUp(v,why){const m=S.me;if(meAgeF()>29)return;const lim=(m.potB||m.pot)+4;const old=m.pot;m.pot=Math.min(92,Math.max(old,Math.min(lim,m.pot+v)));if(!m.potB)m.potB=old;if(Math.floor(old/2)!==Math.floor(m.pot/2))news(`⭐ Seu teto de evolução subiu (${why}).`)}
function stars(){return '★'.repeat(clamp(Math.round((S.me.pot-70)/4.4),1,5))}

function mkAI(r,age,T,jr){
 const cc=pickCountry();const p={id:S.nextId++,n:genName(cc,CIRC()==='WTA'),c:cc,born:S.w-age*52-ri(0,51),r,b:Math.round(gauss()*3),fs:R()<.7?favSurfIdx(COUNTRIES[cc][0]):ri(0,2),pts:[]};
 bodyGenes(p,age);
 p.pot=jr?clamp(r+(19-age)*4+2+Math.pow(R(),3)*40,40,95):(age<27?clamp(r+R()*(28-age)*2.2,r,95):r);
 if(T>0){const ws=[];for(let j=0;j<10;j++)ws.push(R()+.3);const s=ws.reduce((a,b)=>a+b);ws.forEach(x=>p.pts.push([S.w-ri(1,51),Math.round(T*x/s)]))}
 return p;
}
function newGame(o){const _sd=(o.seed||'').trim();if(_sd){RNG=seeded(seedHash(_sd))}try{newGame0(o)}finally{RNG=Math.random}try{S.cal26=1}catch(e){}try{if(!o.noNames)nedAutoApply()}catch(e){}if(o.coach&&!o.leg){if(!(o.name||'').trim())S.me.name=genName(S.me.c,o.circ==='WTA');S.cm={n:(o.cname||'').trim()||G('Treinador','Treinadora'),born:S.w-Math.max(35,+o.cage||35)*52-Math.floor(R()*30),trust:62,wallet:0,lp:0,acad:0,since:S.w};news(`🧑‍🏫 ${S.cm.n} assume o trabalho com ${S.me.name}. Missão: chegar ao topo.`)}if(_sd){S.seed=_sd;news(`🌍 Mundo gerado com o código ${_sd}. Seus amigos podem usar o mesmo código para jogar no mesmo mundo.`)}}
function newGame0(o){
 const age=o.leg?clamp(+o.age||31,30,34):clamp(+o.age||14,14,24);
 S={v:5,nm2:1,circ:o.circ,w:0,nextId:1,pro:[],jr:[],news:[],feed:[],draws:{},played:{},tour:null,results:[],hist:[],ms:{},modals:[],heat:25,posted:-1,plan:{},busy:-1};
 for(let i=0;i<600;i++){const r=clamp(91-54*Math.pow((i+1)/600,.6)+gauss()*1.5,30,95);S.pro.push(mkAI(r,ri(19,35),11000*Math.pow(i+1,-.7)))}
 bpStarsApply();
 const tmp=[];for(let i=0;i<300;i++){const ag=ri(14,18);tmp.push({age:ag,r:22+(ag-14)*5+R()*14})}
 tmp.sort((a,b)=>b.r-a.r).forEach((t,i)=>S.jr.push(mkAI(t.r,t.age,2500*Math.pow(i+1,-.7),true)));
 const base=o.leg?76+R()*5:30+Math.min(age-14,6)*2.8+Math.max(0,age-20)*1.2+(o.tal==='elite'?3:o.tal==='medio'?1.5:R()*3);
 const a={};ATTR.forEach(([k])=>a[k]=base+gauss()*1.5);
 const st={sacador:{sv:6,vo:2,rt:-2},fundo:{fh:4,bh:3,fi:1,vo:-3},contra:{rt:4,fi:4,sv:-3},completo:{sv:1,rt:1,fh:1,bh:1,vo:1,fi:1,me:1}}[o.style];
 for(const k in st)a[k]+=st[k];if(o.hand==='canhoto')a.sv+=2;
 const pers={calmo:15,normal:40,explosivo:65}[o.pers];
 S.me={name:o.name||G('Jogador','Jogadora'),g:o.circ==='WTA'?'f':'m',av:{...o.av},c:+o.c,hand:o.hand,style:o.style,attrs:a,gen:+R().toFixed(2),pot0:0,pot:o.leg?base+1.5:o.tal==='elite'?V5CAL.pe+R()*V5CAL.per:o.tal==='medio'?V5CAL.pm+R()*V5CAL.pmr:Math.max(70+22*Math.pow(R(),V5CAL.ps),base+20),energy:100,money:5000+Math.max(0,age-17)*1500,coach:0,physio:0,center:0,life:'equil',injury:0,born:-age*52,ptsPro:[],ptsJr:[],focus:'geral',tac:'equil',health:60,load:0,wear:0,assets:[],inv:0,base:pers,behav:pers,fol:300+Math.max(0,age-14)*150,spons:[],st:{w:0,l:0,titles:[],jrTitles:[],hiPro:null,hiJr:null,prize:0}};
 const seedPts=(arr,T)=>{for(let j=0;j<6;j++)arr.push([-ri(1,50),Math.round(T/6)])};
 if(age>=15&&age<=18)seedPts(S.me.ptsJr,2500*Math.pow(ri(140,260)-(age-15)*25,-.7));
 if(o.leg)seedPts(S.me.ptsPro,11000*Math.pow(ri(20,70),-.7));else if(age>=19)seedPts(S.me.ptsPro,11000*Math.pow(ri(430,560)-(age-19)*15,-.7));
 S.me.fs=favSurfIdx(COUNTRIES[S.me.c][0]);S.me.app=50;S.me.biz=[];S.me.don={};S.me.pro=age>=19?1:0;
 S.coaches=[];for(const[q,n]of[[5,29],[4,80],[3,155],[2,175],[1,120]])for(let i=0;i<n;i++)S.coaches.push(mkCoach(q));
 computeRanks();assignCoaches();
 // rival: alguém da mesma idade e do mesmo nível
 let rv;
 if(age<=18)rv=S.jr.filter(p=>ageOf(p)===age).sort((x,y)=>y.pot-x.pot)[0];
 else rv=S.pro.filter(p=>Math.abs(ageOf(p)-age)<=1).sort((x,y)=>Math.abs(x.r-ovr())-Math.abs(y.r-ovr()))[0];
 rv.pot=S.me.pot+ri(-1,3);rv.r=ovr()+1.5;if(rv.c===S.me.c)rv.c=(rv.c+1)%COUNTRIES.length;S.rival=rv.id;
 computeRanks();
 const wel=G('Bem-vindo','Bem-vinda');
 news(age<=18?`${wel}! ${S.me.name} começa a carreira aos ${age} anos no circuito juvenil.${age===14?' Comece pelos J30/J60.':''} ${age>=17?' Você já tem idade para virar profissional: decida agora ou siga no juvenil.':' Aos 17 anos você poderá ingressar no profissional.'}`
  :o.leg?`${wel} ao capítulo final! ${S.me.name}, ${age} anos, veteran${G('o','a')} do circuito, é #${myRank('pro')} do ranking ${CIRC()}. A missão: um último Grand Slam.`:`${wel}! ${S.me.name} começa direto no profissional aos ${age} anos, como #${myRank('pro')} do ranking ${CIRC()}. Comece pelos ITF e Challengers.`);
 news(`⚔️ Fique de olho em ${flag(rv.c)} ${rv.n}: a imprensa já trata vocês como a próxima grande rivalidade.`);
 addPost({a:MEDIA[1][0],h:MEDIA[1][1],t:`Dois nomes para guardar: ${S.me.name} ${flag(S.me.c)} e ${rv.n} ${flag(rv.c)}, ambos com ${age} anos. Rivalidade nascendo? 👀`,k:'md'});
 S.season={w0:0,rp:myRank('pro'),rj:age<=18?myRank('jr'):null,fol:S.me.fol,prize:0,ovr:ovr()};
 S.cid='c'+Date.now().toString(36)+ri(100,999);if(o.leg)legendPast(age);
 S.tut=0;S.diff=o.diff||'normal';mkGoals();checkPro();seedHistory();pickWonders();news(`🔭 Os olheiros acham que ${S.me.name} ${scoutTxt(S.me.pot)}.`);
 allocWeek();save();
}

