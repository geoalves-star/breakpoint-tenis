// =============== nova organização: decisão da semana, pendências, blocos recolhidos ===============
let ACCO={};
function acc(key,title,summary,body,open){const o=ACCO[key]??open;return `<details class="card acc" ${o?'open':''} ontoggle="ACCO['${key}']=this.open"><summary><span class="acct">${title}</span><span class="accs">${summary||''}</span><i class="acci">›</i></summary><div class="accb">${body}</div></details>`}
function decide(){const m=S.me,evs=weekEvents(S.w);
 if(S.tour&&!S.tour.over){const ev=curEv(),o=oppOf(),p=o!=null?IDX.get(o):null;return{k:'Em andamento',t:`Você está no ${ev.name}`,ev,d:p?`Próxima partida: ${flag(p.c)} ${esc(p.n)} (${rkOf(p.id)}).`:'Siga para a próxima rodada.',b:[['🎾 Ir para a partida',"go('home')"]]}}
 if(S.tour&&S.tour.over){const rr=S.results[0];return{k:'Torneio encerrado',t:rr?`${rr.n}: ${rr.r==='Campeão'?G('campeão','campeã')+' 🏆':rr.r}`:'Torneio encerrado',d:rr&&rr.p?`+${rr.p} pontos no ranking.`:'',b:[['▶ Avançar semana','endWeek()']]}}
 if(S.busy===S.w)return{k:'Semana ocupada',t:S.busyName||'Compromisso',d:S.busyMsg||'Esta semana já está ocupada.',b:[['▶ Avançar semana','endWeek()']]};
 if(m.injury>0)return{k:'Lesionado',t:`Fora por ${m.injury} semana(s)`,d:'Descanse para se recuperar. Fisioterapia e nutricionista ajudam a voltar antes.',b:[['🩹 Recuperar esta semana','rest()']]};
 const ok=evs.map(e=>({e,st:entryStatus(e)})).filter(x=>x.st.ok);const pl=S.plan[S.w]?ok.find(x=>x.e.key===S.plan[S.w]):null;
 const best=pl||ok.map(x=>({...x,v:evScore(x.e,S.w)})).sort((a,b)=>b.v-a.v)[0];
 const tired=m.energy<30||(m.load||0)>78;
 if(tired)return{k:'Atenção ao corpo',t:'Seu corpo pede descanso',d:`Energia ${Math.round(m.energy)}% e carga ${Math.round(m.load||0)}. Jogar agora aumenta muito o risco de lesão.`,b:[['😴 Descansar','rest()'],['💪 Treinar mesmo assim','train()']].concat(best?[[`🎾 Jogar ${best.e.name}`,`enter('${best.e.key}')`]]:[])};
 if(S.w%52<=1&&!S.tour&&S.planAsk!==S.w-S.w%52&&!Object.keys(S.plan).some(w=>+w>S.w&&+w<S.w-S.w%52+52)){return{k:'Nova temporada · '+year(),t:'Monte sua temporada',d:`Escolha os torneios que você quer jogar em ${year()}. Base em ${myBase().city}: torneios longe custam mais viagem. Dá para mudar a agenda quando quiser.`,b:[['📅 Montar minha temporada',"TOURTAB='cal';CALY=0;go('tour')"],['✨ Montar automaticamente',"autoPlan('eq');S.planAsk=S.w-S.w%52;render()"],['Agora não',"S.planAsk=S.w-S.w%52;render()"]]}}
  if(best&&m.energy>=35){const e=best.e,home=e.iso===COUNTRIES[m.c][0],fav=['hard','clay','grass'][m.fs??0]===e.surf,_tp=tripOf(e,myLoc(),!!best.st.main);return{k:pl?'Agendado para esta semana':'Recomendado para você',t:`Jogar o ${e.name}`,ev:e,d:`${best.st.main?'Você entra direto na chave principal':'Você joga o qualifying'} · ${SURF[e.surf]}${fav?' (seu piso favorito)':''}${home?' · em casa 🏠':''} · campeão leva ${TIERS[e.tier].pts[0]} pts · ${_tp.total?'viagem e hospedagem '+money(_tp.total):'sem custo de viagem'}.`,b:[[best.st.main?'🎾 Jogar o torneio':'🎾 Jogar o qualifying',`enter('${e.key}')`],['💪 Treinar','train()'],['😴 Descansar','rest()']]}}
 return{k:'Esta semana',t:'Semana de treino',d:ok.length?'Os torneios desta semana não valem muito para você agora. Treinar rende mais.':'Não há torneio para você nesta semana.',b:[['💪 Treinar a semana','train()'],['😴 Descansar','rest()']]}}
