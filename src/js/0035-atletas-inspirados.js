// =============== atletas inspirados nos reais (v8.9) ===============
// Nomes fictícios, parecidos com os de tenistas do circuito, mas nunca iguais.
// Cada linha: [posição inicial no ranking, nome, país, ano e mês de nascimento, estilo (b: + sacador, − devolvedor),
//              piso favorito (0 duro, 1 saibro, 2 grama), canhoto (1), físico (0–1, opcional), destaques nos atributos].
// Usados só na criação do mundo; depois cada um envelhece, evolui e se aposenta como qualquer jogador da IA.
const BPSTARS={
ATP:[
 [1,'Alexandr Zvarev','DE',1997,4,3,0,0,.8,{bh:4,sv:2}],
 [2,'Yannik Sinter','IT',2001,8,1,0,0,.85,{bh:3,rt:3,fh:2}],
 [3,'Carlo Alcarez','ES',2003,5,0,1,0,.9,{fh:4,vo:3,fi:2}],
 [4,'Ben Shelten','US',2002,10,5,0,1,.75,{sv:6,fh:2}],
 [5,'Danil Medvedov','RU',1996,2,-4,0,0,.7,{rt:5,bh:3,vo:-3}],
 [6,'Arthur Fills','FR',2004,6,2,0,0,.75,{fh:3,sv:2}],
 [7,'Flavio Cobelli','IT',2002,5,-1,1,0,.7,{fh:2,fi:2}],
 [8,'Francis Tiafo','US',1998,1,1,0,0,.65,{fh:3,me:-2}],
 [9,'Tyler Fritsch','US',1997,10,4,0,0,.6,{sv:4,fh:3}],
 [10,'Rafa Jodal','ES',2006,9,0,1,0,.75,{fh:3,fi:2}],
 [11,'Félix Ozger-Aliassim','CA',2000,8,3,0,0,.75,{sv:4,fh:2}],
 [12,'Novac Dokovic','RS',1987,5,-3,0,0,.75,{rt:6,bh:4,me:6}],
 [13,'Alex de Minor','AU',1999,2,-4,0,0,.9,{fi:5,rt:3,sv:-3}],
 [14,'Lorenzo Musetto','IT',2002,3,-1,1,0,.6,{bh:4,vo:2}],
 [15,'Holgar Runé','DK',2003,4,1,1,0,.7,{bh:2,me:-1}],
 [16,'Jakub Mensek','CZ',2005,9,4,0,0,.6,{sv:5}],
 [17,'João Fonsenca','BR',2006,8,1,1,0,.7,{fh:5}],
 [18,'Jake Drapper','GB',2001,12,3,2,1,.55,{sv:3,fh:2}],
 [19,'Kasper Rudd','NO',1998,12,-1,1,0,.75,{fh:3,fi:2,vo:-2}],
 [20,'Andrei Rublov','RU',1997,10,0,0,0,.65,{fh:4,me:-3}],
 [22,'Tommy Pall','US',1997,5,0,2,0,.75,{fi:2,vo:2}],
 [24,'Francisco Cerondolo','AR',1998,8,-1,1,0,.7,{fh:4}],
 [25,'Alejandro Davidovic Fokino','ES',1999,6,-1,1,0,.75,{vo:2,me:-2}],
 [26,'Hubert Hurkasz','PL',1997,2,5,2,0,.55,{sv:5,vo:2}],
 [27,'Stefanos Tsitsapas','GR',1998,8,2,1,0,.65,{fh:3,vo:2,bh:-2}],
 [28,'Alexandr Bublek','KZ',1997,6,5,2,0,.5,{sv:5,me:-3}],
 [30,'Lerner Tienn','US',2005,12,-3,0,1,.7,{rt:3,bh:2}],
 [31,'Jiri Lehecki','CZ',2001,11,3,0,0,.6,{sv:2,fh:2}],
 [33,'Grigor Dimitrev','BG',1991,5,1,2,0,.55,{bh:3,vo:3}],
 [35,'Giovanni Mpetchi Perrigard','FR',2003,7,6,2,0,.45,{sv:7,rt:-3}],
 [40,'Karen Khachanoff','RU',1996,5,3,0,0,.6,{sv:3}],
 [44,'Sebastian Kordo','US',2000,7,2,0,0,.55,{bh:2}],
 [70,'Thiago Seyboth Wilde','BR',2000,3,2,1,0,.6,{fh:3}]],
WTA:[
 [1,'Elena Rybakova','KZ',1999,6,5,0,0,.7,{sv:6,me:2}],
 [2,'Mira Andreyeva','RU',2007,4,0,1,0,.8,{bh:3,me:2}],
 [3,'Arina Sabalenko','BY',1998,5,4,0,0,.75,{sv:4,fh:4}],
 [4,'Koko Gaff','US',2004,3,1,1,0,.9,{fi:5,bh:3,fh:-2}],
 [5,'Jessica Pegola','US',1994,2,-2,0,0,.65,{rt:3,bh:2}],
 [6,'Elina Svitolena','UA',1994,9,-3,1,0,.7,{fi:3,rt:3}],
 [7,'Lynda Noskova','CZ',2004,11,3,0,0,.65,{sv:3,fh:2}],
 [8,'Karolina Mochova','CZ',1996,8,1,2,0,.5,{vo:4,bh:2}],
 [9,'Iga Swiatec','PL',2001,5,-1,1,0,.85,{fh:4,fi:3}],
 [10,'Marta Kostiuk','UA',2002,6,0,1,0,.7,{bh:2}],
 [11,'Amanda Anissimova','US',2001,8,2,2,0,.6,{bh:4}],
 [12,'Maja Chwalinsky','PL',2001,8,-1,1,0,.7,{fi:2}],
 [13,'Iva Jovik','US',2007,12,0,0,0,.7,{bh:2}],
 [14,'Elise Mertons','BE',1995,11,-1,0,0,.65,{vo:2}],
 [15,'Alexandra Eyala','PH',2005,5,-2,0,1,.7,{rt:3}],
 [16,'Sorana Cirsteia','RO',1990,4,1,0,0,.55,{fh:2}],
 [17,'Jasmine Paolino','IT',1996,1,-3,1,0,.85,{fi:4,rt:2}],
 [18,'Qinwen Zhen','CN',2002,10,3,0,0,.7,{sv:3,fh:3}],
 [19,'Madison Kays','US',1995,2,4,0,0,.6,{sv:4,fh:3}],
 [20,'Belinda Bencich','CH',1997,3,0,0,0,.6,{rt:2}],
 [21,'Victoria Mbocko','CA',2006,8,3,0,0,.7,{sv:3}],
 [22,'Naomi Osaki','JP',1997,10,4,0,0,.55,{sv:4,fh:3}],
 [23,'Clara Tausen','DK',2002,12,3,0,0,.65,{sv:3}],
 [24,'Emma Navarra','US',2001,5,-1,0,0,.75,{fi:2}],
 [26,'Leyla Fernandes','CA',2002,9,-1,0,1,.75,{rt:2}],
 [27,'Emma Radukanu','GB',2002,11,0,0,0,.55,{rt:2}],
 [28,'Diana Schnaider','RU',2004,4,1,0,1,.65,{fh:2}],
 [29,'Maria Sakari','GR',1995,7,0,0,0,.8,{fi:3}],
 [32,'Ekaterina Alexandrovna','RU',1994,11,3,2,0,.6,{sv:3}],
 [34,'Paula Badoza','ES',1997,11,1,1,0,.55,{fh:2}],
 [36,'Jelena Ostapenka','LV',1997,6,2,1,0,.55,{fh:4,me:-3}],
 [40,'Beatriz Hadad Maya','BR',1996,5,1,1,1,.65,{fh:2,me:2}]]};
function bpStarsApply(){
 const L=BPSTARS[CIRC()==='WTA'?'WTA':'ATP'];if(!L||!S||!S.pro)return;
 for(const [rk,n,iso,y,mo,b,fs,lh,fit,ax] of L){
  const p=S.pro[rk-1],c=COUNTRIES.findIndex(x=>x[0]===iso);if(!p||c<0)continue;
  const age=2026-y+(mo===1?1:0);
  p.n=n;p.c=c;p.b=b;p.fs=fs;p.born=S.w-(2027-y)*52+Math.round((mo-1)*4.33);
  if(lh)p.hand='canhoto';if(ax)p.ax=ax;p.star=1;
  if(fit!=null){p.fit=fit;p.pk=clamp(Math.round(25+fit*6),25,32)}
  if(p.rt<=age+1)p.rt=Math.min(42,age+2);
  p.pot=age<27?clamp(p.r+(28-age)*1.1,p.r,95):p.r;
 }
}
