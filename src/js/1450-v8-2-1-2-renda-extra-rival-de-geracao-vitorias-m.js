// ===== v8.2 (1/2): renda extra, rival de geração, vitórias marcantes, gráfico de ranking, novas conquistas =====
const L3=(pt,en,es)=>{const l=v5Lang();return l==='en'?en:l==='es'?(es||en):pt};

// ---------------------------------------------------------------- dinheiro: quanto tempo o caixa aguenta
const bcCashW=()=>{try{return fedSupport()+sponPay()+brandInc()-weekCost()}catch(e){return 0}};
function bcRunway(){const m=S.me,d=bcCashW();if(m.money<0)return 0;if(d>=0)return 99;return Math.floor(m.money/-d)}
const bcTight=()=>{const m=S.me;if(!m||bcV2()||S.ended)return false;return m.money<0||m.money<2500||bcRunway()<=6};

// aulas e clínicas no clube: a semana vira trabalho (sem treino), o corpo descansa um pouco
function bcTeachPay(){const m=S.me,a=meAge(),r=myRank('pro');const base=a<16?350:a<18?700:1100;
 return Math.round((base+Math.min(1800,Math.sqrt(m.fol||0)*6)+(r&&r<300?500:0))/10)*10}
const bcCanWeek=()=>!S.tour&&!S.modals.length&&S.busy!==S.w&&!S.ended;
function bcTeach(){if(!bcCanWeek())return;const m=S.me,v=bcTeachPay(),kid=meAge()<16;m.money+=v;try{bcLedAdd(L3('Aulas e clínicas','Coaching and clinics','Clases y clínicas'),v)}catch(e){}
 m.energy=clamp(m.energy+14,0,100);m.load=clamp((m.load||0)-8,0,100);m.st.teach=(m.st.teach||0)+1;
 news(kid?L3(`🧑‍🏫 Semana ajudando no clube (rebatedor e monitor das turmas): +${money(v)}.`,`🧑‍🏫 A week helping at the club (hitting partner and class assistant): +${money(v)}.`,`🧑‍🏫 Semana ayudando en el club (sparring y monitor): +${money(v)}.`)
  :L3(`🧑‍🏫 Semana dando aulas e clínicas no clube: +${money(v)}. Sem treino, mas o corpo descansou.`,`🧑‍🏫 A week coaching lessons and clinics at the club: +${money(v)}. No training, but your body rested.`,`🧑‍🏫 Semana dando clases y clínicas en el club: +${money(v)}. Sin entrenar, pero el cuerpo descansó.`));
 TOAST=`🧑‍🏫 +${money(v)}`;endWeek();save();render();window.scrollTo(0,0)}

// interclubes: ligas reais por clubes (clubes inventados). Paga por rodada e não vale ranking.
const BCICL=[{k:'ger',e:'🇩🇪',n:['Bundesliga de tênis (Alemanha)','German tennis Bundesliga','Bundesliga de tenis (Alemania)'],w0:25,w1:30,clubs:['TK Rheintal','TC Weißenburg','TV Nordufer','TC Blau-Grün Isar']},
 {k:'fra',e:'🇫🇷',n:['Interclubes da França (Pro A)','French Interclubs (Pro A)','Interclubes de Francia (Pro A)'],w0:40,w1:45,clubs:['TC Lyon Ouest','AS Garonne Tennis','Racing Club du Lac','TC Val de Loire']},
 {k:'ita',e:'🇮🇹',n:['Série A1 da Itália','Italian Serie A1','Serie A1 de Italia'],w0:41,w1:47,clubs:['CT Lombardia','TC Riviera','Circolo Valle Verde','CT Adriatico']}];
