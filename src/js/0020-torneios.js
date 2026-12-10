// =============== torneios ===============
const TIERS={
 FIN:{lbl:'ATP Finals',cat:'pro',pts:[1500,1000,600,200],prize:[4500000,2200000,1100000,500000],cut:8,q:0,qr:0,qpts:0,travel:0,xp:2,w:5},
 EXH:{lbl:'Exibição',cat:'pro',pts:[0,0,0,0],prize:[2000000,900000,450000,250000],cut:20,q:0,qr:0,qpts:0,travel:0,xp:.3,w:1},
 GS:{lbl:'Grand Slam',cat:'pro',pts:[2000,1300,800,400,200,100,50,10],prize:[3500000,1800000,1000000,600000,350000,200000,130000,90000],cut:104,q:230,qr:3,qpts:25,bo5:1,travel:3000,xp:1.8,w:5},
 M1000:{lbl:'Masters 1000',cat:'pro',pts:[1000,650,400,200,100,50,10],prize:[1000000,520000,280000,150000,80000,45000,25000],cut:48,q:100,qr:2,qpts:20,travel:2500,xp:1.5,w:4},
 A500:{lbl:'ATP 500',cat:'pro',pts:[500,330,200,100,50,0],prize:[450000,240000,130000,70000,37000,20000],cut:40,q:80,qr:2,qpts:16,travel:2000,xp:1.4,w:3},
 A250:{lbl:'ATP 250',cat:'pro',pts:[250,165,100,50,25,0],prize:[100000,58000,34000,20000,12000,7000],cut:80,q:160,qr:2,qpts:8,travel:1500,xp:1.3,w:2.5},
 C175:{lbl:'Challenger 175',cat:'pro',pts:[175,90,50,25,13,0],prize:[32000,18000,10000,5500,3200,1800],cut:150,q:260,qr:2,qpts:4,travel:900,xp:1.2,w:1.5},
 C125:{lbl:'Challenger 125',cat:'pro',pts:[125,64,35,16,8,0],prize:[22000,12500,7000,4000,2300,1300],cut:200,q:330,qr:2,qpts:3,travel:900,xp:1.1,w:1.3},
 C100:{lbl:'Challenger 100',cat:'pro',pts:[100,50,25,14,7,0],prize:[17000,9500,5500,3100,1800,1000],cut:250,q:400,qr:2,qpts:2,travel:900,xp:1.1,w:1.2},
 C75:{lbl:'Challenger 75',cat:'pro',pts:[75,44,22,12,6,0],prize:[13000,7500,4300,2400,1400,800],cut:300,q:480,qr:2,qpts:2,travel:800,xp:1,w:1.1},
 C50:{lbl:'Challenger 50',cat:'pro',pts:[50,25,14,8,4,0],prize:[9000,5200,3000,1700,1000,600],cut:380,q:560,qr:2,qpts:1,travel:800,xp:1,w:1},
 M25:{lbl:'ITF M25',cat:'pro',pts:[25,16,8,3,1,0],prize:[3600,2100,1200,700,400,250],cut:500,q:BIG,qr:2,qpts:0,travel:500,xp:.9,w:.8},
 M15:{lbl:'ITF M15',cat:'pro',pts:[15,8,4,2,1,0],prize:[2100,1200,700,400,250,150],cut:BIG,q:0,qr:0,qpts:0,travel:400,xp:.8,w:.6},
 OLY:{lbl:'Olimpíadas',cat:'pro',pts:[0,0,0,0,0,0,0],prize:[0,0,0,0,0,0,0],cut:64,q:0,qr:0,qpts:0,travel:0,xp:1.8,w:4},
 JGS:{lbl:'Slam Juvenil',cat:'jr',pts:[1000,700,490,250,140,70,30],cut:40,q:130,qr:2,qpts:20,travel:1500,xp:1.4,w:2},
 J500:{lbl:'J500',cat:'jr',pts:[500,330,200,100,50,30],cut:70,q:180,qr:2,qpts:10,travel:600,xp:1.1,w:1.2},
 J300:{lbl:'J300',cat:'jr',pts:[300,210,140,70,35,20],cut:130,q:300,qr:2,qpts:5,travel:500,xp:1,w:1},
 J200:{lbl:'J200',cat:'jr',pts:[200,140,90,45,25,10],cut:220,q:450,qr:2,qpts:3,travel:400,xp:.9,w:.8},
 J100:{lbl:'J100',cat:'jr',pts:[100,70,45,25,10,5],cut:400,q:BIG,qr:2,qpts:1,travel:300,xp:.8,w:.6},
 J60:{lbl:'J60',cat:'jr',pts:[60,40,25,15,8,4],cut:BIG,q:0,qr:0,qpts:0,travel:250,xp:.7,w:.5},
 J30:{lbl:'J30',cat:'jr',pts:[30,20,12,8,4,2],cut:BIG,q:0,qr:0,qpts:0,travel:200,xp:.6,w:.4},
};
const PRO_ORDER=['FIN','EXH','GS','OLY','M1000','A500','A250','C175','C125','C100','C75','C50','M25','M15'];
const JR_ORDER=['JGS','J500','J300','J200','J100','J60','J30'];
const RANDOM_FILL=['M25','M15','J60','J30'];
const HOTC=['BR','AU','MX','CO','ES','IN','QA','AE','CL','AR','PT','IT','GR','HR','EG','TN','MA','US','CN','PE','UY','SA'];
const COLDC=['NO','SE','DK','FI','RU','KZ','CA','CZ','PL','DE','NL','BE','AT','CH','GB','UA','HU','SK'];
const CLAYC=['ES','AR','IT','BR','CL','CO','PT','RO','HR','UY','PE','AT','CZ','RS','MA'];
const GRASSC=['GB'];
const favSurfIdx=iso=>CLAYC.includes(iso)?1:GRASSC.includes(iso)?(R()<.5?2:0):0;
const EUR=['FR','DE','NL','GB','SE','BE','AT','CH','IT','ES','HR','GR','RO','CZ','PL','DK','NO','HU','PT','MC','RU','KZ','FI'];
function climateOf(ev,w){if(!ev)return'ameno';const wk=w%52,iso=ev.iso;
 if(/Indoors|Paris Masters|Finals|Basileia|Viena|Estocolmo|Bruxelas|Metz|Linz|Roterdã|Marselha|Montpellier|Dallas|Lyon|Ostrava|Porsche/.test(ev.name+' '+ev.city)||(EUR.includes(iso)&&ev.surf==='hard'&&(wk>=39||wk<=8)))return'indoor';
 if(['Bogotá','Madri','Gstaad','Kitzbühel','Cidade do México','Quito'].includes(ev.city))return'altitude';
 if((iso==='AU'&&wk<=12)||['QA','AE','SA','EG','TN','MA','IN'].includes(iso)||(['US','MX','CN','JP','HK','KR'].includes(iso)&&wk>=26&&wk<=41)||['BR','CO'].includes(iso)||(['ES','IT','FR','HR','GR','PT'].includes(iso)&&wk>=26&&wk<=34))return'quente';
 if(COLDC.includes(iso)&&(wk<14||wk>38))return'frio';return'ameno'}
