// =============== utilidades ===============
var V5CAL={atp:.64,wta:.565,cl:-.017,gr:.02,k:.0028,v:2.5,ero:.0008,bp:.0015,me:-1.6,mw:-.5,ps:1.7,pm:72,pmr:6,pe:83,per:5,ra:31,rr:6};function v5B0(A){return(CIRC()==='WTA'?V5CAL.wta:V5CAL.atp)+({clay:V5CAL.cl,grass:V5CAL.gr}[A&&A.surf]||0)}function v5Ac(x){return(CIRC()==='WTA'?.02:.085)*({grass:1.45,clay:.7}[x.surf]||1)}
let RNG=Math.random;const R=()=>RNG(), ri=(a,b)=>Math.floor(a+R()*(b-a+1)), pick=a=>a[Math.floor(R()*a.length)];
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const gauss=()=>{let u=0,v=0;while(!u)u=R();while(!v)v=R();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const fmt=n=>Math.round(n).toLocaleString('pt-BR');
const kfmt=n=>n>=1e6?(n/1e6).toFixed(1).replace('.',',')+' mi':n>=1e4?Math.round(n/1e3)+' mil':fmt(n);
const money=n=>(n<0?'-':'')+'US$ '+kfmt(Math.abs(n));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const initials=n=>n.split(' ').filter(Boolean).slice(0,2).map(x=>x[0]).join('').toUpperCase();
const handleOf=n=>'@'+n.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]/g,'');
const BIG=1e9, SAVE='carreiraTenis_v5';
let SLOT=0,MENU=true,MVIEW='main',INMENU=false,DELC=-1;
const SKEY=n=>n===0?SAVE:SAVE+'_s'+n,MKEY=n=>'carreiraTenis_meta_'+n;

const COUNTRIES=[['BR','Brasil'],['AR','Argentina'],['ES','Espanha'],['IT','Itália'],['FR','França'],['US','EUA'],['RS','Sérvia'],['DE','Alemanha'],['GB','Reino Unido'],['AU','Austrália'],['CZ','Tchéquia'],['CL','Chile'],['JP','Japão'],['CA','Canadá'],['NO','Noruega'],['DK','Dinamarca'],['PT','Portugal'],['CO','Colômbia'],['PL','Polônia'],['GR','Grécia'],['NL','Holanda'],['CH','Suíça'],['KR','Coreia do Sul'],['MX','México'],['HR','Croácia'],['BE','Bélgica'],['SE','Suécia'],['CN','China'],['KZ','Cazaquistão'],['UA','Ucrânia'],['AT','Áustria'],['HU','Hungria'],['RU','Rússia'],['IN','Índia'],['RO','Romênia'],['AM','Armênia'],['BA','Bósnia'],['BG','Bulgária'],['BO','Bolívia'],['BY','Belarus'],['EE','Estônia'],['EG','Egito'],['FI','Finlândia'],['GE','Geórgia'],['HK','Hong Kong'],['ID','Indonésia'],['LT','Lituânia'],['LV','Letônia'],['MC','Mônaco'],['PE','Peru'],['PH','Filipinas'],['PY','Paraguai'],['SI','Eslovênia'],['SK','Eslováquia'],['TH','Tailândia'],['TR','Turquia'],['UZ','Uzbequistão'],['ZA','África do Sul'],['AD','Andorra'],['BI','Burundi'],['CI','Costa do Marfim'],['CY','Chipre'],['DO','República Dominicana'],['EC','Equador'],['IL','Israel'],['JM','Jamaica'],['JO','Jordânia'],['KE','Quênia'],['LB','Líbano'],['LI','Liechtenstein'],['LU','Luxemburgo'],['MA','Marrocos'],['MY','Malásia'],['MK','Macedônia do Norte'],['MT','Malta'],['MP','Ilhas Marianas do Norte'],['NZ','Nova Zelândia'],['TW','Taipé Chinesa'],['TN','Tunísia'],['UY','Uruguai']];
const isoFlag=iso=>String.fromCodePoint(...[...iso].map(c=>0x1F1E6+c.charCodeAt(0)-65));
const FIRST=['Lucas','Mateo','Luca','Hugo','Jan','Felix','Noah','Leo','Daniel','Tomás','Nicolás','Rafael','Marco','Andrea','Pablo','Diego','Alex','Jakub','Kai','Arthur','Gabriel','Thiago','João','Pedro','Martín','Federico','Stefan','Nikola','Casper','Taro','Kenji','Liam','Ethan','Oliver','Max','Jonas','Elias','Ivan','Luka','Matteo','Lorenzo','Bruno','Vicente','Sebastián','Emil','Oscar','Adrian','Tristan','Julien','Kei','Yuki','Ryan','Ben','Sam','Jack','Tom','Filip','Adam','Enzo','Davi','Íñigo','Sven'];
const LAST=['Silva','Moreno','Rossi','Bianchi','Müller','Schmidt','Novak','Horvat','Dubois','Martin','Fernández','González','Ruiz','Navarro','Costa','Pereira','Andersen','Larsen','Nakamura','Sato','Kowalski','Nowak','Papadakis','Smith','Walker','Brooks','Hughes','Ferreira','Almeida','Rocha','Vidal','Castro','Herrera','Ortiz','Romero','Ricci','Conti','Galli','Weber','Wagner','Fischer','Jovanović','Petrović','Ilić','Laurent','Lefebvre','Moreau','Ito','Tanaka','Kim','Park','Lindqvist','Berg','Dahl','Novotný','Svoboda','Dvořák','Ramírez','Torres','Lopes','Barbosa','Ribeiro','Vargas','De Vries','Keller'];

