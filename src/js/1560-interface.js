// =============== interface ===============
const chipC=(ev,w)=>{const c=CLIM[climateOf(ev,w)];return `<span class="chip t">${c[0]} ${c[1]}</span>${ev.iso===COUNTRIES[S.me.c][0]?'<span class="chip" style="background:var(--merow);color:var(--acc)">🏠 Em casa</span>':''}`};
const chipS=s=>`<span class="chip s-${s}">${SURF[s]}</span>`;
const chipT=t=>`<span class="chip t ${t==='TEAM'?'GS':t}">${tl(t)}</span>`;
function go(t){LASTTAB=null;TAB=t;CONFIRM_RESET=false;if(t==='social')SEEN_FEED=S.feed.length?S.feed[0].w*1000+S.feed.length:0;render();window.scrollTo(0,0)}
let LASTTAB=null,PREVH=null;
let TOASTT=null;
let LGN=0;const LOGOIN=`<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#17624a"/><stop offset=".55" stop-color="#0b3327"/><stop offset="1" stop-color="#04130e"/></linearGradient><radialGradient id="gl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#d9ff3d" stop-opacity=".5"/><stop offset="1" stop-color="#d9ff3d" stop-opacity="0"/></radialGradient><radialGradient id="ball" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#f7ffa8"/><stop offset=".42" stop-color="#d6f53c"/><stop offset="1" stop-color="#86ab10"/></radialGradient><clipPath id="L"><polygon points="-40,-40 336,-40 216,552 -40,552"/></clipPath><clipPath id="Rr"><polygon points="336,-40 552,-40 552,552 216,552"/></clipPath><g id="ball0"><circle cx="280" cy="256" r="146" fill="url(#ball)"/><path d="M176 156 C 244 210 244 302 176 356" fill="none" stroke="#fdfff2" stroke-width="16" stroke-linecap="round"/><path d="M384 156 C 316 210 316 302 384 356" fill="none" stroke="#fdfff2" stroke-width="16" stroke-linecap="round"/></g></defs><rect width="512" height="512" rx="116" fill="url(#bg)"/><circle cx="280" cy="256" r="230" fill="url(#gl)"/><g stroke="#d9ff3d" stroke-linecap="round"><line x1="46" y1="214" x2="128" y2="214" stroke-width="12" opacity=".45"/><line x1="30" y1="264" x2="124" y2="264" stroke-width="18" opacity=".9"/><line x1="56" y1="314" x2="128" y2="314" stroke-width="12" opacity=".6"/></g><use href="#ball0"/><path d="M330 84 L 300 222 L 326 230 L 224 430 L 262 268 L 236 260 Z" fill="#ffffff" stroke="#0a2e23" stroke-width="12" stroke-linejoin="round" paint-order="stroke"/>`;
function logoSVG(sz,cls){const n=++LGN;const t=LOGOIN.replace(/id="(\w+)"/g,`id="$1${n}"`).replace(/url\(#(\w+)\)/g,`url(#$1${n})`).replace(/href="#(\w+)"/g,`href="#$1${n}"`);return `<svg class="${cls||'lmark'}" viewBox="0 0 512 512" width="${sz}" height="${sz}" aria-hidden="true">${t}</svg>`}
const wordmark=cls=>`<span class="bw ${cls||''}"><b>BREAK</b><i>POINT</i>${cls==='lg'?'':'<em>TÊNIS</em>'}</span>`;
const brandBig=()=>`<div class="brandbig">${logoSVG(104,'lmark big')}<div>${wordmark('lg')}<div class="btag">TÊNIS · JOGO DE CARREIRA</div></div></div>`;
const NAVI=(()=>{const w=p=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;return{home:w('<path d="M4 10.5 12 4l8 6.5V20h-5v-6H9v6H4z"/>'),tour:w('<circle cx="12" cy="12" r="8.5"/><path d="M5.6 6.2c3.3 3.2 3.3 8.4 0 11.6M18.4 6.2c-3.3 3.2-3.3 8.4 0 11.6"/>'),train:w('<circle cx="9" cy="8" r="3.2"/><path d="M3 20c.4-3.4 2.9-5.6 6-5.6s5.6 2.2 6 5.6"/><path d="M15.5 4.9a3.2 3.2 0 0 1 0 6.2M21 20c-.3-2.6-1.8-4.4-3.9-5.2"/>'),social:w('<path d="M4.5 5h15v10.5H10L5.5 19.5v-4H4.5z"/>'),me:w('<path d="M8 4h8v5.5a4 4 0 0 1-8 0z"/><path d="M8 6H5.2a3 3 0 0 0 2.9 4M16 6h2.8a3 3 0 0 1-2.9 4M12 13.5V17M8.5 20h7"/>')}})();
const EMOJI_RE=/(?:(?![★☆✓✔●○◐›‹←→↑↓·])(?:\p{Extended_Pictographic}|\p{Emoji_Modifier})|\uFE0F|\u200D|\u20E3)+[ \u00A0]?/gu;
const DEEMO_SEL='.momo span,button,h1,h2,h3,summary,.sec-t,.mk,.chip,.lastpt,.feed>div,.keyline,.live-dot,.dect,.ribbon,.mname,.ev b,.small b,.hy+div b,th,label';
function deEmoji(root){if(!MIN||!root)return;root.querySelectorAll(DEEMO_SEL).forEach(el=>{if(el.closest('.ic,.fl,svg,.igbar,.thm'))return;const tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);const ns=[];let n;while(n=tw.nextNode())ns.push(n);const before=el.textContent;let changed=[];for(const t of ns){if(t.parentNode&&t.parentNode.closest&&t.parentNode.closest('.fl,svg'))continue;const v=t.nodeValue.replace(EMOJI_RE,'');if(v!==t.nodeValue)changed.push([t,v])}if(!changed.length)return;const left=changed.reduce((acc,[t,v])=>acc.replace(t.nodeValue,v),before);if(!left.trim())return;for(const[t,v]of changed)t.nodeValue=v})}
function render(){autoSkip();render0();try{deEmoji(document.getElementById('app')||document.body)}catch(e){}if(IM)courtMount();if(LIVE&&REPI!=null)requestAnimationFrame(repMount);if(TOAST&&!TOASTT){TOASTT=setTimeout(()=>{TOAST=null;TOASTT=null;const el=document.getElementById('toast');if(el)el.remove()},3000)}if(S&&!MENU&&!S.ended){const st=[...document.querySelectorAll('.hdr .st b')].map(x=>x.textContent);if(PREVH&&PREVH.length===st.length)document.querySelectorAll('.hdr .st').forEach((el,i)=>{if(st[i]!==PREVH[i])el.classList.add('bump')});PREVH=st;LASTTAB=TAB}}
function render0(){
 const app=document.getElementById('app');
 if(MENU){app.innerHTML=menuView();return}
 if(!S){app.innerHTML=createView();return}
 if(S.ended&&S.cer){app.innerHTML=ceremonyView();setTimeout(animateCer,60);return}
 if(S.ended){app.innerHTML=postView();return}
 if(false){app.innerHTML=`<div class="hdr" style="text-align:center;padding:30px 16px">${av(S.me.name,S.me.c,'lg',myAv()).replace('class="av','style="margin:0 auto" class="av')}<div class="mk" style="margin-top:12px">Fim de carreira · ${S.ended.age} anos</div><div class="big">${esc(S.me.name)}</div></div>
 <div class="cnt"><div class="card">${S.endHtml}</div><button class="full" onclick="CONFIRM_RESET=true;resetGame()">Começar nova carreira</button></div>${S.modals.length?modalView():''}`;return}
 const m=S.me,rp=myRank('pro'),rj=meAge()<=18?myRank('jr'):null,[bl,bc]=behavLbl(m.behav);
 const views={home:homeView,tour:tourView,train:trainView,social:socialView,rank:rankView,me:profileView};
 const tabs=[['home','🏠','Início'],['tour','🎾','Torneios'],['train','💪','Equipe'],['social','📱','Social'],['me','🏆','Carreira']];
 app.innerHTML=`
 <div class="hdr"><div class="hbrand">${logoSVG(26)}${wordmark('sm')}${THEME==='tv'?'<span class="tvtag">TV</span>':''}<span class="hlive ${S.tour&&!S.tour.over?'on':''}">${S.tour&&!S.tour.over?'● AO VIVO':'CARREIRA'}</span></div>
  <div class="hrow">${av(m.name,m.c,'',myAv())}
   <div style="flex:1;min-width:0"><div class="hn">${esc(m.name)}</div>
    <div class="xs" style="margin-top:3px"><span class="tag">${meAge()} anos</span><span class="tag" style="color:${bc}">${bl}</span><span class="tag stars">${stars()}</span><span class="tag">${MIN?'Torcida':(m.app??50)>=70?'😍':(m.app??50)>=50?'🙂':(m.app??50)>=30?'😐':'😠'} ${Math.round(m.app??50)}</span>${S.cm?`<span class="tag">🧑‍🏫 ${esc(S.cm.n.split(' ')[0])} · confiança ${Math.round(S.cm.trust)}</span>`:''}</div></div>
   <div style="text-align:right"><button class="sec" style="padding:6px 10px;margin-bottom:4px" onclick="INMENU=true;render()">☰</button><div class="xs mut">${dateOf(S.w)}</div><div class="xs mut">Semana ${S.w%52+1}</div></div>
  </div>
  <div class="stats">
   <div class="st"><b>${rp?'#'+rp:'—'}</b><span>${CIRC()}</span></div>
   ${meAge()<=18?`<div class="st"><b>${rj?'#'+rj:'—'}</b><span>Juvenil</span></div>`:`<div class="st"><b>${kfmt(m.fol)}</b><span>Seguid.</span></div>`}
   <div class="st"><b>${ovr().toFixed(0)}</b><span>Geral</span></div>
   <div class="st"><b style="color:${m.money<0?'var(--bad)':'inherit'};font-size:13px">${money(m.money).replace('US$ ','$')}</b><span>Dinheiro</span></div>
  </div>
  <div class="en">${MIN?'<span class="enl">Energia</span>':'⚡ '}<div class="bar"><i style="width:${m.energy}%;background:${m.energy<35?'var(--bad)':'var(--acc)'}"></i></div> ${Math.round(m.energy)}%${m.injury>0?` · 🚑 ${m.injury} sem.`:''}</div>
  <div class="en" style="margin-top:4px">${MIN?'<span class="enl">Carga</span>':'🦵 '}<div class="bar"><i style="width:${m.load||0}%;background:${(m.load||0)>75?'var(--bad)':(m.load||0)>55?'var(--gold)':'var(--acc2)'}"></i></div> ${MIN?'':'Carga '}${Math.round(m.load||0)}</div>
  <div class="en" style="margin-top:4px">${MIN?'<span class="enl">Confiança</span>':'🔥 '}<div class="bar"><i style="width:${Math.round(m.conf??50)}%;background:${(m.conf??50)>=65?'var(--acc)':(m.conf??50)<35?'var(--bad)':'var(--acc2)'}"></i></div> ${MIN?'':'Confiança '}${Math.round(m.conf??50)}</div>
 </div>
 <div class="cnt${TAB!==LASTTAB?' enter':''}">${views[TAB]()}</div>
 ${THEME==='tv'?`<div class="ticker"><span class="tk-l">AO VIVO</span><div class="tk-w"><div class="tk-t">${S.news.slice(0,8).map(n=>esc(n.t.replace(/<[^>]+>/g,''))).join('   •   ')}   •   ${S.news.slice(0,8).map(n=>esc(n.t.replace(/<[^>]+>/g,''))).join('   •   ')}</div></div></div>`:''}
 <div class="nav">${tabs.map(([k,i,l])=>`<button class="${TAB===k||(k==='me'&&TAB==='rank')?'on':''}${S.tut!=null&&TUT[S.tut]&&(TUT[S.tut].tab===k||(k==='me'&&TUT[S.tut].tab==='rank'))?' tutpulse':''}" onclick="go('${k}')">${k==='home'&&S.tour&&!S.tour.over&&TAB!=='home'?'<span class="dot"></span>':''}${k==='social'&&dmUnread()?`<span class="dot"></span>`:''}${k==='train'&&!S.me.coachId?`<span class="dot"></span>`:''}<span class="i">${MIN?NAVI[k]:i}</span>${l}</button>`).join('')}</div>
 ${VINH?vinView():EXPIMG?expView():RETRO?retroView():DOC?docView():STORY?storyView():IM?courtView():LIVE?liveView():S.tut!=null&&!INMENU?tutView():INMENU===true?inMenuView():INMENU?inMenuSub():S.modals.length?modalView():REMIND?remindView():PCARD!=null?pcardView():''}${fabView()}${TOAST?`<div id="toast" style="position:fixed;top:12px;left:50%;transform:translateX(-50%);max-width:420px;width:92%;background:var(--card2);border:1px solid var(--acc);border-radius:14px;padding:10px 14px;z-index:30;font-size:13px;box-shadow:0 6px 20px #0008">${esc(TOAST)}</div>`:''}`;
}

function remindView(){
 const R0=REMIND,main=R0.ev.filter(e=>entryStatus(e).main).length,lbl={train:'Treinar mesmo assim',rest:'Descansar mesmo assim',auto:'Avançar mesmo assim'}[R0.act];
 const go2=R0.act==='train'?'train(true)':R0.act==='rest'?'rest(true)':'REMIND_OK=true;autoAdvance()';
 const top=[...R0.ev].sort((a,b)=>TIERS[b.tier].pts[0]-TIERS[a.tier].pts[0]).slice(0,3);
 return `<div class="modal" onclick="if(event.target===this){REMIND=null;render()}"><div class="box"><div class="mk">⚠️ Atenção</div><h2 style="margin:6px 0 4px">Você não está ${G('inscrito','inscrita')} em nenhum torneio</h2>
 <p style="margin:0 0 10px" class="small">Nesta semana há ${R0.ev.length} torneio(s) que você pode jogar${main?`, ${main} direto na chave principal`:''}. Se avançar, perde a chance de somar pontos no ranking.</p>
 ${top.map(e=>`<div class="ev">${emb(e,42)}<div class="info"><b>${e.name}</b><div class="xs mut">${tl(e.tier)} · ${entryStatus(e).main?'chave principal':'qualifying'}</div></div><button onclick="REMIND=null;enter('${e.key}')">Inscrever</button></div>`).join('')}
 <button class="sec full" style="margin-top:10px" onclick="REMIND=null;TOURTAB='week';go('tour')">Ver todos os torneios</button>
 <button class="opt" onclick="${go2}">${lbl}<small>${R0.act==='auto'?'Segue treinando até o próximo torneio agendado':'Sem pontos de ranking nesta semana'}</small></button>
 <label class="xs mut row" style="margin-top:6px"><input type="checkbox" style="width:auto" onchange="S.me.noRemind=this.checked;save()"> Não lembrar mais (dá para reativar na aba Treino)</label></div></div>`;
}
function modalView(){
 const md=S.modals[0];
 return `<div class="modal"><div class="box"><div class="mk">${md.e} ${md.k}</div><h2 style="margin:6px 0 4px">${esc(md.ti)}</h2>${md.q?`<p style="margin:0 0 12px">${esc(md.q)}</p>`:''}${md.html||''}
 ${md.o.map((o,i)=>`<button class="opt" onclick="answer(${i})">${esc(o.l)}<small>${esc(o.t)}</small>${md.k!=='Resumo da temporada'&&fxText(o.fx||{})?`<small style="color:var(--acc)">${esc(fxText(o.fx||{}))}</small>`:''}</button>`).join('')}</div></div>`;
}
let FORM={seed:'',leg:false,name:'',c:0,hand:'destro',style:'fundo',pers:'normal',circ:'ATP',age:14,diff:'normal',tal:'sorte',av:{sk:1,h:'curto',hc:0,a:'nada',sh:0,bd:false}};
function setF(k,v){FORM[k]=v;if(k==='circ'){FORM.av.h=v==='WTA'?'rabo':'curto';FORM.av.bd=false}render()}
function setAv(t,k,v){const c=t==='form'?FORM.av:S.me.av;c[k]=v;if(t==='me')save();render()}
function avEditor(t,c){
 const ch=(k,opts,lbl)=>`<div class="sec-t" style="margin-top:8px">${lbl}</div><div class="chips" style="margin:4px 0">${opts}</div>`;
 const sw=(k,arr)=>arr.map((col,i)=>`<button class="${c[k]===i?'on':''}" style="width:34px;height:34px;padding:0;background:${col};border:${c[k]===i?'3px solid var(--acc)':'1px solid var(--line)'}" onclick="setAv('${t}','${k}',${i})"></button>`).join('');
 const tx=(k,obj)=>Object.entries(obj).map(([v,l])=>`<button class="${c[k]===v?'on':''}" onclick="setAv('${t}','${k}','${v}')">${l}</button>`).join('');
 const cg={...c,g:(t==='form'?FORM.circ:CIRC())==='WTA'?'f':'m'};
 return `<div style="text-align:center">${av('',t==='form'?+FORM.c:S.me.c,'lg',cg).replace('class="av','style="margin:0 auto" class="av')}</div>
 ${ch('sk',sw('sk',SKIN),'Tom de pele')}${ch('h',tx('h',HAIRS),'Cabelo')}${ch('hc',sw('hc',HAIRC),'Cor do cabelo')}${ch('ey',sw('ey',EYEC),'Cor dos olhos')}${ch('a',tx('a',ACC),'Acessório')}${ch('sh',sw('sh',SHIRT),'Camiseta')}
 ${ch('ac',sw('ac',ACCC),'Cor do acessório')}
 ${(t==='form'?FORM.circ:CIRC())==='ATP'?ch('bs',Object.entries(BEARDS).map(([v,l])=>`<button class="${(c.bs!=null?c.bs:(c.bd?2:0))===+v?'on':''}" onclick="setAv('${t}','bs',${v})">${l}</button>`).join(''),'Barba'):''}
 ${ch('wb',`<button class="${c.wb==null||c.wb<0?'on':''}" onclick="setAv('${t}','wb',-1)">Sem</button>`+sw('wb',ACCC),'Munhequeira')}
 ${ch('tt',`<button class="${c.tt?'':'on'}" onclick="setAv('${t}','tt',false)">Sem tatuagem</button><button class="${c.tt?'on':''}" onclick="setAv('${t}','tt',true)">Tatuagem no braço</button>`,'Tatuagem')}`;
}
function createView(){
 const F=FORM,opt=(k,arr)=>arr.map(([v,l])=>`<button class="${String(F[k])===String(v)?'on':''}" onclick="setF('${k}',${typeof v==='number'?v:`'${v}'`})">${l}</button>`).join('');
 return `<div class="cnt" style="padding-bottom:0"><button class="sec" onclick="MENU=true;render()">← Menu</button> <span class="xs mut">Espaço ${SLOT+1}</span></div><div class="hero" style="padding-top:14px">${brandBig()}</div>
 <div class="cnt">
 <div class="card"><h3>Circuito</h3><div class="g2"><button class="opt ${F.circ==='ATP'?'on':''}" onclick="setF('circ','ATP')">🙋‍♂️ ATP<small>Circuito masculino. Grand Slams em 5 sets.</small></button><button class="opt ${F.circ==='WTA'?'on':''}" onclick="setF('circ','WTA')">🙋‍♀️ WTA<small>Circuito feminino. Calendário e torneios próprios.</small></button></div></div>
 <div class="card"><h3>Modo de jogo</h3><div class="g2"><button class="opt ${F.leg||F.coach?'':'on'}" onclick="FORM.leg=false;FORM.coach=false;FORM.age=14;render()">🌱 Carreira completa<small>Do juvenil à aposentadoria.</small></button><button class="opt ${F.coach?'on':''}" onclick="FORM.coach=true;FORM.leg=false;FORM.age=14;render()">🧑‍🏫 Treinador<small>Você treina um talento juvenil: ganhe a confiança, monte sua academia e leve ${G('o atleta','a atleta')} ao topo.</small></button><button class="opt ${F.leg?'on':''}" onclick="FORM.leg=true;FORM.coach=false;FORM.age=31;render()">🦁 Modo lenda<small>Veterano de 30 a 34 anos, com títulos no currículo, atrás de um último Grand Slam.</small></button></div></div>
 <div class="card"><h3>Visual</h3>${avEditor('form',F.av)}</div>
 <div class="card"><h3>Dados</h3><div class="form" style="margin:0">
  ${F.coach?`<label>Seu nome (treinador)</label><input placeholder="Seu nome" maxlength="26" value="${esc(F.cname||'')}" oninput="FORM.cname=this.value"><label>Sua idade (treinador)</label><select onchange="FORM.cage=+this.value">${Array.from({length:31},(_,i)=>i+35).map(a=>`<option value="${a}" ${a===(F.cage||35)?'selected':''}>${a} anos${a>=55?' · experiente':''}</option>`).join('')}</select>`:''}<label>${F.coach?'Nome do atleta (vazio = sorteado)':'Nome'}</label><input id="fName" placeholder="${F.coach?'Sorteado':G('Seu tenista','Sua tenista')}" maxlength="26" value="${esc(F.name)}" oninput="FORM.name=this.value">
  <label>País</label><select onchange="FORM.c=+this.value;render()">${COUNTRIES.map((c,i)=>`<option value="${i}" ${i===+F.c?'selected':''}>${isoFlag(c[0])} ${c[1]}</option>`).join('')}</select>
  <label>${F.coach?'Idade do atleta':'Idade inicial'}</label><select onchange="FORM.age=+this.value;render()">${(F.leg?[30,31,32,33,34]:Array.from({length:11},(_,i)=>i+14)).map(a=>`<option value="${a}" ${a===F.age?'selected':''}>${a} anos${F.leg?' · veterano':a<=18?' · juvenil':' · profissional'}</option>`).join('')}</select>
 </div><p class="xs mut">${F.age<=18?`Começa no circuito juvenil${F.age>14?' com algum ranking':''}. Só torneios juniores até os 17 anos; a partir daí você escolhe quando virar profissional (automático aos 19).`:`Começa direto no profissional, já mais ${F.circ==='WTA'?'desenvolvida':'desenvolvido'}, mas com ranking baixo (por volta de #${430-(F.age-19)*15}–#${560-(F.age-19)*15}) e menos tempo para evoluir.`}</p>
 ${bcPick('hand')}
 ${bcPick('style')}
 ${bcPick('pers')}${bcPrev()}${!FORM.coach&&!FORM.leg?bcPick('co0'):''}
 <div class="sec-t">Talento</div><div class="chips">${opt('tal',Object.entries(TALS).map(([k,v])=>[k,v[0]]))}</div><div class="xs mut">${TALS[F.tal||'sorte'][1]}</div>
 <div class="sec-t">🌍 Código do mundo (opcional)</div><input placeholder="Ex.: BREAK2027" maxlength="20" value="${esc(F.seed||'')}" oninput="FORM.seed=this.value.toUpperCase().replace(/[^A-Z0-9]/g,'')" style="width:100%"><div class="xs mut">Com o mesmo código, você e seus amigos começam no mesmo mundo: mesmos adversários, rival e torneios. Deixe em branco para um mundo aleatório.</div>
 <div class="sec-t">Duração</div><div class="chips">${opt('quick',[[0,'Carreira completa'],[1,'Carreira rápida (5 temporadas)']])}</div><div class="xs mut">${F.quick?'Cinco temporadas, calendário montado sozinho, partidas no modo simular direto e sem entrevistas nem mensagens obrigatórias. Boa para jogar em pausas curtas.':'A carreira inteira, até a aposentadoria, com todas as decisões.'}</div>
 ${bcPick('diff')}<div class="sec-t" style="margin-top:10px">Nível de jogo</div>${lvlChips(F.lvl||'completo','FORM.lvl')}${nedHasAuto(F.circ==='WTA'?'WTA':'ATP')?`<div class="xs" style="margin-top:8px;color:var(--acc)">✓ Sua base de nomes ${F.circ==='WTA'?'WTA':'ATP'} será aplicada nesta carreira.</div>`:''}</div>
 <button class="full" onclick="newGame({...FORM,name:FORM.name.trim()});render();window.scrollTo(0,0)">Começar carreira</button><p class="xs mut" style="text-align:center;margin-top:8px">💾 O progresso fica salvo neste aparelho. Faça backups em ☰ para não perder a carreira.</p></div>`;
}
function rivalCard(){
 const r=rival();if(!r)return'';const[w,l]=h2h(r.id);
 return `<div class="card" onclick="openP(${r.id})" style="cursor:pointer"><h3>⚔️ ${G('Rival','Rival')} <span class="xs mut">Rivalidade ${S.heat>70?'🔥🔥🔥':S.heat>40?'🔥🔥':'🔥'}</span></h3>
 <div class="row">${av(r.n,r.c,'sm rv',pAv(r))}<div style="flex:1"><b>${r.n}</b><div class="xs mut">${ageOf(r)} anos · ${rkOf(r.id)} · nível ${Math.round(r.r)}</div></div>
 <div style="text-align:center"><div class="big">${w}-${l}</div><div class="xs mut">Confrontos</div></div></div>
 <div class="bar" style="margin-top:10px"><i style="width:${S.heat}%;background:linear-gradient(90deg,var(--gold),var(--pink))"></i></div></div>`;
}
function agendaCard(){
 const ws=Object.keys(S.plan).map(Number).filter(w=>w>=S.w).sort((a,b)=>a-b).slice(0,4);
 const rows=ws.map(w=>{const e=weekEvents(w).find(x=>x.key===S.plan[w]);if(!e)return'';const[h,c]=planHint(e,w);
  return `<div class="ev">${emb(e,42)}<div class="info"><b>${e.name}</b><div class="xs mut">${wkDate(w)} · ${e.city} · ${tl(e.tier)}</div></div><span class="xs ${c}">${w===S.w?'ESTA SEMANA':h}</span></div>`}).join('');
 return `<div class="card"><h3>🗓️ Sua agenda <button class="ghost" onclick="TOURTAB='cal';go('tour')">Editar</button></h3>${rows||'<div class="mut small">Nenhum torneio agendado. Monte sua temporada no calendário.</div>'}
 <button class="sec full" style="margin-top:10px" ${S.tour||S.modals.length?'disabled':''} onclick="autoAdvance()">⏩ Treinar até o próximo torneio agendado</button>
 <div class="xs mut" style="margin-top:6px">Segue o seu plano semanal de treino e tira folga quando a energia estiver baixa.</div></div>`;
}
function tourView(){
 const m=S.me;
 if(S.tour&&!curEv())S.tour=null;
 if(S.tour&&TOURTAB==='hist'&&S._hb)return `<button class="sec" onclick="S._hb=0;TOURTAB='week';HSEL=null;go('home')">← Voltar ao torneio</button><div style="height:8px"></div>`+histView();
 if(S.tour)return tourLiveNote();
 if(S.busy===S.w)return `<div class="card"><div class="mk">2ª semana</div><h3>${S.busyName}</h3><p class="small mut">Você ainda está no torneio.</p><button class="full" onclick="endWeek()">Avançar semana ➜</button></div>`;
 return tourWeekView()}
function tourLive(){const m=S.me;
 {
  const T=S.tour,ev=curEv(),opp=T.over?null:oppOf();
  let mid='';
  if(!T.over){
   const stage=T.q?`Qualifying · rodada ${T.q.step+1} de ${T.q.n}`:roundName(T.br.length);
   if(opp==null)mid=`<div class="vs"><div class="p"><b>${stage}</b><span class="mut small">Bye — avança direto</span></div></div><button class="full" onclick="playMatch()">Avançar</button>`;
   else{const p=IDX.get(opp),[hw,hl]=h2h(opp),isRv=opp===S.rival;
    mid=`<div class="mk" style="text-align:center;margin-top:8px">${stage}${isRv?(S.rvRev?' · 🔁 REVANCHE':' · ⚔️ CLÁSSICO'):''}</div>
    <div class="vs"><div class="p">${av(m.name,m.c,'',myAv())}<b>${esc(m.name.split(' ')[0])}</b><span class="xs mut">nível ${ovr().toFixed(0)}</span></div><div class="x">VS</div>
    <div class="p" onclick="openP(${p.id})" style="cursor:pointer">${av(p.n,p.c,isRv?'rv':'md',pAv(p))}<b>${p.n.split(' ').slice(-1)}</b><span class="xs mut">nível ${Math.round(p.r)}</span></div></div>
    <div class="g3" style="margin-bottom:10px"><div class="pill"><b style="font-size:13px">${rkOf(opp)}</b><span>Ranking</span></div><div class="pill"><b style="font-size:13px">${oppStyle(p)}</b><span>Estilo</span></div><div class="pill"><b style="font-size:13px">${hw}-${hl}</b><span>Confrontos</span></div></div>
    <div class="xs mut">Piso favorito ${G('dele','dela')}: ${SURF[['hard','clay','grass'][p.fs]]} · ${ageOf(p)} anos</div>
    ${(()=>{const c=myCoach();if(!c)return'<div class="xs mut" style="margin-top:8px">🧑‍🏫 Sem treinador, sem leitura do adversário.</div>';const bt=bestTac(opp,curEv().surf);return c.q>=3?`<div class="small" style="margin-top:8px">🧑‍🏫 <b>${c.n.split(' ')[0]}</b> sugere: <b class="win">${TAC[bt].n}</b></div>`:`<div class="xs mut" style="margin-top:8px">🧑‍🏫 ${c.n.split(' ')[0]} acha que ${TAC[R()<.6?bt:pick(Object.keys(TAC))].n.toLowerCase()} pode funcionar (treinadores com ★★★ ou mais leem melhor o jogo).</div>`})()}${anaCard(opp)}${h2hCard(opp)}${winProbCard(opp)}
    <div class="sec-t step" style="margin-top:12px"><b>1</b> Escolha a tática</div>
    <div class="chips">${Object.entries(TAC).map(([k,t])=>`<button class="${m.tac===k?'on':''}" onclick="setOpt('tac','${k}')">${t.n}</button>`).join('')}</div><div class="xs mut">${TAC[m.tac||'equil'].d}</div>${tenCard(ev)}
    ${!T.q?`<div class="sec-t step" style="margin-top:12px"><b>2</b> Sessão (opcional)</div><div class="chips">${[['dia','☀️ Dia'],['noite','🌙 Noite']].map(([k,l])=>`<button class="${(T.sess||'dia')===k?'on':''}" onclick="pickSess('${k}')">${l}</button>`).join('')}</div><div class="xs mut">${(T.sess||'dia')==='noite'?'Sessão noturna: mais público e, jogando em casa, mais apoio; sem o calor do dia.':'Sessão diurna: no calor, quem tem bom físico leva vantagem.'}${T.sessMsg?' '+T.sessMsg:''}</div>`:''}<div class="sec-t step" style="margin-top:12px"><b>${T.q?2:3}</b> Como você quer jogar?</div><div class="chips">${[['key','🎮 Pontos decisivos'],['all','🎯 Todos os pontos'],['sim','📺 Só assistir']].map(([k,l])=>`<button class="${(m.pmode||'key')===k?'on':''}" onclick="S.me.pmode='${k}';save();render()">${l}</button>`).join('')}</div>
    <div class="xs mut">${(m.pmode||'key')==='key'?'Você decide saque e devolução nos break points, set points, iguais e tiebreaks. O resto é simulado.':(m.pmode||'key')==='all'?'Você decide cada saque e cada devolução da partida.':'A partida é simulada e você assiste ao placar ao vivo.'}</div>
    <div class="g2" style="margin-top:8px"><button onclick="goMatch('${(m.pmode||'key')==='sim'?'sim':'court'}')">${(m.pmode||'key')==='sim'?'📺 Assistir partida':'🎾 Entrar em quadra'}</button><button class="sec" onclick="simAll()">⏩ Simular torneio</button></div>`}
  }else mid=`<button class="full" style="margin-top:10px" onclick="endWeek()">Encerrar semana ➜</button>`;
  return `<div class="card"><div class="row">${emb(ev,52)}<div><h3 style="margin:0">${ev.name}</h3><div class="xs mut">${ev.city}${ev.dur===2?' · 2 semanas':''}</div></div></div><div class="row" style="margin-top:8px">${chipT(ev.tier)} ${chipS(ev.surf)} ${chipC(ev,S.w)}</div>${mid}</div>
  <div class="card"><h3>Resultados</h3><div class="log">${T.log.map(l=>`<div class="${l.c}">${l.t}</div>`).join('')||'<div class="mut">A primeira partida ainda não começou.</div>'}</div></div>${S.tour.brs?`<button class="sec full" style="margin-bottom:12px" onclick="DRAWV=true;DRWR=Math.max(0,S.tour.brs.length-1);render();window.scrollTo(0,0)">🗂️ Ver a chave completa</button>`:''}${pastChampsCard(ev)}`;
 }
}
function tourLiveNote(){const ev=curEv(),T=S.tour;const sub=`<div class="chips" style="margin-top:0"><button class="${TOURTAB==='week'?'on':''}" onclick="TOURTAB='week';render()">Seu torneio</button><button class="${TOURTAB==='cal'?'on':''}" onclick="TOURTAB='cal';render()">Calendário ${year()}</button><button class="${TOURTAB==='hist'?'on':''}" onclick="TOURTAB='hist';HSEL=null;render()">📜 Campeões</button><button class="${TOURTAB==='map'?'on':''}" onclick="TOURTAB='map';render()">🗺️ Mapa</button></div>`;
 if(TOURTAB==='cal')return sub+calView();if(TOURTAB==='hist')return sub+histView();if(TOURTAB==='map')return sub+mapView();
 return sub+`<div class="card dec"><div class="mk">${T.over?'Torneio encerrado':'Você está jogando'}</div><div class="row" style="margin-top:6px">${emb(ev,48)}<div><h2 class="dect" style="margin:0">${ev.name}</h2><div class="xs mut">${ev.city} · ${T.q?'qualifying':roundName(T.br.length)}</div></div></div><p class="small" style="margin:10px 0">As partidas são jogadas no Início: tática, entrar em quadra, simular e a chave ficam lá.</p><button class="big full" onclick="go('home')">${T.over?'Ver resultado e avançar':'Ir para a partida'}</button>${T.brs?`<button class="sec full" style="margin-top:8px" onclick="DRAWV=true;DRWR=Math.max(0,T.brs.length-1);go('home')">Ver a chave completa</button>`:''}</div>`}
function tourWeekView(){const m=S.me;
 const sub=`<div class="chips" style="margin-top:0"><button class="${TOURTAB==='week'?'on':''}" onclick="TOURTAB='week';render()">Esta semana</button><button class="${TOURTAB==='cal'?'on':''}" onclick="TOURTAB='cal';render()">Calendário ${year()}</button><button class="${TOURTAB==='hist'?'on':''}" onclick="TOURTAB='hist';HSEL=null;render()">📜 Campeões</button><button class="${TOURTAB==='map'?'on':''}" onclick="TOURTAB='map';render()">🗺️ Mapa</button></div>`;
 if(TOURTAB==='cal')return sub+calView();
 if(TOURTAB==='hist')return sub+histView();
 if(TOURTAB==='map')return sub+mapView();
 const evs=weekEvents(S.w),blocked=m.injury>0?`🚑 ${m.injury} sem.`:m.energy<20?'Cansado':null;
 const row=e=>{const t=TIERS[e.tier],st=entryStatus(e),n=1<<(t.pts.length-1),pl=S.plan[S.w]===e.key,mj=isMaj(e.tier);
  if(mj)return `<div class="major ${MAJOR[e.tier][1]}"><div class="ribbon">★ ${majTag(e.tier)} ★</div><div class="row" style="gap:14px;align-items:center">${emb(e,72)}<div style="flex:1;min-width:0"><div class="mname">${e.name}</div><div class="small mut">${e.city}${e.dur===2?' · 2 semanas':''}${pl?' · <span class="win">agendado</span>':''}</div><div class="row" style="margin-top:5px;flex-wrap:wrap;gap:4px">${chipS(e.surf)} ${chipC(e,S.w)}</div></div></div>
  <div class="mstats"><div><b>${t.pts[0]}</b><span>pts campeão</span></div><div><b>${t.prize&&t.prize[0]?money(t.prize[0]).replace('US$ ','$'):'—'}</b><span>prêmio</span></div><div><b>${n}</b><span>chave</span></div><div><b>${t.cut>=BIG?'—':'#'+t.cut}</b><span>corte</span></div></div>
  ${st.ok&&!blocked&&!S.modals.length?`<button class="full" onclick="enter('${e.key}')">${st.main?'🎾 '+st.txt:'Jogar o qualifying'}</button>`:`<div class="small mut" style="text-align:center">${blocked||st.txt}${t.q&&t.q<BIG?` · quali a partir de #${t.q}`:''}</div>`}</div>`;
  return `<div class="ev ${pl?'plan':''}">${emb(e,42)}<div class="info"><b>${e.name}</b><div class="xs mut">${e.city}${e.dur===2?' · 2 semanas':''}${pl?' · <span class="win">agendado</span>':''}</div><div class="row" style="margin-top:3px;flex-wrap:wrap">${chipT(e.tier)} ${chipS(e.surf)} ${chipC(e,S.w)}${chipMine(e)}</div>
  <div class="xs mut" style="margin-top:3px">Chave ${n} · ${t.pts[0]} pts${t.prize?' · '+money(t.prize[0]):''} · ${t.cut>=BIG?'aberto':'corte #'+t.cut}${t.q&&t.q<BIG?' / quali #'+t.q:t.q===BIG?' / quali aberto':''}</div><div class="xs" style="margin-top:2px">${(()=>{const tp=tripOf(e,myLoc(),!!st.main);return tp.total?`✈️ ${myLoc().city} → ${e.city}: ${money(tp.total)}`:'🏠 Sem custo de viagem'})()}</div></div>
  ${st.ok&&!blocked&&!S.modals.length?`<button ${st.main?'':'class="sec"'} onclick="enter('${e.key}')">${st.txt}</button>`:`<span class="xs mut">${blocked||st.txt}</span>`}</div>`};
 const pr=evs.filter(e=>TIERS[e.tier].cat==='pro'),dblBox=`<label class="row small" style="margin:0 0 10px"><input type="checkbox" style="width:auto" ${m.dbl?'checked':''} onchange="S.me.dbl=this.checked;save()"> 👥 Jogar duplas também (ATP/WTA, Challengers e Grand Slams). Mais dinheiro e pontos de duplas, mas cansa mais.</label>`,jr=meAge()<=18?evs.filter(e=>TIERS[e.tier].cat==='jr'):[];
 const wcc=S.me.wc||{n:0,gs:0};
 return `${sub}${specialCard()}${dblCard()}<div class="xs mut" style="margin:-2px 0 10px">Semana de ${wkDate(S.w)}${wcc.n||wcc.gs?` · 🎟️ Convites: ${wcc.n} ATP/Challenger${wcc.gs?`, ${wcc.gs} Grand Slam`:''}`:''}</div>${(m.load||0)>70?`<div class="card" style="border-color:var(--bad)"><b class="loss">⚠️ Carga física alta (${Math.round(m.load)})</b><div class="small mut">Seu corpo está sobrecarregado: mais risco de lesão (inclusive grave) e queda de rendimento. Considere descansar.</div></div>`:''}${!isPro()?`<div class="card" style="border-color:var(--acc)"><h3>🎓 Circuito juvenil</h3><div class="small">${meAge()<17?`Até os 17 anos você disputa só torneios juniores. Faltam ${Math.max(1,Math.ceil((m.born+17*52-S.w)))} semana(s) para poder virar profissional.`:`Você já pode ingressar no circuito profissional e entrar no ranking ${CIRC()}. Depois disso, do juvenil só os Grand Slams juvenis (até 18 anos). Aos 19 a transição é automática.`}</div>${meAge()>=17&&!S.tour?`<button class="full" style="margin-top:8px" onclick="S.me.proAsk=0;checkPro();save();render()">🚀 Ingressar no profissional</button>`:''}</div>${jr.length?`<div class="card"><h3>Juvenil</h3>${jr.map(row).join('')}</div>`:'<div class="card mut">Sem torneios juvenis nesta semana.</div>'}`
 :`${pr.length?`<div class="card"><h3>Profissional</h3>${pr.map(row).join('')}</div>`:'<div class="card mut">Sem torneios profissionais nesta semana (fim de temporada).</div>'}
 ${jr.filter(e=>e.tier==='JGS').length?`<div class="card"><h3>Grand Slam juvenil</h3>${jr.filter(e=>e.tier==='JGS').map(row).join('')}</div>`:''}`}`;
}
let CALY=0;
function calView(){
 const off=CALY&&S.w%52>=0?CALY:0,base=S.w-S.w%52+52*off;let h='';const PT=planTrips(off);
 for(let k=off?0:S.w%52;k<52;k++){
  const w=base+k,ageAt=Math.floor((w-S.me.born)/52);
  const evs=weekEvents(w).filter(e=>{const t=TIERS[e.tier];if(t.cat==='jr'&&ageAt>18)return false;if(t.cat==='pro'&&!S.me.pro&&ageAt<17)return false;if(t.cat==='jr'&&S.me.pro&&e.tier!=='JGS')return false;return CALALL||t.w>=2.5||['JGS','J500'].includes(e.tier)||(e.tier==='J300'&&JSP[k])});
  if(!evs.length)continue;
  const big=evs.find(e=>['GS','FIN','M1000'].includes(e.tier));
  h+=`<div class="cal-w"><span>Semana ${k+1} · ${wkDate(w)}${w===S.w?' · <span class="win">AGORA</span>':''}</span>${chipS(surfOf(k))}</div>`;
  h+=evs.map(e=>{const pl=S.plan[w]===e.key,[hint,hc]=planHint(e,w);
   const mj=isMaj(e.tier);return `<div class="ev ${pl?'plan':''} ${mj?'majrow '+MAJOR[e.tier][1]:''}">${emb(e,mj?56:42)}<div class="info">${mj?`<div class="ribbon" style="text-align:left;margin:0">${majTag(e.tier)}</div>`:''}<b ${mj?'style="font-size:16px"':''}>${e.name}</b><div class="xs mut">${e.city} · ${tl(e.tier)}${e.dur===2?' · 2 sem.':''} · <span class="${hc}">${hint}</span>${chipMine(e)}${histChip(e)}</div>
   <div class="xs" style="margin-top:2px">${(()=>{const tp=pl&&PT.per[w]?PT.per[w]:tripOf(e,myBase(),planHint(e,w)[1]==='win');return tp.total?`✈️ ${pl?'':'~'}${money(tp.total)}${tp.km?` · ${fmt(tp.km)} km`:''}`:'🏠 sem viagem'})()}</div></div>
   <button class="${pl?'':'sec'}" onclick="togglePlan(${w},'${e.key}')">${pl?'✓ Agendado':'Agendar'}</button></div>`}).join('');
 }
 const nPl=Object.keys(S.plan).filter(w=>+w>=base+(off?0:S.w%52)&&+w<base+52).length;
 return tip('cal')+`<div class="card dec"><div class="mk">Sua temporada ${year()+off}</div><h2 class="dect">${nPl?`${nPl} torneio${nPl>1?'s':''} na agenda`:'Agenda vazia'}</h2>
 <p class="small" style="margin:6px 0 8px">Base em <b>${myBase().city}</b>. Viagens e hospedagem previstas: <b>${money(PT.tot)}</b>. Você pode mudar a agenda quando quiser: toque em Agendar ou Agendado.${bcPlanWarn(base,off)}</p>
 <div class="seg"><button class="${off?'':'on'}" onclick="CALY=0;render()">${year()}</button><button class="${off?'on':''}" onclick="CALY=1;render()">${year()+1}</button></div>
 <div class="g2" style="margin-top:8px"><button class="sec" onclick="setBase()">🏠 Base e CT</button><button class="sec" ${nPl?'':'disabled'} onclick="clearPlan(${off})">Limpar agenda</button></div></div>`+autoPlanCard()+`<div class="card"><h3>📅 Calendário oficial ${year()+off}</h3>
 <p class="xs mut" style="margin-top:-4px">Agende um torneio por semana. Quando a semana chegar, ele aparece no Início para você entrar. Os indicadores usam o seu ranking atual: ✓ chave principal, Q qualifying. ✈️ é o custo de viagem e hospedagem, saindo da sua base ou do torneio anterior.</p>
 <div class="chips"><button class="${CALALL?'':'on'}" onclick="CALALL=false;render()">Principais</button><button class="${CALALL?'on':''}" onclick="CALALL=true;render()">Todos (Challengers, ITF, juvenis)</button></div>
 ${h||'<div class="mut">Fim de temporada.</div>'}</div>`;
}
function coachLine(c,btn){const bot=S.pro.find(p=>p.co===c.id);return `<div class="spn"><div class="logo">${flag(c.c)}</div><div style="flex:1"><b>${esc(c.n)}</b> <span class="stars">${'★'.repeat(c.q)}</span>${c.ex?' <span class="chip t">ex-jogador</span>':''}<div class="xs mut">${COACH_ST[c.st]} · especialista em ${(ATTR.find(a=>a[0]===c.sp)||[0,'sem especialidade'])[1]} · ${money(c.sal)}/sem${CREQ[c.q]?` · exige top ${CREQ[c.q]}`:''}${bot?` · treina ${esc(bot.n)} (multa ${money(c.sal*10)})`:''}</div></div>${btn}</div>`}
function coachCard(){
 const m=S.me,c=myCoach(),fr=freeCoaches().sort((a,b)=>b.q-a.q||a.sal-b.sal).slice(0,8);
 const stars5=S.coaches.filter(x=>x.q>=4&&S.pro.some(p=>p.co===x.id)).sort((a,b)=>b.q-a.q).slice(0,4);
 return `<div class="card"><h3>🧑‍🏫 Treinador</h3>
 ${c?coachLine(c,`<button class="sec" onclick="fireCoach()">Dispensar</button>`)+(()=>{cInit();return c.me?'':`<div class="small" style="margin:4px 0">🤝 Confiança do treinador: <b class="${m.cTrust<35?'loss':m.cTrust>=65?'win':''}">${Math.round(m.cTrust)}/100</b> · contrato até ${wkDate(m.cUntil)} ${year0(m.cUntil)}</div><div class="bar"><i style="width:${m.cTrust}%"></i></div><div class="xs mut" style="margin:4px 0 6px">Sobe quando você segue as dicas e vence. Abaixo de 18, ele pede demissão.</div>`})()+`<p class="xs mut">Treino ×${COACH[c.q].m}, +${(c.q*.35).toFixed(1)} de nível nas partidas, treino de ${(ATTR.find(a=>a[0]===c.sp)||[0,'sem especialidade'])[1]} rende 25% mais e ${c.st==='ofensivo'?'melhora o saque':c.st==='defensivo'?'melhora a devolução':'equilibra saque e devolução'}. Treinadores com ★★★ ou mais sugerem a melhor tática.</p>`:'<p class="small mut">Você está sem treinador.</p>'}
 <div class="sec-t" style="margin-top:8px">Disponíveis</div>${fr.map(x=>coachLine(x,`<button class="sec" onclick="hireCoach('${x.id}')">Contratar</button>`)).join('')}
 <div class="sec-t" style="margin-top:8px">Treinadores de elite (trabalhando com outros jogadores)</div>${stars5.map(x=>coachLine(x,`<button class="sec" onclick="hireCoach('${x.id}')">Tirar dele</button>`)).join('')}</div>`;
}
