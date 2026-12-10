// =============== MODO QUADRA: partida jogada pelo usuário ===============
let IM=null,IMT=null;
function mkEngine(A,B,bo5){const fa=gauss()*A.v*V5CAL.v,fb=gauss()*B.v*V5CAL.v,b0=v5B0(A);const mk=x=>({surf:A.surf,pts:0,sp:0,spw:0,f1:0,f1w:0,s2:0,s2w:0,ace:0,df:0,bpo:0,bpw:0,win:0,ue:0,f1r:clamp(.58+(x.sv-60)*.002,.5,.72),ac:clamp(v5Ac(x)+(x.sv-60)*.003,.01,.25),dfr:clamp(.065-(x.me-60)*.0008,.02,.11)});
 return{fiA:A.fi,fiB:B.fi,pA:clamp(b0+V5CAL.k*((A.sv+fa)-(B.rt+fb)),.33,.88),pB:clamp(b0+V5CAL.k*((B.sv+fb)-(A.rt+fa)),.33,.88),mt:.003*(A.me-B.me),need:bo5?3:2,sets:[],sa:0,sb:0,ga:0,gb:0,a:0,b:0,tb:false,tbi:0,tbFirst:null,srvA:R()<.5,done:false,TL:[],SA:mk(A),SB:mk(B)}}
const eSrv=E=>E.tb?((((E.tbi+1)>>1)%2===0)?E.tbFirst:!E.tbFirst):E.srvA;
function eEndSet(E,tb){E.ga>E.gb?E.sa++:E.sb++;E.sets.push([E.ga,E.gb,tb]);E.ga=0;E.gb=0;if(E.sa>=E.need||E.sb>=E.need)E.done=true}
function ePoint(E,mod){mod=mod||{};const sA=eSrv(E);let p=E.tb?(sA?E.pA+E.mt:E.pB-E.mt):(sA?E.pA:E.pB);const mo=clamp(E.run||0,-4,4)*.004;const ft=fatOf(E,true)-fatOf(E,false);p=clamp(p+(mod.dp||0)+(sA?mo:-mo)+(sA?-ft:ft),.3,.93);
 const sv=sA?E.SA:E.SB,rv=sA?E.SB:E.SA,f1r=clamp(sv.f1r+(mod.df1||0),.4,.86),ac=clamp(sv.ac*(mod.acm||1),.005,.3);let w,ev=null,first=false;sv.sp++;const p1=Math.min(.95,p+.1);
 if(mod.fw!=null){first=true;sv.f1++;w=mod.fw;if(w)sv.f1w++;ev=mod.fev||null}
 else if(R()<f1r){first=true;sv.f1++;if(R()<ac){w=true;sv.ace++;ev='ace'}else w=R()<(p1-ac)/(1-ac);if(w)sv.f1w++}
 else{sv.s2++;if(R()<sv.dfr){w=false;sv.df++;ev='df'}else{const p2=clamp((p-f1r*p1)/((1-f1r)*(1-sv.dfr)),.12,.88);w=R()<p2}if(w)sv.s2w++}
 if(w)sv.spw++;if(!ev){const W=w?sv:rv,Lz=w?rv:sv,wr=mod.wue?.45:.33;if(R()<wr){W.win++;ev='win'}else if(R()<(mod.wue?.6:.5)){Lz.ue++;ev='ue'}else ev='forced'}
 (w?sv:rv).pts++;const aw=sA?w:!w;let tev=ev;E.run=aw?((E.run||0)>0?E.run+1:1):((E.run||0)<0?E.run-1:-1);
 if(E.tb){aw?E.a++:E.b++;E.tbi++;const tg=E.tb10?10:7;const end=(E.a>=tg||E.b>=tg)&&Math.abs(E.a-E.b)>=2;let pa=E.a,pb=E.b;
  if(end){E.a>E.b?E.ga++:E.gb++;const tbm=Math.min(E.a,E.b);E.srvA=!E.tbFirst;E.a=0;E.b=0;E.tb=false;eEndSet(E,tbm);tev=E.done?'match':'set';pa=0;pb=0}
  E.TL.push({s:E.sets.slice(),g:[E.ga,E.gb],p:[pa,pb],tb:end?0:1,srv:eSrv(E),ev:tev,aw})}
 else{const rP=sA?E.b:E.a,sP=sA?E.a:E.b,bp=rP>=3&&rP>sP;if(bp)rv.bpo++;aw?E.a++:E.b++;const gA=E.a>=4&&(E.a-E.b>=2||!!(bcFmt()&&bcFmt().na)),gB=E.b>=4&&(E.b-E.a>=2||!!(bcFmt()&&bcFmt().na));
  if(bp&&!w){rv.bpw++;tev='brk'}
  if(gA||gB){gA?E.ga++:E.gb++;E.a=0;E.b=0;E.srvA=!E.srvA;if(E.ga===(bcFmt()?bcFmt().tb:6)&&E.gb===(bcFmt()?bcFmt().tb:6)){E.tb=true;E.tbi=0;E.tbFirst=E.srvA;E.tb10=typeof v5Tb10==='function'&&v5Tb10(1)&&E.sets.length===2*E.need-2}else if((E.ga>=(bcFmt()?bcFmt().sg:6)||E.gb>=(bcFmt()?bcFmt().sg:6))&&Math.abs(E.ga-E.gb)>=2){eEndSet(E,null);tev=E.done?'match':'set'}else if(tev!=='brk'&&tev!=='ace')tev='game'}
  E.TL.push({s:E.sets.slice(),g:[E.ga,E.gb],p:[E.a,E.b],srv:eSrv(E),ev:tev,aw})}
 return{w,aw,ev:tev,raw:ev,sA,first}}
