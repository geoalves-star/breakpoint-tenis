// =============== social ===============
const FAN_FIRST=['lu','gabi','rafa','duda','teo','nina','caio','bia','juju','pedrinho','mari','vini','leka','tati'];
const FAN_SUF=['tenis','ace','saibro','slice','topspin','dropshot','fanbr','break'];
function fan(){const h=pick(FAN_FIRST)+'_'+pick(FAN_SUF)+ri(1,99);return{a:h.replace(/_.*/,'').replace(/^./,c=>c.toUpperCase()),h:'@'+h}}
function addPost(p){
 const m=S.me,base=p.k==='me'?m.fol*.05:p.k==='md'?Math.max(200,m.fol*.02):Math.max(5,m.fol*.004);
 S.feed.unshift({...p,id:'p'+(S.nextId++),sd:ri(1,1e6),w:S.w,l:Math.round(base*(.5+R()*1.5)),r:Math.round(base*(.02+R()*.08)),cm:Math.round(base*(.01+R()*.05))});S.feed=S.feed.slice(0,80);
}
function fanPost(t){const f=fan();addPost({...f,t,k:'fan'})}
function socialAfterTour(ev,res){
 const m=S.me,t=TIERS[ev.tier],nm=m.name.split(' ')[0];
 if(res==='Campeão'){
  addPost({a:MEDIA[0][0],h:MEDIA[0][1],t:`🏆 ${m.name} ${flag(m.c)} conquista ${ev.name}! ${t.w>=4?'Que momento histórico!':'Mais um título na conta.'}`,k:'md'});
  fanPost(pick([`CHORANDO com esse título do ${nm} 😭🏆`,`Eu disse que o ${nm} ia ganhar!!! 🔥`,`${nm} é diferenciado, não tem jeito`,`que final foi essa meu deus`]));
  if(m.behav>60)fanPost(pick([`Pode ser marrento, mas joga MUITO 😂`,`ame ou odeie, o ${nm} entrega`]));
  const rv=rival();if(rv&&S.heat>55&&R()<.6)addPost({a:rv.n,h:handleOf(rv.n),t:pick(['Chave fácil essa semana, né? 🤷‍♂️',G('Parabéns ao campeão... nos vemos em breve 😏','Parabéns à campeã... nos vemos em breve 😏'),'Título é título. Mas quero ver contra mim.']),k:'rv',c:rv.c});
 }else if(t.w>=2.5&&['Qualifying','R128','R64','R32','Oitavas'].includes(res)){
  addPost({a:MEDIA[2][0],h:MEDIA[2][1],t:`${m.name} cai cedo em ${ev.name} (${res}).`,k:'md'});
  if(R()<.6)fanPost(pick([`${nm} precisa melhorar muito ainda 😬`,`calma galera, ele ainda é novo`,`não foi o dia do ${nm}`,`decepcionante...`]));
 }else if(['Final','Vice-campeão','Semifinal'].includes(res)){
  addPost({a:MEDIA[4][0],h:MEDIA[4][1],t:`Grande semana de ${m.name} em ${ev.name}: chegou à ${res==='Vice-campeão'?'final':'semifinal'}.`,k:'md'});
  fanPost(pick([`bateu na trave! próximo é nosso ${nm} 💪`,`orgulho demais 🥹`,`que evolução do ${nm}`]));
 }else if(R()<.35)fanPost(pick([`bora ${nm}!! 🎾`,`acompanhando o ${nm} desde o juvenil 👀`,`${nm} vai ser top 10, anota aí`]));
}
const POSTS=[
 {id:'thanks',n:'Agradecer a torcida',d:'Simpatia. +seguidores, imagem melhora.',fx:{folP:2,behav:-2},t:()=>pick(['Obrigado pelo carinho de sempre! Vocês são demais 🙏','Cada mensagem de vocês me dá força. Valeu! 💚'])},
 {id:'train',n:'Vídeo do treino',d:'Mostra dedicação. +seguidores.',fx:{folP:2.5},t:()=>pick(['Treino pesado hoje 💪🎾','Sem atalhos. Trabalho todo dia. 🔥','Dia de ajustar o saque 🎯'])},
 {id:'party',n:'Foto na balada',d:'Viraliza, mas pega mal. ++seguidores, comportamento piora.',fx:{folP:6,behav:6,en:-6},t:()=>pick(['Noite de comemorar 🥂🎉','Ninguém é de ferro 😎🍾','Vida é pra ser vivida 🕺'])},
 {id:'rival',n:'Provocar o rival',d:'Esquenta a rivalidade. +++seguidores, polêmica.',fx:{folP:7,behav:8,heat:15},t:()=>{const r=rival();return r?pick([`Alguns falam muito, outros ganham. ${handleOf(r.n)} 🤫`,`Ansioso pelo próximo confronto com ${handleOf(r.n)}. Já sei o resultado 😏`,`Rival? Não sabia que eu tinha um 🤷‍♂️`]):'Quem quer jogar comigo? 😏'}},
 {id:'spon',n:'Divulgar patrocinador',d:'Ganha uma comissão extra.',need:'spon',fx:{money:'spon',folP:.5},t:()=>{const c=S.me.spons[0];const sp=SPONSORS.find(x=>x.id===c.id);return `Treinando com o que há de melhor: ${sp.n} ${sp.e} #publi`}},
];
function doPost(id){
 const P=POSTS.find(x=>x.id===id),m=S.me;if(S.posted===S.w)return;
 const fx={...P.fx};if(fx.money==='spon'){const sp=SPONSORS.find(x=>x.id===m.spons[0].id);fx.money=sp.pay*2}
 addPost({a:m.name,h:handleOf(m.name),t:P.t(),k:'me',c:m.c,ph:{thanks:'selfie',train:'train',party:'party',rival:'vs',spon:'product'}[id]});applyFx(fx);S.posted=S.w;
 const nm=m.name.split(' ')[0];
 setTimeout(()=>{},0);
 if(id==='rival'){const r=rival();if(r){addPost({a:r.n,h:handleOf(r.n),t:pick(['Fala menos e joga mais 😂','Te espero na quadra. 🎾','Nem vou responder... ah, respondi 😅']),k:'rv',c:r.c});addPost({a:MEDIA[3][0],h:MEDIA[3][1],t:`🔥 TRETA! ${m.name} provocou ${r.n} nas redes e o rival respondeu.`,k:'md'})}}
 else if(id==='party')fanPost(pick([`${nm} curtindo enquanto deveria treinar 🙄`,`o cara é rockstar kkkk`,`deixa o menino viver!`]));
 else fanPost(pick([`${nm} sempre gente boa 💚`,`que orgulho desse cara`,`foco total 🔥`]));
 save();render();
}

