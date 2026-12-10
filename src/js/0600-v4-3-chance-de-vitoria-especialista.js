// =============== v4.3: chance de vitória (especialista) ===============
let WPC={};
function winProb(opp){const ev=curEv();if(!ev)return null;const key=`${S.w}|${opp}|${S.me.tac}|${ev.key}`;if(WPC.k===key)return WPC.v;const ce=CUR_EV;CUR_EV=ev;let w=0;const N=60;try{const t=TIERS[ev.tier],b5=!S.tour.q&&bo5Of(t);for(let i=0;i<N;i++){const r=simMatch(eff('me',ev.surf,S.me.tac,opp),eff(opp,ev.surf),b5,false);if(r.win)w++}}finally{CUR_EV=ce}WPC={k:key,v:Math.round(w/N*100)};return WPC.v}
function winProbCard(opp){if(LVL()!=='esp'||opp==null||!S.tour)return'';const v=winProb(opp);if(v==null)return'';return `<div class="small" style="margin-top:8px">🧠 Chance estimada de vitória com esta tática: <b class="${v>=50?'win':'loss'}">${v}%</b> <span class="xs mut">(60 simulações)</span></div>`}