function eResult(E){const tp=E.SA.pts+E.SB.pts,gm=E.sets.reduce((s,x)=>s+x[0]+x[1],0);return{win:E.sa>E.sb&&!E.ret,ret:E.ret,sets:E.sets,st:{a:E.SA,b:E.SB,dur:Math.round(tp*.5+gm*.7)},tl:E.TL,inter:true}}
function eKey(E){const sA=eSrv(E),a=E.a,b=E.b;if(E.tb)return'TIEBREAK';const rP=sA?b:a,sP=sA?a:b;
 const wouldSet=me=>{const g1=me?E.ga+1:E.gb+1,g2=me?E.gb:E.ga;return(g1>=6&&g1-g2>=2)||(g1===7)};const wouldMatch=me=>wouldSet(me)&&((me?E.sa:E.sb)+1>=E.need);
 const gp=me=>me?(a>=3&&a>b):(b>=3&&b>a);
 if(gp(true)&&wouldMatch(true))return'MATCH POINT A FAVOR';if(gp(false)&&wouldMatch(false))return'MATCH POINT CONTRA';
 if(gp(true)&&wouldSet(true))return'SET POINT A FAVOR';if(gp(false)&&wouldSet(false))return'SET POINT CONTRA';
 if(rP>=3&&rP>sP)return sA?'BREAK POINT CONTRA':'BREAK POINT A FAVOR';if(a===b&&a>=3)return'IGUAIS';return null}
