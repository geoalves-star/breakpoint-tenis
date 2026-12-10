// =============== v5.0 · estilo em todo o jogo ===============
let EMOJI_T=null;
deEmoji=function(root){if(!MIN||!root)return;if(!EMOJI_T)EMOJI_T=new RegExp(EMOJI_RE.source,'u');const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;if(!p||p.closest('.fl,svg,.thm,.v5keep,textarea,script,style,.ic'))return NodeFilter.FILTER_REJECT;return EMOJI_T.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}});const L=[];let n;while(n=tw.nextNode())L.push(n);
 for(const t of L){const v=t.nodeValue.replace(/(\d)\s?⚡\s?energia/g,'$1 de energia').replace(/(\d)\s?⚡/g,'$1 de energia').replace(EMOJI_RE,'');if(!v.trim()){const el=t.parentElement;if(!el||!el.textContent.replace(t.nodeValue,'').trim())continue}t.nodeValue=v}};
const v5Head=(k,t,l)=>`<section class="v5head"><span class="v5k a">${k}</span><h1 class="v5h1 v5h1s">${t}</h1>${l?`<p class="v5lede">${l}</p>`:''}</section>`;
const v5tabify=s=>s.replace('<div class="chips" style="margin-top:0">','<div class="chips v5tabs" style="margin-top:0">');
// barra de ação em todas as abas
fabView=function(){return''};
function v5BarAll(){if(!S||!S.me||S.ended||MENU||IM||LIVE||INMENU||S.modals.length)return'';if(TAB==='home'&&!S.tour)return v5Bar();
 if(TAB==='home'&&S.tour)return'';const fut=Object.keys(S.plan).some(w=>+w>=S.w);let lbl,sub;
 if(S.tour){const ev=curEv();lbl='Ir para a partida';sub=ev?ev.name:'Torneio em andamento'}else if(S.busy===S.w){lbl='Avançar semana';sub=S.busyName||'Semana ocupada'}else if(fut){lbl='Avançar até o torneio';const w=Object.keys(S.plan).map(Number).filter(w=>w>=S.w).sort((a,b)=>a-b)[0];const e=weekEvents(w).find(x=>x.key===S.plan[w]);sub=e?`${e.name} · ${wkDate(w)}`:'próximo torneio'}else{lbl='Ver a pauta';sub='decisões da semana';return `<div class="v5bar"><div class="v5bl"><b>Semana ${S.w%52+1}</b><span>${sub}</span></div><button onclick="go('home')">${lbl} →</button></div>`}
 return `<div class="v5bar"><div class="v5bl"><b>Semana ${S.w%52+1}</b><span>${esc(sub)}</span></div><button onclick="fabAdvance()">${lbl} →</button></div>`}
{const _r2=render0;render0=function(){_r2();try{if(S&&S.me&&!MENU&&!S.ended&&TAB!=='home'){const b=v5BarAll();if(b)document.getElementById('app').insertAdjacentHTML('beforeend',b)}}catch(e){console.error(e)}}}

