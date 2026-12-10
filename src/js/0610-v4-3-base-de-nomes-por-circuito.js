// =============== v4.3: base de nomes por circuito ===============
function nedStore(){try{return JSON.parse(localStorage.getItem(NKEY)||'null')}catch(e){return null}}
function nedBaseOf(circ){const b=nedStore();if(!b)return null;if(b.v===2)return b[circ]&&b[circ].auto?b[circ]:null;return b.auto?b:null}
const nedHasAuto=circ=>!!nedBaseOf(circ);
function nedSaveBase(base,circ){let o=nedStore();if(!o||o.v!==2)o={v:2};o[circ]={auto:1,...base};try{localStorage.setItem(NKEY,JSON.stringify(o))}catch(e){}}