function decisionCard(){const D=decide(),dis=S.modals.length?'disabled':'';const[p,...rest]=D.b;
 return `<div class="card dec"><div class="mk">${D.k} · ${wkDate(S.w)}</div><div class="row" style="gap:12px;margin-top:6px">${D.ev?emb(D.ev,isMaj(D.ev.tier)?58:46):''}<div style="flex:1;min-width:0"><h2 class="dect">${D.t}</h2>${D.ev?`<div class="row" style="gap:4px;flex-wrap:wrap">${chipT(D.ev.tier)} ${chipS(D.ev.surf)}</div>`:''}</div></div>
 ${D.d?`<p class="small" style="margin:8px 0 10px">${D.d}</p>`:''}<button class="full big" ${dis} onclick="${p[1]}">${p[0]}</button>
 ${rest.length?`<div class="g${rest.length===1?'1':'2'}" style="margin-top:8px">${rest.map(b=>`<button class="sec" ${dis} onclick="${b[1]}">${b[0]}</button>`).join('')}</div>`:''}
 ${!S.tour&&S.busy!==S.w?`<div class="row sb" style="margin-top:10px"><button class="ghost" onclick="TOURTAB='week';go('tour')">Ver todos os torneios</button><button class="ghost" ${dis} onclick="quickSim()">⏩ Avançar rápido</button></div>`:''}</div>`}
function pendings(){const m=S.me,L=[];const un=dmUnread();
 if(!isPro()&&meAge()>=17)L.push(['🚀',`Decida se vira profissional`,"go('tour')"]);
 if(un)L.push(['✉️',`${un} mensage${un>1?'ns':'m'} para responder`,"SOCTAB='dm';go('social')"]);
 if(typeof bcCoUp==='function'?bcCoUp():!m.coachId)L.push(['🧑‍🏫','Você já pode pagar um treinador melhor',"ACCO.coach=true;go('train')"]);
 if(typeof bcIdle==='function'){const _x=bcIdle();if(_x)L.push(_x)}if(m.chron)L.push(['🦴',`Trate a dor no ${m.chron.p}`,"ACCO.chron=true;go('train')"]);
 if(m.money<0)L.push(['💸','Suas finanças estão no vermelho',"PROFTAB='bens';go('me')"]);
 if(!Object.keys(S.plan).some(w=>+w>S.w&&+w<=S.w+8)&&!S.tour)L.push(['📅','Monte sua temporada no calendário',"TOURTAB='cal';go('tour')"]);
 if(S.feed.some(p=>p.rumor===1&&p.w>=S.w-2))L.push(['🗞️','Um boato sobre você está circulando',"SOCTAB='feed';go('social')"]);
 if(S.posted!==S.w&&S.w%3===0)L.push(['📱','Poste algo para os fãs nesta semana',"SOCTAB='post';go('social')"]);
 if((m.bkW==null||S.w-m.bkW>=52)&&S.w>=26)L.push(['💾','Faça um backup da carreira','dlSave()']);
 return L.slice(0,5)}
