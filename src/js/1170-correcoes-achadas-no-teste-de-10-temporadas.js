// =============== correções achadas no teste de 10 temporadas ===============
// quadra: cronômetros que disparam depois que a partida já fechou
{const _o=v5OppServe;v5OppServe=function(){if(!IM||!IM.E||!V5A)return;return _o.apply(this,arguments)}}
{const _c=v5ArcCommit;v5ArcCommit=function(){if(!V5A||!V5A.end||!IM||!IM.E)return;return _c.apply(this,arguments)}}
// caixa sempre em valores inteiros
{const _ew=endWeek;endWeek=function(){const r=_ew.apply(this,arguments);try{if(S&&S.me&&Number.isFinite(S.me.money))S.me.money=Math.round(S.me.money)}catch(e){}return r}}