const SRVO=[['T','Saque forte no T','Mais aces, mas erra mais o 1º saque'],['fh','Aberto no forehand','Abre a quadra pelo lado do forehand'],['bh','Aberto no backhand','Abre a quadra pelo lado do backhand'],['corpo','No corpo','Seguro, tira o tempo da devolução'],['seg','Saque seguro','Quase sempre entra, mas sem pressão']];
const RETO=[['agr','Devolução agressiva','Ataca o saque: ótima contra saques fracos'],['fundo','Profunda no meio','Coloca a bola em jogo com profundidade'],['bloq','Bloquear o saque','Só devolve: boa contra sacadores fortes']];
const RALO=[['base','Trocar do fundo','Paciência: vale mais com bom físico'],['para','Atacar na paralela','Mais winners e mais erros'],['rede','Subir à rede','Forte com bom voleio e na grama'],['curta','Curtinha','Surpreende defensores, melhor no saibro'],['lob','Lob','Bom quando o adversário vem à rede']];
const SETTAC=[['eq','Manter o plano','Sem mudanças',0,0],['agr','Partir para cima','Saque e golpes mais agressivos: mais pontos rápidos, mais riscos',.022,.012],['def','Jogar mais seguro','Menos erros, mas menos pressão no saque',-.008,-.02],['dev','Pressionar a devolução','Arrisca mais nos games dele, descuida um pouco do seu',-.01,-.025]];
function imMod(k){const I=IM,sA=eSrv(I.E);if(sA){if(k==='T')return{acm:1.8,df1:-.05,dp:.02};if(k==='fh'||k==='bh')return{dp:k===I.weak?.05:-.01};if(k==='corpo')return{df1:.04,dp:.01};if(k==='seg')return{df1:.12,acm:.5,dp:-.03}}
 if(k==='agr')return{dp:I.strong?.02:-.045};if(k==='fundo')return{dp:-.02};if(k==='bloq')return{dp:I.strong?-.04:.01};return{}}
function rallyMod(k){const I=IM,a=S.me.attrs,sf=I.ev.surf,def=I.prof==='def',atk=I.prof==='atk';
 if(k==='base')return{dp:(a.fi-62)*.0009+(def?-.01:.005)};
 if(k==='para')return{dp:(a.fh+a.bh-124)*.0007-.004+(def?.01:0),wue:1};
 if(k==='rede')return{dp:(a.vo-60)*.0013+(sf==='grass'?.018:sf==='clay'?-.018:0)+(I.net>=3?-.015:0),wue:1};
 if(k==='curta')return{dp:(sf==='clay'?.02:-.012)+(def?.02:-.01)+(I.lastR==='curta'?-.03:0)};
 if(k==='lob')return{dp:(atk?.02:-.025)+(I.lastR==='rede'?0:0)};return{}}
function imBest(){const I=IM;return eSrv(I.E)?I.weak:(I.strong?'bloq':'agr')}
function rallyBest(){const I=IM,a=S.me.attrs,sf=I.ev.surf;let best='base',bv=-9;for(const[k]of RALO){const v=rallyMod(k).dp;if(v>bv){bv=v;best=k}}return best}
function enterCourt(){const T=S.tour;if(!T||T.over||S.modals.length||LIVE||IM)return;const ev=curEv(),t=TIERS[ev.tier],opp=oppOf();if(opp==null){playMatch();return}
 const stage=T.q?`Quali R${T.q.step+1}`:roundName(T.br.length);CUR_EV=ev;const A=eff('me',ev.surf,S.me.tac,opp),B=eff(opp,ev.surf);const p=IDX.get(opp);
 const E=mkEngine(A,B,!T.q&&bo5Of(t));E.pA0=E.pA;E.pB0=E.pB;
 IM={E,opp,ev,stage,smap:[],weak:(()=>{const A=aiAttrs(p);return A&&A.fh<A.bh?'fh':'bh'})(),strong:p.b>=2,prof:p.b>=2?'atk':p.b<=-1?'def':'all',mode:S.me.pmode||'key',last:null,feed:[],seen:{fh:[0,0],bh:[0,0]},learned:false,ball:null,pend:null,chal:null,ch:{set:0,n:3},med:0,omed:0,brk:false,stac:'eq',net:0,lastR:null,home:ev.iso===COUNTRIES[S.me.c][0],crowd:0};
 if((STF().ana||0)>=1){IM.learned=true;IM.feed.unshift(`📊 Seu analista avisou: ${G('ele','ela')} sofre mais no ${IM.weak==='fh'?'forehand':'backhand'}.`)}
 {const cl=climateOf(ev,S.w);if(cl!=='indoor'&&R()<(ev.surf==='hard'?.08:.14)){IM.rainAt=ri(25,110);IM.roof=bcRoofOf(ev,stage,IM.opp)}}
 {const oc=COUNTRIES[p.c][0];if(!IM.home&&ev.iso===oc){IM.hostile=1;E.pB+=.008;E.pB0+=.008}}
 if(R()<.5){IM.toss='win'}else{E.srvA=R()<.75?false:true;IM.feed.unshift(`🪙 ${G('O adversário','A adversária')} ganhou o sorteio e escolheu ${E.srvA?'receber':'sacar'}.`)}
 IM.feed.unshift(narrStart());if(IM.hostile)IM.feed.unshift(`📣 ${G('O adversário','A adversária')} joga em casa: a torcida está contra você.`);sJingle();if(!IM.toss)imAuto();render();window.scrollTo(0,0)}