function pendCard(){const L=pendings();if(!L.length)return'';return `<div class="card"><h3 style="margin-bottom:6px">📌 Pendências <span class="xs mut">${L.length}</span></h3>${L.map(([e,t,a])=>`<button class="pend" onclick="${a}"><span>${e} ${t}</span><i>›</i></button>`).join('')}</div>`}
function homeView(){const m=S.me,sp=m.spons.length?m.spons.map(c=>{const s=SPONSORS.find(x=>x.id===c.id);return `<span class="tag">${s.e} ${s.n}</span>`}).join(''):'<span class="mut small">Nenhum patrocinador ainda.</span>';
 const g=S.goals&&!S.ended?S.goals.map(goalProg).filter(x=>x.ok).length:0,rv=rival(),[hw,hl2]=rv?h2h(rv.id):[0,0];const inc=fedSupport()+sponPay()+brandInc(),cost=weekCost();
 const dg=digestCard(),tv=tvCard(),sc=specialCard();
 if(S.tour&&!curEv())S.tour=null;
 if(S.tour&&DRAWV)return `<button class="sec" onclick="DRAWV=false;render()">← Voltar à partida</button><div style="height:8px"></div>`+drawView();
 return legCard()+dashCard()+sc+(S.tour?tourLive():decisionCard())+pendCard()+wmCard()
 +((dg||tv)?acc('week','📬 Esta semana no tênis',S.tv&&S.tv.L.length?`${S.tv.L.length} finais`:'resumo',dg+tv,false):'')
 +acc('agenda','🗓️ Sua agenda',(()=>{const n=Object.keys(S.plan).filter(w=>+w>=S.w).length;return n?`${n} torneio(s) agendado(s)`:'nada agendado'})(),agendaCard(),false)
 +(S.goals?acc('goals','🎯 Metas da temporada',`${g}/3 cumpridas`,goalsCard(),false):'')
 +cnAcc()+(rv?acc('rival','⚔️ Rival',`${esc(rv.n.split(' ').slice(-1)[0])} · ${hw}-${hl2}`,rivalCard(),false):'')
 +acc('fin','💼 Finanças',`${inc-cost>=0?'+':'−'}${money(Math.abs(inc-cost))}/sem`,`<div class="g3"><div class="pill"><b class="win">+${kfmt(inc)}</b><span>Receitas</span></div><div class="pill"><b class="loss">−${kfmt(cost)}</b><span>Custos</span></div><div class="pill"><b>${m.spons.length}/3</b><span>Patrocínios</span></div></div><div class="xs mut" style="margin-top:8px">Custos incluem equipe, bens, estilo de vida e custo de imagem${AGENT()?`, empresário (${Math.round(AGENT()*100)}%)`:''}${TAXR()?` e impostos (${Math.round(TAXR()*100)}%)`:''}.</div><div style="margin-top:10px">${sp}</div>`,false)
 +acc('news','📰 Notícias',S.news[0]?esc(S.news[0].t.replace(/<[^>]+>/g,'').slice(0,38))+'…':'',`<div class="log">${S.news.slice(0,12).map(n=>`<div><span class="mut xs">${dateOf(n.w)}</span><br>${n.t}</div>`).join('')}</div>`,false)}
