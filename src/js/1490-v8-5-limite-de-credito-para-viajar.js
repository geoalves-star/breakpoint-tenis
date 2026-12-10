// ===== v8.5: limite de crédito para viajar =====
// ninguém empresta sem fim: abaixo de −US$ 15 mil, só dá para ir a torneios cuja viagem caiba nesse limite.
const BCCRED=15000;
function bcTripNeed(ev){try{if(['FIN','EXH','OLY','TEAM'].includes(ev.tier))return 0;const t=tripOf(ev);return t&&!t.paid?(t.total||0):0}catch(e){return 0}}
{const _es=entryStatus;entryStatus=function(ev){const r=_es.apply(this,arguments);try{if(r&&r.ok&&S&&S.me&&!bcV2()&&!S.ended&&!(S.tour&&S.tour.key===ev.key)){const t=TIERS[ev.tier];if(t&&t.cat==='pro'){const need=bcTripNeed(ev);if(need>1200&&S.me.money-need< -BCCRED)return{ok:0,txt:'Sem dinheiro para a viagem',nocash:1}}}}catch(e){}return r}}
{const _xc=bcXtraCard;bcXtraCard=function(full){let h=_xc.apply(this,arguments);try{if(h&&S.me.money< -BCCRED*.5)h=h.replace('</p>',' '+L3(`Abaixo de −US$ ${(BCCRED/1000)} mil, você só consegue viajar para torneios perto de casa (viagem de até US$ 1.200).`,`Below −US$ ${BCCRED/1000}k, you can only travel to events close to home (trips up to US$ 1,200).`,`Por debajo de −US$ ${BCCRED/1000} mil, solo puedes viajar a torneos cerca de casa (viaje de hasta US$ 1.200).`)+'</p>')}catch(e){}return h}}

