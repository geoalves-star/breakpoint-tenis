// =============== v4.2: ganchos ===============
{const _af=applyFx;applyFx=function(fx){_af(fx);if(!fx)return;try{if(fx.cmPup!=null)cmAddPup(fx.cmPup);if(fx.cmNew!=null)cmTake(fx.cmNew);if(fx.cmQuit)cmQuit(fx.cmQuit);if(fx.retro!=null)setTimeout(()=>retroOpen(fx.retro),0)}catch(e){console.error(e)}}}
{const _ft=fxText;fxText=function(fx){let t=_ft(fx);if(fx&&fx.cmT&&Math.abs(fx.cmT)>1)t+=(t?' · ':'')+`${fx.cmT>0?'+':''}${fx.cmT} confiança no treinador`;return t}}
{const _cw=cmWeek;cmWeek=function(){_cw();try{if(S.cm&&!S.ended)cmPupWeek()}catch(e){console.error(e)}}}
{const _cc=cmCard;cmCard=function(){return _cc()+cmTeamCard()}}
{const _rc=recChamp;recChamp=function(ev,id,y){_rc(ev,id,y);try{if(y==null&&S.cm&&id!=null&&id!=='me'){const x=(S.cm.pup||[]).find(q=>q.id===id);if(x){const t=TIERS[ev.tier];x.t=(x.t||0)+1;S.cm.pupT=(S.cm.pupT||0)+1;const yy=year();S.cm.pty=S.cm.pty||{};S.cm.pty[yy]=(S.cm.pty[yy]||0)+1;const b=Math.round(1500*Math.max(.3,t.w||1));S.cm.wallet+=b;news(`🏆 Seu aluno ${x.n} foi campeão de ${ev.name}! Bônus de ${money(b)} para você.`)}}}catch(e){}}}
{const _sa=seasonAwards;seasonAwards=function(){let h=_sa();try{const c=S.cm;if(c&&!c.v2){const y=year(),s0=S.season||{},rp=myRank('pro'),res=S.results.filter(r=>r.y===y&&r.r==='Campeão');let sc=0;if(rp&&rp<=10)sc+=3;if(res.some(r=>r.tier==='GS'))sc+=4;if(s0.rp&&rp&&rp<=150&&rp<s0.rp*.55)sc+=2;sc+=Math.min(3,res.length*.6);sc+=.8*Math.min(3,(c.pty||{})[y]||0);
 const win=sc>=5&&R()<Math.min(.5,.08+sc*.05);const oth=pick((S.coaches||[]).filter(x=>x.q>=4))||{n:'—',c:0};
 if(win){(c.awards=c.awards||[]).push(y);c.wallet+=25000;hl(`🏅 Treinador do Ano ${y}: ${c.n}`);news(`🏅 ${c.n} é eleit${G('o','a')} Treinador do Ano ${y}! Prêmio de ${money(25000)}.`);addPost({a:MEDIA[0][0],h:MEDIA[0][1],t:`🏅 Treinador do Ano ${y}: ${c.n}, o nome por trás da temporada de ${S.me.name}.`,k:'md'})}
 h+=`<div class="small ${win?'win':''}">🧑‍🏫 Treinador do ano: ${win?'<b>você!</b>':flag(oth.c)+' '+esc(oth.n)}</div>`}}catch(e){console.error(e)}return h}}
{const _ss=seasonSummary;seasonSummary=function(){_ss();try{const sn=retroSnap();const md=S.modals.filter(x=>x.k==='Resumo da temporada').pop();if(md&&sn)md.o.unshift({l:'🎬 Ver a retrospectiva do ano',t:'Seu ano em telas animadas, com card para compartilhar',fx:{retro:sn.y}})}catch(e){console.error(e)}}}
{const _ny=newYear;newYear=function(){_ny();try{const c=S.cm;if(c&&!S.ended&&!c.fired&&c.born!=null){const a=ageOf(c);if(a>=70){c.fired='cmapos';endCareer('cmapos')}else if(a===69)news(`⏳ ${c.n} completa 69 anos: esta deve ser a última temporada como treinador.`)}}catch(e){console.error(e)}}}
{const _ec=endCareer;endCareer=function(why){_ec(why);try{if(S.cm){S.cm.final=1;cmArchive(S.me);(S.cm.pup||[]).forEach(x=>{try{cmArchPup(x)}catch(e){}});S.cm.pup=[];S.endHtml=(S.endHtml||'')+cmLegacyHtml()}}catch(e){console.error(e)}}}
{const _ta=tripAdd;tripAdd=function(o){_ta(o);try{const st=S.me.st;st.km=(st.km||0)+(o.km||0);if(!o.home&&o.bi!=null){st.ctry=st.ctry||[];if(!st.ctry.includes(o.bi))st.ctry.push(o.bi)}}catch(e){}}}
{const _ch=champion;champion=function(ev){try{const m=S.me;if(ev.tier!=='EXH'&&ev.iso===COUNTRIES[m.c][0])m.st.homeT=(m.st.homeT||0)+1}catch(e){}return _ch(ev)}}
{const _mu=matchUp;matchUp=function(a,b,log,host){const r=_mu(a,b,log,host);if((a==='me'||b==='me')&&(a==='me'?r:!r))S.me.st.teamW=(S.me.st.teamW||0)+1;return r}}
{const _ef=eff;eff=function(id,surf,tac,opp){const A=_ef.apply(this,arguments);if(id==='me'&&opp!=null&&opp===S.rival&&S.rvRev&&A){A.sv+=.4;A.rt+=.4}return A}}
{const _um=userMatch;userMatch=function(opp,ev,bo5,stage,pre){const rvB=S.rvRev,ork=RK.pro[opp]||null;const res=_um.apply(this,arguments);try{const m=S.me,st=m.st,p=IDX.get(opp),t=TIERS[ev.tier];
 if(!pre){const cl=climateOf(ev,S.w);if(cl!=='indoor'&&R()<(ev.surf==='hard'?.03:.06)){res.rained=1;res.rainNext=R()<.35?1:0;news(`🌧️ A chuva interrompeu sua partida contra ${p.n} em ${ev.name}${res.rainNext?'. O jogo só terminou no dia seguinte':''}.`)}}
 if(res.rained&&res.win)st.rainW=(st.rainW||0)+1;
 if(res.win&&t.cat==='pro'&&ork){if(ork<=10)st.b10=1;if(ork===1)st.b1=1}
 if(res.win&&res.sets){if(res.sets.some(s=>s[0]===6&&s[1]===0))st.bagel=1;if(res.sets.filter(s=>s[2]!=null&&s[0]>s[1]).length>=3)st.tb3=1;if(res.sets.length&&res.sets[0][0]<res.sets[0][1])st.cb=1}
 if(opp===S.rival&&p){if(!res.win&&stage==='Final'){S.rvRev={w:S.w,e:ev.name};news(`⚔️ ${p.n} venceu você na final de ${ev.name}. A imprensa já fala em revanche.`)}
  else if(res.win&&rvB){st.rev=(st.rev||0)+1;S.rvRev=null;S.heat=clamp(S.heat+10,0,100);res.revTxt=rvB.e;hl(`🔁 Revanche contra ${p.n} em ${ev.name}`);news(`🔁 REVANCHE! ${m.name} devolve a derrota da final de ${rvB.e} e vence ${p.n} em ${ev.name}.`);addPost({a:MEDIA[1][0],h:MEDIA[1][1],t:`🔁 Revanche servida! ${m.name} ${flag(m.c)} bate ${p.n} ${flag(p.c)} em ${ev.name}: ${scoreStr(res.sets)}.`,k:'md'})}
  if(res.win&&stage==='Final')hl(`⚔️ Venceu o rival ${p.n} na final de ${ev.name}`)}}catch(e){console.error(e)}return res}}
{const _xc=exportCard;exportCard=function(){EXPT=null;EXPFN=null;EXPTXT=null;return _xc()}}
{const _chv=chView;chView=function(){const h=_chv();try{return h.replace(/<\/div><\/div>\s*$/,boardHtml()+'</div></div>')}catch(e){return h}}}

