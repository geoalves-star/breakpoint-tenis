// =============== seleção: Copa Davis / BJK Cup e Laver Cup ===============
const TEAMN=()=>CIRC()==='WTA'?'BJK Cup':'Copa Davis';
let SPW=()=>CIRC()==='WTA'?{q:14,f:46,lv:-1}:{q:4,f:47,lv:37};
let DVAI=false; // true enquanto a IA joga as Finais sem você: o seu atleta não entra na escalação
function teamOf(ci){const L=ORD.pro.filter(id=>IDX.get(id).c===ci).slice(0,6);if(!DVAI&&S.me.c===ci&&!S.ended&&myRank('pro')){L.push('me');L.sort((a,b)=>(RK.pro[a]||999)-(RK.pro[b]||999))}return L.slice(0,4)}
const tRat=id=>id==='me'?ovr():IDX.get(id).r;
function teamStr(ci){const t=teamOf(ci);return t.length<3?0:t.slice(0,3).reduce((s,id)=>s+tRat(id),0)/3}
function matchUp(a,b,log,host){if(a==='me'||b==='me'){const opp=a==='me'?b:a;CUR_EV={iso:host,name:TEAMN(),city:'',surf:'hard'};const res=simMatch(eff('me','hard','equil',opp),eff(opp,'hard'),CIRC()==='ATP'&&false);res.win?S.me.st.w++:S.me.st.l++;S.me.energy=clamp(S.me.energy-6,0,100);S.me.load=clamp((S.me.load||0)+4,0,100);
  const p=IDX.get(opp);S.hist.unshift({w:S.w,e:TEAMN(),tier:'TEAM',rd:'Seleção',o:opp,or:RK.pro[opp]||null,rv:opp===S.rival?1:0,on:p.n,oc:p.c,s:scoreStr(res.sets),win:res.win,tac:'equil'});
  if(log)log.push(`${res.win?'✅':'❌'} Você vs ${flag(p.c)} ${p.n}: ${scoreStr(res.sets)}`);return a==='me'?res.win:!res.win}
 CUR_EV={iso:host,name:'',city:'',surf:'hard'};const _w=R()<aiP(a,b,false,'hard');if(log){const pa=IDX.get(a),pb=IDX.get(b);log.push(`🎾 ${flag(pa.c)} ${esc(pa.n)} ${_w?'venceu':'perdeu para'} ${flag(pb.c)} ${esc(pb.n)}`)}return _w}
function tie(ca,cb,log){const A=teamOf(ca),B=teamOf(cb);for(const T of[A,B]){const i=T.indexOf('me');if(i>1){T.splice(i,1);T.splice(1,0,'me')}}if(A.length<3)return false;if(B.length<3)return true;let wa=0;
 if(matchUp(A[0],B[0],log,COUNTRIES[ca][0]))wa++;if(matchUp(A[1],B[1],log,COUNTRIES[ca][0]))wa++;
 const _dm=X=>X.includes('me')&&S.dv&&S.dv.dbl&&S.dv.y===year(),_pr=X=>_dm(X)?['me',X.find((q,i)=>i>=1&&q!=='me')||X[2]]:[X[1],X[2]];const dr=X=>{const P=_pr(X);return(tRat(P[0])*(P[0]==='me'?1.04:1)+tRat(P[1]))/2};const da=dr(A),db=dr(B);const _dw=R()<1/(1+Math.pow(10,-(da-db)/12));if(_dw)wa++;if(_dm(A)||_dm(B)){S.me.energy=clamp(S.me.energy-4,0,100)}if(log){const dn=X=>_pr(X).map(q=>q==='me'?'você':esc(IDX.get(q).n.split(' ').slice(-1)[0])).join(' / ');log.push(`👥 Duplas: ${flag(ca)} ${dn(A)} ${_dw?'venceram':'perderam para'} ${flag(cb)} ${dn(B)}`);log.push(`<b>Placar do confronto: ${COUNTRIES[ca][1]} ${wa} x ${3-wa} ${COUNTRIES[cb][1]}</b>`)}
 if(wa===1||wa===2){}return wa>=2}