const CLIM={quente:['🔥','Calor forte'],frio:['❄️','Frio'],indoor:['🏟️','Coberto (rápido)'],altitude:['⛰️','Altitude'],ameno:['🌤️','Clima ameno']};
let CUR_EV=null,LAST_F=null;
function factorTxt(opp,surf){const f=LAST_F;if(!f)return'';const p=IDX.get(opp),oi=COUNTRIES[p.c][0],ev=CUR_EV,cl=climateOf(ev,S.w),L=[];
 if(f.home)L.push(`🏠 torcida +${f.home.toFixed(1)}`);if(ev&&ev.iso===oi)L.push(`🏠 torcida dele +1.5`);
 if(f.climB)L.push(`${CLIM[cl][0]} ${f.climB>0?'você adaptado':'você sofreu'} (${f.climB>0?'+':''}${f.climB})`);
 {const ob=cl==='quente'?(HOTC.includes(oi)?1:COLDC.includes(oi)?-.8:0):cl==='frio'?(COLDC.includes(oi)?1:HOTC.includes(oi)?-.8:0):0;if(ob)L.push(`${CLIM[cl][0]} adversário ${ob>0?'adaptado':'sofreu'}`)}
 if(f.surf)L.push('🌱 seu piso +1.5');if(['hard','clay','grass'][p.fs]===surf)L.push('🌱 piso dele +2');
 if(f.coach)L.push(`🧑‍🏫 seu treinador +${f.coach.toFixed(1)}`);if(cq(p))L.push(`🧑‍🏫 dele +${(cq(p)*.35).toFixed(1)}`);
 if((S.me.load||0)>75)L.push('🦵 carga alta −');if(S.me.energy<40)L.push('⚡ cansaço −');return L.join(' · ')}
