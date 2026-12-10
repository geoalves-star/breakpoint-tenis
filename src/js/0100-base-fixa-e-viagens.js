// =============== base fixa e viagens ===============
const GEO={"'s-Hertogenbosch":[51.69,5.3],'Abu Dhabi':[24.45,54.38],'Acapulco':[16.85,-99.88],'Adelaide':[-34.93,138.6],'Aix-en-Provence':[43.53,5.45],'Almaty':[43.24,76.89],'Auckland':[-36.85,174.76],'Austin':[30.27,-97.74],'Bad Homburg':[50.23,8.62],'Barcelona':[41.39,2.17],'Barletta':[41.32,16.28],'Basileia':[47.56,7.59],'Bengaluru':[12.97,77.59],'Berlim':[52.52,13.4],'Birmingham':[52.49,-1.89],'Bogotá':[4.71,-74.07],'Bradenton':[27.5,-82.57],'Brest':[48.39,-4.49],'Brisbane':[-27.47,153.03],'Bruxelas':[50.85,4.35],'Bucareste':[44.43,26.1],'Buenos Aires':[-34.6,-58.38],'Busan':[35.18,129.08],'Båstad':[56.43,12.85],'Campinas':[-22.91,-47.06],'Canberra':[-35.28,149.13],'Cancún':[21.16,-86.85],'Charleston':[32.78,-79.93],'Chengdu':[30.57,104.07],'Chennai':[13.08,80.27],'Cincinnati':[39.1,-84.51],'Cluj-Napoca':[46.77,23.6],'Dallas':[32.78,-96.8],'Delray Beach':[26.46,-80.07],'Doha':[25.29,51.53],'Dubai':[25.2,55.27],'Eastbourne':[50.77,.28],'Estocolmo':[59.33,18.07],'Estoril':[38.7,-9.4],'Estrasburgo':[48.57,7.75],'Florianópolis':[-27.6,-48.55],'Genebra':[46.2,6.14],'Gstaad':[46.47,7.29],'Guadalajara':[20.66,-103.35],'Guangzhou':[23.13,113.26],'Halle':[52.06,8.36],'Hamburgo':[53.55,9.99],'Hangzhou':[30.27,120.15],'Heilbronn':[49.14,9.22],'Helsinki':[60.17,24.94],'Hobart':[-42.88,147.33],'Hong Kong':[22.32,114.17],'Houston':[29.76,-95.37],'Iași':[47.16,27.59],'Ilkley':[53.93,-1.82],'Indian Wells':[33.72,-116.34],'Indianápolis':[39.77,-86.16],'Jiujiang':[29.7,116],'Kitzbühel':[47.45,12.39],'Lima':[-12.05,-77.04],'Linz':[48.31,14.29],'Londres':[51.51,-.13],'Los Angeles':[34.05,-118.24],'Los Cabos':[22.89,-109.91],'Lyon':[45.76,4.84],'Madri':[40.42,-3.7],'Mallorca':[39.57,2.65],'Marrakech':[31.63,-8],'Melbourne':[-37.81,144.96],'Memphis':[35.15,-90.05],'Miami':[25.76,-80.19],'Milão':[45.46,9.19],'Monastir':[35.78,10.83],'Monte Carlo':[43.74,7.42],'Monterrey':[25.69,-100.32],'Montevidéu':[-34.9,-56.16],'Montpellier':[43.61,3.88],'Montreal':[45.5,-73.57],'Munique':[48.14,11.58],'Mérida':[20.97,-89.62],'Ningbo':[29.87,121.54],'Nottingham':[52.95,-1.15],'Nova York':[40.71,-74],'Oeiras':[38.69,-9.31],'Offenbach':[50.1,8.77],'Orléans':[47.9,1.91],'Osaka':[34.69,135.5],'Ostrava':[49.82,18.26],'Ottawa':[45.42,-75.7],'Paris':[48.86,2.35],'Pequim':[39.9,116.4],'Plantation':[26.13,-80.23],'Porto Alegre':[-30.03,-51.23],'Praga':[50.08,14.44],'Rabat':[34.02,-6.84],'Riad':[24.71,46.68],'Rio de Janeiro':[-22.91,-43.17],'Roma':[41.9,12.5],'Roterdã':[51.92,4.48],'Rouen':[49.44,1.1],'Santiago':[-33.45,-70.67],'Santos':[-23.96,-46.33],'Seul':[37.57,126.98],'Sevilha':[37.39,-5.98],'Sharm el-Sheikh':[27.92,34.33],'Singapura':[1.35,103.82],'Stuttgart':[48.78,9.18],'Surbiton':[51.39,-.3],'São Paulo':[-23.55,-46.63],'Taipei':[25.03,121.57],'Todi':[42.78,12.41],'Toronto':[43.65,-79.38],'Turim':[45.07,7.69],'Tóquio':[35.68,139.69],'Umag':[45.43,13.52],'Viena':[48.21,16.37],'Washington':[38.91,-77.04],'Winston-Salem':[36.1,-80.24],'Wuhan':[30.59,114.31],'Xangai':[31.23,121.47],'Yokohama':[35.44,139.64],'Nova Délhi':[28.61,77.21],
 'Belgrado':[44.79,20.45],'Oslo':[59.91,10.75],'Copenhague':[55.68,12.57],'Lisboa':[38.72,-9.14],'Varsóvia':[52.23,21.01],'Atenas':[37.98,23.73],'Amsterdã':[52.37,4.9],'Zurique':[47.38,8.54],'Cidade do México':[19.43,-99.13],'Zagreb':[45.81,15.98],'Astana':[51.17,71.45],'Kiev':[50.45,30.52],'Budapeste':[47.5,19.04],'Moscou':[55.76,37.62],'Erevan':[40.18,44.51],'Sarajevo':[43.86,18.41],'Sófia':[42.7,23.32],'La Paz':[-16.5,-68.15],'Minsk':[53.9,27.56],'Tallinn':[59.44,24.75],'Cairo':[30.04,31.24],'Tbilisi':[41.72,44.79],'Jacarta':[-6.21,106.85],'Vilnius':[54.69,25.28],'Riga':[56.95,24.11],'Manila':[14.6,120.98],'Assunção':[-25.26,-57.58],'Liubliana':[46.06,14.51],'Bratislava':[48.15,17.11],'Bangkok':[13.76,100.5],'Istambul':[41.01,28.98],'Tashkent':[41.3,69.24],'Joanesburgo':[-26.2,28.05],
 'Valência':[39.47,-.38],'Florença':[43.77,11.25],'Charlotte':[35.23,-80.84],'Colônia':[50.94,6.96],'Manchester':[53.48,-2.24],'Perth':[-31.95,115.86],'Viña del Mar':[-33.02,-71.55],'Vancouver':[49.28,-123.12],'Medellín':[6.24,-75.58],'Tessalônica':[40.64,22.94],'Antuérpia':[51.22,4.4],'Gotemburgo':[57.71,11.97],'Shenzhen':[22.54,114.06],'Salzburgo':[47.81,13.05],'São Petersburgo':[59.93,30.36],'Mumbai':[19.08,72.88],'Belo Horizonte':[-19.92,-43.94],'Curitiba':[-25.43,-49.27],'Brasília':[-15.79,-47.88],'Córdoba':[-31.42,-64.18]};
