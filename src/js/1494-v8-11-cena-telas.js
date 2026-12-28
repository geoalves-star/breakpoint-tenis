// ===== v8.11: Cena no tênis, parte 2 (que sala, quem fala e o que aparece em cada janela) =====
// A janela original (S.modals) não muda: aqui só se escolhe como ela é mostrada. A versão sorteada do texto fica em md.kv.
const kcL=()=>({en:1,es:2})[v5Lang()]||0;
// artigo do torneio: "no Rio Open", mas "em Wimbledon"
function kcEv(t,ev){if(!/\{ev\}/.test(t)||!ev)return t;const n=/^(Roland Garros|Wimbledon)/.test(ev),f=/^(Exibição|Copa)/.test(ev),l=kcL();
 if(l===1)return n?t.replace(/\bin \{ev\}/g,'at {ev}'):t.replace(/\bin \{ev\}/g,'at the {ev}').replace(/\b(of|after|from|into|with|With|leave) \{ev\}/g,'$1 the {ev}');
 if(n)return t;if(l===2)return t.replace(/\b([Ee])n \{ev\}/g,f?'$1n la {ev}':'$1n el {ev}').replace(/\bde \{ev\}/g,f?'de la {ev}':'del {ev}').replace(/\bCon \{ev\}/g,f?'Con la {ev}':'Con el {ev}');
 return t.replace(/\bem \{ev\}/g,f?'na {ev}':'no {ev}').replace(/\bde \{ev\}/g,f?'da {ev}':'do {ev}').replace(/\bCom \{ev\}/g,f?'Com a {ev}':'Com o {ev}')}
const kcF=(s,v)=>{const p=String(s||'').split('|');return kcEv(p.length===3?p[kcL()]:String(s||''),v&&v.ev).replace(/\{([^{}\/]*)\/([^{}]*)\}/g,(_,a,b)=>G(a,b)).replace(/\{(\w+)\}/g,(m,k)=>v&&v[k]!=null?v[k]:'')};
const kcM=v=>{const t=money(v);return kcL()===1?t.replace(/(\d)\.(\d{3})/g,'$1,$2').replace(/(\d),(\d{1,2})(?= m)/g,'$1.$2').replace(/ mil\b/,'K').replace(/ mi\b/,'M'):t};
// frase que já existia no jogo: usa a tradução daqui ou a do tradutor da tela
const kcT=s=>{s=String(s??'');if(KCS[s])return kcF(KCS[s]);let r=null;try{r=kcL()?v5Tr(s):null}catch(e){}return r||s};
// sorteio próprio: não gasta os números do sorteio do jogo
const kcVary=(k,L)=>{S.kfr=S.kfr||[];return KIT.vary(S.kfr,k,L,()=>KIT.hash(k+S.w+'|'+S.kfr.length+(S.kfr[0]||''))/4294967296)};
function kcV(md,k,L){md.kv=md.kv||{};S.kfr=S.kfr||[];if(md.kv[k]==null||!L[md.kv[k]])md.kv[k]=Math.max(0,L.indexOf(kcVary(k,L)));return L[md.kv[k]]}
const kcFem=n=>['Bia','Lu','Nina','Duda','Gabi','Lívia','Camila'].includes(String(n).split(' ')[0]);
const kcCo=()=>S.cm.av?{...kcAv(S.cm.av,!!S.cm.f),o:'polo'}:KIT.look(S.cm.n,S.cm.f,'polo',1);
const kcP=(name,o,w)=>KIT.look(name,w==null?CIRC()==='WTA':w,o||'camiseta');
function kcCast(w){const m=S.me;
 if(w==='coach'){const c=myCoach();if(S.cm&&(!c||c.me))return{n:S.cm.n,r:kcF('Treinador|Coach|Entrenador'),w:kcCo()};
  if(c)return{n:c.n,r:c.f?kcF('Sua treinadora|Your coach|Tu entrenadora'):kcF('Seu treinador|Your coach|Tu entrenador'),w:KIT.look(c.n,c.f,'polo',1)};return{n:'Vítor Salles',r:kcF('Seu empresário|Your agent|Tu agente'),w:KIT.look('Vítor Salles',0,'social')}}
 if(w==='rival'){const r=rival();return r?{n:r.n,r:kcF('{Seu/Sua} rival|Your rival|Tu rival'),w:kcP(r.n)}:null}
 if(w==='mae'){const me=kcMe();return{n:kcF('Sua mãe|Your mum|Tu mamá'),r:'',w:{...KIT.look('mae '+m.name,1,'blusa',1),sk:me.sk,hc:KIT.hash(m.name)%2?'#8a8f96':KIT.mix(me.hc,'#8a8f96',.4)}}}
 return{n:w[0],r:kcF(w[1]),w:KIT.look(w[0],w[2],w[3])}}