// torneios
{const _tv=tourView;tourView=function(){let s=_tv();if(S.tour)return v5Head(`Circuito ${CIRC()} · ${year()}`,'Torneios','')+v5tabify(s);return v5Head(`Circuito ${CIRC()} · ${year()}`,'Torneios','')+v5tabify(s)}}
tourWeekView=(f=>function(){const b=f();try{if(TOURTAB!=='week')return b;const i=b.indexOf('<div class="chips" style="margin-top:0">');if(i<0)return v5Season()+b;let d=0,j=i;const re=/<\/?div\b/g;re.lastIndex=i;let mm;while(mm=re.exec(b)){d+=mm[0]==='<div'?1:-1;if(d===0){j=b.indexOf('>',mm.index)+1;break}}return b.slice(0,j)+v5Season()+b.slice(j)}catch(e){return b}})(tourWeekView);
// equipe
function v5Roster(){const m=S.me,c=myCoach(),f=STF(),T=v5Team();
 const P=[[c?c.n:'Vago','Treinador',c?'★'.repeat(c.q):'contrate',!!c,'coach'],[(m.physio||0)>0?T.fis:'Vago','Fisioterapia',PHYSIO[m.physio||0].n.replace('Sem fisioterapeuta','contrate'),(m.physio||0)>0,'physio'],[f.agt?T.emp:'Vago','Empresário',STAFF.agt.L[f.agt||0][0],!!f.agt,'staff'],[f.psy?'Psicólogo':'Vago','Mental',STAFF.psy.L[f.psy||0][0],!!f.psy,'staff'],[f.nut?'Nutricionista':'Vago','Nutrição',STAFF.nut.L[f.nut||0][0],!!f.nut,'staff']];
 if(STAFF.ana)P.push([f.ana?'Analista':'Vago','Análise',STAFF.ana.L[f.ana||0][0],!!f.ana,'staff']);
 return `<div class="v5roster">${P.map(([n,r,d,on,k])=>`<button class="v5mem ${on?'on':''}" onclick="ACCO['${k}']=true;render();setTimeout(()=>{const e=document.querySelector('#v5acc-${k}');if(e)e.scrollIntoView({behavior:'smooth',block:'start'})},30)"><span class="v5ini">${on?v5ini(n):'+'}</span><b>${esc(n.split(' ')[0])}</b><span>${r}</span><small>${esc(d)}</small></button>`).join('')}</div>`}
{const _tr=trainView;trainView=function(){let s=_tr();s=s.replace(/<div class="card dec"><div class="mk">Sua semana<\/div>[\s\S]*?<\/button><\/div><\/div>/,'');const E=planEst(),I=S.me.wint||'mod';return v5Head('Sua equipe','Equipe',`Plano atual: ${E.tr} dias de treino, intensidade ${INT[I].n.toLowerCase()}. Ajuste uma vez e o jogador segue sozinho.`)+v5Roster()+s}}
// social
{const _sv=socialView;socialView=function(){let s=_sv();const tp=tip('social');if(tp&&s.startsWith(tp))s=s.slice(tp.length);const un=dmUnread();s=s.replace(/<div class="igapp">[\s\S]*?<\/span><\/span><\/div>/,`<div class="igapp v5ig"><div><span class="v5k a">Rede social</span><h1 class="v5h1 v5h1s" style="margin:2px 0 0">Quadra</h1></div><button class="v5menu" aria-label="Mensagens${un?`, ${un} novas`:''}" onclick="SOCTAB='dm';render()" style="position:relative"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H8l-4 4z"/></svg>${un?`<i class="ndot">${un}</i>`:''}</button></div>`+tp);return s}}
// carreira
function v5ProfHero(){const m=S.me,st=m.st,rp=myRank('pro'),tot=st.w+st.l;return `<div class="v5ph"><div class="v5pat"></div><div class="v5phin">${av(m.name,m.c,'lg',myAv())}<div class="v5phd"><span class="v5k a">${isPro()?'Profissional':'Juvenil'} · ${CIRC()}</span><b>${esc(m.name)}</b><span>${meAge()} anos · ${esc(COUNTRIES[m.c][1])} · <span class="stars">${stars()}</span></span></div></div>
 <div class="v5phs"><div><span>Ranking</span><b>${rp?'#'+rp:'—'}</b></div><div><span>Melhor</span><b>${st.hiPro?'#'+st.hiPro:'—'}</b></div><div><span>Títulos</span><b>${(st.titles||[]).length}</b></div><div><span>V–D</span><b>${st.w}–${st.l}</b></div></div></div>`}
{const _pv=profileView;profileView=function(){return v5ProfHero()+v5tabify(_pv())}}
{const _rv=rankView;rankView=function(){const c=RKG2.some(x=>x[0]===RKTAB);return v5Head(c?'História do tênis':`Classificação · ${CIRC()}`,c?'Circuito':'Rankings','')+_rv()}}
{const _rt=rankTabs;rankTabs=function(){return v5tabify(_rt())}}
acc=(f=>function(k,...a){return f(k,...a).replace('<details ',`<details id="v5acc-${k}" `)})(acc);

