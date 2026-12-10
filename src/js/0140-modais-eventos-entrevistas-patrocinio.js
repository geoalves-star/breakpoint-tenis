// =============== modais (eventos, entrevistas, patrocínio) ===============
function folTargetBase(){const m=S.me,st=m.st,rp=S.ended?null:myRank('pro'),rj=meAge()<=19?(myRank('jr')||st.hiJr):null;let t=rp?2e7/Math.pow(rp,.9):300;{const T=st.titles||[],gs=T.filter(x=>x.tier==='GS').length,big=T.filter(x=>['A250','A500','M1000','FIN','GS'].includes(x.tier)).length;const lg=(st.hiPro?2e7/Math.pow(st.hiPro,.9)*.3:0)+gs*1.2e6+big*4e4;t=Math.max(t,Math.min(lg,2e7)*(S.ended?.6:1))}if(rj)t=Math.max(t,80000/Math.pow(rj,.7));return Math.max(300,t)*(1+Math.max(0,S.me.behav-50)/100)}
function folTarget(){return folTargetBase()*(.6+(S.me.app??50)/125)}
function fixFol(){const m=S.me,cap=Math.max(3000,folTarget()*2.5);if(m.fol>cap)m.fol=Math.round(cap+(m.fol-cap)*.9);m.fol=Math.max(100,Math.round(m.fol))}
// applyFx: aplica o efeito de uma escolha (janelas, eventos, entrevistas...). Junta, em um lugar só, as 17
// camadas que as versões 4.2 a 8.2 tinham empilhado em volta do núcleo (applyFxCore). A ordem é a da pilha
// antiga; os números entre colchetes são os módulos de src/js de onde cada camada veio.
function applyFx(fx){
 // ---------- antes ----------
 // [1450] contrato de interclubes
 try{if(fx&&fx.bcIcl){S.iclC=Object.assign({y:year()},fx.bcIcl);news(L3(`🏟️ Contrato de interclubes assinado com o ${fx.bcIcl.club}.`,`🏟️ Interclubs contract signed with ${fx.bcIcl.club}.`,`🏟️ Contrato de interclubes firmado con el ${fx.bcIcl.club}.`))}}catch(e){console.error(e)}

 // ---------- núcleo ----------
 applyFxCore(fx);

 // ---------- depois ----------
 if(fx){
  // [0540] modo treinador antigo e retrospectiva
  try{if(fx.cmPup!=null)cmAddPup(fx.cmPup);if(fx.cmNew!=null)cmTake(fx.cmNew);if(fx.cmQuit)cmQuit(fx.cmQuit);if(fx.retro!=null)setTimeout(()=>retroOpen(fx.retro),0)}catch(e){console.error(e)}
  // [0630] Conselho de Jogadores e vaias
  try{const m=S.me,c=S.cn=S.cn||{};
  if(fx.cnRun){c.cand={y:year(),plat:fx.cnRun,bon:0};news(`🏛️ ${m.name} lança candidatura ao Conselho de Jogadores, defendendo ${CNPLAT[fx.cnRun]}.`)}
  if(fx.cnCamp&&c.cand){const cd=c.cand;if(fx.cnCamp==='top'){const ok=R()<.25+((m.app??50)-50)/100+((myRank('pro')||999)<=50?.15:0);if(ok){cd.bon+=.14;const p=IDX.get(ORD.pro[ri(0,9)]);news(`🤝 ${p.n} declara apoio a ${m.name} na eleição do Conselho.`)}else{cd.bon-=.04;news('🙅 O top 10 procurado preferiu não apoiar ninguém. A imprensa repercutiu a recusa.')}}
   if(fx.cnCamp==='deb'){const ok=R()<.35+((m.app??50)-50)/80-(m.behav>60?.15:0);cd.bon+=ok?.1:-.07;news(ok?'🎙️ Você foi bem no debate: muitos colegas gostaram das propostas.':'🎙️ O debate não foi bem: suas respostas viraram piada no vestiário.')}
   if(fx.cnCamp==='net'){cd.bon+=.03+Math.min(.05,Math.log10(Math.max(10,m.fol))/100);m.fol=Math.round(m.fol*1.02)}}
  if(fx.behav>=4){booSet(4);if(R()<.5)pressCol('provoc')}}catch(e){console.error(e)}
  // [0640] turnê de despedida e aposentadoria imediata
  try{const m=S.me;if(fx.farewell){m.farewell=1;m.legEnd=meAge()+1;m.app=clamp((m.app??50)+5,0,100);m.fol=Math.round(m.fol*1.05);news(`🎻 ${m.name} anuncia que esta será a última temporada da carreira. Começa a turnê de despedida!`);hl('🎻 Anunciou a turnê de despedida');addPost({a:MEDIA[0][0],h:MEDIA[0][1],t:`🎻 ${m.name} ${flag(m.c)} anuncia a última temporada. Cada jogo agora é uma despedida.`,k:'md'})}if(fx.retNow){setTimeout(()=>{try{CONFIRM_RESET=null;endCareer('escolha');save();render()}catch(e){}},0)}}catch(e){console.error(e)}
 }
 // [0650] lembrete de backup
 if(fx&&fx.bk){try{shareSave()}catch(e){try{dlSave()}catch(e2){}}}
 // [0710] jogar com dor ou desistir (W.O.)
 try{if(fx&&fx.v5==='dor'){S.me.pain={w:S.w,k:S.me.painK}}if(fx&&fx.v5==='wo'&&S.tour&&!S.tour.over){S.tour.log.push({c:'loss',t:'Desistência por lesão (W.O.)'});finishTour('Desistência (lesão)',null)}}catch(e){console.error(e)}
 // [0740] faculdade ou programa da federação aos 17-18 anos
 try{const m=S.me;if(fx&&fx.v5==='college'){const u=pick(V5UNI);m.college={uni:u,start:S.w,end:S.w+104,ncaa:0};m.proAsk=1;news(`Você aceitou a bolsa na ${u}. Dois anos de tênis universitário pela frente.`)}
 if(fx&&fx.v5==='fedprog'){m.fedProg={start:S.w,end:S.w+104};m.pro=true;news(`Você entrou no programa de desenvolvimento da federação: ajuda de custo e CT pagos por dois anos.`)}}catch(e){console.error(e)}
 // [1050] conversa de meio de temporada
 try{if(fx&&fx.v5g){const m=S.me,g=(S.goals||[]).find(x=>x.k==='rank');
 if(fx.v5g==='focus'){m.money-=fx.cost||0;S.v5gF=S.w+8;news('🎯 Bloco de treino focado nas metas: 8 semanas de treino mais eficiente.')}
 if(fx.v5g==='lower'&&g){g.v=niceN(g.v*1.5);g.t=`Terminar o ano no top ${g.v} do ranking ${g.cat==='pro'?CIRC():'juvenil'}`;g.rew='+3 confiança';g.low=1;m.conf=clamp((m.conf??50)+3,10,95)}
 if(fx.v5g==='keep'){m.conf=clamp((m.conf??50)+(fx.conf||0),10,95)}}}catch(e){}
 // [1230] compartilhar prêmio
 try{if(fx&&fx.bcShare!=null){const i=fx.bcShare;setTimeout(()=>bcAwShare(i),0)}}catch(e){}
 // [1240] disputa de talento com o técnico rival
 try{if(fx&&fx.bcTal){const [id,bid]=fx.bcTal,c=S.cm,rc=bcRiv(),p=IDX.get(id);if(p&&rc){
 if(bid&&c.wallet>=5000){c.wallet-=5000;const pr=clamp(.5+(cmRep()-Math.ceil(rc.lv/2))*.12+(bcMyLv()-rc.lv)*.04,.15,.85);if(R()<pr){cmAddPup(id);news(`⚔️ Você venceu a disputa: ${p.n} escolheu treinar com você.`)}else{c.rvA.push(id);p.co=rc.id;news(`⚔️ ${p.n} preferiu ${rc.n}. Fica para a próxima.`)}}
 else{if(bid)TOAST='Você não tem US$ 5 mil na sua conta.';c.rvA.push(id);p.co=rc.id;news(`⚔️ ${p.n} agora treina com ${rc.n}.`)}}}}catch(e){console.error(e)}
 // [1250] compartilhar conquista
 try{if(fx&&fx.bcAch){const id=fx.bcAch;setTimeout(()=>bcAchShare(id),0)}}catch(e){}
 // [1260a] medalha nos Jogos Pan-Americanos
 try{if(fx&&fx.bcPanSh){const k=fx.bcPanSh,m=S.me,y=year();setTimeout(()=>bcShareCard({kick:'Jogos Pan-Americanos',tag:String(y),icon:k==='ouro'?'🥇':k==='prata'?'🥈':'🥉',title:`Medalha de ${k}`,big:bcPanHost(y)[0],name:m.name,sub:`${COUNTRIES[m.c][1]} · tênis, simples`,file:`breakpoint_pan_${y}`}),0)}}catch(e){}
 // [1260b] capitão da seleção
 try{if(fx&&fx.bcCap){const c=S.cm,ci=c.c??S.me.c;c.cap={y:year(),c:ci,res:[],q:null,fin:0};S.capt=S.capt||{};S.capt[ci]=c.n;news(`🇺🇳 ${c.n} é ${c.f?'a nova capitã':'o novo capitão'} da seleção ${flag(ci)} na ${TEAMN()}.`);try{addPost({a:MEDIA[0][0],h:MEDIA[0][1],t:`🇺🇳 Seleção ${flag(ci)} anuncia ${c.n} como ${c.f?'capitã':'capitão'} na ${TEAMN()} ${year()}.`,k:'md'})}catch(e){}}}catch(e){}
 // [1270] olheiro: convite e radar
 try{if(fx&&fx.bcScIn!=null)bcScInvite(fx.bcScIn);if(fx&&fx.bcScR!=null){const c=S.cm;c.rad=(c.rad||[]).filter(x=>x.id!==fx.bcScR);c.rad.push({id:fx.bcScR,w:S.w,est:(c.scR&&c.scR.id===fx.bcScR)?c.scR.est:null});if(c.rad.length>5)c.rad.shift();TOAST='🔭 Guardado no radar'}}catch(e){console.error(e)}
 // [1320] desistência de torneio inscrito
 try{if(fx&&fx.bcWdKeep)PSEL=0;if(fx&&fx.bcWd){const k=fx.bcWd,e=weekEvents(S.w).find(x=>x.key===k);if(e&&S.plan[S.w]===k){const f=bcWdFine(e);delete S.plan[S.w];S.wdW=S.w;if(f){S.me.money-=f;S.me.app=clamp((S.me.app??50)-2,0,100)}news(`📋 ${S.me.name} desistiu do ${e.name}${f?` e pagou ${money(f)} de multa`:' por motivo médico'}.`);PSEL=0}}}catch(e){console.error(e)}
 // [1360] abrir o sorteio da chave
 try{if(fx&&fx.bcDrw)DRAWV=true}catch(e){}
 // [1380] patrocínios: abrir a aba e ações combinadas
 try{if(fx&&fx.bcSpGo){go('me');PROFTAB='spon'}if(fx&&fx.bcSpAct){const c=(S.me.spons||[]).find(x=>x.id===fx.bcSpAct);if(c){if(fx.ok){c.done=(c.done||0)+1;c.sat=clamp((c.sat??70)+8,0,100);S.me.fol=Math.round(S.me.fol*1.01)}else c.sat=clamp((c.sat??70)-14,0,100)}}}catch(e){console.error(e)}
}
// núcleo; quem chama é a função de cima, que junta as camadas das versões seguintes
function applyFxCore(fx){
 const m=S.me;if(!fx)return;
 if(fx.en)m.energy=clamp(m.energy+fx.en,0,100);
 if(fx.inj&&R()<fx.inj&&!m.injury){m.injury=ri(1,2);news(`🚑 Você se machucou e ficará ${m.injury} semana(s) fora.`)}
 if(fx.behav){m.behav=clamp(m.behav+fx.behav*.55,0,100);m.app=clamp((m.app??50)-fx.behav*.25,0,100)}
 if(fx.app)m.app=clamp((m.app??50)+fx.app,0,100);
 if(fx.folP)m.fol=Math.round(m.fol*(1+fx.folP/100));
 if(fx.cool){S.cool=S.cool||{};S.cool[fx.cool]=S.w+26}
 fixFol();
 if(fx.money)m.money+=fx.money;
 if(fx.me)m.attrs.me=clamp(m.attrs.me+fx.me,0,99);
 if(fx.heat)S.heat=clamp(S.heat+fx.heat,0,100);
 if(fx.sign)sign(fx.sign,fx.mult,fx);if(fx.cmT&&S.cm)S.cm.trust=clamp(S.cm.trust+fx.cmT,0,100);if(fx.nego)nego(fx.nego);
 if(fx.post)addPost(fx.post);
 if(fx.fan)fanPost(fx.fan);
 if(fx.news)news(fx.news);
 if(fx.turnPro)turnPro();if(fx.leg){const w=R()<.75;news(`🎾 Exibição das lendas: você ${w?'venceu':'perdeu para'} ${fx.leg} num jogo divertido para a torcida.`);addPost({a:MEDIA[1][0],h:MEDIA[1][1],t:`🎾 Que festa! ${S.me.name} e a lenda ${fx.leg} fazem exibição com estádio lotado.`,k:'md',ph:'vsnews'})}if(fx.susp||fx.appeal||fx.boyc)suspFx(fx);if(fx.rel||fx.kid)relFx(fx);if(fx.injX)injFx(fx.injX);if(fx.cRenew||fx.cEnd)cFx(fx);if(fx.pre)preFx();if(fx.rest2)S.me.load=clamp((S.me.load||0)-25,0,100);
}
function fxText(fx){const m=S.me,p=[];const sg=(v,d=0)=>(v>0?'+':'')+(d?v.toFixed(d):Math.round(v));
 if(fx.folP)p.push(`${sg(fx.folP,1)}% seguidores`);if(fx.behav)p.push(`imagem ${fx.behav>0?'mais polêmica':'mais limpa'}`);if(fx.en)p.push(`${sg(fx.en)}⚡ energia`);
 if(fx.money)p.push(`${fx.money>0?'+':'−'}${money(Math.abs(fx.money))}`);if(fx.me)p.push(`${sg(fx.me,1)} mental`);if(fx.heat)p.push(`rivalidade ${fx.heat>0?'esquenta':'esfria'}`);
 if(fx.sign)p.push('contrato assinado');if(fx.nego)p.push('pede +25%: pode dar certo ou não');if(fx.cool)p.push('marca fora por 6 meses');if(fx.inj)p.push('risco de lesão');if(fx.pre)p.push('3 atributos sobem');if(fx.rest2)p.push('−25 carga física');if(fx.app)p.push(`${fx.app>0?'+':''}${fx.app} aprovação`);return p.join(' · ')}