const kcMt=t=>kcL()===1?String(t).replace(/(\d)\.(\d{3})/g,'$1,$2').replace(/ mil\b/g,'K').replace(/ mi\b/g,'M'):t;
function kcProp(q){const x=/^(.+?) · (US\$ .+?)\/semana por (\d+) anos? \+ (US\$ .+?) por título/.exec(q);if(!x||!kcL())return kcT(q);const v={c:kcT(x[1]),a:kcMt(x[2]),n:x[3],b:kcMt(x[4])};return kcF(x[3]==='1'?'x|{c} · {a} a week for 1 year + {b} per title. The offer stays in your inbox for 4 weeks.|{c} · {a} por semana durante 1 año + {b} por título. La oferta queda 4 semanas en tu buzón.':'x|{c} · {a} a week for {n} years + {b} per title. The offer stays in your inbox for 4 weeks.|{c} · {a} por semana durante {n} años + {b} por título. La oferta queda 4 semanas en tu buzón.',v)}
// notícia que entrou com a escolha, no idioma da tela
function kcNw(t){t=String(t).replace(/<[^>]*>/g,'').replace(/^[^\p{L}\p{N}]+/u,'');if(!kcL())return t;for(const[re,x]of KCNW){const m=re.exec(t);if(m)return kcF(x,{a:kcMt(m[1]||''),b:m[2]||''})}return kcT(t)}
// monta a cena de cada janela; null = janela comum
function kcOf(md){const m=S.me,k=md.k,ti=String(md.ti||''),q0=String(md.q||''),f0=(md.o[0]||{}).fx||{},has=x=>md.o.some(o=>o.fx&&o.fx[x]!=null);
 const O=fn=>md.o.map((x,i)=>{const r=(fn&&fn(x,i))||{};return{l:r.l!=null?r.l:kcT(x.l),sub:r.sub!=null?r.sub:kcT(x.t),tone:r.tone||'',mm:r.mm||'',re:r.re||'',face:r.face}});
 if(k==='Entrevista'||k==='Coletiva de imprensa'){const out=ti.split(' · ')[0],n=BCREP[bcHash(out+S.w)%BCREP.length],st=(ti.match(/pergunta (\d+) de (\d+)/)||[]).slice(1).map(Number);let E=null,v={},ix=0;
  for(const e of KCIV){const x=e[0].exec(q0);if(x){E=e;e[1].forEach((nm,i)=>v[nm]=nm==='cn'?kcT(x[i+1]):x[i+1]);break}ix++}
  return{place:'imprensa',talk:1,pill:kcT(k),n,r:out,q:E?kcF(kcV(md,'iv'+ix,E[2]),v):kcT(q0),speech:1,w:kcP(n,'polo',kcFem(n)),step:st.length?[st[0]-1,st[1]]:null,
   opts:O((x,i)=>{const T=KCTL[x.l],t=E&&E[3][i]?kcF(kcV(md,'iv'+ix+'a'+i,E[3][i]),v):kcT(String(x.t||'').replace(/^"|"$/g,''));const c=(x.fx||{}).money;return{l:t,tone:T?[x.l,T[1],T[2]][kcL()]:kcT(x.l),mm:T?T[0]:'neutro',sub:c<0?kcF('Multa de {v}|{v} fine|Multa de {v}',{v:kcM(-c)}):''}})}}
 const E=KCEV[ti];
 if(E&&(k==='Evento'||k==='Vida pessoal'||k==='Carreira'||k==='Fim de temporada')){let v={},c=null;
  if(E.w==='rival'){c=kcCast('rival');if(!c)return null;v.op=c.n}
  else if(E.w==='par'){const r=REL(),n=f0.relP||r.p;if(!n)return null;const y=Math.max(1,Math.floor((S.w-r.since)/52));v={par:n.split(' ')[0],anos:kcF(y>1?`${y} anos|${y} years|${y} años`:'1 ano|a year|un año')};c={n:v.par,r:'',w:kcP(n,'blusa',S.me.g!=='f')}}
  else c=kcCast(E.wf&&CIRC()==='WTA'?E.wf:E.w);
  if(ti==='Hora de virar profissional?'){const r=myRank('jr');v.idade=meAge();v.rj=r?kcF(`, #${r} do ranking juvenil| and #${r} in the junior rankings|, #${r} del ranking juvenil`):''}
  const x=E.w==='mae'?{arv:1}:{};
  return{place:E.p,x:{...x,bebe:E.bebe,anel:E.anel,video:E.video,sf:surfOf(S.w%52),placa:E.pl?kcF(E.pl):''},pill:kcF(E.h),...c,q:kcF(kcV(md,ti,E.q),{...v,v:kcM(Math.abs(f0.money||0))}),speech:!E.nar,ev:1,s:E.s,
   opts:O((o,i)=>{const fx=o.fx||{},e=E.o[fx.leg?4:i];if(!e)return null;const w={...v,v:kcM(Math.abs(fx.money||0)),lenda:fx.leg||''},re=Array.isArray(e[2])?e[2]:e[2]?[e[2]]:[];let sub=kcF(e[1],w);if(fx.money<0&&!/US\$/.test(sub))sub+=kcF(' · custa {v}| · costs {v}| · cuesta {v}',{v:kcM(-fx.money)});return{l:kcF(e[0],w),sub,mm:E.s?(i?'neutro':'ok'):i===0?'feliz':i===1?'ok':'neutro',re:re.length?[ti+'r'+i,re,w]:''}})}}
 const D=(place,c,o)=>({place,...c,...o});
 if(k==='Proposta de patrocínio'||k==='Ação de patrocínio'){const ac=k==='Ação de patrocínio',nm=ti.replace(/ (quer você|chama você para .*)$/,''),n=['Camila Prado','Otávio Reis','Lívia Souto','Marcos Leal'][KIT.hash(nm)%4],c={n,r:nm,w:kcP(n,'social',kcFem(n))},x={nm,col:['#7b2d5b','#0f5c7a','#a34a12','#273042','#8a6a10'][KIT.hash(nm)%5]};
  if(!ac)return D('marca',c,{x,tail:310,pill:kcT(k),t:kcL()&&/ quer você$/.test(ti)?kcF('{n} quer você|{n} wants you|{n} te quiere',{n:nm}):ti,q:kcProp(q0),opts:O(),quiet:1});
  const a=(ti.match(/chama você para (.*)$/)||[])[1],z=q0.match(/\((\d+)ª de (\d+)/)||[];
  return D('marca',c,{x,tail:310,pill:kcT(k),speech:1,q:kcF(kcV(md,'acao',KCX.acao),{k:kcF(KCACT[a]||a),n:z[1],t:z[2]}),opts:O((o,i)=>({sub:i?kcF('A gravação segue sem você|They go ahead without you|Siguen sin ti'):kcF('Cachê de {v}|A fee of {v}|Caché de {v}',{v:kcM(o.fx.money||0)}),mm:i?'neutro':'feliz',re:[i?'acaoN':'acaoS',KCRP[i?'acaoN':'acaoS']]}))})}
 const DR={n:'Dra. Helena Rocha',r:kcF('Médica do circuito|Tour doctor|Médica del circuito'),w:kcP('Dra. Helena Rocha','jaleco',1)},pt=(m.injR&&m.injury>0&&m.injR.k)||m.painK;
 if(k==='Lesão grave'){const wk=n=>kcF(`${n} semanas fora|${n} weeks out|${n} semanas fuera`),I=m.injury,ph=(m.physio||0)>=2;
  return D('medico',DR,{x:{part:pt},tail:310,pill:kcT(k),speech:1,q:kcF(kcV(md,'lesao',KCX.lesao),{n:I}),opts:O(o=>{const j=(o.fx||{}).injX;return{sub:j==='surg'?wk(Math.round(I*1.3))+kcF('. O corpo volta inteiro|. The body comes back whole|. El cuerpo vuelve entero'):j==='fast'?wk(Math.max(2,Math.round(I*.45)))+kcF('. Risco de lesão em dobro por 6 meses|. Double injury risk for 6 months|. Doble riesgo de lesión por 6 meses'):wk(Math.max(3,Math.round(I*(ph?.68:.8))))+kcF('. Custa {v}|. Costs {v}|. Cuesta {v}',{v:kcM(injPhysCost())}),mm:'ok',re:['lesaor',KCRP.lesao]}})})}
 if(k==='Atendimento médico')return D('medico',DR,{x:{part:pt},tail:310,pill:kcT(k),speech:1,t:kcT(ti),q:kcF(kcV(md,'dor',KCX.dor)),opts:O((o,i)=>({mm:i?'ok':'preoc'})),quiet:1});
 if(ti==='O corpo está pedindo'){const a=meAge(),r=retireAge(),l3=a>=r&&canExtend();return D('medico',DR,{x:{part:'joelho'},tail:310,pill:kcT(k),speech:!l3,q:l3?q0:kcF(kcV(md,'corpo',KCX.corpo),{a,r}),opts:O((o,i)=>({sub:o.fx.farewell?kcT('Uma última temporada, anunciada para a torcida'):null,mm:i?'neutro':'feliz',re:o.fx.farewell?['adeus',KCRP.adeus]:''}))})}
 if(k==='Contrato'&&has('cRenew')){const c=kcCast('coach'),ok=(f0.cRenew||1)<1.2,sal=(myCoach()||{}).sal||0;return D('escritorio',c,{pill:kcT(k),speech:1,q:kcF(kcV(md,ok?'contratoOk':'contratoMal',KCX[ok?'contratoOk':'contratoMal'])),opts:O(o=>o.fx.cRenew?{l:kcF('Renovar por 1 ano|Renew for 1 year|Renovar por 1 año'),sub:kcF('Salário: {a} → {b} por semana|Salary: {a} → {b} a week|Sueldo: {a} → {b} por semana',{a:kcM(sal),b:kcM(Math.round(sal*o.fx.cRenew))}),mm:'feliz',re:['cSim',KCRP.cSim]}:{mm:'neutro',re:['cNao',KCRP.cNao]})})}
 if(has('v5g')){const c=kcCast('coach'),P=(S.goals||[]).map(g=>({g,pr:goalProg(g)})),ok=P.filter(x=>x.pr.ok).length,g=P.find(x=>x.g.k==='rank'),key=ok>=2?'meioOk':g&&!g.pr.ok&&g.pr.p<.6?'meioLonge':'meio';
  return D('quadra',c,{x:{sf:surfOf(S.w%52)},pill:kcT(k),speech:1,q:kcF(kcV(md,key,KCX[key])),html:P.map(x=>`<div class="k-gl"><span>${KIT.esc(kcT(x.g.t))}</span><b class="${x.pr.ok?'up':''}">${x.pr.ok?'✓ ':''}${KIT.esc(kcT(x.pr.txt))}</b></div>`).join(''),
   opts:O(o=>{const z=o.fx.v5g;return z==='focus'?{l:kcF('Bloco de treino focado|Focused training block|Bloque de entrenamiento'),sub:kcF('8 semanas de treino forte. Custa {v}|8 weeks of hard training. Costs {v}|8 semanas de entrenamiento fuerte. Cuesta {v}',{v:kcM(o.fx.cost)}),mm:'feliz',re:['focus',KCRP.focus]}:z==='lower'?{sub:kcT('Alvo mais realista'),mm:'neutro',re:['lower',KCRP.lower]}:{sub:kcT('Seguir como está'),mm:'ok',re:['keep',KCRP.keep]}})})}
 if(k==='Conselho de Jogadores'&&(has('cnRun')||has('cnCamp'))){const run=has('cnRun'),c={n:'Ingrid Solheim',r:kcF('Secretária do Conselho|Council secretary|Secretaria del Consejo'),w:kcP('Ingrid Solheim','social',1)},key=run?'conselho':'campanha';
  return D('conselho',c,{pill:kcT(k),speech:1,q:kcF(kcV(md,key,KCX[key]),{m:run?((S.cn||{}).mem?kcF('Seu mandato termina agora: quer tentar a reeleição?|Your term ends now: will you run again?|Tu mandato termina ahora: ¿quieres la reelección?'):kcF('Quer se candidatar?|Do you want to run?|¿Quieres presentarte?')):''}),opts:O((o,i)=>({mm:i<3?'ok':'neutro',re:run&&o.fx.cnRun?['vota',KCRP.vota]:''}))})}
 const SUP={n:'Hugo Ferraz',r:kcF('Supervisor do torneio|Tournament supervisor|Supervisor del torneo'),w:kcP('Hugo Ferraz','polo',0)};
 if(ti==='Lucky loser!')return D('vestiario',SUP,{pill:'Lucky loser',speech:1,q:kcF(kcV(md,'lucky',KCX.lucky),{ev:(q0.match(/desistiu do (.+) e você/)||[])[1]||kcF('torneio|the tournament|torneo')}),opts:O(()=>({mm:'feliz'})),quiet:1});
 if(has('bcWd')){const c=(q0.match(/multa de (US\$ ?[\d.,]+(?: mil| mi)?)/)||[])[1],ok=/motivo médico/.test(q0);return D('escritorio',SUP,{pill:kcT(k),speech:1,t:ti.replace(/^Desistir do (.*)\?$/,(_,e)=>kcF(`Desistir do ${e}?|Withdraw from ${e}?|¿Retirarte de ${e}?`)),q:kcF(ok?KCX.wdOk[0]:KCX.wd[0]),opts:O((o,i)=>i?{sub:ok?kcT('Sem multa: motivo médico'):c?kcF('Multa de {v}|{v} fine|Multa de {v}',{v:kcMt(c)}):'',mm:'preoc'}:{mm:'ok'}),quiet:1})}
 if(has('bcIcl')){const n='Greta Falk';return D('escritorio',{n,r:kcF('Diretora do clube|Club director|Directora del club'),w:kcP(n,'social',1)},{pill:kcT(k),t:ti,q:q0,opts:O((o,i)=>({mm:i?'neutro':'feliz'})),quiet:1})}
 // modo treinador: quem decide é o técnico
 if(S.cm){const co={me:kcCo(),mc:[KCG,'#ffffff']},id=has('cmPup')?f0.cmPup:has('bcTal')?f0.bcTal[0]:has('bcScIn')?f0.bcScIn:null,p=id!=null?IDX.get(id):null;
  const pf=o=>{const x=(o.fx||{}).cmNew,z=x!=null?IDX.get(x):null;return z?KIT.bust(kcP(z.n),'#2f6ea5','#fff','ok','k-pt'):null};
  if(p)return D('quadra',{n:p.n,r:kcF('{Candidato/Candidata}|Prospect|{Candidato/Candidata}'),w:kcP(p.n)},{...co,x:{sf:surfOf(S.w%52)},pill:kcT(k),t:kcT(ti),q:kcT(q0),opts:O((o,i)=>({mm:i?'neutro':'ok'})),quiet:1});
  if(k==='Treinador'&&has('cmT'))return D('quadra',{n:m.name,r:kcF('{Seu/Sua} atleta|Your athlete|Tu atleta'),w:kcMe(),wc:kcC()},{...co,x:{sf:surfOf(S.w%52)},pill:kcT(k),speech:1,q:kcF('Minha família está preocupada com os resultados e com o meu físico. Eu também. O que a gente muda?|My family is worried about the results and my fitness. So am I. What do we change?|Mi familia está preocupada por los resultados y por mi físico. Yo también. ¿Qué cambiamos?'),opts:O((o,i)=>({l:i?kcF('Dar uma semana de folga|Give a week off|Dar una semana libre'):kcF('Prometer mudanças|Promise changes|Prometer cambios'),sub:i?kcF('Sem treino e sem raquete por alguns dias|No practice and no racket for a few days|Sin entrenamiento ni raqueta por unos días'):kcF('Mostrar um plano novo ainda hoje|Show a new plan today|Mostrar un plan nuevo hoy mismo'),mm:i?'neutro':'ok'})),quiet:1});
  if(has('cmNew'))return D('escritorio',{},{...co,pill:kcT(k),t:kcT(ti),q:kcT(q0),opts:O(o=>({face:pf(o)})),quiet:1});
  if(has('bcCap'))return D('conselho',{n:'Renato Vidal',r:kcF('Da federação|From the federation|De la federación'),w:kcP('Renato Vidal','polo',0)},{...co,x:{placa:kcF('SELEÇÃO|TEAM|SELECCIÓN')},pill:kcT(k),t:kcT(ti),q:kcT(q0),html:md.html||'',opts:O((o,i)=>({mm:i?'neutro':'feliz'})),quiet:1})}
 return null}
const kcQ=t=>'“'+String(t).replace(/^["“]|["”]$/g,'')+'”';
const kcDk=()=>{try{return KIT.ink(((THEMES[V5VK]||{}).v||{}).bg||'#ffffff')==='#fff'?' k-dk':''}catch(e){return''}};
const kcBox=h=>`<div class="modal"><div class="box k-box v5noi18n${kcDk()}"><i class="bcart" hidden></i>${h}</div></div>`;
function kcView(md){const d=kcOf(md);if(!d)return null;const me=d.me||kcMe(),[a,b]=d.mc||kcC(),o={...(d.x||{}),w:d.w,wc:d.wc,wm:d.speech?'fala':'neutro',mm:'neutro',me:d.me,mc:d.mc};if(!d.wc)delete o.wc;
 const body=KIT.answers(d.opts.map((x,i)=>({on:`kcAns(${i})`,face:x.face||KIT.bust(me,a,b,x.mm||'neutro','k-pt'),tone:x.tone,t:d.talk?kcQ(x.l):x.l,sub:x.sub})),d.talk?kcF('O que você responde?|What do you say?|¿Qué respondes?'):kcF('O que você faz?|What do you do?|¿Qué haces?'));
 return kcBox(KIT.decision({...d,o,body}))}
function kcReact(md){const r=md.kr;return kcBox(KIT.decision({...r.d,o:r.o,said:r.said,q:r.q,speech:!!r.q,body:KIT.results(r.L)+`<div class="k-ft"><button class="full big" onclick="answer(0)">${kcF('Continuar|Continue|Continuar')}</button></div>`}))}
{const _mv=modalView;modalView=function(){try{const md=S.modals[0];if(md){if(md.kr)return kcReact(md);const v=kcView(md);if(v)return v}}catch(e){console.error(e)}return _mv.apply(this,arguments)}}
// o que mudou, em linhas: "+3% seguidores · −18 energia" vira [Seguidores, +3%], [Energia, −18]
function kcFxRows(fx){const t=fxText(fx||{});return t?t.split(' · ').map(x=>{const y=x.replace('⚡ ','').trim();if(KCFX[y])return[kcF(KCFX[y]),'',0];const m=/^([+−-]\s?(?:US\$\s?)?[\d.,]+%?(?:\s(?:mil|mi)\b)?)\s*(.*)$/.exec(y);if(!m)return[kcT(y).replace(/^./,c=>c.toUpperCase()),'',0];const l=m[2]||'dinheiro',neg=/^[−-]/.test(m[1]);return[KCFX[l]?kcF(KCFX[l]):kcT(l),kcMt(m[1]).replace(/^-/,'−'),l==='carga física'?!neg:neg]}):[]}
// toque numa resposta da Cena: responde e mostra a reação. Respostas automáticas continuam usando answer() direto, sem parar na reação
function kcAns(i){const md=S.modals[0];if(!md||md.kr)return;let d=null,L=[];const o=md.o[i],fx=(o||{}).fx||{};if(!o)return;try{d=kcOf(md);L=kcFxRows(fx)}catch(e){console.error(e)}
 // o post publicado repete a frase que apareceu na tela
 try{if(d&&d.talk&&!kcL()&&fx.post&&/"[^"]+"/.test(fx.post.t||''))fx.post.t=fx.post.t.replace(/"[^"]+"/,()=>`"${d.opts[i].l}"`)}catch(e){}
 const n0=S.news[0],me0=S.me;answer(i);
 try{if(!d||S.ended||S.me!==me0||fx.retNow)return;const x=d.opts[i];
  if(d.quiet)return;const at=n0?S.news.indexOf(n0):S.news.length;S.news.slice(0,at<0?2:at).filter(n=>!/^↪️/.test(n.t)).slice(0,2).forEach(n=>{if(!/Pré-temporada concluída/.test(n.t))L.push([kcNw(n.t),'',0])});
  if(fx.bcSpAct)L.push([kcF('Satisfação da marca|Brand satisfaction|Satisfacción de la marca'),fx.ok?'+8':'−14',!fx.ok]);
  const mm=x.mm||'neutro',re=d.talk?['re'+mm,KCRE[mm]||KCRE.neutro]:x.re;S.kfr=S.kfr||[];const q=re?kcF(kcVary(re[0],re[1]),re[2]):'';if(!q&&!L.length)return;
  const bad=mm==='bravo'||(fx.behav>=4&&!/festa|praia|tv|casa/.test(d.place))||fx.cEnd||fx.rel==='solteiro',calm=d.s||mm==='neutro'||(d.ev&&i&&md.o.length===2);TOAST=null;
  S.modals.unshift({k:'Reação',ti:'',q:'',kr:{d:{place:d.place,pill:d.pill,n:q?d.n:'',r:q?d.r:'',t:q?'':kcF('O que mudou|What changed|Qué cambió'),tail:d.tail},o:{...(d.x||{}),w:d.w,...(d.wc?{wc:d.wc}:{}),wm:bad?'preoc':calm?'neutro':'feliz',mm},said:d.talk?kcQ(x.l):x.l,q,L},o:[{l:'Continuar',t:'',fx:{}}]});save();render()}catch(e){console.error(e)}}