function narrStart(){const I=IM,p=IDX.get(I.opp);return `🎙️ ${pick(['Boa tarde a todos','Tudo pronto','Bem-vindos'])}! ${I.stage} em ${I.ev.name}. ${I.home?'Estádio lotado e a torcida está com você.':pick(['Clima de decisão nas arquibancadas.','Público dividido na quadra.','Começa a partida!'])} ${G('O adversário','A adversária')} é ${G(I.prof==='atk'?'um sacador agressivo':I.prof==='def'?'um defensor de fundo de quadra':'um jogador completo',I.prof==='atk'?'uma sacadora agressiva':I.prof==='def'?'uma defensora de fundo de quadra':'uma jogadora completa')}.`}
function setChk(I){const n=I.E.sets.length;if(I.ch.set!==n){I.ch={set:n,n:3}}}
function imAuto(){const I=IM;if(!I)return;if(I.mode==='key'){let g=0;while(!I.E.done&&!eKey(I.E)&&g++<2000){const r=aiPoint();if(r.ev==='brk'||r.ev==='set')I.feed.unshift(imTxt(r,true));if(r.ev==='set'&&!I.E.done){setBreak();break}if(rainChk()||crampChk())break}}if(I.E.done)imFinish()}
function aiPoint(){const I=IM;const r=ePoint(I.E,{});if(!I.omed&&!I.E.done&&R()<.004&&I.E.sets.length>=1){I.omed=1;I.E.run=0;I.feed.unshift(`🩺 ${IDX.get(I.opp).n.split(' ').slice(-1)[0]} pede atendimento médico. Jogo parado por alguns minutos.`)}return r}
function rainChk(){const I=IM;if(!I||!I.rainAt||I.rained||I.E.TL.length<I.rainAt||I.E.done)return false;I.rained=1;
 if(I.roof){I.feed.unshift('🌧️ Começou a chover! O teto é fechado e o jogo segue em condições de quadra coberta.');I.covered=1;return false}
 I.rainP=true;I.E.run=0;if(R()<.35){I.rainNext=1;S.me.energy=clamp(S.me.energy+18,0,100);S.me.load=clamp((S.me.load||0)-4,0,100);I.feed.unshift('🌧️ TEMPORAL! Partida suspensa: vocês voltam amanhã, do mesmo placar.')}else{S.me.energy=clamp(S.me.energy+6,0,100);I.feed.unshift('🌧️ CHUVA! Jogo interrompido. Os jogadores vão para o vestiário.')}return true}
