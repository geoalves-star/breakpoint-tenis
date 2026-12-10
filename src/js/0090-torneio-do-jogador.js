// =============== torneio do jogador ===============
let roundName=n=>({2:'Final',4:'Semifinal',8:'Quartas de final',16:'Oitavas de final'}[n]||`Rodada de ${n}`);
const resName=n=>({1:'Campeão',2:'Vice-campeão',4:'Semifinal',8:'Quartas',16:'Oitavas'}[n]||`R${n}`);
const STF=()=>S.me.staff||(S.me.staff={psy:0,nut:0,agt:0});const psyQ=()=>STF().psy||0;
const isPro=()=>!!(S.me&&(S.me.pro||meAge()>=19));
function turnPro(){const m=S.me;if(m.pro)return;m.pro=1;m.proW=S.w;const rj=myRank('jr');m.wc=m.wc||{n:0,gs:0};const add=rj&&rj<=5?3:rj&&rj<=20?2:rj&&rj<=60?1:0;m.wc.n+=add;
 news(`🎾 ${m.name} agora é ${G('tenista profissional','tenista profissional')}! A partir de hoje você entra no ranking ${CIRC()}.${add?` Pelo ranking juvenil (#${rj}) você recebeu ${add} convite(s) para ATP/Challengers.`:''}${meAge()<=18?' Você ainda pode disputar os Grand Slams juvenis até os 18 anos.':''}`);
 hl(`🎾 Estreia no profissional aos ${meAge()} anos`);
 addPost({a:MEDIA[0][0],h:MEDIA[0][1],t:`🚀 ${m.name} ${flag(m.c)} anuncia a transição para o circuito profissional aos ${meAge()} anos${rj?`, depois de chegar a #${rj} do ranking juvenil`:''}.`,k:'md'});m.fol=Math.round(m.fol*1.05);fixFol()}
function checkPro(){const m=S.me;if(!m||S.ended||m.pro)return;const a=meAge();
 if(a>=19){turnPro();return}
 if(a>=17&&!m.proAsk){m.proAsk=1;const rj=myRank('jr');S.modals.push({k:'Carreira',e:'🎾',ti:'Hora de virar profissional?',q:`Aos ${a} anos você já pode entrar no circuito profissional${rj?` (hoje você é #${rj} do ranking juvenil)`:''}. No profissional você joga ITF, Challengers e ${CIRC()}, entra no ranking oficial e só pode voltar ao juvenil nos Grand Slams juvenis. Se preferir, siga no juvenil e decida depois (até os 19 anos a transição é automática).`,o:[{l:'Ingressar no profissional',t:'Entra no ranking '+CIRC()+'; juvenil só nos Slams juvenis',fx:{turnPro:1}},{l:'Seguir no juvenil por enquanto',t:'Você pode virar profissional na aba Torneios quando quiser',fx:{}}]})}}
function entryStatus(ev){
 const t=TIERS[ev.tier];
 if(t.cat==='jr'&&meAge()>18)return{ok:0,txt:'Acima da idade'};
 if(t.cat==='jr'&&isPro()&&ev.tier!=='JGS')return{ok:0,txt:'Você já é profissional'};
 if(ev.tier==='JGS'&&isPro()&&(myRank('pro')||999)<=100)return{ok:0,txt:'Top 100 não joga juvenil'};
 if((S.me.susp||0)>S.w)return{ok:0,txt:`Suspenso (${S.me.susp-S.w} sem.)`};
 if(t.cat==='pro'&&!isPro())return{ok:0,txt:meAge()<17?'Profissional a partir dos 17':'Vire profissional para jogar'};
 const r=myRank(t.cat)??1e6;
 if(t.cat==='pro'&&['M15','M25'].includes(ev.tier)&&r<=150)return{ok:0,txt:'Ranking alto demais'};
 if(t.cat==='pro'&&ev.tier.startsWith('C')&&r<=30)return{ok:0,txt:'Ranking alto demais'};
 if(ev.tier==='OLY'){const top=teamOf(S.me.c);return r<=120&&top.includes('me')?{ok:1,main:1,txt:'Representar o país'}:{ok:0,txt:r<=120?'Fora da cota do país':'Ranking insuficiente'}}
 if(ev.tier==='EXH'){const r0=myRank('pro');return r0&&r0<=20?{ok:1,main:1,txt:'Aceitar o convite'}:{ok:0,txt:'Só convidados (top 20)'}}
 if(ev.tier==='FIN'){const rr=raceRank();return rr&&rr<=8?{ok:1,main:1,txt:'Classificado pela Race'}:{ok:0,txt:rr?`#${rr} na Race (top 8)`:'Fora da Race'}}
 if(r<=t.cut)return{ok:1,main:1,txt:'Inscrever'};
 const wc=S.me.wc||{n:0,gs:0};if(t.cat==='pro'&&((ev.tier==='GS'&&wc.gs>0)||(['A250','A500','C175','C125','C100','C75','C50'].includes(ev.tier)&&wc.n>0)))return{ok:1,main:1,wc:1,txt:'Usar convite'};
 if(t.q&&r<=t.q)return{ok:1,main:0,txt:'Qualifying'};
 return{ok:0,txt:'Sem ranking'};
}