const teamCountries=()=>COUNTRIES.map((_,i)=>i).filter(i=>teamOf(i).length>=3);
function canPlayTeam(){const m=S.me;return !S.ended&&isPro()&&m.boyc!==year()&&(m.susp||0)<=S.w&&m.injury<=0&&meAge()>=17&&(myRank('pro')||9999)<=500&&teamOf(m.c).includes('me')}
function specialToday(){const wk=S.w%52,sp=SPW(),y=year();S.dv=S.dv&&S.dv.y===y?S.dv:{y,q:null,done:{}};if(S.dv.done[wk])return null;
 if(wk===sp.q&&canPlayTeam())return'q';if(wk===sp.f&&S.dv.q&&canPlayTeam())return'f';
 if(wk===sp.lv&&!S.ended&&S.me.injury<=0){const eu=c=>EUR.includes(COUNTRIES[c][0]);const mine=eu(S.me.c);const team=ORD.pro.filter(id=>eu(IDX.get(id).c)===mine).slice(0,7);team.push('me');team.sort((a,b)=>(RK.pro[a]||999)-(RK.pro[b]||999));if(team.slice(0,6).includes('me')&&myRank('pro'))return'lv'}
 return null}
function playSpecial(kind,accept){const m=S.me,wk=S.w%52;S.dv.done[wk]=1;
 if(!accept){m.app=clamp((m.app??50)-3,0,100);news(kind==='lv'?'Você recusou o convite da Laver Cup.':`Você recusou a convocação para a ${TEAMN()}. Parte da torcida não gostou.`);save();render();return}
 const log=[];let html='',title='';
 if(kind==='q'){const others=teamCountries().filter(c=>c!==m.c);const opp=pick(others);title=`${TEAMN()} · Qualificatória`;
  const w=tie(m.c,opp,log);S.dv.q=w;html=`<p><b>${flag(m.c)} ${COUNTRIES[m.c][1]} x ${flag(opp)} ${COUNTRIES[opp][1]}</b></p>${log.map(x=>`<div class="small">${x}</div>`).join('')}<p class="${w?'win':'loss'}" style="font-weight:700">${w?'Vitória! Classificados para as Finais.':'Derrota. Eliminados nesta temporada.'}</p>`;
  if(w){m.app=clamp((m.app??50)+3,0,100);m.fol=Math.round(m.fol*1.03);m.money+=50000}}
 if(kind==='f'){const teams=[m.c,...teamCountries().filter(c=>c!==m.c).sort((a,b)=>teamStr(b)-teamStr(a)).slice(0,7)];let br=shuffle(teams.slice());title=`${TEAMN()} · Finais`;const rn=['Quartas','Semifinal','Final'];let r=0,alive=true;
  while(br.length>1){const nx=[];for(let i=0;i<br.length;i+=2){const a=br[i],b=br[i+1],mine=a===m.c||b===m.c;const L=[];const wA=tie(a,b,mine?L:null);const w=wA?a:b;nx.push(w);if(mine){log.push(`<b>${rn[r]}: ${flag(a)} ${COUNTRIES[a][1]} x ${flag(b)} ${COUNTRIES[b][1]}</b> — ${w===m.c?'✅ vitória':'❌ derrota'}`);L.forEach(x=>log.push(x));if(w===m.c){m.app=clamp((m.app??50)+2,0,100);m.money+=100000}else alive=false}}br=nx;r++}
  const champ=br[0];recTeam(TEAMN(),COUNTRIES[champ][1],champ,champ===m.c);if(champ===m.c){m.st.titles.push({y:year(),n:TEAMN(),tier:'TEAM'});hl(`🇺🇳 Campeão da ${TEAMN()} com ${COUNTRIES[m.c][1]}`);m.app=clamp((m.app??50)+12,0,100);m.fol=Math.round(m.fol*1.15);m.money+=1000000;news(`🏆 ${COUNTRIES[m.c][1]} conquista a ${TEAMN()} com ${m.name}!`);addPost({a:MEDIA[0][0],h:MEDIA[0][1],t:`🏆 ${flag(m.c)} ${COUNTRIES[m.c][1]} é ${G('campeão','campeã')} da ${TEAMN()}! ${m.name} decisivo.`,k:'md'})}
  else news(`🏆 ${flag(champ)} ${COUNTRIES[champ][1]} venceu a ${TEAMN()}.`);
  html=log.map(x=>`<div class="small">${x}</div>`).join('')+`<p style="font-weight:700" class="${champ===m.c?'win':''}">${champ===m.c?'🏆 CAMPEÕES!':`Campeão: ${flag(champ)} ${COUNTRIES[champ][1]}`}</p>`}
 if(kind==='lv'){const eu=c=>EUR.includes(COUNTRIES[c][0]),mine=eu(m.c);const opp=ORD.pro.filter(id=>eu(IDX.get(id).c)!==mine).slice(0,6);const own=ORD.pro.filter(id=>eu(IDX.get(id).c)===mine).slice(0,5);title='Laver Cup';
  let pa=0,pb=0;for(let i=0;i<2;i++){const w=matchUp('me',opp[i],log,'GB');w?pa+=i+1:pb+=i+1}
  for(let i=0;i<10;i++){const a=own[i%own.length],b=opp[(i+2)%opp.length];const pts=1+Math.floor(i/3);R()<aiP(a,b,false,'hard')?pa+=pts:pb+=pts}
  const w=pa>pb;recTeam('Laver Cup',w===mine?'Time Europa':'Time Mundo',w===mine?COUNTRIES.findIndex(c=>c[0]==='GB'):COUNTRIES.findIndex(c=>c[0]==='US'),w);m.money+=w?500000:250000;m.app=clamp((m.app??50)+2,0,100);m.fol=Math.round(m.fol*1.04);
  html=`<p><b>Time ${mine?'Europa':'Mundo'}</b> ${pa} x ${pb} <b>Time ${mine?'Mundo':'Europa'}</b></p>${log.map(x=>`<div class="small">${x}</div>`).join('')}<p class="${w?'win':'loss'}" style="font-weight:700">${w?'Seu time venceu a Laver Cup!':'Seu time perdeu.'}</p>`;if(w)news('🏆 Você venceu a Laver Cup com seu time!')}
 S.busy=S.w;S.busyName=title;S.busyMsg=`Você jogou a ${title} nesta semana.`;
 S.modals.push({k:title,e:kind==='lv'?'🌍':'🇺🇳',ti:title,q:'',html,o:[{l:'Continuar',t:'',fx:{}}]});save();render()}