function rainGo(){const I=IM;if(!I)return;I.rainP=false;I.feed.unshift(`${I.rainNext?'🌅 Dia seguinte: partida retomada do mesmo placar':'☀️ A chuva parou. Jogo retomado'}${S.me.attrs.me>=65?': você volta concentrado.':'.'}`);if(S.me.attrs.me>=65)I.E.run=2;if(I.mode==='key')imAuto();if(IM)render()}
function setBreak(){const I=IM;I.brk=true;setChk(I);const E=I.E,ls=E.sets[E.sets.length-1],won=ls[0]>ls[1];I.feed.unshift(`🪑 Intervalo de set (${ls[0]}-${ls[1]}). ${won?'Você saiu na frente!':'Hora de mudar alguma coisa?'}`)}
function setTac(k){const I=IM;if(!I)return;const o=SETTAC.find(x=>x[0]===k);I.stac=k;I.E.pA=I.E.pA0+o[3];I.E.pB=I.E.pB0-o[4];I.brk=false;if(k!=='eq')I.feed.unshift(`📋 Nova tática para o próximo set: ${o[1]}.`);if(I.mode==='key')imAuto();if(IM)render()}
function tacBest(){const I=IM,E=I.E,my=E.sa,op=E.sb,c=myCoach();if(my<op)return I.prof==='atk'?'dev':'agr';if(my>op)return 'eq';return I.prof==='def'?'agr':'eq'}
function narr(r){const I=IM,key=r.key||'',me=S.me.name.split(' ')[0],op=IDX.get(I.opp).n.split(' ').slice(-1)[0];
 if(r.ev==='match')return r.aw?`🎙️ ${pick(['É DELE! É DELA!','ACABOU!','VITÓRIA!'])} ${me} fecha o jogo! ${I.home?'O estádio inteiro de pé!':'Que atuação!'}`.replace('É DELE! É DELA!',G('É DELE!','É DELA!')):`🎙️ Fim de jogo. ${op} vence. ${pick(['Não foi dessa vez.','Faltou pouco.','Dia difícil para você.'])}`;
 if(/MATCH POINT|SET POINT|BREAK POINT/.test(key))return r.aw?`🎙️ ${pick(['QUE PONTO!','Sangue frio!','Na hora certa!'])} ${me} ${/CONTRA/.test(key)?'salva o '+key.replace(' CONTRA','').toLowerCase():'converte o '+key.replace(' A FAVOR','').toLowerCase()}! ${I.home?'📣 A torcida explode!':'📣 Aplausos na arquibancada.'}`:`🎙️ ${/CONTRA/.test(key)?op+' aproveita a chance!':'Desperdiçou!'} ${I.home?'Silêncio no estádio.':pick(['O público lamenta.','Uh!'])}`;
 if(Math.abs(I.E.run||0)>=4)return (I.E.run>0)?`🔥 ${me} embalou: ${I.E.run} pontos seguidos!`:`🥶 ${op} venceu ${-I.E.run} pontos seguidos. Você precisa reagir.`;return null}
function imTxt(r,auto){const me=S.me.name.split(' ')[0],op=IDX.get(IM.opp).n.split(' ').slice(-1)[0],W=r.aw?me:op,Lz=r.aw?op:me,rl=r.rl;
 const win=rl==='tw'?`TWEENER! ${r.aw?me:op} faz o impossível e a torcida enlouquece`:rl==='inv'?`Forehand invertido vencedor de ${W}`:rl==='dv'?`Drop volley perfeito de ${W}`:rl==='rede'?`Voleio vencedor de ${W}`:rl==='curta'?(r.aw?`Curtinha perfeita de ${me}!`:`${op} chega na curtinha e define`):rl==='lob'?(r.aw?`Lob perfeito de ${me} por cima!`:`${op} pega o lob e mata no smash`):rl==='para'?`Paralela vencedora de ${W}`:pick([`Winner de forehand de ${W}`,`Backhand na paralela de ${W}`,`Passada perfeita de ${W}`]);
 const ue=rl==='rede'&&!r.aw?`${op} passa você na rede`:rl==='para'&&!r.aw?`Sua paralela sai por pouco`:pick([`Erro de ${Lz} na rede`,`Bola longa de ${Lz}`,`${Lz} erra o forehand`]);
 const t={ace:`🎯 ACE de ${r.sA?me:op}!`,df:`😬 Dupla falta de ${r.sA?me:op}`,brk:`💥 QUEBRA de ${W}!`,set:`✅ SET para ${W}`,match:`🏁 FIM DE JOGO: vitória de ${W}`,game:`Game de ${W}`,win,ue,forced:rl==='base'?`${W} vence o rali longo no físico`:`Ponto de ${W} depois de um rali longo`}[r.ev]||`Ponto de ${W}`;return(auto?'⏩ ':'')+t}