let TOAST=null;
function answer(i){const md=S.modals.shift();if(!md)return;const fx=md.o[i].fx||{};applyFx(fx);const t=fxText(fx);if(t&&md.k!=='Resumo da temporada'){TOAST=`${md.o[i].l}: ${t}`;news(`↪️ ${md.ti}: ${md.o[i].l} (${t})`)}save();render();if(TOAST)setTimeout(()=>{TOAST=null;const el=document.getElementById('toast');if(el)el.remove()},3500)}
function queueInterview(kind,c){
 const m=S.me,md=MEDIA[ri(0,4)],nm=m.name,Q={
  title:{q:`${G('Campeão','Campeã')} em ${c.ev}! O que esse título significa pra você?`,o:[
   ['Humilde','Agradeço à minha equipe e à torcida. Ainda tenho muito a aprender.',{behav:-3,folP:2,post:{a:md[0],h:md[1],t:`${nm} humilde após o título: "Ainda tenho muito a aprender."`,k:'md'}}],
   ['Confiante','Vim pra ganhar. E isso é só o começo.',{folP:3,me:.4,post:{a:md[0],h:md[1],t:`${nm} após o título: "Isso é só o começo." 🔥`,k:'md'}}],
   ['Polêmico','Muita gente duvidou de mim. Hoje calei a boca de todo mundo.',{behav:8,folP:7,post:{a:md[0],h:md[1],t:`🔥 ${nm} dispara após o título: "Calei a boca de todo mundo."`,k:'md'},fan:'que marra kkkkk mas ele pode'}]]},
  win:{q:`Grande vitória sobre ${c.opp} em ${c.ev}. Como você avalia?`,o:[
   ['Humilde',G('Ele é um grande jogador','Ela é uma grande jogadora')+', tive um pouco de sorte nos pontos importantes.',{behav:-2,folP:1}],
   ['Confiante','Joguei no meu nível. Quando estou assim, é difícil me parar.',{folP:2,me:.3}],
   ['Polêmico','Sinceramente? Achei fácil. Esperava mais '+G('dele.','dela.'),{behav:7,folP:5,post:{a:MEDIA[3][0],h:MEDIA[3][1],t:`😳 ${nm} sobre ${c.opp}: "Achei fácil, esperava mais dele."`,k:'md'}}]]},
  loss:{q:`Derrota para ${c.opp} em ${c.ev}. O que faltou hoje?`,o:[
   ['Humilde',G('Ele','Ela')+' jogou melhor. Vou aprender com isso e voltar mais forte.',{behav:-3,me:.3,folP:1}],
   ['Confiante','Detalhes. Foi um dia ruim, nada mais.',{folP:.5,me:.15}],
   ['Polêmico','A arbitragem foi uma vergonha hoje. Não perdi só pra ele.',{behav:10,folP:4,money:-1500,news:'💸 Multa de US$ 1,5 mil por criticar a arbitragem.',post:{a:MEDIA[3][0],h:MEDIA[3][1],t:`🚨 ${nm} detona a arbitragem após derrota em ${c.ev} e leva multa.`,k:'md'}}]]},
  rival:{q:`${c.opp} é ${G('apontado como seu maior rival','apontada como sua maior rival')}. Qual sua relação com ${G('ele','ela')}?`,o:[
   ['Respeitoso','Tenho muito respeito. '+G('Ele','Ela')+' me faz evoluir.',{heat:-12,behav:-3,folP:1}],
   ['Desviar','Penso só no meu jogo. Não fico olhando pros outros.',{heat:-4,me:.15}],
   ['Provocar','Rival? Pra ser rival precisa ganhar de mim de vez em quando.',{heat:20,behav:8,folP:6,post:{a:MEDIA[3][0],h:MEDIA[3][1],t:`🔥 ${nm} provoca ${c.opp}: "Pra ser rival precisa ganhar de mim."`,k:'md'}}]]},
 }[kind];
 S.modals.push({k:'Entrevista',e:'🎙️',ti:md[0],q:Q.q,o:Q.o.map(([l,t,fx])=>({l,t:`"${t}"`,fx}))});
}
const EVENTS=[
 {c:()=>isPro()&&!S.me.dop&&R()<.12&&(myRank('pro')||999)<=400,f:()=>{S.me.dop=1;return{ti:'Exame antidoping positivo',q:'Um suplemento contaminado deu positivo no seu exame. A federação abriu um processo.',o:[['Recorrer na justiça esportiva','50% de chance de absolvição; se perder, 10 semanas de suspensão',{appeal:1}],['Aceitar suspensão reduzida','4 semanas fora e imagem arranhada',{susp:4,app:-4}]]}}},
 {c:()=>isPro()&&R()<.15&&(myRank('pro')||999)<=150,f:()=>({ti:'Briga com a federação',q:'A federação cortou a verba do seu país para a seleção e a imprensa quer saber sua posição.',o:[['Boicotar a seleção nesta temporada','Protesto forte: torcida dividida',{boyc:1,app:-5,behav:3}],['Negociar nos bastidores','Discreto e diplomático',{app:1}],['Criticar em público','Muita repercussão',{folP:3,behav:5,app:-2}]]})},
 {c:()=>isPro()&&R()<.15,f:()=>({ti:'Boicote dos jogadores',q:'Os jogadores organizam um protesto contra as condições de um torneio. Pedem que você não jogue.',o:[['Aderir ao protesto','Colegas te respeitam mais',{app:2,behav:-1,me:.2}],['Jogar mesmo assim','Alguns colegas ficam irritados',{app:-3,folP:1}]]})},
 {c:()=>meAge()>=16,f:()=>({ti:'Festa na véspera',q:'Amigos te chamam para uma festa grande na noite antes do treino.',o:[
  ['Ir e curtir até tarde','−energia, +seguidores, comportamento piora',{en:-18,behav:6,folP:3,fan:'vi o '+S.me.name.split(' ')[0]+' na balada ontem 👀'}],
  ['Passar rápido','Um pouco de cada',{en:-6,behav:1,folP:1}],
  ['Ficar em casa','Foco total, mas alguns amigos se chateiam',{behav:-3,en:5,folP:-.5}]]})},
 {c:()=>true,f:()=>({ti:'Provocação nas redes',q:'Um perfil famoso diz que você "nunca vai passar de jogador mediano".',o:[
  ['Responder à altura','Polêmica e engajamento',{behav:7,folP:5,fan:'treta boa kkkkk 🍿'}],
  ['Responder com humor','Simpatia',{folP:3,behav:-1}],
  ['Ignorar','Mostra maturidade, mas o assunto some sem engajamento',{behav:-2,me:.1}]]})},
 {c:()=>(myRank('pro')||999)<=250,f:()=>{const v=Math.round(40000/Math.pow(myRank('pro'),.6));return{ti:'Exibição paga',q:`Um evento de exibição oferece ${money(v)} para você jogar no fim de semana.`,o:[
  ['Aceitar','+dinheiro, −energia e pequeno risco de lesão',{money:v,en:-15,folP:1,inj:.04}],['Recusar','Descanso garantido, sem o cachê',{en:8}]]}}},
 {c:()=>true,f:()=>({ti:'Clínica para crianças',q:'Um projeto social da sua cidade pede que você dê uma aula para crianças.',o:[
  ['Participar','Imagem melhora',{behav:-6,folP:2,en:-5,post:{a:MEDIA[4][0],h:MEDIA[4][1],t:`💚 ${S.me.name} passou a tarde ensinando tênis para crianças de um projeto social.`,k:'md'}}],
  ['Não tenho tempo','Fica com fama de distante',{behav:2,folP:-.5,en:3}]]})},
 {c:()=>S.me.coach>0,f:()=>({ti:'Conversa com o treinador',q:'Seu treinador reclama da sua falta de disciplina nos treinos.',o:[
  ['Concordar e mudar','Mais foco',{behav:-6,me:.4}],['Discutir com ele','Clima pesado',{behav:8,me:-.3,news:'Clima tenso entre você e o treinador.'}]]})},
 {c:()=>S.me.fol>=15000,f:()=>({ti:'Convite para a TV',q:'Um programa de TV popular quer você como convidado.',o:[
  ['Ir ao programa','+seguidores',{folP:8,en:-5}],['Ir e falar o que pensa','Viraliza, mas gera polêmica',{folP:12,behav:7,post:{a:MEDIA[3][0],h:MEDIA[3][1],t:`📺 ${S.me.name} solta o verbo na TV e vira assunto nas redes.`,k:'md'}}],['Recusar','Foco no tênis, mas perde visibilidade',{me:.15,folP:-1}]]})},
 {c:()=>S.w%52>=46,f:()=>({ti:'Férias de fim de ano',q:'Amigos chamam para uma viagem de luxo na pré-temporada.',o:[
  ['Ir','−dinheiro, +energia, um pouco de fama',{money:-4000,en:25,folP:2,behav:3}],['Pré-temporada pesada','Treino extra',{en:-10,me:.3,behav:-2}]]})},
 {c:()=>rival()!=null,f:()=>{const r=rival();return{ti:'Encontro com o rival',q:`Você encontra ${r.n} no hotel do torneio.`,o:[
  ['Cumprimentar','Respeito',{heat:-10,behav:-2}],['Ignorar','Frieza: a rivalidade esquenta um pouco',{heat:5,me:.1}],['Soltar uma provocação','Clima esquenta',{heat:15,behav:5,folP:2,fan:`climão entre ${S.me.name.split(' ')[0]} e ${r.n.split(' ')[0]} no hotel 😬`}]]}}},
 {c:()=>S.me.behav>=60,f:()=>({ti:'Polêmica fora de quadra',q:'Um vídeo seu discutindo com um fotógrafo começou a circular.',o:[
  ['Pedir desculpas','Contém o estrago',{behav:-6,folP:1}],['Dizer que foi provocado','Divide opiniões',{behav:4,folP:4}],['Não comentar','O assunto continua',{behav:2,folP:2}]]})},
];
function maybeEvent(){
 if(S.modals.length||R()>.22)return;
 const L=EVENTS.filter(e=>e.c());if(!L.length)return;
 const ev=pick(L).f();S.modals.push({k:'Evento',e:'⚡',ti:ev.ti,q:ev.q,o:ev.o.map(([l,t,fx])=>({l,t,fx}))});
}
function eligible(sp){
 const m=S.me,r=myRank('pro')||1e6,j=meAge()<=18?(myRank('jr')||1e6):1e6,q=sp.req;
 let ok=false;if(q.pro&&r<=q.pro)ok=true;if(q.jr&&j<=q.jr)ok=true;if(q.fol&&m.fol>=q.fol&&(!q.pro||r<=q.pro*3))ok=true;
 if(sp.img==='calm'&&(m.behav>55||(m.app??50)<40))ok=false;if(sp.img==='bad'&&m.behav<50)ok=false;return ok;
}
function maybeOffer(){
 const m=S.me,ag=STF().agt||0,bm=1+.15*ag;if(S.modals.length||m.spons.length>=3||R()>.25+.1*ag)return;
 const L=SPONSORS.filter(sp=>!m.spons.some(c=>c.id===sp.id)&&eligible(sp)&&!((S.cool||{})[sp.id]>S.w));if(!L.length)return;
 const sp=L[L.length-1];
 S.modals.push({k:'Proposta de patrocínio',e:sp.e,ti:sp.n,q:`${sp.n} (${sp.t}) quer patrocinar você por 1 ano: ${money(Math.round(sp.pay*bm))}/semana + ${money(Math.round(sp.bon*bm))} por título.${ag?` (Seu empresário já conseguiu +${Math.round(ag*15)}%.)`:''}${sp.img==='calm'?' Eles exigem boa imagem.':sp.img==='bad'?' A marca curte seu estilo ousado.':''}`,o:[{l:'Assinar contrato',t:'Contrato de 52 semanas',fx:{sign:sp.id,mult:bm}},{l:'Negociar (+25%)',t:`Chance ${ag>=2?'alta':ag?'média':'baixa'} de aceitarem; senão podem desistir`,fx:{nego:sp.id}},{l:'Pedir mais bônus por título',t:`Salário 20% menor (${money(Math.round(sp.pay*bm*.8))}/sem), bônus por título em dobro (${money(Math.round(sp.bon*bm*2))})`,fx:{sign:sp.id,mult:bm,pmul:.8,bmul:2}},{l:'Contrato de 2 anos',t:`Salário 10% menor (${money(Math.round(sp.pay*bm*.9))}/sem), garantido por 104 semanas`,fx:{sign:sp.id,mult:bm,pmul:.9,len:104}},{l:'Recusar',t:'A marca procura outro atleta e só volta a falar com você em 6 meses',fx:{cool:sp.id,news:`Você recusou a ${sp.n}.`}}]});
}
function sign(id,mult,o){const sp=SPONSORS.find(x=>x.id===id),m=S.me;if(m.spons.length>=3)return;m.spons.push({id,until:S.w+((o&&o.len)||52),mult:+(mult||1).toFixed(2),pm:(o&&o.pmul)||1,bm:(o&&o.bmul)||1});news(`✍️ Novo patrocinador: ${sp.e} ${sp.n}.`);addPost({a:m.name,h:handleOf(m.name),t:`Feliz demais em fazer parte do time ${sp.n}! ${sp.e}🤝`,k:'me',c:m.c})}
function checkSponsors(){
 const m=S.me;m.spons=m.spons.filter(c=>{const sp=SPONSORS.find(x=>x.id===c.id);
  if(S.w>=c.until){if(eligible(sp)){c.until=S.w+52;c.pm=1;c.bm=1;news(`🔁 ${sp.n} renovou seu contrato.`);return true}news(`📄 Contrato com ${sp.n} encerrado.`);return false}
  if(sp.img==='calm'&&m.behav>70){news(`❌ ${sp.n} rompeu o contrato por causa da sua imagem.`);addPost({a:MEDIA[3][0],h:MEDIA[3][1],t:`💼 ${sp.n} rompe com ${m.name} após polêmicas.`,k:'md'});return false}
  return true});
}