function captainOf(ci){S.capt=S.capt||{};if(!S.capt[ci]){const c=(S.coaches||[]).find(x=>x.c===ci&&x.q>=3);S.capt[ci]=c?c.n:genName(ci,CIRC()==='WTA')}return S.capt[ci]}
function lineupHtml(ci){const T=teamOf(ci);const i=T.indexOf('me');if(i>1){T.splice(i,1);T.splice(1,0,'me')}const role=['Simples 1','Simples 2','Duplas','Reserva'];return `<div class="xs mut" style="margin:4px 0">Capitão: ${esc(captainOf(ci))}</div>`+T.map((id,j)=>`<div class="small">${role[j]||'Reserva'}: ${id==='me'?'<b class="win">'+esc(S.me.name)+' (você)</b>':esc(IDX.get(id).n)} ${RK.pro[id]?'#'+RK.pro[id]:''}</div>`).join('')}
function specialCard(){const k=specialToday();if(!k||S.tour||S.busy===S.w)return'';const m=S.me;
 const txt={q:[`🇺🇳 Convocação: ${TEAMN()}`,`${COUNTRIES[m.c][1]} conta com você na qualificatória. Não vale pontos de ranking, mas vale muito para a torcida.`],f:[`🇺🇳 Finais da ${TEAMN()}`,`${COUNTRIES[m.c][1]} está nas Finais com 8 seleções. Campeão leva US$ 1 mi e o carinho do país inteiro.`],lv:['🌍 Convite: Laver Cup',`Você foi ${G('convidado','convidada')} para o Time ${EUR.includes(COUNTRIES[m.c][0])?'Europa':'Mundo'}. Exibição de luxo, com bom cachê.`]}[k];
 return `<div class="card" style="border-color:var(--gold)"><div class="mk" style="color:var(--gold)">${txt[0]}</div><p class="small" style="margin:6px 0 6px">${txt[1]}</p>${k!=='lv'?lineupHtml(m.c)+dvDblToggle():''}<div class="g2" style="margin-top:10px"><button onclick="playSpecial('${k}',true)">Jogar</button><button class="sec" onclick="playSpecial('${k}',false)">Recusar</button></div></div>`}
// Finais por seleções sem a sua participação: sempre há um campeão no histórico, e nenhum jogo conta para você
function aiTeamWeek(){if(S.w%52!==SPW().f||chEntry(TEAMN(),{tier:'TEAM',surf:'hard',city:'',iso:'UN'}).w.some(x=>x[0]===year()))return;
 DVAI=true;try{const teams=teamCountries().sort((a,b)=>teamStr(b)-teamStr(a)).slice(0,8);let br=shuffle(teams);while(br.length>1){const nx=[];for(let i=0;i<br.length;i+=2)nx.push(tie(br[i],br[i+1],null)?br[i]:br[i+1]);br=nx}
  if(br[0]!=null){recTeam(TEAMN(),COUNTRIES[br[0]][1],br[0],false);news(`🏆 ${flag(br[0])} ${COUNTRIES[br[0]][1]} venceu a ${TEAMN()}.`)}}finally{DVAI=false}}