function imChoose(k){const I=IM;if(!I||I.E.done||I.anim||I.chal||I.brk||I.toss||I.sig)return;const sA=eSrv(I.E);I.pend={k,sA};render()}
function imRally(rk){const I=IM;if(!I||!I.pend||I.anim)return;{const c=myCoach();if(c&&c.q>=3){cTrust(I.pend.k===(I.pend.sA?I.weak:(I.strong?'bloq':'agr'))?.25:-.3);cTrust(rk===rallyBest()?.2:-.2)}}const k=I.pend.k,sA=I.pend.sA,m1=k==='sbx'?specMod('sbx'):imMod(k),m2=['tw','inv','dv'].includes(rk)?specMod(rk):rallyMod(rk),mod={...m1,dp:(m1.dp||0)+(m2.dp||0),wue:m2.wue};I.pend=null;
 if(rk==='rede')I.net++;I.lastR=rk;setChk(I);const key=eKey(I.E);const snap=structuredClone(I.E);const r=ePoint(I.E,mod);r.rl=rk;r.key=key;
 if(sA)(I.smap=I.smap||[]).push([k,r.aw?1:0,r.raw==='ace'?1:0]);
 if(sA&&(k==='fh'||k==='bh')){I.seen[k][0]++;if(r.aw)I.seen[k][1]++;if(!I.learned&&I.seen.fh[0]+I.seen.bh[0]>=5){I.learned=true;I.feed.unshift(`🔎 Você percebeu: ${G('ele','ela')} sofre mais no ${I.weak==='fh'?'forehand':'backhand'}.`)}}
 I.last={txt:imTxt(r),aw:r.aw,ev:r.ev};I.feed.unshift(I.last.txt);if((key&&/POINT/.test(key))||['brk','set','match'].includes(r.ev)){(I.reps=I.reps||[]).push({key:key||({brk:'QUEBRA',set:'SET',match:'MATCH POINT'}[r.ev]),sc:scoreTxt(I.E),txt:I.last.txt,sd:ri(1,1e6),r:{raw:r.raw,rl:rk,sA:r.sA,aw:r.aw,ev:r.ev}})}umpireChk(r);coachSig(r);const nr=narr(r);if(nr)I.feed.unshift(nr);if(nr)speak(nr.replace('🎙️',''));else if(r.raw==='ace'&&r.aw)speak('Ace!');{const nk=eKey(I.E);if(nk&&/POINT/.test(nk)&&!I.E.done)setTimeout(()=>speak(nk.replace(' A FAVOR',' a favor').replace(' CONTRA',' contra').toLowerCase()),400)}I.ball=r;I.anim=true;sRally(r,Math.min(1.3,.35+(r.raw==='ace'||r.raw==='df'?1:3)*.22));
 if(!r.aw&&r.raw!=='df'&&!I.E.done&&v5Lines()==='mark'&&R()<.12)I.chal={snap,mod,sA,txt:pick(['A bola pareceu sair!','Bola na linha? Você não concorda com a marcação.','Você reclama: achou que foi fora.'])};
 else if(r.aw&&['win','ace'].includes(r.raw)&&!I.E.done&&v5Lines()==='mark'&&R()<.08){const op=IDX.get(I.opp).n.split(' ').slice(-1)[0];if(R()<.25){I.E=snap;const r2=ePoint(I.E,{fw:!sA,fev:'win'});I.feed.unshift(`🦅 ${op} pede o desafio... e acerta! A bola saiu. Ponto revertido.`);I.last={txt:'🦅 Desafio do adversário: ponto revertido',aw:false,ev:r2.ev};I.ball={...r2,rl:rk}}else I.feed.unshift(`🦅 ${op} desafia, mas a bola pegou na linha. Ponto mantido.`)}
 render();clearTimeout(IMT);IMT=setTimeout(()=>{if(!IM)return;IM.anim=false;if(IM.chal||IM.sig){render();return}if(IM.E.done){imFinish();return}if(r.ev==='set'||I.E.sets.length>snap.sets.length){setBreak();render();return}if(rainChk()||crampChk()){render();return}if(IM.mode==='key')imAuto();if(IM)render()},1400)}