// ---- equipe em blocos ----
function trainView(){const m=S.me,P=wplan(),E=planEst(),I=m.wint||'mod',c=myCoach();
 const plan=`<p class="xs mut" style="margin-top:0">Monte sua rotina uma vez. O jogador segue o plano sozinho: completo nas semanas sem torneio e parcial (cerca de 1/3) nas semanas de competição.</p>
 <div class="sec-t">Modelos prontos</div><div class="chips">${Object.entries(PRESETS).map(([k,v])=>`<button class="${JSON.stringify(P)===JSON.stringify(v[1])?'on':''}" onclick="setPreset('${k}')">${v[0]}</button>`).join('')}</div>
 <div class="week">${P.map((d,i)=>`<div class="wday ${d==='rest'?'rest':''}"><b>${DAYS[i]}</b><select onchange="setDay(${i},this.value)">${DOPT.map(([k,l])=>`<option value="${k}" ${d===k?'selected':''}>${k==='rest'?'😴 ':k==='geral'?'🧠 ':''}${l}${ATTR.find(a=>a[0]===k)?' ('+Math.round(m.attrs[k])+')':''}</option>`).join('')}</select></div>`).join('')}</div>
 <div class="sec-t" style="margin-top:10px">Intensidade</div><div class="chips">${Object.entries(INT).map(([k,v])=>`<button class="${I===k?'on':''}" onclick="S.me.wint='${k}';save();render()">${v.n}</button>`).join('')}</div><div class="xs mut">${INT[I].d}.</div>
 <div class="g3" style="margin-top:10px"><div class="pill"><b>${E.tr}/${E.rs}</b><span>treino/descanso</span></div><div class="pill"><b class="${E.en>=0?'win':'loss'}">${E.en>=0?'+':''}${E.en}⚡</b><span>energia/semana</span></div><div class="pill"><b class="${E.ld<=0?'win':'loss'}">${E.ld>0?'+':''}${E.ld}</b><span>carga/semana</span></div></div>`;
 const strip=s=>s.replace(/^<div class="card">(<h3>[^]*?<\/h3>)?/,'').replace(/<\/div>\s*$/,'');
 const ctr=CENTERS.map((x,i)=>`<button class="opt ${m.center===i?'on':''}" onclick="setOpt('center',${i})">${x.e} ${x.n} ${m.center===i?'✅':''}<small>${x.d} ${money(x.c)}/sem · ×${x.m}${x.sp?' · bônus em '+ATTR.find(a=>a[0]===x.sp)[1]:''}</small></button>`).join('');
 const phy=PHYSIO.map((x,i)=>`<button class="opt ${m.physio===i?'on':''}" onclick="setOpt('physio',${i})">${x.n} ${m.physio===i?'✅':''}<small>${money(x.c)}/sem · +${i*4}⚡ por semana e menos lesões</small></button>`).join('');
 const life=Object.entries(LIFE).map(([k,l])=>`<button class="opt ${m.life===k?'on':''}" onclick="setOpt('life','${k}')">${l.e} ${l.n} ${m.life===k?'✅':''}<small>${l.d}${l.c?' '+money(l.c)+'/sem':''}</small></button>`).join('');
 const f=STF(),q=EQF(),eqN=['rq','cd','sh'].reduce((s,k)=>s+(q[k]||0),0);
 return (S.cm?cmCard():'')+tip('train')+`<div class="card dec"><div class="mk">Sua semana</div><h2 class="dect">${m.injury>0?`Lesionado: ${m.injury} sem.`:S.tour?'Você está num torneio':'Treinar ou descansar?'}</h2><p class="small" style="margin:6px 0 10px">Treinar segue o plano abaixo (${E.tr} dias de treino). Descansar recupera +38⚡ e −18 de carga.</p><div class="g2"><button ${m.injury>0||S.tour||S.modals.length?'disabled':''} onclick="train()">💪 Treinar a semana</button><button class="sec" ${S.tour||S.modals.length?'disabled':''} onclick="rest()">😴 ${m.injury>0?'Recuperar':'Descansar'}</button></div></div>`
 +(m.chron?acc('chron','🦴 Lesão crônica',m.chron.p,strip(chronCard()),true):'')
 +acc('plan','📅 Plano de treino',`${E.tr} treinos · ${INT[I].n}`,plan,true)
 +acc('coach','🧑‍🏫 Treinador',c?`${esc(c.n.split(' ')[0])} ${'★'.repeat(c.q)}`:'sem treinador',strip(coachCard()),!c)
 +acc('base','✈️ Viagens',myBase().city,strip(baseCard()),false)
 +acc('center','🏟️ Base e CT',v5CtName()+' · '+myBase().city,v5BaseMini(),false)
 +acc('physio','🩺 Fisioterapia',PHYSIO[m.physio].n,phy,false)
 +acc('staff','👥 Equipe técnica',`${['psy','nut','agt'].filter(k=>f[k]).length}/3 contratados`,strip(staffCard()),false)
 +acc('eq','🎒 Equipamento',`${eqN}/6 melhorias`,strip(eqCard()),false)
 +acc('life','🌙 Estilo de vida',LIFE[m.life].n,life,false)
 +acc('rem','🔔 Lembretes',S.me.noRemind?'desligados':'ligados',`<label class="row small"><input type="checkbox" style="width:auto" ${S.me.noRemind?'':'checked'} onchange="S.me.noRemind=!this.checked;save()"> Avisar quando eu avançar sem estar ${G('inscrito','inscrita')} em um torneio</label>`,false)}
function careerSeg(){const c=TAB==='me'?'me':RKG2.some(x=>x[0]===RKTAB)?'circ':'rank';return `<div class="seg"><button class="${c==='me'?'on':''}" onclick="go('me')">👤 Perfil</button><button class="${c==='rank'?'on':''}" onclick="if(RKG2.some(x=>x[0]===RKTAB))RKTAB='pro';go('rank')">📊 Rankings</button><button class="${c==='circ'?'on':''}" onclick="if(!RKG2.some(x=>x[0]===RKTAB))RKTAB='rec';go('rank')">🌍 Circuito</button></div>`}