function envB(iso,fsIdx,surf){const ev=CUR_EV;let b=0;if(!ev)return b;const cl=climateOf(ev,S.w);
 if(['hard','clay','grass'][fsIdx]===surf)b+=2;
 if(ev.iso===iso)b+=1.5;
 if(cl==='quente')b+=HOTC.includes(iso)?1:COLDC.includes(iso)?-.8:0;
 if(cl==='frio')b+=COLDC.includes(iso)?1:HOTC.includes(iso)?-.8:0;
 return b}
const CIRC=()=>S&&S.circ==='WTA'?'WTA':'ATP';
const G=(m,f)=>(S?S.circ==='WTA':(typeof FORM!=='undefined'&&FORM.circ==='WTA'))?f:m;
const LBL_WTA={FIN:'WTA Finals',M1000:'WTA 1000',A500:'WTA 500',A250:'WTA 250',C175:'WTA 125',C125:'WTA 125',C100:'ITF W100',C75:'ITF W75',C50:'ITF W50',M25:'ITF W35',M15:'ITF W15'};
const tl=t=>t==='TEAM'?'Seleção':(CIRC()==='WTA'&&LBL_WTA[t])||TIERS[t].lbl;
const bo5Of=t=>!!t.bo5&&CIRC()==='ATP';
const CAL_ATP={0:[['A250','Brisbane International','Brisbane','AU','hard'],['A250','Hong Kong Tennis Open','Hong Kong','HK','hard']],
1:[['A250','Adelaide International','Adelaide','AU','hard'],['A250','ASB Classic','Auckland','NZ','hard']],
2:[['GS','Australian Open','Melbourne','AU','hard',2]],
4:[['A250','Open Occitanie','Montpellier','FR','hard']],
5:[['A500','Dallas Open','Dallas','US','hard'],['A500','ABN AMRO Open','Roterdã','NL','hard'],['A250','IEB+ Argentina Open','Buenos Aires','AR','clay']],
6:[['A500','Qatar ExxonMobil Open','Doha','QA','hard'],['A500','Rio Open','Rio de Janeiro','BR','clay'],['A250','Delray Beach Open','Delray Beach','US','hard']],
7:[['A500','Dubai Duty Free Tennis Championships','Dubai','AE','hard'],['A500','Abierto Mexicano Telcel','Acapulco','MX','hard'],['A250','Chile Open','Santiago','CL','clay']],
8:[['M1000','BNP Paribas Open','Indian Wells','US','hard',2]],
10:[['M1000','Miami Open','Miami','US','hard',2]],
12:[['A250',"U.S. Men's Clay Court Championship",'Houston','US','clay'],['A250','Grand Prix Hassan II','Marrakech','MA','clay'],['A250','Țiriac Open','Bucareste','RO','clay']],
13:[['M1000','Rolex Monte-Carlo Masters','Monte Carlo','MC','clay']],
14:[['A500','Barcelona Open Banc Sabadell','Barcelona','ES','clay'],['A500','BMW Open','Munique','DE','clay']],
15:[['M1000','Mutua Madrid Open','Madri','ES','clay',2]],
17:[['M1000',"Internazionali BNL d'Italia",'Roma','IT','clay',2]],
19:[['A500','Hamburg Open','Hamburgo','DE','clay'],['A250','Gonet Geneva Open','Genebra','CH','clay']],
20:[['GS','Roland Garros','Paris','FR','clay',2]],
22:[['A250','BOSS Open','Stuttgart','DE','grass'],['A250','Libéma Open',"'s-Hertogenbosch",'NL','grass']],
23:[['A500','Terra Wortmann Open','Halle','DE','grass'],['A500','HSBC Championships','Londres','GB','grass']],
24:[['A250','Mallorca Championships','Mallorca','ES','grass'],['A250','Lexus Eastbourne Open','Eastbourne','GB','grass']],
25:[['GS','Wimbledon','Londres','GB','grass',2]],
27:[['A250','Nordea Open','Båstad','SE','clay'],['A250','EFG Swiss Open Gstaad','Gstaad','CH','clay'],['A250','Plava Laguna Croatia Open','Umag','HR','clay']],
28:[['A250','Generali Open','Kitzbühel','AT','clay'],['A250','Millennium Estoril Open','Estoril','PT','clay']],
29:[['A500','Mubadala Citi DC Open','Washington','US','hard'],['A250','Los Cabos Open','Los Cabos','MX','hard']],
30:[['M1000','National Bank Open','NBO','CA','hard',2]],
32:[['M1000','Cincinnati Open','Cincinnati','US','hard',2]],
34:[['A250','Winston-Salem Open','Winston-Salem','US','hard']],
35:[['GS','US Open','Nova York','US','hard',2]],
38:[['A250','Chengdu Open','Chengdu','CN','hard'],['A250','Hangzhou Open','Hangzhou','CN','hard']],
39:[['A500','China Open','Pequim','CN','hard'],['A500','Kinoshita Group Japan Open','Tóquio','JP','hard']],
40:[['M1000','Rolex Shanghai Masters','Xangai','CN','hard',2]],
42:[['A250','Almaty Open','Almaty','KZ','hard'],['A250','Grand Prix Auvergne-Rhône-Alpes','Lyon','FR','hard'],['A250','European Open','Bruxelas','BE','hard']],
43:[['A500','Swiss Indoors Basel','Basileia','CH','hard'],['A500','Erste Bank Open','Viena','AT','hard']],
44:[['M1000','Rolex Paris Masters','Paris','FR','hard']],
45:[['A250','BNP Paribas Nordic Open','Estocolmo','SE','hard']],
46:[['FIN','Nitto ATP Finals','Turim','IT','hard']]};
const CAL_WTA={0:[['A500','Brisbane International','Brisbane','AU','hard'],['A250','ASB Classic','Auckland','NZ','hard']],
1:[['A500','Adelaide International','Adelaide','AU','hard'],['A250','Hobart International','Hobart','AU','hard']],
2:[['GS','Australian Open','Melbourne','AU','hard',2]],
4:[['A500','Mubadala Abu Dhabi Open','Abu Dhabi','AE','hard'],['A250','Ostrava Open','Ostrava','CZ','hard'],['A250','Transylvania Open','Cluj-Napoca','RO','hard']],
5:[['M1000','Qatar TotalEnergies Open','Doha','QA','hard']],
6:[['M1000','Dubai Duty Free Tennis Championships','Dubai','AE','hard']],
7:[['A500','Mérida Open Akron','Mérida','MX','hard'],['A250','ATX Open','Austin','US','hard']],
8:[['M1000','BNP Paribas Open','Indian Wells','US','hard',2]],
10:[['M1000','Miami Open','Miami','US','hard',2]],
12:[['A500','Credit One Charleston Open','Charleston','US','clay'],['A250','Copa Colsanitas','Bogotá','CO','clay']],
13:[['A500','Upper Austria Ladies Linz','Linz','AT','clay']],
14:[['A500','Porsche Tennis Grand Prix','Stuttgart','DE','clay'],['A250','Open Capfinances Rouen Métropole','Rouen','FR','clay']],
15:[['M1000','Mutua Madrid Open','Madri','ES','clay',2]],
17:[['M1000',"Internazionali BNL d'Italia",'Roma','IT','clay',2]],
19:[['A500','Internationaux de Strasbourg','Estrasburgo','FR','clay'],['A250','Grand Prix Lalla Meryem','Rabat','MA','clay']],
20:[['GS','Roland Garros','Paris','FR','clay',2]],
22:[['A500','HSBC Championships','Londres','GB','grass'],['A250','Libéma Open',"'s-Hertogenbosch",'NL','grass']],
23:[['A500','Berlin Tennis Open','Berlim','DE','grass'],['A250','Lexus Nottingham Open','Nottingham','GB','grass']],
24:[['A500','Bad Homburg Open','Bad Homburg','DE','grass'],['A250','Lexus Eastbourne Open','Eastbourne','GB','grass']],
25:[['GS','Wimbledon','Londres','GB','grass',2]],
27:[['A250','Iași Open','Iași','RO','clay']],
28:[['A250','Hamburg Open','Hamburgo','DE','clay'],['A250','Livesport Prague Open','Praga','CZ','hard']],
29:[['A500','Mubadala Citi DC Open','Washington','US','hard'],['A250','Memphis Classic','Memphis','US','hard']],
30:[['M1000','National Bank Open','NBO','CA','hard',2]],
32:[['M1000','Cincinnati Open','Cincinnati','US','hard',2]],
34:[['A500','Monterrey Open','Monterrey','MX','hard']],
35:[['GS','US Open','Nova York','US','hard',2]],
37:[['A500','Guadalajara Open Akron','Guadalajara','MX','hard'],['A250','SP Open','São Paulo','BR','hard']],
38:[['A500','Singapore Tennis Open','Singapura','SG','hard'],['A250','Korea Open','Seul','KR','hard']],
39:[['M1000','China Open','Pequim','CN','hard',2]],
41:[['M1000','Wuhan Open','Wuhan','CN','hard']],
42:[['A500','Ningbo Open','Ningbo','CN','hard'],['A250',"Japan Women's Open",'Osaka','JP','hard']],
43:[['A500','Toray Pan Pacific Open','Tóquio','JP','hard'],['A250','Guangzhou Open','Guangzhou','CN','hard']],
44:[['A250','Hong Kong Tennis Open','Hong Kong','HK','hard'],['A250','Jiangxi Open','Jiujiang','CN','hard'],['A250','Chennai Open','Chennai','IN','hard']],
45:[['FIN','WTA Finals','Riad','SA','hard']]};
const CAL_ALIAS={ATP:{'Hong Kong Open':'Hong Kong Tennis Open','Argentina Open':'IEB+ Argentina Open','Qatar Open':'Qatar ExxonMobil Open','Dubai Championships':'Dubai Duty Free Tennis Championships','Abierto Mexicano':'Abierto Mexicano Telcel','Indian Wells Open':'BNP Paribas Open','U.S. Clay Court Championship':"U.S. Men's Clay Court Championship",'Monte-Carlo Masters':'Rolex Monte-Carlo Masters','Barcelona Open':'Barcelona Open Banc Sabadell',"Internazionali d'Italia":"Internazionali BNL d'Italia",'Geneva Open':'Gonet Geneva Open','Stuttgart Open':'BOSS Open','Halle Open':'Terra Wortmann Open',"Queen's Club Championships":'HSBC Championships','Eastbourne International':'Lexus Eastbourne Open','Swiss Open Gstaad':'EFG Swiss Open Gstaad','Croatia Open':'Plava Laguna Croatia Open','Washington Open':'Mubadala Citi DC Open','Canadian Open':'National Bank Open','Japan Open':'Kinoshita Group Japan Open','Shanghai Masters':'Rolex Shanghai Masters','Stockholm Open':'BNP Paribas Nordic Open','Swiss Indoors':'Swiss Indoors Basel'},
 WTA:{'Hong Kong Open':'Hong Kong Tennis Open','Qatar Open':'Qatar TotalEnergies Open','Dubai Championships':'Dubai Duty Free Tennis Championships','Abu Dhabi Open':'Mubadala Abu Dhabi Open','Mérida Open':'Mérida Open Akron','Indian Wells Open':'BNP Paribas Open','Charleston Open':'Credit One Charleston Open','Upper Austria Ladies':'Upper Austria Ladies Linz','Singapore Open':'Singapore Tennis Open','Open de Rouen':'Open Capfinances Rouen Métropole',"Internazionali d'Italia":"Internazionali BNL d'Italia","Queen's Club Championships":'HSBC Championships','Nottingham Open':'Lexus Nottingham Open','Eastbourne International':'Lexus Eastbourne Open','Prague Open':'Livesport Prague Open','Washington Open':'Mubadala Citi DC Open','Canadian Open':'National Bank Open','Guadalajara Open':'Guadalajara Open Akron','Japan Open':"Japan Women's Open",'Pan Pacific Open':'Toray Pan Pacific Open'}};
