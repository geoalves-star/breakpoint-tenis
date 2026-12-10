// =============== ranking ===============
function sumPts(a){const lo=S.w-53;let s=0;for(const[w,v]of a)if(w>lo)s+=v;return s}
function computeRanks(){
 IDX=new Map();S.pro.forEach(p=>IDX.set(p.id,p));COI=new Map();(S.coaches||[]).forEach(c=>COI.set(c.id,c));S.jr.forEach(p=>IDX.set(p.id,p));
 for(const cat of['pro','jr']){
  const L=S[cat].map(p=>({id:p.id,p:sumPts(p.pts),r:p.r}));
  if(!S.ended&&(cat==='pro'||meAge()<=18))L.push({id:'me',p:sumPts(cat==='pro'?S.me.ptsPro:S.me.ptsJr),r:ovr()});
  L.sort((a,b)=>b.p-a.p||b.r-a.r);
  RK[cat]={};PTS[cat]={};ORD[cat]=[];
  L.forEach((x,i)=>{PTS[cat][x.id]=x.p;RK[cat][x.id]=x.p>0?i+1:null;if(x.id!=='me')ORD[cat].push(x.id)});
 }
 {const L=S.pro.map(p=>{if(p.dk==null){p.dk=+(R()<.1?1.2+R()*.5:.3+R()*.8).toFixed(2)}return{id:p.id,p:bcDblPtsOf(p)}});
  if(!S.ended)L.push({id:'me',p:(S.dblSim?bcBest18(S.me.ptsDbl||[]):sumPts(S.me.ptsDbl||[]))});L.sort((a,b)=>b.p-a.p);RK.dbl={};PTS.dbl={};L.forEach((x,i)=>{PTS.dbl[x.id]=x.p;RK.dbl[x.id]=x.p>0?i+1:null});
  const dr=RK.dbl.me;if(dr&&S.me.st&&(!S.me.st.dblHi||dr<S.me.st.dblHi))S.me.st.dblHi=dr}
 if(S.rival!=null&&!IDX.get(S.rival))newRival();
}
function newRival(){
 const myR=ovr(),c=ORD.pro.map(id=>IDX.get(id)).filter(p=>p.id!==S.rival&&Math.abs(ageOf(p)-meAge())<=3).sort((a,b)=>Math.abs(a.r-myR)-Math.abs(b.r-myR))[0];
 if(c){S.rival=c.id;S.heat=30;news(`⚔️ Novo rival: ${flag(c.c)} ${c.n}.`)}else S.rival=null;
}
const rkOf=id=>RK.pro[id]||RK.jr[id]?(RK.pro[id]?'#'+RK.pro[id]+' '+CIRC():'#'+RK.jr[id]+' JR'):'s/ rank';
function allocWeek(){
 S.draws={};S.played={};
 const evs=weekEvents(S.w);
 for(const cat of['pro','jr']){
  const ord=cat==='pro'?PRO_ORDER:JR_ORDER;
  const list=evs.filter(e=>TIERS[e.tier].cat===cat).sort((a,b)=>ord.indexOf(a.tier)-ord.indexOf(b.tier));
  let avail=ORD[cat].filter(id=>R()<(cat==='jr'&&IDX.get(id).r>58?.45:.8));
  for(const tier of ord){
   const grp=list.filter(e=>e.tier===tier);if(!grp.length)continue;
   const n=1<<(TIERS[tier].pts.length-1);
   if(tier==='OLY'){const cnt={},d=[];for(const id of ORD.pro){const c=IDX.get(id).c;cnt[c]=(cnt[c]||0);if(cnt[c]<4){cnt[c]++;d.push(id)}if(d.length>=64)break}S.draws[grp[0].key]=d;avail=avail.filter(id=>!d.includes(id));continue}
   if(tier==='EXH'){const d=ORD.pro.slice(0,8);S.draws[grp[0].key]=d;avail=avail.filter(id=>!d.includes(id));continue}
   if(tier==='FIN'){const d=raceOrd().filter(x=>x.id!=='me').slice(0,8).map(x=>x.id);S.draws[grp[0].key]=d;avail=avail.filter(id=>!d.includes(id));continue}
   if(RANDOM_FILL.includes(tier))shuffle(avail);
   if(cat==='jr'&&(tier==='J30'||tier==='J60')){avail.sort((a,b)=>IDX.get(a).r-IDX.get(b).r);if(tier==='J60'){const k30=list.filter(e=>e.tier==='J30').length*(1<<(TIERS.J30.pts.length-1));var _skip=Math.min(k30,Math.max(0,avail.length-n*grp.length))}else var _skip=0}else var _skip=0;
   if(cat==='pro'&&(tier.startsWith('C')||tier==='M15'||tier==='M25')){const lim=tier.startsWith('C')?30:150;const keep=avail.filter(id=>(RK.pro[id]||999)<=lim);avail=avail.filter(id=>(RK.pro[id]||999)>lim);var _keep=keep}else var _keep=[];
   const take=avail.splice(_skip,n*grp.length);avail=_keep.concat(avail);grp.forEach(e=>S.draws[e.key]=[]);
   take.forEach((id,i)=>S.draws[grp[i%grp.length].key].push(id));
  }
 }
}
function seedOrder(n){let a=[1,2];while(a.length<n){const m=a.length*2;a=a.flatMap(x=>[x,m+1-x])}return a}
function makeBracket(ids,cat,n){
 const s=[...ids].sort((a,b)=>(RK[cat][a]??1e6)-(RK[cat][b]??1e6)||rating(b)-rating(a));
 while(s.length<n)s.push(null);
 const ns=Math.max(2,n/4),top=s.slice(0,ns),rest=shuffle(s.slice(ns));
 return seedOrder(n).map(x=>x<=ns?top[x-1]:rest.pop());
}