function imChallenge(go){const I=IM;if(!I||!I.chal)return;const c=I.chal;I.chal=null;
 if(go&&I.ch.n>0){if(R()<.32){I.E=c.snap;const r=ePoint(I.E,{fw:c.sA,fev:'win'});I.feed.unshift('🦅 DESAFIO CORRETO! A bola foi fora. O ponto é seu.');I.last={txt:'🦅 Desafio correto: ponto seu!',aw:true,ev:r.ev};if(I.E.done){imFinish();return}}else{I.ch.n--;I.feed.unshift(`🦅 Desafio perdido: a bola pegou na linha. Restam ${I.ch.n} neste set.`)}}
 if(I.E.done){imFinish();return}if(I.E.sets.length>c.snap.sets.length){setBreak();render();return}if(I.mode==='key')imAuto();if(IM)render()}
function imMedical(){const I=IM;if(!I||I.med)return;I.med=1;const m=S.me,tired=m.energy<55||(m.load||0)>60;I.E.run=0;
 if(tired){I.E.pA+=.015;I.E.pA0+=.015;I.E.pB-=.008;I.E.pB0-=.008;I.feed.unshift('🩺 Atendimento médico: o fisioterapeuta trata as pernas e você volta mais inteiro.')}
 else{m.app=clamp((m.app??50)-.8,0,100);I.feed.unshift('🩺 Atendimento médico sem estar machucado: quebrou o ritmo do adversário, mas a torcida vaiou.')}render()}