const BASEC={BR:'São Paulo',AR:'Buenos Aires',ES:'Barcelona',IT:'Roma',FR:'Paris',US:'Nova York',RS:'Belgrado',DE:'Munique',GB:'Londres',AU:'Melbourne',CZ:'Praga',CL:'Santiago',JP:'Tóquio',CA:'Toronto',NO:'Oslo',DK:'Copenhague',PT:'Lisboa',CO:'Bogotá',PL:'Varsóvia',GR:'Atenas',NL:'Amsterdã',CH:'Zurique',KR:'Seul',MX:'Cidade do México',HR:'Zagreb',BE:'Bruxelas',SE:'Estocolmo',CN:'Pequim',KZ:'Astana',UA:'Kiev',AT:'Viena',HU:'Budapeste',RU:'Moscou',IN:'Nova Délhi',RO:'Bucareste',AM:'Erevan',BA:'Sarajevo',BG:'Sófia',BO:'La Paz',BY:'Minsk',EE:'Tallinn',EG:'Cairo',FI:'Helsinki',GE:'Tbilisi',HK:'Hong Kong',ID:'Jacarta',LT:'Vilnius',LV:'Riga',MC:'Monte Carlo',PE:'Lima',PH:'Manila',PY:'Assunção',SI:'Liubliana',SK:'Bratislava',TH:'Bangkok',TR:'Istambul',UZ:'Tashkent',ZA:'Joanesburgo',SG:'Singapura',AE:'Dubai',QA:'Doha',NZ:'Auckland',MA:'Rabat',TN:'Monastir',TW:'Taipei',SA:'Riad',UY:'Montevidéu'};
const HUBS=[['São Paulo','BR'],['Rio de Janeiro','BR'],['Florianópolis','BR'],['Belo Horizonte','BR'],['Curitiba','BR'],['Buenos Aires','AR'],['Barcelona','ES'],['Valência','ES'],['Paris','FR'],['Monte Carlo','MC'],['Londres','GB'],['Roma','IT'],['Miami','US'],['Bradenton','US'],['Dubai','AE']];
const geoOf=(city,iso)=>GEO[city]||GEO[BASEC[iso]]||[0,0];
function kmBetween(a,b){const r=Math.PI/180,dl=(b[0]-a[0])*r,dg=(b[1]-a[1])*r,x=Math.sin(dl/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin(dg/2)**2;return Math.round(12742*Math.asin(Math.sqrt(x)))}
function myBase(){const m=S.me;if(!m.hb){const iso=COUNTRIES[m.c][0];m.hb={city:BASEC[iso]||COUNTRIES[m.c][1],iso}}return m.hb}
function myLoc(){return S.me.loc||myBase()}
const paxN=()=>1+(S.me.coachId?1:0)+((S.me.physio||0)>0?1:0);
function legCost(a,b){const km=kmBetween(geoOf(a.city,a.iso),geoOf(b.city,b.iso));if(km<40)return{km,c:0,how:'casa'};const per=km<650?40+.12*km:120+.07*km,f=1+.75*(paxN()-1),jr=1;return{km,c:Math.round(per*f*jr/10)*10,how:km<650?'estrada':'avião'}}
const LODGE={M15:350,M25:400,C50:450,C75:450,C100:500,C125:500,C175:550,J30:200,J60:200,J100:230,J200:260,J300:300,J500:350,JGS:400};
function lodgeOf(e,main){const t=e.tier;if(['FIN','OLY'].includes(t))return 0;let v=LODGE[t];if(v==null)v=main?0:600;return Math.round(v*(1+.6*(paxN()-1))/10)*10}
function tripOf(e,from,main){const L=legCost(from||myLoc(),{city:e.city,iso:e.iso});let lg=lodgeOf(e,main);if(['FIN','EXH','OLY'].includes(e.tier)){L.c=0;L.paid=1}if(TIERS[e.tier].cat==='jr'){L.c=Math.round(L.c*.35/10)*10;lg=Math.round(lg*.35/10)*10;L.fam=1}return{...L,lodge:lg,total:L.c+lg}}
function travLog(v){const m=S.me,y=year();if(!m.trav||m.trav.y!==y)m.trav={y,v:0,n:0,km:0};m.trav.v+=v.c||0;m.trav.km+=v.km||0;m.trav.n++}
function placeName(p){return p.city+(p.iso&&p.iso!==COUNTRIES[S.me.c][0]?' '+isoFlag(p.iso):'')}
// fim de semana sem torneio: voltar para a base ou ficar na região
function travWeekEnd(played){const m=S.me;if(S.ended||played)return;const loc=myLoc(),b=myBase();if(loc.city===b.city)return;
 const nk=S.plan[S.w+1],ne=nk?weekEvents(S.w+1).find(e=>e.key===nk):null;
 if(ne){const nx={city:ne.city,iso:ne.iso},stay=Math.round(650*(1+.6*(paxN()-1))/10)*10+legCost(loc,nx).c,home=legCost(loc,b).c+legCost(b,nx).c;if(stay<home){m.money-=stay-legCost(loc,nx).c;news(`🏨 Você ficou em ${loc.city} treinando até o ${ne.name} (hotel e quadras: ${money(stay-legCost(loc,nx).c)}). Voltar para casa sairia mais caro.`);return}}
 const L=legCost(loc,b);m.money-=L.c;travLog(L);m.loc=null;try{tripAdd({a:loc.city,ai:loc.iso,b:b.city,bi:b.iso,km:L.km||0,home:1})}catch(e){}if(L.c)news(`✈️ De volta à base em ${b.city}: ${money(L.c)} (${fmt(L.km)} km).`)}
// estimativa da agenda (segue a ordem dos torneios agendados)
function planTrips(off){const base=S.w-S.w%52+52*(off||0),k0=off?0:S.w%52;let loc=off?myBase():myLoc(),tot=0,n=0;const per={};
 for(let k=k0;k<52;k++){const w=base+k,key=S.plan[w];const e=key?weekEvents(w).find(x=>x.key===key):null;
  if(e){const st=entryStatus(e),tr=tripOf(e,loc,st.main);per[w]=tr;tot+=tr.total;n++;loc={city:e.city,iso:e.iso};if(e.dur===2)k++}
  else if(loc.city!==myBase().city){const nk=S.plan[w+1],ne=nk?weekEvents(w+1).find(x=>x.key===nk):null;const nx=ne?{city:ne.city,iso:ne.iso}:null;const stay=nx?Math.round(650*(1+.6*(paxN()-1))/10)*10+legCost(loc,nx).c:1e12,home=legCost(loc,myBase()).c+(nx?legCost(myBase(),nx).c:0);if(nx&&stay<home){tot+=stay-legCost(loc,nx).c}else{tot+=legCost(loc,myBase()).c;loc=myBase()}}}
 return{tot,n,per}}
function setBase(i){const m=S.me,h=i==='home'?[BASEC[COUNTRIES[m.c][0]]||COUNTRIES[m.c][1],COUNTRIES[m.c][0]]:HUBS[i];if(!h||S.tour)return;const cur=myBase();if(cur.city===h[0])return;const fee=h[1]===cur.iso?1500:6000;if(m.money<fee){TOAST=`Mudar de base custa ${money(fee)}. Você ainda não tem esse dinheiro.`;render();return}m.money-=fee;m.hb={city:h[0],iso:h[1]};m.loc=null;news(`🏠 Nova base: ${h[0]}. Mudança: ${money(fee)}.`);TOAST=`Base agora em ${h[0]}`;save();render()}
function baseCard(){const m=S.me,b=myBase(),loc=myLoc(),tv=m.trav&&m.trav.y===year()?m.trav:{v:0,n:0,km:0},pt=planTrips(0);const opts=[['home',BASEC[COUNTRIES[m.c][0]]||COUNTRIES[m.c][1],COUNTRIES[m.c][0]]].concat(HUBS.map((h,i)=>[i,h[0],h[1]])).filter((x,i,a)=>a.findIndex(y=>y[1]===x[1])===i);
 return `<div class="card"><h3>🏠 Base e viagens</h3><div class="small">Sua base: <b>${placeName(b)}</b>${loc.city!==b.city?` · agora você está em <b>${placeName(loc)}</b>`:''}</div>
 <p class="xs mut" style="margin:6px 0 10px">Você treina e descansa na base. Cada torneio cobra a viagem a partir de onde você estiver e a hospedagem (nos ATP/WTA a hospedagem é paga pelo torneio na chave principal). Treinador e fisioterapeuta viajam com você e aumentam o custo. Entre torneios próximos, você fica na região se for mais barato.</p>
 <div class="g3" style="margin-bottom:10px"><div class="pill"><b>${money(tv.v)}</b><span>Viagens em ${year()}</span></div><div class="pill"><b>${fmt(tv.km)}</b><span>km rodados</span></div><div class="pill"><b>${money(pt.tot)}</b><span>Agenda prevista</span></div></div>
 <div class="sec-t">Mudar de base</div><div class="small mut" style="margin-bottom:6px">Mesmo país: ${money(1500)} · outro país: ${money(6000)}</div>
 <select id="hbsel">${opts.map(o=>`<option value="${o[0]}" ${o[1]===b.city?'selected':''}>${isoFlag(o[2])} ${o[1]}</option>`).join('')}</select>
 <button class="sec full" style="margin-top:8px" onclick="setBase(document.getElementById('hbsel').value==='home'?'home':+document.getElementById('hbsel').value)">Mudar base</button></div>`}

function enter(key){
 const ev=weekEvents(S.w).find(e=>e.key===key),t=TIERS[ev.tier],st=entryStatus(ev);
 if(!st.ok||S.tour||S.me.injury>0||S.me.energy<20||S.busy===S.w)return;delete S.plan[S.w];
 const _from=myLoc(),_tr=tripOf(ev,_from,!!st.main);S.me.money-=_tr.total;travLog(_tr);S.me.loc={city:ev.city,iso:ev.iso};try{tripAdd({a:_from.city,ai:_from.iso,b:ev.city,bi:ev.iso,km:_tr.km||0,e:ev.name})}catch(e){}
 if(st.wc){const wc=S.me.wc=S.me.wc||{n:0,gs:0};if(ev.tier==='GS')wc.gs=Math.max(0,wc.gs-1);else wc.n=Math.max(0,wc.n-1);news(`🎟️ Você usou um convite para ${ev.name}.`)}
 S.tour={key,q:st.main?null:{step:0,n:t.qr,opp:null},br:null,round:0,log:[],over:false,int:0,dbl:!!(S.me.dbl&&['GS','M1000','A500','A250','C175','C125','C100','C75','C50','OLY'].includes(ev.tier))};
 if(ev.tier==='OLY'){S.me.energy=clamp(S.me.energy+25,0,100);S.tour.log.push({c:'mut',t:'🏟️ Vila olímpica: energia renovada (+25).'})}
 S.tour.log.push({c:'mut',t:_tr.c?`✈️ ${_from.city} → ${ev.city} (${fmt(_tr.km)} km): ${money(_tr.c)}${_tr.lodge?` · hospedagem ${money(_tr.lodge)}`:' · hospedagem paga pelo torneio'}${_tr.fam?' (família e federação pagam 65%)':''}`:(_tr.paid?'✈️ Viagem e hospedagem pagas pela organização':_tr.lodge?`🏨 Hospedagem: ${money(_tr.lodge)}`:'🏠 Torneio na sua cidade: sem custo de viagem')});
 if(st.main)insertMe();else S.tour.q.opp=qualiOpp(t);
 TAB='home';save();render();window.scrollTo(0,0);
}
function insertMe(){
 const T=S.tour,ev=curEv(),t=TIERS[ev.tier],n=1<<(t.pts.length-1);
 let d=[...S.draws[ev.key]];
 const rv=S.rival,rvCat=rv!=null&&(RK[t.cat][rv]!==undefined)&&S[t.cat].some(p=>p.id===rv);
 let addRv=false;
 if(rvCat&&!d.includes(rv)&&R()<(S.hist.filter(h=>h.o===rv&&h.w>S.w-52).length<2?.85:S.hist.filter(h=>h.o===rv&&h.w>S.w-52).length<3?.25:.05)&&ev.tier!=='FIN'){for(const k in S.draws)if(k!==ev.key)S.draws[k]=S.draws[k].filter(x=>x!==rv);addRv=true}
 if(d.length>=n)d.pop();d.push('me');
 if(addRv){if(d.length>=n){const i=d.length-2;d.splice(i,1)}d.push(rv)}
 S.draws[ev.key]=d;T.br=makeBracket(d,t.cat,n);T.round=0;
 {const br=T.br,ui=br.indexOf('me'),rvi=br.indexOf(rv);if(rv!=null&&rvi>=0&&addRv&&n>=8){const tg=R()<.3?ui^1:ui^2;if(tg!==ui&&tg!==rvi){[br[tg],br[rvi]]=[br[rvi],br[tg]]}}}
 T.brs=[T.br.slice()];T.seed=seedMap(T.br,t.cat);
}
function qualiOpp(t){const o=ORD[t.cat],lo=Math.min(t.cut,o.length-60),hi=Math.min(t.q===BIG?o.length:t.q,o.length);return o[ri(Math.max(0,lo-1),Math.max(lo,hi-1))]}
const curEv=()=>weekEvents(S.w).find(e=>e.key===S.tour.key);
function oppOf(){const T=S.tour;if(T.q)return T.q.opp;const i=T.br.indexOf('me');return T.br[i^1]}
function h2h(id){let w=0,l=0;for(const h of S.hist)if(h.o===id)h.win?w++:l++;return[w,l]}
function userMatch(opp,ev,bo5,stage,pre){
 const m=S.me,t=TIERS[ev.tier],tac=m.tac;CUR_EV=ev;
 const A=eff('me',ev.surf,tac,opp);
 let incident=null;
 if(m.behav>55&&R()<(m.behav-50)/220){A.sv-=1.5;A.rt-=1.5;const fine=Math.round(300*t.w);m.money-=fine;m.behav=clamp(m.behav+1,0,100);m.app=clamp((m.app??50)-1.5,0,100);m.fol=Math.round(m.fol*1.01);
  incident=pick(['quebrou a raquete','discutiu com o árbitro','xingou alto na quadra','acertou uma bola na arquibancada'])+` (multa de ${money(fine)})`}
 const res=pre||simMatch(A,eff(opp,ev.surf),bo5,true);
 {const c=m.st.cs=m.st.cs||{ace:0,df:0,bpw:0,bpo:0,win:0,ue:0,pts:0,min:0};const a=res.st.a;c.ace+=a.ace;c.df+=a.df;c.bpw+=a.bpw;c.bpo+=a.bpo;c.win+=a.win;c.ue+=a.ue;c.pts+=a.pts;c.min+=res.st.dur}
 res.win?m.st.w++:m.st.l++;{const c=myCoach();if(c&&!c.me){if(c.q>=3)cTrust(tac===bestTac(opp,ev.surf)?.6:-.9);cTrust(res.win?.4:-.5)}}if(t.cat==='pro'){if(res.win){m.st.stk=(m.st.stk||0)+1;m.st.stkB=Math.max(m.st.stkB||0,m.st.stk)}else m.st.stk=0}
 {const orr=RK[t.cat][opp]||999,mr=RK[t.cat].me||999,c0=m.conf??50,ps=psyQ();let d=res.win?(1.6+(orr<mr?1.4:0)+(opp===S.rival?1.5:0))*clamp(1-(c0-50)/55,.1,1.6):-(2.6-(orr<mr/2?1.2:0))*(1-ps*.12)*clamp(1+(c0-50)/60,.4,1.6);const tbL=res.sets.some(x=>x[2]!=null&&((res.win&&x[0]<x[1])||(!res.win&&x[0]<x[1])));if(!res.win&&tbL)d-=1;m.conf=clamp(c0+d,10,95)}
 if(res.win){const orr=RK[t.cat][opp]||999,mr=RK[t.cat].me||999;if(orr<mr/2&&orr<=200)potUp(.03*t.w,'vitória sobre alguém bem mais bem ranqueado')}
 m.energy=clamp(m.energy-(bo5?8:6)-TAC[tac].en-(climateOf(ev,S.w)==='quente'?2:0),0,100);
 m.load=clamp((m.load||0)+(bo5?6:4),0,100);
 const x=t.xp;gain('me',.4*x);gain(pick(ATTR)[0],.45*x*(res.win?1.2:.9));
 const p=IDX.get(opp);
 advRec(res,ev,opp,bo5);S.hist.unshift({w:S.w,sf:ev.surf,e:ev.name,tier:ev.tier,rd:stage,o:opp,or:RK[t.cat][opp]||null,rv:opp===S.rival?1:0,on:p.n,oc:p.c,s:scoreStr(res.sets),win:res.win,tac});S.hist=S.hist.slice(0,400);
 if(res.win)m.fol=Math.round(m.fol*(1+.002*t.w)+5*t.w);
 if(opp===S.rival){S.heat=clamp(S.heat+8,0,100);if(res.win)m.fol=Math.round(m.fol*1.015)}
 fixFol();
 if(res.st&&res.st.dur>=270){m.energy=clamp(m.energy-5,0,100);if(res.win)m.st.marathon=1;news(`🌙 Partida histórica: ${Math.floor(res.st.dur/60)}h${String(res.st.dur%60).padStart(2,'0')} de jogo contra ${p.n}, terminando de madrugada!`);if(stage.match(/Final|Semi|Quartas/)&&res.win)hl(`🌙 Maratona de ${Math.floor(res.st.dur/60)}h em ${ev.name}`)}
 if(incident){news(`😤 ${m.name} ${incident}.`);addPost({a:MEDIA[3][0],h:MEDIA[3][1],t:`Clima quente! ${m.name} ${incident.replace(/ \(.*/,'')} durante o jogo contra ${p.n} em ${ev.name}. 🔥`,k:'md'})}
 const inj=R()<(1.3-.6*genE())*Math.max(.001,.003+Math.max(0,35-m.energy)*.0025+Math.max(0,(m.load||0)-60)*.0015-m.physio*.001)*(1-.12*(EQF().sh||0))*((m.reinj||0)>S.w?2:1)*(m.chron?1.3:1);
 if(inj)injure(1,5);
 return{...res,inj,incident};
}
function oppLabel(id){const p=IDX.get(id);return `${flag(p.c)} ${p.n}`}
function maybeInterview(ev,opp,win,stage){
 const T=S.tour,t=TIERS[ev.tier];if(T.int>=2)return;
 const isRv=opp===S.rival,late=['Final','Semifinal','Quartas de final'].includes(stage);
 if(!(isRv||(t.w>=2&&late&&R()<.55)||(t.w>=3&&!win&&R()<.4)||(t.w<2&&late&&R()<.15)))return;
 T.int++;const p=IDX.get(opp);queueInterview(isRv?'rival':win?'win':'loss',{ev:ev.name,opp:p.n});if((t.w>=3&&late&&R()<.45)||(stage==='Final'&&t.w<3&&R()<.2))pressConf(ev,win,stage,opp);
}
function playMatch(pre){
 const T=S.tour;if(!T||T.over||S.modals.length||LIVE||(IM&&!pre))return;
 const ev=curEv(),t=TIERS[ev.tier];
 if(T.q){
  const opp=T.q.opp,stage=`Quali R${T.q.step+1}`,res=userMatch(opp,ev,false,stage,pre);startLive(res,opp,stage,ev);
  T.log.push({c:res.win?'win':'loss',t:`${stage}: ${res.win?'V':'D'} vs ${oppLabel(opp)} — ${scoreStr(res.sets)}`});
  if(res.win&&!res.inj){T.q.step++;
   if(T.q.step>=T.q.n){if(t.qpts)(t.cat==='pro'?S.me.ptsPro:S.me.ptsJr).push([S.w,t.qpts]);T.log.push({c:'win',t:`✅ Classificado para a chave principal!${t.qpts?' +'+t.qpts+' pts':''}`});T.q=null;insertMe()}
   else T.q.opp=qualiOpp(t);
  }else if(!res.win&&!res.inj&&v5LL(T,t)){}else finishTour(res.win?'Abandono (lesão)':'Qualifying',null);
  save();render();return;
 }
 const n=T.br.length,opp=oppOf(),stage=roundName(n);
 if(opp==null){T.log.push({c:'mut',t:`${stage}: bye`});T.br=playRound(T.br,ev,T.round,true);T.round++;trackBr()}
 else{
  const res=userMatch(opp,ev,bo5Of(t),stage,pre);startLive(res,opp,stage,ev);
  T.log.push({c:res.win?'win':'loss',t:`${stage}: ${res.win?'V':'D'} vs ${oppLabel(opp)}${opp===S.rival?' ⚔️':''} — ${scoreStr(res.sets)}`});
  {const ft=factorTxt(opp,ev.surf);if(ft)T.log.push({c:'mut xs',t:'↳ '+ft})}
  if(res.incident)T.log.push({c:'loss',t:`😤 Você ${res.incident}.`});
  maybeInterview(ev,opp,res.win,stage);
  if(!res.win||res.inj){
   let idx=t.pts.length-1-T.round;
   if(res.win){T.log.push({c:'loss',t:'🚑 Você se lesionou e abandonou o torneio.'});T.br=playRound(T.br,ev,T.round,true);T.round++;trackBr();idx=t.pts.length-1-T.round;if(T.br.length===1){champion(ev);return}}
   const a=award('me',t,idx);finishTour(resName(T.br.length),a);return;
  }
  T.br=playRound(T.br,ev,T.round,true);T.round++;trackBr();
 }
 if(T.br.length===1){champion(ev);return}
 save();render();
}
function champion(ev){
 const t=TIERS[ev.tier],a=award('me',t,0),T=S.tour,m=S.me;recChamp(ev,'me');
 if(ev.tier==='OLY'){medal('ouro',ev)}else
 if(ev.tier==='EXH'){m.st.exh=(m.st.exh||0)+1;news(`🎪 Você venceu a ${ev.name} e levou ${money(t.prize[0])}. Exibição não conta pontos nem títulos.`)}else
 (t.cat==='pro'?m.st.titles:m.st.jrTitles).push({y:year(),n:ev.name,tier:ev.tier});
 if(ev.tier==='JGS'){m.wc=m.wc||{n:0,gs:0};m.wc.gs++;m.wc.n++;m.fol=Math.round(m.fol*1.08);news(`🎟️ Título de Slam juvenil: você ganhou um convite para a chave principal de um Grand Slam e outro para um ATP/Challenger.`)}
 if(ev.tier==='J500'){m.wc=m.wc||{n:0,gs:0};m.wc.n++;news('🎟️ Título J500: você ganhou um convite para um ATP 250 ou Challenger.')}
 try{const tr=(m.trips||[]).filter(x=>x.e===ev.name).pop();if(tr)tr.ch=1}catch(e){}
 potUp(.1*t.w,`título em ${ev.name}`);m.conf=clamp((m.conf??50)+(2+t.w)*clamp(1-((m.conf??50)-50)/55,.1,1.6),10,95);m.app=clamp((m.app??50)+.5*t.w,0,100);
 let bon=0;m.spons.forEach(c=>{const sp=SPONSORS.find(x=>x.id===c.id);bon+=Math.round(sp.bon*(c.mult||1)*(c.bm||1)*Math.min(1,t.w/2))});m.money+=bon;
 m.fol=Math.round(m.fol*(1+.015*t.w)+300*t.w);fixFol();
 news(`🏆 ${m.name} é ${G('campeão','campeã')} de ${ev.name}!`);
 if(t.cat==='pro'&&(m.st.titles.length===1||['GS','FIN','M1000'].includes(ev.tier)))hl(`${ev.tier==='GS'?'🏆':'🎾'} ${m.st.titles.length===1?'Primeiro título profissional: ':''}${ev.name}`);if(ev.tier==='JGS')hl(`🥇 ${ev.name}`);
 T.log.push({c:'win',t:`🏆 ${G('CAMPEÃO','CAMPEÃ')}! +${a.v} pts${a.pr?' · '+money(a.pr):''}${bon?' · bônus patrocínio '+money(bon):''}`});
 S.results.unshift({y:year(),n:ev.name,tier:ev.tier,r:'Campeão',p:a.v});
 socialAfterTour(ev,'Campeão');
 if(['GS','FIN','OLY'].includes(ev.tier))ceremony(ev);if(T.int<3){T.int=9;queueInterview('title',{ev:ev.name});if(t.w>=2.5)pressConf(ev,true,'Final',null)}
 if(ev.dur===2){S.busy=S.w+1;S.busyName=ev.name}
 doublesRun(ev);
 T.over=true;S.played[ev.key]=1;save();render();
}
function finishTour(label,a){
 const T=S.tour,ev=curEv(),t=TIERS[ev.tier];
 if(a)T.log.push({c:'mut',t:`Eliminado — ${label}. +${a.v} pts${a.pr?' · '+money(a.pr):''}`});
 S.results.unshift({y:year(),n:ev.name,tier:ev.tier,r:label,p:a?a.v:0});
 if(T.br){let br=T.br,r=T.round;
  if(br.includes('me')){br=playRound(br,ev,r,false);r++;if(T.brs)T.brs.push(br.slice())}
  while(br.length>1){const pre=br;br=playRound(br,ev,r,null);r++;if(pre.length===2){recFinal(ev,pre[0],pre[1],br[0]);recTV(ev,br[0],br[0]===pre[0]?pre[1]:pre[0])}if(T.brs)T.brs.push(br.slice())}
  if(br[0]!=null){award(br[0],t,0);recChamp(ev,br[0]);bigNews(ev,br[0]);const p=IDX.get(br[0]);T.log.push({c:'mut',t:`${G('Campeão','Campeã')} do torneio: ${flag(p.c)} ${p.n}`})}
  S.played[ev.key]=1;
 }
 if(ev.tier==='OLY'){if(label==='Vice-campeão')medal('prata',ev);else if(label==='Semifinal'){const d=(S.draws[ev.key]||[]).filter(id=>id!=='me').slice(0,8);const bo=pick(d);const res=userMatch(bo,ev,false,'Disputa do bronze');T.log.push({c:res.win?'win':'loss',t:`🥉 Disputa do bronze: ${res.win?'V':'D'} vs ${oppLabel(bo)} — ${scoreStr(res.sets)}`});if(res.win)medal('bronze',ev);else news('Você perdeu a disputa do bronze nas Olimpíadas e ficou em 4º.')}}
 socialAfterTour(ev,label);
 if(ev.dur===2&&T.br&&T.br.length<=16){S.busy=S.w+1;S.busyName=ev.name}
 doublesRun(ev);
 T.over=true;save();render();
}
function simAll(){SIMALL=true;let g=0;while(S.tour&&!S.tour.over&&!S.modals.length&&g++<20)playMatch();SIMALL=false;render()}
let LIVE=null,LIVET=null,SIMALL=false;
function startLive(res,opp,stage,ev){if(SIMALL||QUIET||!res.tl)return;if(!res.reps||!res.reps.length)res.reps=synthRep(res);REPI=res.reps.length?res.reps.length-1:null;REPO=null;if(res.inter){LIVE={res,opp,stage,ev,i:res.tl.length-1,hold:0,phase:'res',feed:[],fac:LAST_F?factorTxt(opp,ev.surf):''};return}LIVE={res,opp,stage,ev,i:0,hold:0,phase:'live',feed:[],fac:LAST_F?factorTxt(opp,ev.surf):''};clearInterval(LIVET);const n=res.tl.length,tick=clamp(Math.round(4200/n),16,45);
 LIVET=setInterval(()=>{if(!LIVE){clearInterval(LIVET);return}if(LIVE.hold>0){LIVE.hold--;return}LIVE.i++;const e=LIVE.res.tl[LIVE.i];if(!e||LIVE.i>=n-1){LIVE.i=n-1;endLive();return}
  if(['ace','brk','set','df'].includes(e.ev)){if(SND){sHit();if(e.ev!=='df')(e.aw?sCrowd(e.ev==='ace'?1:1.6):sGroan())}LIVE.hold=e.ev==='set'?14:e.ev==='brk'?6:3;LIVE.feed.unshift(evTxt(e))}const el=document.getElementById('live');if(el)el.innerHTML=liveInner()},tick)}
function evTxt(e){const me=S.me.name.split(' ')[0],op=IDX.get(LIVE.opp).n.split(' ').slice(-1)[0],who=x=>x?me:op;
 return {ace:`🎯 Ace de ${who(e.srv)}!`,df:`😬 Dupla falta de ${who(e.srv)}`,brk:`💥 Quebra de ${who(e.aw)}!`,set:`✅ Set para ${who(e.aw)} (${e.s.map(x=>x[0]+'-'+x[1]).slice(-1)[0]})`}[e.ev]+(e.ev==='brk'||e.ev==='set'?' '+(e.aw?pick(['🎙️ Que momento!','📣 A torcida vibra!','🎙️ Jogo virando a seu favor.','']):pick(['🎙️ Você precisa reagir.','🎙️ O adversário cresce no jogo.','',''])):'')||''}
function endLive(){clearInterval(LIVET);if(!LIVE)return;if(LIVE.res.win)sCrowd(2.5);else sGroan();LIVE.phase='res';LIVE.i=LIVE.res.tl.length-1;render()}
function skipLive(){endLive()}
function closeLive(){clearInterval(LIVET);LIVE=null;render()}
const ptS=(a,b,tb)=>{if(tb)return[a,b];const L=['0','15','30','40'];if(a>=3&&b>=3){if(a===b)return['40','40'];return a>b?['AD','']:['','AD']}return[L[Math.min(a,3)],L[Math.min(b,3)]]};
function liveInner(){const L=LIVE,tl=L.res.tl,e=tl[L.i]||tl[0],p=IDX.get(L.opp),m=S.me;const[pa,pb]=ptS(e.p[0],e.p[1],e.tb);
 const last=tl.slice(Math.max(0,L.i-19),L.i+1),mom=last.length?last.filter(x=>x.aw).length/last.length:.5;
 const cell=(v,w)=>`<td class="${w?'sw':''}">${v}</td>`;
 const row=(isMe)=>`<tr><td class="nm">${isMe?av(m.name,m.c,'xs',myAv()):av(p.n,p.c,'xs',pAv(p))}<span>${esc(isMe?m.name.split(' ')[0]:p.n.split(' ').slice(-1)[0])}</span>${e.srv===isMe?'<b class="ball">🎾</b>':''}</td>${e.s.map(x=>cell(isMe?x[0]:x[1],isMe?x[0]>x[1]:x[1]>x[0])).join('')}${e.ev==='match'?'':cell(isMe?e.g[0]:e.g[1],false)}<td class="pt">${e.ev==='match'?'':isMe?pa:pb}</td></tr>`;
 const ev=e.ev&&['ace','brk','set','df','match'].includes(e.ev)?`<div class="flash ${e.ev}">${{ace:'ACE!',brk:'QUEBRA!',set:'SET!',df:'DUPLA FALTA',match:'FIM DE JOGO'}[e.ev]}</div>`:'<div class="flash"></div>';
 return `<div class="lvtop"><span class="row" style="gap:8px">${emb(L.ev,30)}<span class="mk">${esc(L.ev.name)} · ${esc(L.stage)}${bcCourtTag(L.ev,L.stage,L.opp)}</span></span><span class="live-dot">● AO VIVO</span></div>
 <table class="board">${row(true)}${row(false)}</table>${ev}
 <div class="sec-t">Momento</div><div class="mom"><i style="width:${Math.round(mom*100)}%"></i></div><div class="row sb xs mut"><span>${esc(m.name.split(' ')[0])}</span><span>${esc(p.n.split(' ').slice(-1)[0])}</span></div>
 <div class="feed">${L.feed.slice(0,5).map((x,i)=>`<div style="opacity:${1-i*.17}">${x}</div>`).join('')||'<div class="mut">A partida começou…</div>'}</div>
 <div class="lvprog"><i style="width:${Math.round(L.i/(tl.length-1)*100)}%"></i></div>
 <button class="sec full" style="margin-top:10px" onclick="skipLive()">⏩ Ver resultado</button>`}
function statRow(l,a,b,fa,fb,hi){const na=+String(a).replace(/[^0-9.]/g,'')||0,nb=+String(b).replace(/[^0-9.]/g,'')||0,t=na+nb||1;const better=hi===false?na<nb:na>nb;
 return `<div class="srow"><b class="${better?'win':''}">${fa??a}</b><div class="smid"><span>${l}</span><div class="sbar"><i style="width:${na/t*100}%"></i><u style="width:${nb/t*100}%"></u></div></div><b class="${!better&&na!==nb?'win':''}" style="text-align:right">${fb??b}</b></div>`}
function resultInner(){const L=LIVE,r=L.res,a=r.st.a,b=r.st.b,p=IDX.get(L.opp),m=S.me,win=r.win,T=S.tour;
 const pc=(x,y)=>y?Math.round(x/y*100):0;
 let next='';if(T){if(T.over){const rr=S.results[0];next=rr&&rr.r==='Campeão'?`🏆 ${G('CAMPEÃO','CAMPEÃ')} do ${esc(L.ev.name)}!`:`Fim do torneio para você${rr?` · ${rr.r}${rr.p?` · +${rr.p} pts`:''}`:''}`}else if(T.q)next=`Próxima: Qualifying rodada ${T.q.step+1}`;else if(T.br)next=win?`Próxima: ${roundName(T.br.length)}`:'';}
 const sc=r.sets.map(x=>`<span class="setc ${x[0]>x[1]?'w':''}">${x[0]}-${x[1]}${x[2]!=null?`<sup>${x[2]}</sup>`:''}</span>`).join('');
 return `<div class="tvfinal">FINAL</div><div style="display:flex;justify-content:center;margin-top:8px">${emb(L.ev,64)}</div><div class="resbig ${win?'w':'l'}" style="margin-top:6px">${win?'VITÓRIA':r.ret?'ABANDONO':'DERROTA'}</div>
 <div class="row" style="justify-content:center;gap:18px;margin:8px 0 4px"><div style="text-align:center">${av(m.name,m.c,'',myAv())}<div class="small"><b>${esc(m.name.split(' ')[0])}</b></div></div><div class="xs mut" style="align-self:center">vs</div><div style="text-align:center">${av(p.n,p.c,'',pAv(p))}<div class="small"><b>${esc(p.n.split(' ').slice(-1)[0])}</b></div></div></div>
 <div class="setsline">${sc}</div><div class="xs mut" style="text-align:center">${esc(L.ev.name)} · ${esc(L.stage)}${bcCourtTag(L.ev,L.stage,L.opp)} · ⏱️ ${Math.floor(r.st.dur/60)}h${String(r.st.dur%60).padStart(2,'0')}</div>
 ${next?`<div class="nextline">${next}</div>`:''}
 <div class="card" style="margin-top:12px"><h3>📊 Estatísticas</h3>
 ${statRow('Aces',a.ace,b.ace)}${statRow('Duplas faltas',a.df,b.df,null,null,false)}
 ${statRow('1º saque em quadra',pc(a.f1,a.sp),pc(b.f1,b.sp),pc(a.f1,a.sp)+'%',pc(b.f1,b.sp)+'%')}
 ${statRow('Pontos ganhos com 1º saque',pc(a.f1w,a.f1),pc(b.f1w,b.f1),pc(a.f1w,a.f1)+'%',pc(b.f1w,b.f1)+'%')}
 ${statRow('Pontos ganhos com 2º saque',pc(a.s2w,a.s2),pc(b.s2w,b.s2),pc(a.s2w,a.s2)+'%',pc(b.s2w,b.s2)+'%')}
 ${statRow('Break points convertidos',a.bpw,b.bpw,`${a.bpw}/${a.bpo}`,`${b.bpw}/${b.bpo}`)}
 ${statRow('Winners',a.win,b.win)}${statRow('Erros não forçados',a.ue,b.ue,null,null,false)}
 ${statRow('Pontos ganhos',a.pts,b.pts)}</div>
 ${L.fac?`<div class="xs mut" style="margin:-4px 0 10px">↳ ${L.fac}</div>`:''}${courtInterview(L)}${smapCard(r)}${r.rained?`<div class="xs mut" style="margin-top:8px">🌧️ ${r.rainNext?'Partida suspensa pela chuva e terminada no dia seguinte.':'Partida interrompida pela chuva.'}</div>`:''}${r.revTxt?`<div class="small" style="margin-top:8px;color:var(--gold)">🔁 Revanche da final de ${esc(r.revTxt)}!</div>`:''}<button class="sec full" style="margin-top:10px" onclick="shareResult()">📲 Compartilhar resultado</button>${replayCard()}
 <button class="full" onclick="closeLive()">Continuar ➜</button>`}
function liveView(){return `<div class="liveov" id="live">${LIVE.phase==='res'?resultInner():liveInner()}</div>`}