const bcIclNm=lg=>L3(...lg.n);
const bcIclFee=r=>clamp(Math.round(40000/Math.pow(r,.6)/50)*50,500,7000);
function bcIclOffer(){const m=S.me,r=myRank('pro');if(!r||r<25||r>900||bcV2()||meAge()<17)return;const wk=S.w%52;S.icl=S.icl||{};
 for(const lg of BCICL){if(wk!==lg.w0-2||S.icl[lg.k+year()])continue;S.icl[lg.k+year()]=1;if(R()>(r<=150?.85:r<=400?.65:.45))continue;
  const club=pick(lg.clubs),fee=bcIclFee(r),ws=[];for(let w=lg.w0;w<=lg.w1;w+=(lg.w1-lg.w0>5?2:1))ws.push(S.w-wk+w);const n=ws.length;
  S.modals.push({k:L3('Proposta','Offer','Oferta'),e:'🏟️',ti:L3(`${club} quer você nos interclubes`,`${club} wants you for interclubs`,`${club} te quiere en los interclubes`),
   q:L3(`${lg.e} ${bcIclNm(lg)}: ${money(fee)} por rodada (mais bônus se vencer), em ${n} fins de semana entre as semanas ${lg.w0+1} e ${lg.w1+1}. Não vale ranking, e você escolhe quais rodadas jogar.`,`${lg.e} ${bcIclNm(lg)}: ${money(fee)} per round (plus a win bonus), on ${n} weekends between weeks ${lg.w0+1} and ${lg.w1+1}. It doesn't count for ranking, and you choose which rounds to play.`,`${lg.e} ${bcIclNm(lg)}: ${money(fee)} por jornada (más bonus si ganas), en ${n} fines de semana entre las semanas ${lg.w0+1} y ${lg.w1+1}. No da puntos de ranking y eliges qué jornadas jugar.`),
   o:[{l:L3('Assinar com o clube','Sign with the club','Firmar con el club'),t:L3(`Até ${money(Math.round(fee*1.25)*n)} na temporada`,`Up to ${money(Math.round(fee*1.25)*n)} this season`,`Hasta ${money(Math.round(fee*1.25)*n)} en la temporada`),fx:{bcIcl:{lg:lg.k,club,fee,ws,pl:[]}}},
      {l:L3('Recusar','Decline','Rechazar'),t:L3('Foco total no circuito','Full focus on the tour','Foco total en el circuito'),fx:{}}]})}}
{const _ax=applyFx;applyFx=function(fx){try{if(fx&&fx.bcIcl){S.iclC=Object.assign({y:year()},fx.bcIcl);news(L3(`🏟️ Contrato de interclubes assinado com o ${fx.bcIcl.club}.`,`🏟️ Interclubs contract signed with ${fx.bcIcl.club}.`,`🏟️ Contrato de interclubes firmado con el ${fx.bcIcl.club}.`))}}catch(e){console.error(e)}return _ax.apply(this,arguments)}}
const bcIclNow=()=>{const c=S.iclC;return c&&c.y===year()&&c.ws.includes(S.w)&&!c.pl.includes(S.w)?c:null};
function bcIclPlay(){const c=bcIclNow();if(!c||!bcCanWeek())return;const m=S.me,o=ovr(),oppR=o+gauss()*3+1,p=1/(1+Math.pow(10,-(o-oppR)/8)),win=R()<p*(m.energy/100*.4+.6);
 const v=Math.round(c.fee*(win?1.25:1));c.pl.push(S.w);m.money+=v;try{bcLedAdd(L3('Interclubes','Interclubs','Interclubes'),v)}catch(e){}m.energy=clamp(m.energy-12,0,100);m.load=clamp((m.load||0)+6,0,100);m.st.icl=(m.st.icl||0)+1;
 m.conf=clamp((m.conf??50)+(win?2:-1),10,95);
 news(win?L3(`🏟️ Interclubes: vitória pelo ${c.club}! +${money(v)} com o bônus.`,`🏟️ Interclubs: a win for ${c.club}! +${money(v)} with the bonus.`,`🏟️ Interclubes: ¡victoria para el ${c.club}! +${money(v)} con el bonus.`):L3(`🏟️ Interclubes: derrota pelo ${c.club}, mas o cachê de ${money(v)} entrou.`,`🏟️ Interclubs: a loss for ${c.club}, but the ${money(v)} fee came in.`,`🏟️ Interclubes: derrota con el ${c.club}, pero cobraste ${money(v)}.`));
 TOAST=`🏟️ +${money(v)}`;endWeek();save();render();window.scrollTo(0,0)}

// bolsa da federação: uma vez por ano, para quem está subindo
function bcFedElig(){const m=S.me,r=myRank('pro'),j=meAge()<=18?myRank('jr'):null;if(bcV2()||meAge()>22)return false;return (r&&r<=400)||(j&&j<=60)}
function bcFedAsk(){const m=S.me;if(!bcFedElig())return;S.fedB=S.fedB||{};if(S.fedB.y===year())return;S.fedB.y=year();const r=myRank('pro'),j=meAge()<=18?myRank('jr'):null;
 const ch=clamp(.3+(j&&j<=20?.25:j&&j<=40?.12:0)+(r&&r<=150?.3:r&&r<=300?.15:0)+((m.fed??50)-50)/150+((m.app??50)-50)/250,.1,.9);
 if(R()<ch){const v=r?clamp(Math.round((26000-r*45)/500)*500,6000,20000):clamp(Math.round((19000-j*180)/500)*500,6000,18000),h=Math.round(v/2);
  m.money+=h;S.fedB.p2={w:S.w+26,v:v-h};try{bcLedAdd(L3('Bolsa da federação','Federation grant','Beca de la federación'),h)}catch(e){}m.fed=clamp((m.fed??50)+3,0,100);m.st.fedB=(m.st.fedB||0)+1;
  news(L3(`🏛️ Bolsa aprovada! A federação libera ${money(v)}: metade agora e metade daqui a 6 meses.`,`🏛️ Grant approved! The federation releases ${money(v)}: half now, half in 6 months.`,`🏛️ ¡Beca aprobada! La federación libera ${money(v)}: la mitad ahora y la otra en 6 meses.`));TOAST=`🏛️ +${money(h)}`}
 else{news(L3('🏛️ A federação negou a bolsa este ano. Resultados e boa relação com a federação aumentam a chance no ano que vem.','🏛️ The federation turned down the grant this year. Results and a good relationship with the federation raise your chances next year.','🏛️ La federación negó la beca este año. Resultados y buena relación con la federación suben la chance el año que viene.'));TOAST=L3('🏛️ Bolsa negada este ano','🏛️ Grant denied this year','🏛️ Beca negada este año')}
 save();render()}