function calMigrate(){if(!S||S.cal26)return;const A=CAL_ALIAS[S.circ==='WTA'?'WTA':'ATP'];if(S.ch)for(const[o,n]of Object.entries(A)){if(S.ch[o]){if(!S.ch[n])S.ch[n]=S.ch[o];else{S.ch[n].w=(S.ch[o].w||[]).concat(S.ch[n].w||[]).sort((a,b)=>a[0]-b[0])}delete S.ch[o]}}if(S.calMod)for(const[o,n]of Object.entries(A))if(S.calMod[o]){S.calMod[n]=S.calMod[o];delete S.calMod[o]}S.cal26=1}
const JSP={3:['JGS','Australian Open Juvenil','Melbourne','AU','hard'],9:['J300','Banana Bowl','São Paulo','BR','clay'],18:['J500','Trofeo Bonfiglio','Milão','IT','clay'],19:['J500','Offenbach Juniors','Offenbach','DE','clay'],21:['JGS','Roland Garros Juvenil','Paris','FR','clay'],24:['J300','Roehampton Juniors','Londres','GB','grass'],26:['JGS','Wimbledon Juvenil','Londres','GB','grass'],36:['JGS','US Open Juvenil','Nova York','US','hard'],41:['J500',"Osaka Mayor's Cup",'Osaka','JP','hard'],48:['J500','Eddie Herr International','Bradenton','US','hard'],49:['J500','Orange Bowl','Plantation','US','clay']};
const CITIES={clay:[['Santos','BR'],['Campinas','BR'],['Buenos Aires','AR'],['Santiago','CL'],['Lima','PE'],['Sevilha','ES'],['Oeiras','PT'],['Bogotá','CO'],['Florianópolis','BR'],['Praga','CZ'],['Todi','IT'],['Barletta','IT'],['Montevidéu','UY'],['Porto Alegre','BR'],['Heilbronn','DE'],['Aix-en-Provence','FR']],hard:[['Indianápolis','US'],['Monterrey','MX'],['Busan','KR'],['Canberra','AU'],['Bengaluru','IN'],['Orléans','FR'],['Helsinki','FI'],['Taipei','TW'],['Ottawa','CA'],['Cancún','MX'],['Brest','FR'],['Ningbo','CN'],['Sharm el-Sheikh','EG'],['Monastir','TN'],['Yokohama','JP']],grass:[['Ilkley','GB'],['Nottingham','GB'],['Surbiton','GB'],['Birmingham','GB']]};
function surfOf(wk){if((wk>=5&&wk<=7)||(wk>=12&&wk<=21)||(wk>=27&&wk<=28)||wk===49)return 'clay';if(wk>=22&&wk<=26)return 'grass';return 'hard'}
function city(surf,w,k){const L=CITIES[surf];return L[(w*7+k*5)%L.length]}
function weekEvents(w){
 const wk=w%52,s=surfOf(wk),ev=[];let n=0;
 const add=(tier,name,cn,iso,surf,dur)=>{if(cn==='NBO'){const yr=2027+Math.floor(w/52);cn=((yr%2===1)===(CIRC()!=='WTA'))?'Toronto':'Montreal'}const md=S&&S.calMod&&S.calMod[name];if(md){if(md.city){cn=md.city;iso=md.iso}if(md.tier)tier=md.tier;if(md.name)name=md.name}ev.push({key:tier+'_'+(n++),tier,name,city:cn,iso,surf:surf||s,dur:dur||1})};
 if(wk<=46){
  ((CIRC()==='WTA'?CAL_WTA:CAL_ATP)[wk]||[]).forEach(a=>add(...a));
  {const yr=2027+Math.floor(w/52);if(wk===30&&yr%4===0){const H={2028:['Los Angeles','US'],2032:['Brisbane','AU']}[yr]||[['Paris','FR'],['Doha','QA'],['Madri','ES'],['Nova Délhi','IN'],['Berlim','DE'],['Rio de Janeiro','BR']][Math.floor(yr/4)%6];add('OLY',`Jogos Olímpicos ${yr}`,H[0],H[1],'hard')}}
  if(S&&S.me&&S.me.ownT&&S.me.ownT.wk===wk){const o=S.me.ownT;add('A250',o.name,o.city,o.iso,o.surf)}
  [['C125','C75'],['C100','C50'],['C175','C75'],['C100','C50'],['C125','C50']][wk%5].forEach((t,i)=>{const c=city(s,w,i+1);add(t,(CIRC()==='WTA'?tl(t)+' ':'Challenger ')+c[0],c[0],c[1])});
  const c3=city(s,w,3),c4=city(s,w,4);add('M25',tl('M25')+' '+c3[0],c3[0],c3[1]);add('M15',tl('M15')+' '+c4[0],c4[0],c4[1]);
 }
 if(wk<=49){
  if(JSP[wk])add(...JSP[wk]);
  const jt=['J100','J200','J100','J300'][wk%4],c7=city(s,w,7),c8=city(s,w,8),c9=city(s,w,9);
  add(jt,jt+' '+c7[0],c7[0],c7[1]);add('J60','J60 '+c8[0],c8[0],c8[1]);add('J30','J30 '+c9[0],c9[0],c9[1]);
 }
 if(S&&S.me&&wk<=49){const rg=REGOF(myBase().iso),L=REGC[rg];if(L){const used=new Set(ev.map(e=>e.city));const pk=o=>{for(let i=0;i<L.length;i++){const c=L[(w*3+o+i)%L.length];if(!used.has(c[0])){used.add(c[0]);return c}}return null};
  const sf0=s==='grass'?(rg==='sa'?'clay':'hard'):(rg==='sa'&&!(wk>=26&&wk<=40)?'clay':s);
  if(wk<=46){const t=wk%2?'M25':'M15',c=pk(0);if(c)add(t,tl(t)+' '+c[0],c[0],c[1],sf0)}
  const jt=wk%2?'J60':'J30',c2=pk(5);if(c2)add(jt,jt+' '+c2[0],c2[0],c2[1],sf0)}}
 if(wk===48)add('EXH',CIRC()==='WTA'?'Exibição das Campeãs':'Exibição dos Campeões','Abu Dhabi','AE','hard');
 return ev;
}
const REGC={sa:[['Santos','BR'],['Campinas','BR'],['Florianópolis','BR'],['Porto Alegre','BR'],['Curitiba','BR'],['Belo Horizonte','BR'],['Buenos Aires','AR'],['Córdoba','AR'],['Santiago','CL'],['Lima','PE'],['Montevidéu','UY'],['Bogotá','CO'],['Assunção','PY'],['Brasília','BR']],
 eu:[['Sevilha','ES'],['Valência','ES'],['Oeiras','PT'],['Todi','IT'],['Barletta','IT'],['Heilbronn','DE'],['Aix-en-Provence','FR'],['Praga','CZ'],['Bratislava','SK'],['Budapeste','HU'],['Antuérpia','BE'],['Zagreb','HR'],['Monastir','TN'],['Sófia','BG']],
 na:[['Indianápolis','US'],['Cancún','MX'],['Ottawa','CA'],['Bradenton','US'],['Charlotte','US'],['Monterrey','MX'],['Houston','US'],['Vancouver','CA']],
 as:[['Busan','KR'],['Taipei','TW'],['Yokohama','JP'],['Ningbo','CN'],['Bengaluru','IN'],['Shenzhen','CN'],['Bangkok','TH'],['Manila','PH'],['Jacarta','ID'],['Mumbai','IN']],
 oc:[['Canberra','AU'],['Perth','AU'],['Brisbane','AU'],['Adelaide','AU'],['Auckland','NZ']],
 af:[['Sharm el-Sheikh','EG'],['Monastir','TN'],['Cairo','EG'],['Joanesburgo','ZA'],['Rabat','MA']]};
const REGOF=iso=>['BR','AR','CL','PE','UY','CO','PY','BO'].includes(iso)?'sa':['US','CA','MX'].includes(iso)?'na':['AU','NZ'].includes(iso)?'oc':['EG','TN','MA','ZA'].includes(iso)?'af':['JP','KR','CN','TW','IN','HK','TH','PH','ID','SG','KZ','UZ'].includes(iso)?'as':'eu';
const wkDate=w=>{const d=new Date(2027+Math.floor(w/52),0,1+7*(w%52));return d.getDate().toString().padStart(2,'0')+' '+MONTHS[d.getMonth()].toLowerCase()};

