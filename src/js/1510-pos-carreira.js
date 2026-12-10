// =============== pós-carreira ===============
function postInit(){S.post=S.post||{role:null,stu:null,log:[],comm:false,yrs:0}}
function becomeCoach(id){postInit();const m=S.me,st=m.st,q=st.hiPro&&st.hiPro<=10?5:st.hiPro&&st.hiPro<=50?4:3;
 const c=mkCoach(q);c.n=m.name;c.c=m.c;c.ex=true;c.sal=0;c.me=1;S.coaches.push(c);COI.set(c.id,c);const p=IDX.get(id);p.co=c.id;S.post.stu=id;S.post.cid=c.id;S.post.role='coach';S.post.st0={r:RK.pro[id]||null,y:year()};S.post.tit=[];
 news(`🧑‍🏫 ${m.name} agora é ${G('treinador','treinadora')} de ${p.n}.`);addPost({a:MEDIA[1][0],h:MEDIA[1][1],t:`🧑‍🏫 ${m.name} assume como ${G('treinador','treinadora')} de ${p.n} ${flag(p.c)}.`,k:'md'});save();render()}
function toggleComm(){postInit();S.post.comm=!S.post.comm;save();render()}
function postYear(){postInit();const P=S.post,m=S.me;P.yrs++;
 if(P.comm){const v=Math.round(150000+m.fol*.02);m.money+=v;m.app=clamp((m.app??50)+1,0,100);P.log.unshift(`${year()-1}: 🎙️ Temporada como comentarista (+${money(v)}).`)}
 if(P.role==='coach'&&P.stu){const p=IDX.get(P.stu);if(!p){P.log.unshift(`${year()-1}: seu pupilo se aposentou.`);P.stu=null;P.role=null}else{p.co=P.cid;const r=RK.pro[p.id];P.log.unshift(`${year()-1}: ${p.n} terminou como ${r?'#'+r:'sem ranking'}${(P.ytit||[]).length?` · títulos: ${P.ytit.join(', ')}`:''}.`);P.ytit=[]}}
 if(m.ownT)P.log.unshift(`${year()-1}: 🏆 Seu torneio (${m.ownT.name}) teve mais uma edição.`);}
function postSeason(){if(!S.ended)return;QUIET=true;const w0=S.w;for(let i=0;i<52;i++){S.modals=[];S.tour=null;S.busy=-1;endWeek();if(S.post&&S.post.cid&&S.post.stu){const p=IDX.get(S.post.stu);if(p)p.co=S.post.cid}}if(S.post&&S.post.acad)acadSpawn();S.modals=[];QUIET=false;save();render()}
function postView(){postInit();const P=S.post,m=S.me,stu=P.stu?IDX.get(P.stu):null;
 const cands=ORD.pro.map(id=>IDX.get(id)).filter(p=>ageOf(p)<=21).slice(0,6);
 return `<div class="endbanner">🏁 CARREIRA ENCERRADA · ${legacy().g[0]} · ${legacy().g[1]}</div><div class="hdr" style="text-align:center;padding:24px 16px">${av(m.name,m.c,'lg',myAv()).replace('class="av','style="margin:0 auto" class="av')}<div class="mk" style="margin-top:12px">Aposentado aos ${S.ended.age} · hoje com ${meAge()} anos · ${year()}</div><div class="big">${esc(m.name)}</div><div class="small mut">Patrimônio ${money(netWorth())} · aprovação ${Math.round(m.app??50)}</div></div>
 <div class="cnt"><div class="g2" style="margin-bottom:12px"><button class="sec" onclick="S.cer=1;render();window.scrollTo(0,0)">🎬 Rever a cerimônia</button><button class="sec" onclick="DOC=true;render();window.scrollTo(0,0)">🎞️ Documentário</button></div><button class="full" style="margin-bottom:12px" onclick="exportCard()">📸 Exportar card da carreira</button>${retroListCard()}<div class="card">${S.endHtml}</div>
 <div class="card"><h3>🌅 Vida pós-carreira</h3>
  ${stu?`<div class="spn">${av(stu.n,stu.c,'sm',pAv(stu))}<div style="flex:1"><b>Seu pupilo: ${esc(stu.n)}</b><div class="xs mut">${ageOf(stu)} anos · ${RK.pro[stu.id]?'#'+RK.pro[stu.id]:'sem ranking'} · nível ${Math.round(stu.r)}${P.st0&&P.st0.r?` · era #${P.st0.r} quando você chegou`:''}</div></div></div>${(P.tit||[]).length?`<div class="small">🏆 Títulos com você: ${P.tit.slice(-8).join(', ')}</div>`:''}`:
   `<p class="small">Escolha um jovem talento para treinar. Seu nome dá a ele o bônus de um treinador ${'★'.repeat(m.st.hiPro&&m.st.hiPro<=10?5:m.st.hiPro&&m.st.hiPro<=50?4:3)}.</p>${cands.map(p=>`<div class="spn">${av(p.n,p.c,'sm',pAv(p))}<div style="flex:1"><b>${esc(p.n)}</b><div class="xs mut">${ageOf(p)} anos · #${RK.pro[p.id]||'—'} · nível ${Math.round(p.r)}</div></div><button class="sec" onclick="becomeCoach(${p.id})">Treinar</button></div>`).join('')}`}
  <label class="row small" style="margin-top:10px"><input type="checkbox" style="width:auto" ${P.comm?'checked':''} onchange="toggleComm()"> 🎙️ Trabalhar como comentarista de TV (rende por temporada e melhora a aprovação)</label>
  ${m.ownT?`<div class="small" style="margin-top:6px">🏆 Você segue como ${G('dono','dona')} do ${m.ownT.name}.</div>`:''}
  <button class="full" style="margin-top:12px" onclick="postSeason()">⏩ Avançar uma temporada</button>
  ${P.log.length?`<div class="log" style="margin-top:10px">${P.log.slice(0,12).map(x=>`<div class="small">${x}</div>`).join('')}</div>`:''}</div>
 ${acadCard()}<div class="card"><h3>📰 Notícias</h3><div class="log">${S.news.slice(0,8).map(n=>`<div class="small"><span class="mut xs">${dateOf(n.w)}</span><br>${n.t}</div>`).join('')}</div></div>
 <button class="sec full" onclick="toMenu()">🏠 Menu principal</button></div>${S.modals.length?modalView():''}`}

