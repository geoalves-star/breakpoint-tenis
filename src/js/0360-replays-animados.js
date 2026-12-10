// =============== replays animados ===============
let REPO=null,REPRAF=0;
function repMount(){if(REPRAF)cancelAnimationFrame(REPRAF);REPRAF=0;const cv=document.getElementById('repc');if(!cv||!LIVE||REPI==null)return;const rep=(LIVE.res.reps||[])[REPI];if(!rep)return;
 if(!REPO||REPO.rep!==rep){REPO={rep,I0:{ev:LIVE.ev,stage:LIVE.stage||'',ball:{...rep.r,key:rep.key},anim:true,opp:LIVE.opp,ptn:(rep.sd||1)%2,E:null}}}
 const tick=now=>{REPRAF=0;const c=document.getElementById('repc');if(!c)return;let more=false;try{more=courtDraw(c,now,REPO.I0)}catch(e){console.error(e)}if(more)REPRAF=requestAnimationFrame(tick)};REPRAF=requestAnimationFrame(tick)}
function repPlay(){if(REPO)REPO.I0._C=null;repMount()}