// vaquinha online: uma vez na carreira
const bcVaqOk=()=>{const m=S.me;return !bcV2()&&!m.vaq&&(m.fol||0)>=1500&&m.money<3000};
function bcVaq(){const m=S.me;if(!bcVaqOk())return;const v=clamp(Math.round((m.fol||0)*(.25+R()*.35)/10)*10,600,25000);m.vaq=S.w+1;m.money+=v;m.app=clamp((m.app??50)+2,0,100);
 try{bcLedAdd(L3('Vaquinha online','Online fundraiser','Colecta online'),v)}catch(e){}
 news(L3(`💛 Vaquinha online: fãs e amigos juntaram ${money(v)} para a sua temporada.`,`💛 Online fundraiser: fans and friends raised ${money(v)} for your season.`,`💛 Colecta online: fans y amigos juntaron ${money(v)} para tu temporada.`));
 try{addPost({a:MEDIA[4][0],h:MEDIA[4][1],t:L3(`💛 Torcida se une para bancar a temporada de ${m.name}: ${money(v)} arrecadados.`,`💛 Fans team up to fund ${m.name}'s season: ${money(v)} raised.`,`💛 La afición se une para pagar la temporada de ${m.name}: ${money(v)} recaudados.`),k:'md'})}catch(e){}
 TOAST=`💛 +${money(v)}`;save();render()}

