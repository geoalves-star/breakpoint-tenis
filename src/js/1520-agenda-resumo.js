// =============== agenda / resumo ===============
function togglePlan(w,key){if(S.plan[w]===key)delete S.plan[w];else S.plan[w]=key;save();render()}
function clearPlan(off){const base=S.w-S.w%52+52*(off||0),k0=off?0:S.w%52;for(let k=k0;k<52;k++)delete S.plan[base+k];TOAST='Agenda limpa.';save();render()}
function autoAdvance(){
 if(S.tour||S.modals.length)return;if(!S.plan[S.w]&&!REMIND_OK&&needRemind('auto'))return;REMIND=null;REMIND_OK=false;QUIET=true;
 for(let g=0;g<60;g++){
  if(S.busy===S.w)endWeek();else if(S.me.injury>0||S.me.energy<45)rest(true);else train(true);
  if(S.modals.length||S.plan[S.w]||S.tour)break;
 }
 QUIET=false;TAB='home';render();window.scrollTo(0,0);
}
function seasonSummary(){
 const y=year(),s0=S.season||{w0:S.w-51},m=S.me;
 recYearEnd();(m.yh=m.yh||[]).push({y,age:meAge(),rp:myRank('pro'),rj:meAge()<=18?myRank('jr'):null,a:Object.fromEntries(ATTR.map(([k])=>[k,Math.round(m.attrs[k]*10)/10])),o:+ovr().toFixed(1)});
 const H=S.hist.filter(h=>h.w>=s0.w0),W=H.filter(h=>h.win).length,L=H.length-W;
 const res=S.results.filter(r=>r.y===y),tit=res.filter(r=>r.r==='Campeão');
 const bw=H.filter(h=>h.win&&h.or).sort((a,b)=>a.or-b.or)[0];
 const slams=res.filter(r=>r.tier==='GS'||r.tier==='JGS');
 const rp=myRank('pro'),rj=meAge()<=18?myRank('jr'):null;
 const rvH=H.filter(h=>h.o===S.rival),rvW=rvH.filter(h=>h.win).length;
 const dRk=(a,b)=>!b?'—':!a?`#${b}`:`#${a} → #${b} ${b<a?'<span class="win">▲'+(a-b)+'</span>':b>a?'<span class="loss">▼'+(b-a)+'</span>':''}`;
 const dF=m.fol-(s0.fol||0),pr=m.st.prize-(s0.prize||0),dO=ovr()-(s0.ovr||ovr());
 let verdict;const best=rp||9999;
 if(tit.some(t=>t.tier==='GS'))verdict=`Temporada histórica: ${G('campeão','campeã')} de Grand Slam! 🏆`;
 else if(best<=10)verdict='Temporada de elite. Você está entre os melhores do mundo.';
 else if(tit.length>=3)verdict='Temporada vencedora, cheia de títulos.';
 else if(s0.rp&&rp&&rp<s0.rp*.6)verdict='Temporada de afirmação: grande salto no ranking.';
 else if(s0.rp&&rp&&rp>s0.rp*1.3)verdict='Temporada difícil. Hora de rever a preparação.';
 else if(rj&&rj<=20)verdict='Destaque do circuito juvenil. O futuro promete!';
 else verdict='Temporada de aprendizado e evolução.';
 const html=`<p style="margin:0 0 8px;font-weight:600">${verdict}</p>
 <div class="sumg"><div class="pill"><b>${W}-${L}</b><span>Vitórias-Derrotas</span></div><div class="pill"><b>${tit.length}</b><span>Títulos</span></div>
 ${S.me.pro||s0.rp||rp?`<div class="pill"><b style="font-size:13px">${dRk(s0.rp,rp)}</b><span>Ranking ${CIRC()}</span></div>`:''}
 ${(s0.rj||rj)?`<div class="pill"><b style="font-size:13px">${dRk(s0.rj,rj)}</b><span>Ranking juvenil</span></div>`:`<div class="pill"><b>${money(pr)}</b><span>Prêmios</span></div>`}
 <div class="pill"><b>${dF>=0?'+':''}${kfmt(dF)}</b><span>Seguidores</span></div><div class="pill"><b>${dO>=0?'+':''}${dO.toFixed(1)}</b><span>Evolução (geral)</span></div></div>
 ${tit.length?`<div class="sec-t">Títulos</div>${tit.map(t=>`<div class="small">🏆 ${t.n} ${chipT(t.tier)}</div>`).join('')}`:''}
 ${slams.length?`<div class="sec-t" style="margin-top:8px">Grand Slams</div>${slams.map(t=>`<div class="small">${t.n}: <b>${t.r}</b></div>`).join('')}`:''}
 ${bw?`<div class="sec-t" style="margin-top:8px">Melhor vitória</div><div class="small">${flag(bw.oc)} ${bw.on} (#${bw.or}) — ${bw.e}, ${bw.s}</div>`:''}
 ${rvH.length?`<div class="sec-t" style="margin-top:8px">Contra o rival</div><div class="small">⚔️ ${rvW}-${rvH.length-rvW} na temporada</div>`:''}${evalGoals()}${seasonAwards()}`;S.lastW=W;
 S.modals.push({k:'Resumo da temporada',e:'📊',ti:`Temporada ${y}`,q:'',html,o:[{l:`Começar temporada ${y+1} ➜`,t:`${m.name} terá ${meAge()+1} anos`,fx:{}}]});
 addPost({a:MEDIA[0][0],h:MEDIA[0][1],t:`📊 Balanço de ${y}: ${m.name} fecha o ano ${rp?'como #'+rp+' do mundo':rj?'como #'+rj+' do juvenil':'buscando espaço no ranking'}, com ${W} vitórias e ${tit.length} título(s).`,k:'md'});
}
function planHint(e,w){
 const t=TIERS[e.tier],ageAt=Math.floor((w-S.me.born)/52);
 if(t.cat==='jr'&&ageAt>18)return['✖ idade','loss'];
 const r=myRank(t.cat)??1e6;
 if(t.cat==='pro'&&((['M15','M25'].includes(e.tier)&&r<=150)||(e.tier.startsWith('C')&&r<=30)))return['✖ ranking alto','mut'];
 if(r<=t.cut)return['✓ chave','win'];if(t.q&&r<=t.q)return['Q quali','mut'];return['✖ ranking','loss'];
}