const NAMES={
BR:{m:['Gabriel','Lucas','João','Pedro','Thiago','Rafael','Felipe','Matheus','Gustavo','Bruno','Enzo','Davi','Caio','Vinícius','Igor','Henrique'],f:['Beatriz','Laura','Luiza','Mariana','Camila','Gabriela','Isabela','Carolina','Ana Clara','Larissa','Júlia','Manuela','Letícia','Bianca'],l:['Silva','Souza','Oliveira','Santos','Pereira','Ferreira','Almeida','Costa','Rocha','Ribeiro','Barbosa','Monteiro','Menezes','Cardoso','Teixeira','Moura']},
AR:{m:['Santiago','Mateo','Tomás','Facundo','Francisco','Sebastián','Juan Manuel','Nicolás','Federico','Mariano','Agustín','Camilo','Pedro'],f:['Sofía','Martina','Valentina','Camila','Julieta','Lucía','Florencia','Agustina','Paula','Micaela'],l:['González','Rodríguez','Fernández','López','Martínez','Pérez','Gómez','Díaz','Romero','Sosa','Álvarez','Benítez','Acosta','Medina','Ledesma']},
ES:{m:['Alejandro','Pablo','Daniel','Javier','Álvaro','Sergio','Adrián','Mario','Hugo','Iván','Marcos','Rubén','Jaume','Pol'],f:['Lucía','Paula','Sara','Carla','Marta','Irene','Alba','Nuria','Cristina','Elena','Andrea','Laia'],l:['García','Martínez','Sánchez','Ruiz','Navarro','Moreno','Jiménez','Torres','Domínguez','Vázquez','Gil','Serrano','Castillo','Ortega','Vidal','Prats']},
IT:{m:['Lorenzo','Matteo','Andrea','Luca','Marco','Francesco','Simone','Alessandro','Giulio','Riccardo','Federico','Stefano','Flavio','Mattia'],f:['Giulia','Martina','Chiara','Sara','Elisa','Francesca','Aurora','Alice','Giorgia','Elena','Noemi','Lucia'],l:['Rossi','Bianchi','Romano','Colombo','Ricci','Marino','Greco','Bruno','Gallo','Conti','De Luca','Mancini','Lombardi','Moretti','Fontana','Ferrara']},
FR:{m:['Lucas','Hugo','Arthur','Théo','Antoine','Julien','Maxime','Clément','Quentin','Valentin','Bastien','Gaël','Corentin'],f:['Léa','Chloé','Manon','Camille','Inès','Clara','Océane','Pauline','Margaux','Élise','Jade','Louise'],l:['Martin','Bernard','Dubois','Thomas','Robert','Richard','Petit','Durand','Leroy','Moreau','Lefebvre','Girard','Roux','Fournier','Lambert','Mercier']},
US:{m:['Jack','Ethan','Tyler','Ryan','Brandon','Austin','Logan','Mason','Jake','Nathan','Cole','Hunter','Chris'],f:['Madison','Emily','Hailey','Ashley','Taylor','Kayla','Sydney','Morgan','Lauren','Brooke','Avery','Riley'],l:['Johnson','Williams','Brown','Miller','Davis','Wilson','Anderson','Moore','Jackson','Harris','Clark','Lewis','Walker','Hall','Young','Parker']},
RS:{m:['Nikola','Stefan','Luka','Marko','Miloš','Filip','Dušan','Nemanja','Aleksa','Lazar'],f:['Milica','Jelena','Ana','Teodora','Katarina','Jovana','Marija','Nina'],l:['Jovanović','Petrović','Nikolić','Marković','Ilić','Stanković','Pavlović','Popović','Stojanović','Lukić']},
DE:{m:['Leon','Lukas','Finn','Jonas','Felix','Maximilian','Paul','Niklas','Tim','Jan','Moritz','Tobias'],f:['Lena','Laura','Anna','Lea','Hannah','Sophie','Johanna','Marie','Mia','Emilia','Lara'],l:['Müller','Schmidt','Schneider','Fischer','Weber','Meyer','Wagner','Becker','Hoffmann','Schulz','Koch','Richter','Klein','Wolf','Neumann']},
GB:{m:['Oliver','Harry','George','Jack','Charlie','Thomas','James','William','Alfie','Joshua','Ollie','Henry'],f:['Olivia','Amelia','Isla','Emily','Poppy','Ella','Sophie','Grace','Freya','Lily','Harriet'],l:['Smith','Jones','Taylor','Brown','Davies','Evans','Wright','Thompson','Roberts','Hughes','Edwards','Green','Wood','Turner']},
AU:{m:['Jack','Liam','Noah','Cooper','Riley','Lachlan','Mitchell','Bailey','Hayden','Jordan'],f:['Charlotte','Mia','Chloe','Ruby','Matilda','Zoe','Ellie','Georgia','Abbey','Jessica'],l:['Smith','Jones','Williams','Brown','Wilson','Murphy','Kelly','Ryan','Mitchell','Campbell','Walsh','Bennett']},
CZ:{m:['Jakub','Jan','Tomáš','Adam','Matěj','Vojtěch','Ondřej','Lukáš','Filip','Petr','Dalibor'],f:['Tereza','Eliška','Adéla','Kateřina','Natálie','Barbora','Klára','Veronika','Lucie','Markéta'],l:['Novák','Svoboda','Novotný','Dvořák','Černý','Procházka','Kučera','Veselý','Horák','Němec'],lf:['Nováková','Svobodová','Novotná','Dvořáková','Černá','Procházková','Kučerová','Veselá','Horáková','Němcová']},
CL:{m:['Benjamín','Vicente','Martín','Joaquín','Cristóbal','Matías','Diego','Ignacio'],f:['Antonia','Isidora','Florencia','Josefa','Catalina','Fernanda','Javiera'],l:['Muñoz','Rojas','Díaz','Soto','Contreras','Morales','Sepúlveda','Araya','Fuentes','Tapia']},
JP:{m:['Haruto','Yuto','Sota','Riku','Kaito','Ren','Takumi','Daiki','Shota','Kenta'],f:['Yui','Hina','Sakura','Aoi','Mio','Rin','Yuna','Miyu','Haruka','Nana'],l:['Sato','Suzuki','Takahashi','Tanaka','Watanabe','Ito','Yamamoto','Nakamura','Kobayashi','Kato','Yoshida','Yamada']},
CA:{m:['Liam','Noah','Félix','Samuel','William','Logan','Owen','Gabriel','Nathan','Alexis'],f:['Emma','Florence','Olivia','Léa','Charlotte','Alice','Rosalie','Maya','Chloé'],l:['Tremblay','Gagnon','Roy','Côté','Bouchard','Gauthier','Morin','Lavoie','Fortin','MacDonald','Campbell']},
NO:{m:['Jakob','Emil','Noah','Oskar','Lucas','Filip','Henrik','Magnus','Sander','Mathias'],f:['Nora','Emma','Ingrid','Sofie','Maja','Ella','Thea','Frida'],l:['Hansen','Johansen','Olsen','Larsen','Andersen','Pedersen','Nilsen','Kristiansen','Berg','Haugen','Bakke']},
DK:{m:['William','Oscar','Carl','Victor','Malthe','Frederik','Mads','Rasmus'],f:['Ida','Freja','Clara','Emma','Karla','Josefine','Sofie','Laura'],l:['Jensen','Nielsen','Hansen','Pedersen','Andersen','Christensen','Larsen','Sørensen','Rasmussen','Madsen']},
PT:{m:['João','Rodrigo','Martim','Tiago','Diogo','Francisco','Gonçalo','Duarte','Nuno'],f:['Inês','Leonor','Matilde','Beatriz','Carolina','Mariana','Francisca','Rita'],l:['Silva','Santos','Ferreira','Pereira','Oliveira','Costa','Rodrigues','Martins','Sousa','Fernandes','Gonçalves','Marques']},
CO:{m:['Santiago','Sebastián','Samuel','Alejandro','Nicolás','Daniel','Andrés','Juan José'],f:['Valentina','Mariana','Isabella','Daniela','Laura','Gabriela','Sara'],l:['Rodríguez','Gómez','González','Martínez','Hernández','López','Ramírez','Castro','Vargas','Ospina']},
PL:{m:['Jakub','Kacper','Szymon','Mateusz','Filip','Bartosz','Michał','Wojciech','Kamil'],f:['Zuzanna','Julia','Maja','Zofia','Hanna','Natalia','Aleksandra','Weronika','Magdalena'],l:['Nowak','Kowalski','Wiśniewski','Wójcik','Kamiński','Lewandowski','Zieliński','Szymański','Woźniak','Dąbrowski'],lf:['Nowak','Kowalska','Wiśniewska','Wójcik','Kamińska','Lewandowska','Zielińska','Szymańska','Woźniak','Dąbrowska']},
GR:{m:['Georgios','Dimitrios','Konstantinos','Nikolaos','Ioannis','Alexandros','Christos','Panagiotis'],f:['Maria','Eleni','Katerina','Sofia','Despina','Georgia','Ioanna'],l:['Papadopoulos','Vlachos','Angelopoulos','Nikolaidis','Karagiannis','Oikonomou','Dimitriou'],lf:['Papadopoulou','Vlachou','Angelopoulou','Nikolaidou','Karagianni','Oikonomou','Dimitriou']},
NL:{m:['Daan','Sem','Lucas','Levi','Finn','Jesse','Thijs','Ruben','Bram'],f:['Emma','Julia','Sophie','Fenna','Tess','Lotte','Sanne','Isa'],l:['de Jong','Jansen','de Vries','van den Berg','van Dijk','Bakker','Visser','Smit','Meijer','de Boer','Mulder']},
CH:{m:['Noah','Luca','Leon','Nico','Elias','Jan','Dominic','Marc','Fabian'],f:['Mia','Lara','Lena','Elena','Nina','Anja','Céline','Leonie'],l:['Müller','Meier','Schmid','Keller','Weber','Huber','Brunner','Baumann','Frei','Gerber','Moser']},
KR:{m:['Min-jun','Seo-jun','Ji-ho','Do-yun','Jun-woo','Hyun-woo','Ji-hoon'],f:['Seo-yeon','Ji-woo','Ha-eun','Min-seo','Su-ah','Ye-jin'],l:['Kim','Lee','Park','Choi','Jung','Kang','Cho','Yoon','Jang','Lim']},
MX:{m:['Santiago','Emiliano','Diego','Rodrigo','Leonardo','Ernesto','Alan','Ricardo'],f:['Ximena','Regina','Valeria','Renata','Fernanda','Daniela','Andrea'],l:['Hernández','García','Martínez','López','González','Pérez','Ramírez','Torres','Flores','Reyes','Cruz']},
HR:{m:['Luka','Ivan','Marin','Borna','Dino','Mate','Josip','Nino'],f:['Petra','Ana','Ivana','Lucija','Ema','Mia','Lea'],l:['Horvat','Kovačević','Babić','Marić','Jurić','Knežević','Vuković','Perić']},
BE:{m:['Arthur','Louis','Lucas','Jules','Victor','Kobe','Ruben','Simon'],f:['Emma','Louise','Elise','Marie','Lotte','Fien','Hanne'],l:['Peeters','Janssens','Maes','Jacobs','Mertens','Willems','Claes','Goossens','Dupont','Lambert']},
SE:{m:['Elias','William','Hugo','Oscar','Lucas','Viktor','Isak','Axel'],f:['Alice','Maja','Elsa','Ebba','Wilma','Astrid','Saga'],l:['Johansson','Andersson','Karlsson','Nilsson','Eriksson','Larsson','Olsson','Persson','Lindberg','Lindqvist']},
CN:{m:['Hao','Yu','Jun','Wei','Zhen','Lei','Tao','Yang','Bowen'],f:['Yue','Lin','Jing','Xiaomei','Yiran','Ruoxi','Mengyao','Siqi'],l:['Wang','Li','Zhang','Liu','Chen','Yang','Huang','Zhao','Wu','Zhou']},
KZ:{m:['Alexander','Dmitry','Timur','Aslan','Ruslan','Yerlan'],f:['Elena','Aruzhan','Anna','Dana','Kamila'],l:['Akhmetov','Nurlanov','Bekov','Ivanov','Sadykov','Omarov'],lf:['Akhmetova','Nurlanova','Bekova','Ivanova','Sadykova','Omarova']},
UA:{m:['Oleksandr','Andriy','Dmytro','Maksym','Bohdan','Vitaliy'],f:['Anastasiia','Kateryna','Yuliia','Dariia','Sofiia','Oleksandra'],l:['Shevchenko','Kovalenko','Bondarenko','Tkachenko','Kravchenko','Melnyk','Boyko','Moroz']},
AT:{m:['Lukas','David','Sebastian','Florian','Maximilian','Jakob','Fabian'],f:['Anna','Lena','Sarah','Julia','Katharina','Sophie'],l:['Gruber','Huber','Bauer','Wagner','Pichler','Steiner','Moser','Mayer','Hofer']},
HU:{m:['Bence','Máté','Levente','Ádám','Dániel','Márton'],f:['Anna','Hanna','Réka','Dóra','Fanni','Luca'],l:['Nagy','Kovács','Tóth','Szabó','Horváth','Varga','Kiss','Molnár','Farkas']},
RU:{m:['Artem','Ivan','Daniil','Andrei','Roman','Pavel','Kirill','Mikhail'],f:['Anastasia','Daria','Polina','Ekaterina','Veronika','Alina','Ksenia'],l:['Ivanov','Smirnov','Popov','Volkov','Sokolov','Lebedev','Morozov','Orlov','Belov'],lf:['Ivanova','Smirnova','Popova','Volkova','Sokolova','Lebedeva','Morozova','Orlova','Belova']},
IN:{m:['Arjun','Rohan','Aditya','Vikram','Karan','Siddharth'],f:['Priya','Ananya','Riya','Kavya','Ishita'],l:['Sharma','Patel','Reddy','Nair','Gupta','Singh','Iyer']},
RO:{m:['Andrei','Alexandru','Ștefan','Mihai','Radu','Vlad'],f:['Elena','Ioana','Andreea','Irina','Gabriela','Ana'],l:['Popescu','Ionescu','Dumitru','Stan','Stoica','Gheorghe','Munteanu']}};
// peso de cada país no circuito (aproximação da realidade)
const CW_ATP={BR:3,AR:6,ES:7,IT:9,FR:9,US:9,RS:3,DE:5,GB:4,AU:5,CZ:4,CL:3,JP:3,CA:3,NO:1,DK:1,PT:2,CO:1,PL:2,GR:1,NL:3,CH:3,KR:2,MX:1,HR:3,BE:3,SE:2,CN:3,KZ:2,UA:1,AT:3,HU:2,RU:6,IN:2,RO:1};
const CW_WTA={BR:2,AR:2,ES:4,IT:4,FR:5,US:11,RS:2,DE:4,GB:3,AU:3,CZ:7,CL:1,JP:4,CA:3,NO:1,DK:1,PT:1,CO:2,PL:3,GR:1,NL:2,CH:3,KR:2,MX:2,HR:2,BE:2,SE:1,CN:6,KZ:2,UA:4,AT:1,HU:2,RU:7,IN:1,RO:4};
function pickCountry(){const W=CIRC()==='WTA'?CW_WTA:CW_ATP;let tot=0;for(const k in W)tot+=W[k];let x=R()*tot;for(const k in W){x-=W[k];if(x<=0)return COUNTRIES.findIndex(c=>c[0]===k)}return 0}
function genName(c,f){const N=NAMES[COUNTRIES[c][0]]||NAMES.US;return pick(f?N.f:N.m)+' '+pick(f&&N.lf?N.lf:N.l)}
// nome que ainda não está em uso no circuito (se o país esgotou as combinações, usa dois sobrenomes)
function newName(c,f){let n='',i=0;const used=x=>S.pro.some(p=>p.n===x)||S.jr.some(p=>p.n===x)||(S.me&&S.me.name===x);do{n=genName(c,f);if(i>40)n+=' '+genName(c,f).split(' ').pop()}while(i++<80&&used(n));return n}
function bodyGenes(p,age){const fit=R();p.fit=+fit.toFixed(2);p.pk=clamp(Math.round(24+fit*6+gauss()*.8),25,31);p.pk=clamp(Math.round(25+fit*6+gauss()*.8),25,32);p.rt=clamp(Math.round(33+fit*6+gauss()*2),30,42);if(age!=null&&p.rt<=age)p.rt=Math.min(42,age+ri(1,3))}
const FIRST_F=['Ana','Sofia','Laura','Elena','Maria','Julia','Camila','Valentina','Emma','Mia','Chloé','Léa','Giulia','Martina','Paula','Lucía','Sara','Nina','Olivia','Alice','Clara','Beatriz','Isabela','Yuna','Hana','Mei','Daria','Anastasia','Petra','Karolina','Marta','Lena','Ingrid','Freya','Bianca','Carolina','Luiza','Manuela','Eva','Zoe','Aiko','Sakura','Jade','Noemi','Viktoria','Mila','Alba','Irene'];
const ATTR=[['sv','Saque'],['rt','Devolução'],['fh','Forehand'],['bh','Backhand'],['vo','Voleio'],['fi','Físico'],['me','Mental']];
const SURF={hard:'Duro',clay:'Saibro',grass:'Grama'};
const MONTHS=['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
const COACH=[{n:'Sem treinador',c:0,m:1},{n:'★',c:200,m:1.2},{n:'★★',c:600,m:1.4},{n:'★★★',c:1800,m:1.65},{n:'★★★★',c:4500,m:1.9},{n:'★★★★★',c:9000,m:2.2}];
const COACH_ST={ofensivo:'Ofensivo',defensivo:'Defensivo',equilibrado:'Equilibrado'};
const CREQ=[0,0,0,600,300,100];
let COI=new Map();
const cq=p=>{const c=p&&p.co?COI.get(p.co):null;return c&&!c.club?c.q:0};
const myCoach=()=>S.me.coachId?COI.get(S.me.coachId):null;
const coachSal=()=>{const c=myCoach();return c?c.sal:0};
function mkCoach(q,free){const cc=pickCountry(),ex=R()<.25,fe=R()<(CIRC()==='WTA'?.45:.15);return{id:'c'+(S.nextId++),n:genName(cc,fe),f:fe,c:cc,q,sp:pick(ATTR)[0],st:pick(['ofensivo','defensivo','equilibrado']),sal:Math.round(COACH[q].c*(.8+R()*.4)),ex}}
function assignCoaches(){
 const used=new Set([S.me.coachId]);S.pro.forEach(p=>p.co=null);
 const pool=S.coaches.filter(c=>!used.has(c.id)).sort((a,b)=>b.q-a.q||R()-.5);
 const ord=ORD.pro.length?ORD.pro:S.pro.map(p=>p.id);let i=0;
 const keepFree=new Set(pool.filter(c=>c.q>=4&&R()<.15).map(c=>c.id));const pool2=pool.filter(c=>!keepFree.has(c.id));
 for(const id of ord){if(i>=pool2.length-25)break;const p=IDX.get(id);if(p&&R()<.92){p.co=pool2[i].id;i++}}
 if(S.me&&!S.ended&&keepFree.size){const b=[...keepFree].map(id=>COI.get(id)).filter(Boolean).sort((a,b)=>b.q-a.q)[0];if(b)news(`🧑‍🏫 Mercado: ${flag(b.c)} ${b.n} (${'★'.repeat(b.q)}) terminou o contrato e está livre.`)}
}
const freeCoaches=()=>{const busy=new Set(S.pro.map(p=>p.co).filter(Boolean));return S.coaches.filter(c=>!busy.has(c.id)&&c.id!==S.me.coachId&&!c.club)};
function hireCoach(id){const c=COI.get(id),m=S.me;if(!c)return;const r=myRank('pro')||9999,j=meAge()<=18?(myRank('jr')||9999):9999;
 if(CREQ[c.q]&&r>CREQ[c.q]&&j>CREQ[c.q]/10){TOAST=`${c.n} só aceita ${G('jogadores','jogadoras')} do top ${CREQ[c.q]}`;render();return}
 const bot=S.pro.find(p=>p.co===id),fee=bot?c.sal*10:0;if(m.money<fee+c.sal){TOAST='Dinheiro insuficiente';render();return}
 m.money-=fee;if(bot){bot.co=null;const alt=freeCoaches().filter(x=>x.q<=c.q).sort((a,b)=>b.q-a.q)[0];if(alt)bot.co=alt.id}
 m.coachId=id;m.coach=c.q;m.cTrust=70;m.cUntil=S.w+52;news(`🧑‍🏫 Novo treinador: ${flag(c.c)} ${c.n} (${COACH[c.q].n}).${bot?` Ele deixou ${bot.n} (multa de ${money(fee)}).`:''}`);
 addPost({a:MEDIA[1][0],h:MEDIA[1][1],t:`🧑‍🏫 ${m.name} anuncia ${c.n} como novo treinador.${bot?` Ele trabalhava com ${bot.n}.`:''}`,k:'md'});save();render()}
function fireCoach(){const m=S.me;if(!m.coachId)return;const c=myCoach();news(`Você dispensou ${c.n}.`);m.coachId=null;m.coach=0;save();render()}
function bestTac(opp,surf){const a=S.me.attrs,p=IDX.get(opp);if(surf==='grass'&&a.vo>=55)return'sv';if(surf==='clay')return'def';if(p&&p.b<=-2)return'bh';if(p&&p.r>ovr()+3)return'agr';return'equil'}
const PHYSIO=[{n:'Sem fisioterapeuta',c:0},{n:'Fisio meio período',c:300},{n:'Fisio dedicado',c:1200}];
const CENTERS=[
 {n:'Clube do bairro',e:'🏘️',c:0,m:1,sp:null,d:'Quadras simples, sem custo.'},
 {n:'Centro regional',e:'🏟️',c:300,m:1.12,sp:'fi',d:'Estrutura boa e preparação física.'},
 {n:'Academia de saibro (Espanha)',e:'🇪🇸',c:1500,m:1.25,sp:'bh',d:'Escola de saibro: consistência e backhand.'},
 {n:'Academia na Flórida (EUA)',e:'🌴',c:1800,m:1.25,sp:'sv',d:'Quadra dura, saque potente e agressividade.'},
 {n:'Centro de alto rendimento',e:'🧠',c:4000,m:1.45,sp:'me',d:'Elite: psicólogo, análise de dados e recuperação.'}];
const LIFE={regrado:{n:'Regrado',e:'🥗',d:'Dorme cedo, foco total. +energia, comportamento melhora e a carreira dura mais.',en:4,bh:-.2,fol:0,c:0,hl:25},
 equil:{n:'Equilibrado',e:'⚖️',d:'Vida normal, sem exageros.',en:0,bh:0,fol:.1,c:0,hl:10},
 festeiro:{n:'Festeiro',e:'🎉',d:'Baladas e holofotes. +seguidores, −energia, mais polêmicas e a carreira fica mais curta.',en:-5,bh:.3,fol:.4,c:400,hl:-20}};
const TAC={
 equil:{n:'Equilibrada',d:'Sem riscos, sem surpresas.',sv:0,rt:0,v:2,en:0},
 agr:{n:'Agressiva',d:'Mais winners e mais erros. Boa contra quem é mais forte.',sv:2,rt:1.5,v:4.5,en:2},
 def:{n:'Defensiva',d:'Paciência no fundo. Rende no saibro, cansa mais.',sv:-1.5,rt:2,v:1.5,en:3,clay:1.5},
 sv:{n:'Saque e voleio',d:'Pressão na rede. Ótima na grama, ruim no saibro.',sv:1,rt:-1,v:3,en:1,grass:2.5,clay:-2,vo:1},
 bh:{n:'Atacar o backhand',d:'Explorar o lado fraco. Funciona melhor contra devolvedores.',sv:.5,rt:.5,v:2.5,en:1,vsRet:1.5}};
const SPONSORS=[
 {id:'vortex',n:'Raquetes Vórtex',e:'🎾',t:'Raquetes',pay:150,bon:500,req:{jr:60,pro:500},img:'any'},
 {id:'pulse',n:'Pulse Sportswear',e:'👕',t:'Vestuário',pay:450,bon:2000,req:{pro:250,fol:20000},img:'any'},
 {id:'turbo',n:'Energético Turbo',e:'⚡',t:'Bebida energética',pay:700,bon:2000,req:{fol:30000},img:'bad'},
 {id:'grifo',n:'Grifo Night',e:'🕶️',t:'Moda e baladas',pay:1500,bon:5000,req:{fol:60000},img:'bad'},
 {id:'meridiano',n:'Banco Meridiano',e:'🏦',t:'Banco',pay:1600,bon:8000,req:{pro:100},img:'calm'},
 {id:'nebula',n:'Nébula Games',e:'🎮',t:'Games',pay:1200,bon:3000,req:{fol:100000},img:'any'},
 {id:'altura',n:'Relógios Altura',e:'⌚',t:'Relógios de luxo',pay:5000,bon:25000,req:{pro:30},img:'calm'},
 {id:'aurora',n:'Aurora Automóveis',e:'🚗',t:'Carros',pay:9000,bon:40000,req:{pro:15},img:'any'}];
const MEDIA=[['Tênis News','@tenisnews'],['Bola Amarela','@bolaamarela'],['Ace Stats','@acestats'],['Fofoca do Tênis','@fofocadotenis'],['Rádio Quadra','@radioquadra']];