function bcXtraCard(full){const m=S.me;if(!m||bcV2()||S.ended)return'';const tight=bcTight(),ic=bcIclNow();if(!full&&!tight&&!ic)return'';
 const d=bcCashW(),rw=bcRunway(),can=bcCanWeek(),fe=bcFedElig()&&(!S.fedB||S.fedB.y!==year());
 const head=m.money<0?L3(`Seu caixa está negativo (${money(m.money)}). Abaixo de zero, a equipe e o centro de treino são dispensados.`,`Your cash is negative (${money(m.money)}). Below zero, your team and training center are let go.`,`Tu caja está en negativo (${money(m.money)}). Bajo cero, el equipo y el centro de entrenamiento se van.`)
  :rw<=6&&d<0?L3(`No ritmo atual (${money(d)}/sem, sem contar viagens), o caixa zera em cerca de ${rw} semana(s).`,`At this pace (${money(d)}/wk, not counting travel), cash runs out in about ${rw} week(s).`,`A este ritmo (${money(d)}/sem, sin contar viajes), la caja se acaba en unas ${rw} semana(s).`)
  :m.money<2500?L3('Caixa curto para viajar. Torneios perto de casa custam menos.','Cash is short for travel. Events close to home cost less.','Caja corta para viajar. Los torneos cerca de casa cuestan menos.')
  :L3('Hoje as contas fecham. Se apertar, estas são as saídas.','Right now the books balance. If money gets tight, these are your options.','Hoy las cuentas cuadran. Si aprieta, estas son las salidas.');
 const row=(e,t,s,btn,on)=>`<div class="bcxr${on?'':' off'}"><span class="bcxi">${e}</span><div><b>${t}</b><small>${s}</small></div>${btn&&on?btn:''}</div>`;
 const tp=bcTeachPay();
 return `<div class="card bcxtra${m.money<0?' neg':''}"><span class="bckick">💸 ${L3('Renda extra','Extra income','Ingresos extra')}</span><p class="small" style="margin:6px 0 8px">${head}</p>
 ${ic?row('🏟️',L3(`Rodada do interclubes (${ic.club})`,`Interclubs round (${ic.club})`,`Jornada de interclubes (${ic.club})`),L3(`${money(ic.fee)} de cachê, +25% se vencer. Ocupa a semana.`,`${money(ic.fee)} fee, +25% if you win. Takes the week.`,`${money(ic.fee)} de caché, +25% si ganas. Ocupa la semana.`),`<button onclick="bcIclPlay()">${L3('Jogar','Play','Jugar')}</button>`,can):''}
 ${row('🧑‍🏫',meAge()<16?L3('Ajudar no clube','Help out at the club','Ayudar en el club'):L3('Dar aulas e clínicas','Coach lessons and clinics','Dar clases y clínicas'),L3(`+${money(tp)} nesta semana. Você não treina, mas recupera energia e carga.`,`+${money(tp)} this week. You don't train, but you recover energy and load.`,`+${money(tp)} esta semana. No entrenas, pero recuperas energía y carga.`),`<button class="sec" onclick="bcTeach()">${L3('Fazer','Do it','Hacer')}</button>`,can)}
 ${row('🏛️',L3('Bolsa da federação','Federation grant','Beca de la federación'),bcFedElig()?(fe?L3('Pedido uma vez por ano. A chance sobe com resultados e boa relação com a federação.','One request a year. Chances rise with results and a good relationship with the federation.','Una solicitud al año. La chance sube con resultados y buena relación con la federación.'):L3('Você já pediu este ano. Tente de novo em janeiro.','You already asked this year. Try again in January.','Ya la pediste este año. Prueba de nuevo en enero.')):L3('Para até 22 anos: top 400 profissional ou top 60 juvenil.','Up to age 22: top 400 pro or top 60 junior.','Hasta 22 años: top 400 profesional o top 60 junior.'),`<button class="sec" onclick="bcFedAsk()">${L3('Pedir','Apply','Pedir')}</button>`,fe)}
 ${row('🏟️',L3('Interclubes na Europa','Interclubs in Europe','Interclubes en Europa'),ic?L3('Contrato ativo nesta temporada.','Contract active this season.','Contrato activo esta temporada.'):L3('Clubes da Alemanha (jul), França e Itália (out–dez) chamam jogadores do top 900. As propostas chegam sozinhas.','Clubs in Germany (Jul), France and Italy (Oct–Dec) sign top-900 players. Offers arrive on their own.','Clubes de Alemania (jul), Francia e Italia (oct–dic) fichan a jugadores del top 900. Las ofertas llegan solas.'),'',false)}
 ${row('💛',L3('Vaquinha online','Online fundraiser','Colecta online'),m.vaq?L3('Já usada na carreira.','Already used in your career.','Ya usada en tu carrera.'):L3('Uma vez na carreira, com 1.500 seguidores ou mais e caixa abaixo de US$ 3.000.','Once per career, with 1,500+ followers and cash under US$ 3,000.','Una vez en la carrera, con 1.500 seguidores o más y caja por debajo de US$ 3.000.'),`<button class="sec" onclick="bcVaq()">${L3('Abrir','Start','Abrir')}</button>`,bcVaqOk())}
 ${row('✂️',L3('Cortar custos','Cut costs','Recortar gastos'),L3(`Sua equipe custa ${money(weekCost())} por semana. Veja quem dá para dispensar.`,`Your team costs ${money(weekCost())} a week. See who you can let go.`,`Tu equipo cuesta ${money(weekCost())} por semana. Mira a quién puedes prescindir.`),`<button class="sec" onclick="go('train')">${L3('Ver','View','Ver')}</button>`,weekCost()>0)}
 </div>`}

// ---------------------------------------------------------------- rival de geração
function bcGenPick(){const m=S.me;if(!m||bcV2()||S.genR!==undefined)return;const pool=[...S.pro,...S.jr].filter(p=>p&&!p.ret);
 let L=pool.filter(p=>Math.abs(p.born-m.born)<=26);if(L.length<6)L=pool.filter(p=>Math.abs(p.born-m.born)<=52);
 L.sort((a,b)=>(Math.abs((a.pot||70)-(m.pot||70))+(a.c===m.c?4:0)+Math.abs(a.r-ovr())*.3)-(Math.abs((b.pot||70)-(m.pot||70))+(b.c===m.c?4:0)+Math.abs(b.r-ovr())*.3));
 const p=L[0];S.genR=p?p.id:null;S.genHi={};if(p)news(L3(`🆚 Rival de geração: ${flag(p.c)} ${p.n} nasceu no mesmo ano que você e tem talento parecido. Os dois vão ser comparados a carreira inteira.`,`🆚 Generation rival: ${flag(p.c)} ${p.n} was born the same year as you and has similar talent. You'll be compared for your whole careers.`,`🆚 Rival de generación: ${flag(p.c)} ${p.n} nació el mismo año que tú y tiene un talento parecido. Os compararán toda la carrera.`))}
const bcGen=()=>S.genR!=null?IDX.get(S.genR):null;
function bcGenTitles(id){let t=0,gs=0;try{const ix=pIdx(id);for(const k in S.ch){const e=S.ch[k];if(!e||!e.w||!TIERS[e.t]||TIERS[e.t].cat!=='pro'||e.t==='TEAM')continue;for(const x of e.w)if(x[1]===ix){t++;if(e.t==='GS')gs++}}}catch(e){}return{t,gs}}
function bcGenWeek(){const g=bcGen();if(!g)return;const m=S.me;S.genHi=S.genHi||{};const rg=RK.pro[g.id]||null,rm=myRank('pro');
 if(rg&&(!S.genHi.g||rg<S.genHi.g))S.genHi.g=rg;if(rm&&(!S.genHi.m||rm<S.genHi.m))S.genHi.m=rm;
 S.genM=S.genM||{};for(const T of[500,200,100,50,20,10,1]){if(S.genM[T])continue;const gi=rg&&rg<=T,mi=rm&&rm<=T;if(!gi&&!mi)continue;S.genM[T]=gi&&!mi?'g':'m';
  const lab=T===1?L3('o número 1','No. 1','el número 1'):L3('o top '+T,'the top '+T,'el top '+T);
  if(T<=200){if(S.genM[T]==='g')news(L3(`🆚 ${g.n}, seu rival de geração, chegou a ${lab} antes de você (você: ${rm?'#'+rm:'sem ranking'}).`,`🆚 ${g.n}, your generation rival, reached ${lab} before you (you: ${rm?'#'+rm:'unranked'}).`,`🆚 ${g.n}, tu rival de generación, llegó a ${lab} antes que tú (tú: ${rm?'#'+rm:'sin ranking'}).`));
   else news(L3(`🆚 Você chegou a ${lab} antes do seu rival de geração, ${g.n} (${rg?'#'+rg:'sem ranking'}).`,`🆚 You reached ${lab} before your generation rival, ${g.n} (${rg?'#'+rg:'unranked'}).`,`🆚 Llegaste a ${lab} antes que tu rival de generación, ${g.n} (${rg?'#'+rg:'sin ranking'}).`))}}}
function bcGenCard(){const g=bcGen(),m=S.me;if(!g)return'';const[w,l]=h2h(g.id),tg=bcGenTitles(g.id),tm=m.st.titles.length,gm=m.st.titles.filter(t=>t.tier==='GS').length;
 const rg=RK.pro[g.id]||null,rm=myRank('pro'),jg=RK.jr[g.id]||null,jm=meAge()<=18?myRank('jr'):null,hi=S.genHi||{};
 const cell=(a,b,low)=>{const A=a??null,B=b??null;const wa=A!=null&&(B==null||(low?A<B:A>B)),wb=B!=null&&(A==null||(low?B<A:B>A));return[`<td class="${wa?'win':''}">${A==null?'—':low?'#'+A:A}</td>`,`<td class="${wb?'win':''}">${B==null?'—':low?'#'+B:B}</td>`]};
 const rows=[[L3('Ranking atual','Current ranking','Ranking actual'),rm,rg,1],...(jm||jg?[[L3('Ranking juvenil','Junior ranking','Ranking junior'),jm,jg,1]]:[]),[L3('Melhor ranking','Best ranking','Mejor ranking'),hi.m||null,hi.g||null,1],[L3('Títulos','Titles','Títulos'),tm,tg.t,0],['Grand Slams',gm,tg.gs,0]];
 return `<div class="card bcgen" onclick="if(!event.target.closest('button'))openP(${g.id})"><span class="bckick">🆚 ${L3('Rival de geração','Generation rival','Rival de generación')}</span>
 <div class="row" style="margin:8px 0">${av(g.n,g.c,'sm',pAv(g))}<div style="flex:1"><b>${esc(g.n)}</b><div class="xs mut">${flag(g.c)} · ${ageOf(g)} ${L3('anos','years old','años')} · ${L3('nível','level','nivel')} ${Math.round(g.r)}</div></div><div style="text-align:center"><div class="big">${w}-${l}</div><div class="xs mut">${L3('confrontos','head-to-head','enfrentamientos')}</div></div></div>
 <table class="bcgt"><tr><th></th><th>${L3('Você','You','Tú')}</th><th>${esc(g.n.split(' ').slice(-1)[0])}</th></tr>${rows.map(([t,a,b,low])=>`<tr><td>${t}</td>${cell(a,b,low).join('')}</tr>`).join('')}</table>
 <p class="xs mut" style="margin:6px 0 0">${L3('Nascidos no mesmo ano, com talento parecido. Quem chegar mais longe fica com a fama da geração.','Born the same year, with similar talent. Whoever goes further becomes the face of the generation.','Nacidos el mismo año, con talento parecido. Quien llegue más lejos será la cara de la generación.')}</p></div>`}

// ---------------------------------------------------------------- vitórias marcantes
function bcBigWins(n){return (S.hist||[]).filter(h=>h.win&&h.or&&h.tier!=='TEAM').sort((a,b)=>a.or-b.or||b.w-a.w).slice(0,n)}
function bcBigWinsCard(){const L=bcBigWins(8);return `<div class="card bcbw"><span class="bckick">⭐ ${L3('Vitórias marcantes','Landmark wins','Victorias destacadas')}</span>${L.length?L.map(h=>`<div class="bcbwr"><b>#${h.or}</b><span>${flag(h.oc)} ${esc(h.on)}<small>${esc(h.e)} · ${h.rd||''} · ${year0(h.w)}</small></span><em>${h.s}</em></div>`).join(''):`<p class="small mut" style="margin:6px 0 0">${L3('Suas vitórias contra os adversários mais bem ranqueados aparecem aqui.','Your wins over the highest-ranked opponents show up here.','Tus victorias contra los rivales mejor clasificados aparecen aquí.')}</p>`}</div>`}
function bcBigWinNews(){const m=S.me,H=(S.hist||[]).filter(h=>h.w===S.w&&h.win&&h.or&&h.tier!=='TEAM');if(!H.length)return;const best=Math.min(...H.map(h=>h.or)),h=H.find(x=>x.or===best);m.st.bw=m.st.bw||9999;
 for(const T of[1,10,20,50,100]){if(best<=T&&m.st.bw>T){const lab=T===1?L3('o número 1 do mundo','the world No. 1','el número 1 del mundo'):L3('um top '+T,'a top '+T+' player','un top '+T);
  news(L3(`⭐ Primeira vitória sobre ${lab}: ${flag(h.oc)} ${h.on} (#${h.or}) em ${h.e}.`,`⭐ First win over ${lab}: ${flag(h.oc)} ${h.on} (#${h.or}) at ${h.e}.`,`⭐ Primera victoria sobre ${lab}: ${flag(h.oc)} ${h.on} (#${h.or}) en ${h.e}.`));
  if(T<=20)try{addPost({a:MEDIA[0][0],h:MEDIA[0][1],t:L3(`⭐ ${m.name} vence ${h.on} (#${h.or}) e conquista a maior vitória da carreira.`,`⭐ ${m.name} beats ${h.on} (#${h.or}) for the biggest win of their career.`,`⭐ ${m.name} vence a ${h.on} (#${h.or}) y logra la mayor victoria de su carrera.`),k:'md'})}catch(e){}break}}
 m.st.bw=Math.min(m.st.bw,best)}

// ---------------------------------------------------------------- histórico semanal do ranking e gráfico
function bcRkRec(){const m=S.me;if(!m||bcV2())return;m.rkh=m.rkh||[];const L=m.rkh;if(L.length&&L[L.length-1][0]===S.w)return;L.push([S.w,myRank('pro')||0,meAge()<=18?(myRank('jr')||0):0]);if(L.length>624)L.splice(0,L.length-624)}
function bcRkChart(rows,o){o=o||{};if(!rows||rows.length<2)return`<p class="xs mut">${L3('O gráfico aparece depois de algumas semanas.','The chart shows up after a few weeks.','El gráfico aparece tras algunas semanas.')}</p>`;
 const W=320,H=o.h||120,pad=[34,8,14,18];const hasP=rows.some(r=>r[1]),key=hasP?1:2;const pts=rows.filter(r=>r[key]);if(pts.length<2)return'';
 const vals=pts.map(r=>r[key]),mx=Math.max(...vals),mn=Math.min(...vals),lg=v=>Math.log10(v);let lo=Math.max(1,mn*.6),hi=Math.max(mx*1.35,lo*2);if(hi/lo<8){const g=Math.sqrt(lo*hi);lo=Math.max(1,g/2.83);hi=lo*8}const y0=lg(lo),y1=lg(hi),x0=rows[0][0],x1=rows[rows.length-1][0]||x0+1;
 const X=w=>pad[0]+(w-x0)/(Math.max(1,x1-x0))*(W-pad[0]-pad[1]),Y=v=>pad[2]+(lg(v)-y0)/(y1-y0)*(H-pad[2]-pad[3]);
 let d='',pen=false;for(const r of rows){if(!r[key]){pen=false;continue}d+=(pen?'L':'M')+X(r[0]).toFixed(1)+' '+Y(r[key]).toFixed(1);pen=true}
 let ticks=[1,2,5,10,20,50,100,200,500,1000,2000].filter(t=>t>=lo&&t<=hi);if(ticks.length>5)ticks=ticks.filter((t,i)=>i%Math.ceil(ticks.length/5)===0);const best=mn,bR=pts.find(r=>r[key]===best),last=pts[pts.length-1];
 const yl=[];for(let y=Math.floor(year0(x0));y<=year0(x1);y++){const w=(y-2027)*52;if(w>x0&&w<x1)yl.push([w,y])}
 return `<svg class="bcrkc" viewBox="0 0 ${W} ${H}" role="img" aria-label="${L3('Evolução do ranking','Ranking progress','Evolución del ranking')}">
 ${ticks.map(t=>`<line x1="${pad[0]}" x2="${W-pad[1]}" y1="${Y(t)}" y2="${Y(t)}" class="g"/><text x="${pad[0]-4}" y="${Y(t)+3}" text-anchor="end">#${t}</text>`).join('')}
 ${yl.map(([w,y])=>`<line x1="${X(w)}" x2="${X(w)}" y1="${pad[2]}" y2="${H-pad[3]}" class="g v"/><text x="${X(w)+2}" y="${H-5}">${y}</text>`).join('')}
 <path d="${d}" class="l${key===2?' jr':''}"/><circle cx="${X(bR[0])}" cy="${Y(best)}" r="3.5" class="b"/><text x="${Math.min(X(bR[0])+5,W-40)}" y="${Math.max(Y(best)-5,10)}" class="bt">#${best}</text>
 <circle cx="${X(last[0])}" cy="${Y(last[key])}" r="3" class="e"/></svg><div class="xs mut">${key===2?L3('Ranking juvenil','Junior ranking','Ranking junior'):L3('Ranking profissional','Pro ranking','Ranking profesional')} · ${L3('melhor','best','mejor')} #${best} · ${L3('agora','now','ahora')} #${last[key]}</div>`}
let BCRKR='y';
function bcRkCard(){const m=S.me,L=m.rkh||[];const rows=BCRKR==='y'?L.filter(r=>r[0]>S.w-52):L;
 return `<div class="card bcrkcard"><div class="row sb"><span class="bckick">📈 ${L3('Evolução do ranking','Ranking progress','Evolución del ranking')}</span><span class="chips"><button class="${BCRKR==='y'?'on':''}" onclick="BCRKR='y';render()">${L3('12 meses','12 months','12 meses')}</button><button class="${BCRKR==='a'?'on':''}" onclick="BCRKR='a';render()">${L3('Carreira','Career','Carrera')}</button></span></div>${bcRkChart(rows)}</div>`}

// ---------------------------------------------------------------- resumo da temporada mais completo
{const _ss=seasonSummary;seasonSummary=function(){const y=year(),w0=(S.season&&S.season.w0)||S.w-51;const r=_ss.apply(this,arguments);try{const md=S.modals.filter(x=>x.k==='Resumo da temporada').pop();if(md){const m=S.me;
  const rows=(m.rkh||[]).filter(r=>r[0]>=w0);let add=`<div class="sec-t">📈 ${L3('Seu ranking no ano','Your ranking this year','Tu ranking en el año')}</div>${bcRkChart(rows,{h:110})}`;
  const g=bcGen();if(g){const rg=RK.pro[g.id]||RK.jr[g.id]||null,rm=myRank('pro')||myRank('jr')||null,cat=RK.pro[g.id]?'':' JR';const[w,l]=h2h(g.id);
   add+=`<div class="sec-t" style="margin-top:8px">🆚 ${L3('Rival de geração','Generation rival','Rival de generación')}</div><div class="small">${flag(g.c)} ${esc(g.n)}: ${rg?'#'+rg+cat:L3('sem ranking','unranked','sin ranking')} · ${L3('você','you','tú')}: ${rm?'#'+rm:L3('sem ranking','unranked','sin ranking')} · ${L3('confrontos','head-to-head','enfrentamientos')} ${w}-${l}</div>`;
   if(rm&&rg&&rm<rg&&!cat){m.st.genY=(m.st.genY||0)+1}}
  const A=Object.entries(m.ach||{}).filter(([k,v])=>v>w0).map(([k])=>ACH.find(a=>a[0]===k)).filter(Boolean);
  const big=(S.hist||[]).filter(h=>h.w>=w0&&h.win&&h.or&&h.tier!=='TEAM').sort((a,b)=>a.or-b.or).slice(0,3);
  let tail='';if(big.length>1)tail+=`<div class="sec-t" style="margin-top:8px">⭐ ${L3('Vitórias marcantes do ano','Landmark wins of the year','Victorias destacadas del año')}</div>${big.map(h=>`<div class="small">#${h.or} ${flag(h.oc)} ${esc(h.on)} · ${esc(h.e)}</div>`).join('')}`;
  if(A.length)tail+=`<div class="sec-t" style="margin-top:8px">🏅 ${L3('Conquistas do ano','Achievements this year','Logros del año')} (${A.length})</div><div class="small">${A.slice(0,10).map(a=>a[1]+' '+a[2]).join(' · ')}</div>`;
  const i=md.html.indexOf('<div class="sumg">');md.html=i>=0?md.html.slice(0,i)+add+md.html.slice(i)+tail:add+md.html+tail}}catch(e){console.error(e)}return r}}

// ---------------------------------------------------------------- semana: ganchos
{const _ew=endWeek;endWeek=function(){try{if(S&&S.me&&!S.ended&&!S.modals.length){bcRkRec();bcBigWinNews()}}catch(e){console.error(e)}
 const r=_ew.apply(this,arguments);
 try{if(S&&S.me&&!S.ended&&!bcV2()){if(S.genR===undefined)bcGenPick();bcGenWeek();bcIclOffer();const f=S.fedB;if(f&&f.p2&&S.w>=f.p2.w){S.me.money+=f.p2.v;try{bcLedAdd(L3('Bolsa da federação','Federation grant','Beca de la federación'),f.p2.v)}catch(e){}news(L3(`🏛️ Segunda parcela da bolsa: +${money(f.p2.v)}.`,`🏛️ Second grant installment: +${money(f.p2.v)}.`,`🏛️ Segunda cuota de la beca: +${money(f.p2.v)}.`));f.p2=null}
   const m=S.me;if(m.money<0)m.st.negW=(m.st.negW||0)+1;else if(m.st.negW>=4&&m.money>=10000&&!m.st.debtOut){m.st.debtOut=S.w}}}catch(e){console.error(e)}return r}}
{const _ng=newGame;newGame=function(){const r=_ng.apply(this,arguments);try{if(!bcV2()){S.genR=undefined;bcGenPick();bcRkRec()}}catch(e){console.error(e)}return r}}

// ---------------------------------------------------------------- onde aparece
{const _r=render;render=function(...a){const v=_r.apply(this,a);try{if(S&&S.me&&!MENU&&!bcV2()){const cnt=document.querySelector('.cnt');
  if(TAB==='home'&&!S.tour&&!S.modals.length&&!document.querySelector('.bcxtra')){const h=bcXtraCard(false);if(h){try{if(S.ob&&S.ob.h)S.ob.h.cash=1;const oh=[...document.querySelectorAll('.bchint')].find(x=>/💸/.test(x.textContent)||x.querySelector('[onclick*="cash"]'));if(oh)oh.remove()}catch(e){}const a0=document.querySelector('.bcob,.bchint')||document.querySelector('.bcwk');if(a0)a0.insertAdjacentHTML('afterend',h)}}
  if(TAB==='home'&&!document.querySelector('#bcacc-gen')){const rv=document.querySelector('#v5acc-rival'),g=bcGen();if(rv&&g){const[w,l]=h2h(g.id);rv.insertAdjacentHTML('afterend',`<details class="card acc" id="bcacc-gen"><summary><span class="acct">${L3('Rival de geração','Generation rival','Rival de generación')}</span><span class="accs">${esc(g.n.split(' ').slice(-1)[0])} · ${w}-${l}</span><i class="acci">›</i></summary><div class="accb">${bcGenCard()}</div></details>`)}}
  if(TAB==='me'&&PROFTAB==='bens'&&cnt&&!document.querySelector('.bcxtra')){const t=cnt.querySelector('.v5tabs');const h=bcXtraCard(true);if(t&&h)t.insertAdjacentHTML('afterend',h)}
  if(TAB==='me'&&PROFTAB==='career'&&cnt&&!document.querySelector('.bcgen')){const t=cnt.querySelector('.card.wiki')||cnt.querySelector('.v5tabs');if(t)t.insertAdjacentHTML('afterend',bcRkCard()+bcGenCard()+bcBigWinsCard())}
 }}catch(e){console.error(e)}return v}}

// ---------------------------------------------------------------- novas conquistas
ACH.push(
 ['dt1','👥','Campeão de duplas','Ganhe um título de duplas',m=>!!m.st.dT],
 ['tw10','🎯','Derrubou um top 10','Vença um jogador do top 10',m=>(m.st.bw||9999)<=10],
 ['tw1','⚡','Derrubou o número 1','Vença o número 1 do mundo',m=>(m.st.bw||9999)<=1],
 ['genw','🆚','Melhor da geração','Termine uma temporada à frente do rival de geração',m=>(m.st.genY||0)>=1],
 ['genh','🧬','Clássico de geração','Vença o rival de geração 5 vezes',m=>{const g=S.genR;return g!=null&&S.hist.filter(h=>h.o===g&&h.win).length>=5}],
 ['teach','🧑‍🏫','Professor','Dê aulas no clube 5 vezes',m=>(m.st.teach||0)>=5],
 ['icl','🏟️','Pelo clube','Jogue 3 rodadas de interclubes',m=>(m.st.icl||0)>=3],
 ['fedb','🏛️','Bolsista','Receba a bolsa da federação',m=>(m.st.fedB||0)>=1],
 ['debt','📈','Saiu do vermelho','Passe 4 semanas no negativo e volte a ter US$ 10 mil',m=>!!m.st.debtOut],
 ['acad','🎓','Aluno aplicado','Conclua o tour completo da Central de ajuda',m=>!!(S.acad&&S.acad.full)]);
Object.assign(RARE,{dt1:1,tw10:2,tw1:3,genw:2,genh:2,teach:0,icl:1,fedb:1,debt:1,acad:0});
// título de duplas (usuário) marcado no log
{const _dr=doublesRun;doublesRun=function(){const r=_dr.apply(this,arguments);try{const T=S.tour;if(T&&!T.dTc&&T.log.some(e=>/^👥 Duplas.*🏆/.test(e.t))){T.dTc=1;S.me.st.dT=(S.me.st.dT||0)+1}}catch(e){}return r}}
{const _fi=typeof v5DbFinish==='function'?v5DbFinish:null;if(_fi)v5DbFinish=function(){const D=V5DB;const r=_fi.apply(this,arguments);try{if(D&&D.champ)S.me.st.dT=(S.me.st.dT||0)+1}catch(e){}return r}}

