// =============== v5.8: pendências obrigatórias e avançar só uma semana por vez ===============
function v5Must(){if(!S||!S.me||S.ended)return[];const m=S.me,L=[];
 if(!isPro()&&meAge()>=17&&m.jrDec!==year())L.push({id:'pro',t:'Decida: virar profissional agora?',d:'Profissional, você entra no ranking ATP/WTA e joga ITF e Challengers. No juvenil, você segue jogando os torneios juvenis até os 18 anos.',b:[['Virar profissional','v5MustPro(1)'],['Seguir no juvenil este ano','v5MustPro(0)']]});
 const un=dmUnread();if(un)L.push({id:'dm',t:`Responda ${un} mensage${un>1?'ns':'m'}`,d:'Patrocinadores, imprensa e fãs esperam resposta. Responder mexe com a sua imagem e pode render dinheiro.',b:[['Abrir mensagens',"SOCTAB='dm';go('social')"]]});
 if(m.chron&&(m.chronAck==null||S.w-m.chronAck>=26))L.push({id:'chron',t:`Decida o que fazer com a dor no ${m.chron.p}`,d:'A dor crônica tira rendimento e aumenta o risco de lesão. O tratamento intensivo custa US$ 80 mil e deixa você 3 semanas fora, com 55% de chance de curar.',b:[[m.money>=80000?'Tratar agora (US$ 80 mil)':'Tratar (falta dinheiro)',m.money>=80000?'chronTreat()':"ACCO.chron=true;go('train')"],['Conviver com a dor por enquanto','v5MustChron()']]});
 return L}
function v5MustChron(){S.me.chronAck=S.w;news(`🦴 Você decidiu seguir jogando com a dor no ${S.me.chron.p}. A decisão volta daqui a 6 meses.`);save();render()}
function v5MustPro(y){const m=S.me;if(y)turnPro();else{m.jrDec=year();news('🎾 Você decidiu seguir no circuito juvenil por mais uma temporada.')}save();render()}
const v5Blocked=()=>!QUIET&&!SIMALL&&!!S&&v5Must().length>0;
// v8.8: o aviso aparece só na primeira vez (por aparelho); depois, a tela vai direto ao cartão "Obrigatório", que pisca
function v5BlockMsg(){const n=v5Must().length;if(!OPTS.mustTip){OPTS.mustTip=1;try{localStorage.setItem('breakpoint_opts',JSON.stringify(OPTS))}catch(e){}TOAST=`Resolva ${n>1?`as ${n} pendências obrigatórias`:'a pendência obrigatória'} para avançar a semana.`}TAB='home';render();v5MustFocus()}
function v5MustFocus(){try{const el=document.querySelector('#app .v5must');if(!el){window.scrollTo(0,0);return}const hh=(document.querySelector('.hdr')||{}).offsetHeight||0;window.scrollTo(0,Math.max(0,el.getBoundingClientRect().top+window.scrollY-hh-12));el.classList.remove('v5pulse');void el.offsetWidth;el.classList.add('v5pulse')}catch(e){}}
function v5MustGo(){if(TAB!=='home')go('home');v5MustFocus()}
for(const fn of['train','rest','enter']){const _f=window[fn];window[fn]=function(){if(v5Blocked()){v5BlockMsg();return}return _f.apply(this,arguments)}}
// avançar várias semanas não existe mais: uma semana por vez
quickSim=function(){TOAST='Avance uma semana por vez: escolha o que fazer e confirme.';TAB='home';render()};
autoAdvance=function(){TOAST='Avance uma semana por vez: escolha o que fazer e confirme.';TAB='home';render()};
{const _r=render0;render0=function(){_r();try{document.querySelectorAll('#app button[onclick^="quickSim("],#app button[onclick^="autoAdvance("]').forEach(b=>b.remove());
 const M=S&&!MENU?v5Must():[];if(M.length){document.querySelectorAll('#app .v5bar').forEach(bar=>{if(S.modals.length)return;bar.classList.add('v5barmust');const b=bar.querySelector('.v5bl b'),sp=bar.querySelector('.v5bl span'),bt=bar.querySelector('button');
  if(b)b.textContent=L3('Obrigatório antes de avançar','Required before moving on','Obligatorio antes de avanzar');if(sp)sp.textContent=M.map(x=>x.t).join(' · ');if(bt){bt.disabled=false;bt.setAttribute('onclick','v5MustGo()');bt.textContent=L3('Resolver','Resolve','Resolver')+(TAB==='home'?' ↑':' →')}})}}catch(e){}}}
// pendências obrigatórias na tela da semana
{const _vh=v5Home;v5Home=function(){let s=_vh();try{const M=v5Must();s=s.replace(/<div class="v5links">([^]*?)<\/div>/,(m0,inner)=>`<div class="v5links">${inner.replace(/<button[^>]*onclick="quickSim\(\)"[^>]*>[^<]*<\/button>/,'')}</div>`);
 if(M.length){const card=`<div class="v5must"><div class="v5musth"><span class="v5tdi">!</span><span><b>Obrigatório antes de avançar</b><small>${M.length>1?`${M.length} coisas precisam da sua resposta`:'Uma coisa precisa da sua resposta'} para a semana seguir.</small></span></div>${M.map(x=>`<div class="v5musti"><b>${esc(x.t)}</b><span>${esc(x.d)}</span><div class="v5mustb">${x.b.map(([l,a],i)=>`<button class="${i?'sec':''}" onclick="${a.replace(/"/g,'&quot;')}">${esc(l)}</button>`).join('')}</div></div>`).join('')}</div>`;
  {const i=s.search(/<(details|div) class="v5todo/);if(i>=0)s=s.slice(0,i)+card+s.slice(i)}
  s=s.replace(/(<button class="full big v5conf") ([^>]*)>/,'$1 disabled $2>').replace(/(<button class="full big v5conf"[^>]*>[^<]*<\/button>)/,'$1<div class="xs" style="margin-top:6px;color:var(--bad)">Resolva o que está em "Obrigatório" lá em cima para liberar.</div>');
  // a pendência de virar profissional não precisa aparecer de novo entre as opcionais
  s=s.replace(/<button class="pend" onclick="go\('tour'\)"><span>Decida se vira profissional<\/span><i>›<\/i><\/button>/,'').replace(M.some(x=>x.id==='dm')?/<button class="pend" onclick="SOCTAB='dm';go\('social'\)"><span>\d+ mensage[^<]*<\/span><i>›<\/i><\/button>/:/^$/,'');const n=(s.match(/<button class="pend"/g)||[]).length;s=s.replace(/<span class="v5cnt">\d+<\/span>/,`<span class="v5cnt">${n}</span>`);if(!n)s=s.replace(/<details class="v5todo"[^]*?<\/details>/,'')}}catch(e){console.error(e)}return s}}

