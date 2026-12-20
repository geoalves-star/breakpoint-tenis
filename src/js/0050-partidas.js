// =============== partidas ===============
function aiP(a,b,bo5,surf){
 const pa=IDX.get(a),pb=IDX.get(b),sf=['hard','clay','grass'];
 const ra=pa.r+envB(COUNTRIES[pa.c][0],pa.fs,surf)+cq(pa)*.35+gauss()*2,rb=pb.r+envB(COUNTRIES[pb.c][0],pb.fs,surf)+cq(pb)*.35+gauss()*2;
 return 1/(1+Math.pow(10,-(ra-rb)/(bo5?11:14)));
}
function oppStyle(p){return p.b>=2?'Sacador':p.b<=-2?'Devolvedor':'Equilibrado'}
function eff(id,surf,tacK,opp){
 if(id==='me'){
  const a=S.me.attrs,T=TAC[tacK||'equil'],o=ovr(),c50=Math.min(50,o),c60=Math.min(60,o),c65=Math.min(65,o);let sv=a.sv*.55+a.fh*.15+a.me*.15+a.vo*.15,rt=a.rt*.45+a.bh*.2+a.fh*.15+a.fi*.2;
  if(surf==='grass')sv+=(a.sv+a.vo-2*c50)*.04;if(surf==='clay'){rt+=(a.fi-c50)*.05;sv-=1}
  sv+=T.sv+(surf==='grass'?T.grass||0:0)+(surf==='clay'?T.clay||0:0)+(T.vo?(a.vo-c50)*.06:0);
  rt+=T.rt+(surf==='clay'&&T.clay>0?T.clay:0);
  if(T.vsRet&&opp&&opp!=='me'&&IDX.get(opp).b<=-2){sv+=T.vsRet;rt+=T.vsRet}
  if(opp===S.rival){sv+=(a.me-c50)*.03;rt+=(a.me-c50)*.03}
  {const m=S.me,iso=COUNTRIES[m.c][0],ev=CUR_EV,cl=climateOf(ev,S.w),c=myCoach();let e=0;
   if(['hard','clay','grass'][m.fs??0]===surf)e+=1.5;
   if(ev&&ev.iso===iso)e+=.5+(m.app??50)/50;
   if(cl==='quente'){rt+=(a.fi-c60)*.05;e+=HOTC.includes(iso)?1:COLDC.includes(iso)?-.8:0}
   if(cl==='frio'){rt+=(a.bh+a.fi-2*c60)*.02;e+=COLDC.includes(iso)?1:HOTC.includes(iso)?-.8:0}
   if(cl==='indoor')sv+=(a.sv-c60)*.04;if(cl==='altitude')sv+=(a.sv-c60)*.05;
   LAST_F={surf:['hard','clay','grass'][m.fs??0]===surf?1.5:0,home:ev&&ev.iso===iso?.5+(m.app??50)/50:0,clim:cl,climB:cl==='quente'?(HOTC.includes(iso)?1:COLDC.includes(iso)?-.8:0):cl==='frio'?(COLDC.includes(iso)?1:HOTC.includes(iso)?-.8:0):0,coach:c?c.q*.35:0};
   if(c){e+=c.q*.35;if(c.st==='ofensivo')sv+=.6;else if(c.st==='defensivo')rt+=.6;else{sv+=.3;rt+=.3}}
   sv+=e;rt+=e}
  const cf=((S.me.conf??50)-50)*.025;sv+=cf;rt+=cf;{const m=S.me,sb=STYLEB[m.style]||STYLEB.completo;sv+=sb[1];rt+=sb[2];if((m.adapt||0)>S.w){sv-=1.5;rt-=1.5}if(S.diff==='facil'){sv+=1.5;rt+=1.5}else if(S.diff==='real'){const r=RK.pro&&RK.pro.me,d=r&&r<=3?2.6:r&&r<=10?1.6:.5;sv-=d;rt-=d}if(m.chron&&(m.load||0)>50){sv-=m.chron.p==='ombro'?1.5:.8;rt-=m.chron.p==='joelho'?1.5:.8}if(S.tour&&S.tour.sess==='noite'&&CUR_EV&&CUR_EV.iso===COUNTRIES[m.c][0]){sv+=.6;rt+=.6}if(S.tour&&S.tour.sess==='dia'&&CUR_EV&&climateOf(CUR_EV,S.w)==='quente'){rt+=(a.fi-c65)*.03}}{const eb=eqBonus();sv+=eb.sv;rt+=eb.rt}try{const tb=tenB(surf,CUR_EV);sv+=tb.sv;rt+=tb.rt;if((STF().ana||0)>=2&&opp&&opp!=='me'){sv+=.4;rt+=.4}}catch(e){}
  const pen=Math.max(0,40-S.me.energy)*.15+Math.max(0,(S.me.load||0)-75)*.08;return{sv:sv-pen,rt:rt-pen,me:a.me,v:T.v,fi:a.fi}}
 const p=IDX.get(id),f=envB(COUNTRIES[p.c][0],p.fs,surf)+cq(p)*.35+.8,cl=climateOf(CUR_EV,S.w);let sv=p.r+p.b+f+(p.hand==='canhoto'?.3:0),rt=p.r-p.b+f;if(cl==='indoor'||cl==='altitude')sv+=p.b*.3;return{sv,rt,me:p.r,v:2,fi:p.r*.85+(p.fit??.5)*15};
}
function simMatch(A,B,bo5,rec){
 const fa=gauss()*A.v*V5CAL.v,fb=gauss()*B.v*V5CAL.v,b0=v5B0(A);
 let pA=clamp(b0+V5CAL.k*((A.sv+fa)-(B.rt+fb)),.33,.88),pB=clamp(b0+V5CAL.k*((B.sv+fb)-(A.rt+fa)),.33,.88);
 const mt=.003*(A.me-B.me);
 const mk=x=>({surf:A.surf,pts:0,sp:0,spw:0,f1:0,f1w:0,s2:0,s2w:0,ace:0,df:0,bpo:0,bpw:0,win:0,ue:0,f1r:clamp(.58+(x.sv-60)*.002,.5,.72),ac:clamp(v5Ac(x)+(x.sv-60)*.003,.01,.25),dfr:clamp(.065-(x.me-60)*.0008,.02,.11)});
 const SA=mk(A),SB=mk(B),TL=rec?[]:null;
 const sp=(srvA,p)=>{if(!rec)return{w:R()<p,ev:null};
  const sv=srvA?SA:SB,rv=srvA?SB:SA;let w,ev=null;sv.sp++;const p1=Math.min(.95,p+.1);
  if(R()<sv.f1r){sv.f1++;if(R()<sv.ac){w=true;sv.ace++;ev='ace'}else w=R()<(p1-sv.ac)/(1-sv.ac);if(w)sv.f1w++}
  else{sv.s2++;if(R()<sv.dfr){w=false;sv.df++;ev='df'}else{const p2=clamp((p-sv.f1r*p1)/((1-sv.f1r)*(1-sv.dfr)),.15,.85);w=R()<p2}if(w)sv.s2w++}
  if(w)sv.spw++;if(!ev){const W=w?sv:rv,Lz=w?rv:sv;if(R()<.33){W.win++;ev='win'}else if(R()<.5){Lz.ue++;ev='ue'}}
  (w?sv:rv).pts++;return{w,ev}};
 const need=bo5?3:2;let sa=0,sb=0,srvA=R()<.5;const sets=[];
 while(sa<need&&sb<need){
  if(sets.length>=2){pA-=.007*clamp(1.35-(A.fi??60)/100,.3,1);pB-=.007*clamp(1.35-(B.fi??60)/100,.3,1)}
  let ga=0,gb=0,tb=null;
  for(;;){
   if(ga===(bcFmt()?bcFmt().tb:6)&&gb===(bcFmt()?bcFmt().tb:6)){let a=0,b=0,i=0;const first=srvA;
    const tg=(typeof v5Tb10==='function'&&v5Tb10(1)&&sets.length===2*need-2)?10:7;for(;;){const sA=(((i+1)>>1)%2===0)?first:!first;const r=sp(sA,sA?pA+mt:pB-mt);const aw=sA?r.w:!r.w;aw?a++:b++;i++;const end=(a>=tg||b>=tg)&&Math.abs(a-b)>=2;
     if(rec)TL.push({s:sets.slice(),g:[ga,gb],p:[a,b],tb:1,srv:sA,ev:r.ev,aw});if(end)break}
    a>b?ga++:gb++;tb=Math.min(a,b);srvA=!first;break}
   let a=0,b=0;const sA=srvA;
   for(;;){const rP=sA?b:a,sP=sA?a:b,bp=rP>=3&&rP>sP;if(bp&&rec)(sA?SB:SA).bpo++;
    const r=sp(sA,(sA?pA:pB)+(bp?clamp(V5CAL.bp*(((sA?A:B).me??60)-((sA?B:A).me??60)),-.03,.03):0));const aw=sA?r.w:!r.w;aw?a++:b++;let ev=r.ev;
    const gA=a>=4&&(a-b>=2||!!(bcFmt()&&bcFmt().na)),gB=b>=4&&(b-a>=2||!!(bcFmt()&&bcFmt().na));
    if(bp&&!r.w){if(rec)(sA?SB:SA).bpw++;ev='brk'}else if(bp&&rec)ev=ev==='ace'?'ace':'save';
    if(gA)ga++;if(gB)gb++;
    if(rec)TL.push({s:sets.slice(),g:[ga,gb],p:gA||gB?[0,0]:[a,b],srv:gA||gB?!sA:sA,ev:gA||gB?(ev==='brk'?'brk':ev==='ace'?'ace':'game'):ev,aw});
    if(gA||gB)break}
   srvA=!srvA;{const G0=sets.reduce((s,x)=>s+x[0]+x[1],0)+ga+gb;if(G0>12){pA-=V5CAL.ero*clamp(1.35-(A.fi??60)/100,.3,1);pB-=V5CAL.ero*clamp(1.35-(B.fi??60)/100,.3,1)}}
   if((ga>=(bcFmt()?bcFmt().sg:6)||gb>=(bcFmt()?bcFmt().sg:6))&&Math.abs(ga-gb)>=2)break;
  }
  ga>gb?sa++:sb++;sets.push([ga,gb,tb]);
  if(rec)TL.push({s:sets.slice(),g:[0,0],p:[0,0],srv:srvA,ev:(sa>=need||sb>=need)?'match':'set',aw:ga>gb});
 }
 const tp=SA.pts+SB.pts,gm=sets.reduce((s,x)=>s+x[0]+x[1],0);
 return{win:sa>sb,sets,st:rec?{a:SA,b:SB,dur:Math.round(tp*.5+gm*.7)}:null,tl:TL};
}
const scoreStr=sets=>sets.map(([a,b,t])=>`${a}-${b}`+(t!==null?`(${t})`:'')).join(' ');
function award(id,t,idx){
 const v=t.pts[idx]||0;
 if(id==='me'){
  if(v>0)(t.cat==='pro'?S.me.ptsPro:S.me.ptsJr).push([S.w,v]);
  const pr=(t.prize||[])[idx]||0;const fee=pr*(v5Tax()+AGENT()+v5CoachCut());S.me.money+=pr-fee;S.me.st.prize+=pr;S.me.wkInc=(S.me.wkInc||0)+pr;S.me.st.fees=(S.me.st.fees||0)+fee;return{v,pr};
 }
 if(id!=null&&v>0)IDX.get(id).pts.push([S.w,v]);
}
function playRound(br,ev,round,userWon){
 CUR_EV=ev;const t=TIERS[ev.tier],L=t.pts.length,nx=[];
 for(let i=0;i<br.length;i+=2){
  const a=br[i],b=br[i+1];let w;
  if(a==null)w=b;else if(b==null)w=a;
  else if(a==='me'||b==='me')w=userWon?'me':(a==='me'?b:a);
  else w=R()<aiP(a,b,bo5Of(t),ev.surf)?a:b;
  const lo=w===a?b:a;if(lo!=null&&lo!=='me')award(lo,t,L-1-round);
  nx.push(w);
 }
 return nx;
}
function bigNews(ev,champ){
 if(!champ||champ==='me')return;const p=IDX.get(champ);
 if(['GS','M1000','FIN','JGS'].includes(ev.tier)){news(`🏆 ${flag(p.c)} ${p.n} venceu ${ev.name}.`);addPost({a:MEDIA[0][0],h:MEDIA[0][1],t:`🏆 ${p.n} ${flag(p.c)} é ${G('o campeão','a campeã')} de ${ev.name}!`,k:'md'})}
 if(champ===S.rival&&TIERS[ev.tier].w>=1){news(`⚔️ Seu rival ${p.n} venceu ${ev.name}.`);addPost({a:p.n,h:handleOf(p.n),t:pick([`${G('Campeão','Campeã')} em ${ev.name.replace(/^.*? /,'')}! 🏆 Obrigado a todos!`,`Que semana! Título de ${ev.name} 🙌`,`${ev.name}: CAMPEÃO 🏆💪`]),k:'rv',c:p.c})}
}
function simEventAI(ev){
 const t=TIERS[ev.tier],n=1<<(t.pts.length-1);
 let br=makeBracket(S.draws[ev.key],t.cat,n),r=0;
 while(br.length>1){const pre=br;br=playRound(br,ev,r,null);r++;if(pre.length===2){recFinal(ev,pre[0],pre[1],br[0]);recTV(ev,br[0],br[0]===pre[0]?pre[1]:pre[0])}}
 if(br[0]!=null){award(br[0],t,0);recChamp(ev,br[0]);if(S.me&&br[0]===S.me.ment&&t.w>=.5)news(`🤝 Seu pupilo ${IDX.get(br[0]).n} venceu ${ev.name}!`)}bigNews(ev,br[0]);S.played[ev.key]=1;
 if(S.post&&S.post.stu&&br[0]===S.post.stu&&t.w>=1){S.post.tit=S.post.tit||[];S.post.tit.push(ev.name);(S.post.ytit=S.post.ytit||[]).push(ev.name);if(t.w>=2.5)news(`🧑‍🏫 Seu pupilo ${IDX.get(br[0]).n} venceu ${ev.name}!`)}
}