function imSimKey(){const I=IM;if(!I)return;if(I.brk)return;let g=0;do{const r=aiPoint();if(['brk','set','match'].includes(r.ev))I.feed.unshift(imTxt(r,true));if(r.ev==='set'&&!I.E.done){setBreak();break}}while(!I.E.done&&!eKey(I.E)&&g++<2000);if(I.E.done)imFinish();else render()}
function imSimAll(){const I=IM;if(!I)return;I.brk=false;I.chal=null;I.rainP=false;I.toss=null;I.sig=null;while(!I.E.done)ePoint(I.E,{});imFinish()}
function imFinish(){const I=IM;if(!I)return;clearTimeout(IMT);const res=eResult(I.E);res.reps=I.reps||[];res.smap=I.smap||[];res.rained=I.rained&&!I.covered?1:0;res.rainNext=I.rainNext||0;REPI=null;if(res.ret)res.retTxt='Abandono por cãibra';if(res.win){sCrowd(2.5);setTimeout(sJingle,600)}else sGroan();IM=null;playMatch(res);render()}
function courtSVG(){const I=IM,sf=I.ev.surf,col={hard:['#2f6bc4','#1f4f99'],clay:['#d2693a','#b4552b'],grass:['#4f9e4a','#3d8539']}[sf]||['#2f6bc4','#1f4f99'];const r=I.ball,anim=I.anim&&r;
 const cl=climateOf(I.ev,S.w),night=bcNight(I.ev,I.stage,cl,I.opp);
 let ball='',mine='',opp='',marks='';const sA=r?r.sA:eSrv(I.E);
 if(anim){const pts=[];const n=r.raw==='ace'||r.raw==='df'?1:r.rl==='curta'?2:r.rl==='rede'?2:r.rl==='base'?ri(4,6):ri(2,4);let x=sA?62:58,y=sA?176:24;pts.push([x,y]);
  for(let i=0;i<n;i++){const toOpp=y>100;y=toOpp?ri(22,60):ri(140,178);x=ri(22,98);if(i===n-1&&r.rl==='curta')y=toOpp?ri(62,80):ri(120,138);if(i===n-1&&r.rl==='lob'&&r.aw)y=ri(16,30);pts.push([x,y])}
  if(r.raw==='ue'){pts.push([ri(4,116),y>100?4:196])}
  const d=pts.map((p,i)=>(i?'L':'M')+p[0]+' '+p[1]).join(' ');const dur=Math.min(1.3,.35+n*.22);
  marks=pts.slice(1).map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="1.6" fill="#fff" opacity="0"><animate attributeName="opacity" values="0;.9;0" dur="${dur}s" begin="${(dur*(i+1)/pts.length).toFixed(2)}s" fill="freeze"/></circle>`).join('');
  ball=`<path d="${d}" fill="none" stroke="#e8ff3d" stroke-width=".8" stroke-dasharray="3 2" opacity=".55"/><circle r="2.6" fill="#e8ff3d" stroke="#9ab51f" stroke-width=".6"><animateMotion dur="${dur}s" fill="freeze" path="${d}"/></circle>`;
  const myEnd=r.rl==='rede'?[pts[pts.length-1][0],118]:[clamp(pts[pts.length-1][0],24,96),r.rl==='base'?186:180];const opEnd=[clamp(pts[Math.max(0,pts.length-2)][0],24,96),r.rl==='curta'?70:18];
  mine=`<circle r="5" fill="#ffd400" stroke="#0b1430" stroke-width="1.5"><animateMotion dur="${dur}s" fill="freeze" path="M${sA?62:58} 182 L${myEnd[0]} ${myEnd[1]}"/></circle>`;
  opp=`<circle r="5" fill="#e8312f" stroke="#fff" stroke-width="1.5"><animateMotion dur="${dur}s" fill="freeze" path="M${sA?58:62} 18 L${opEnd[0]} ${opEnd[1]}"/></circle>`}
 else{mine=`<circle cx="${sA?62:58}" cy="182" r="5" fill="#ffd400" stroke="#0b1430" stroke-width="1.5"/>`;opp=`<circle cx="${sA?58:62}" cy="18" r="5" fill="#e8312f" stroke="#fff" stroke-width="1.5"/>`}
 const crowd=Array.from({length:22},(_,i)=>`<circle cx="${3+i*5.5}" cy="${i%2?3:6}" r="1.6" fill="hsl(${(i*47)%360},45%,60%)" opacity=".7">${anim&&r.aw&&/POINT/.test(r.key||'')?`<animate attributeName="cy" values="${i%2?3:6};${i%2?0:2};${i%2?3:6}" dur=".35s" repeatCount="4" begin="${(i%5)*.05}s"/>`:''}</circle>`).join('');
 return `<svg viewBox="0 0 120 200" class="court"><rect width="120" height="200" fill="${col[1]}"/>${crowd}<rect x="12" y="10" width="96" height="180" fill="${col[0]}" stroke="#fff" stroke-width="1.6"/>
 <line x1="22" y1="10" x2="22" y2="190" stroke="#fff" stroke-width="1"/><line x1="98" y1="10" x2="98" y2="190" stroke="#fff" stroke-width="1"/><line x1="22" y1="55" x2="98" y2="55" stroke="#fff" stroke-width="1"/><line x1="22" y1="145" x2="98" y2="145" stroke="#fff" stroke-width="1"/><line x1="60" y1="55" x2="60" y2="145" stroke="#fff" stroke-width="1"/>
 <line x1="6" y1="100" x2="114" y2="100" stroke="#e6e6e6" stroke-width="2.4"/><line x1="6" y1="100" x2="114" y2="100" stroke="#0005" stroke-width="1" stroke-dasharray="2 2"/>
 ${marks}${mine}${opp}${ball}<text x="60" y="198" text-anchor="middle" font-size="6" fill="#fff" font-weight="700">VOCÊ</text>
 ${I.rainP?`<rect width="120" height="200" fill="#0a1a33" opacity=".45"/>${Array.from({length:60},(_,i)=>`<line x1="${(i*13)%120}" y1="${(i*29)%200}" x2="${(i*13)%120-3}" y2="${(i*29)%200+9}" stroke="#cfe9ff" stroke-width="1.2" opacity=".9"><animate attributeName="y1" values="-10;210" dur="${(.6+(i%5)*.1).toFixed(1)}s" repeatCount="indefinite"/><animate attributeName="y2" values="-1;219" dur="${(.6+(i%5)*.1).toFixed(1)}s" repeatCount="indefinite"/></line>`).join('')}`:''}${cl==='indoor'||I.covered?'<rect width="120" height="200" fill="#000" opacity=".08"/>':''}${night?'<rect width="120" height="200" fill="#001" opacity=".22"/><circle cx="6" cy="14" r="3" fill="#fff8" /><circle cx="114" cy="14" r="3" fill="#fff8"/>':''}</svg>`}
