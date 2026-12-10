// =============== v5.9: metas da temporada — conversa de meio de ano com o treinador ===============
{const _af=applyFx;applyFx=function(fx){_af(fx);try{if(fx&&fx.v5g){const m=S.me,g=(S.goals||[]).find(x=>x.k==='rank');
 if(fx.v5g==='focus'){m.money-=fx.cost||0;S.v5gF=S.w+8;news('🎯 Bloco de treino focado nas metas: 8 semanas de treino mais eficiente.')}
 if(fx.v5g==='lower'&&g){g.v=niceN(g.v*1.5);g.t=`Terminar o ano no top ${g.v} do ranking ${g.cat==='pro'?CIRC():'juvenil'}`;g.rew='+3 confiança';g.low=1;m.conf=clamp((m.conf??50)+3,10,95)}
 if(fx.v5g==='keep'){m.conf=clamp((m.conf??50)+(fx.conf||0),10,95)}}}catch(e){}}}
// bloco focado: treino rende mais
{const _tr=train;train=function(){const r=_tr.apply(this,arguments);try{if(S.v5gF&&S.w<=S.v5gF){const a=S.me.attrs,k=pick(['sv','rt','fi','me']);a[k]=clamp(a[k]+.12,0,99)}}catch(e){}return r}}
// conversa no meio da temporada (semana 26) e alerta na reta final (semana 40)
/* camada de endWeek: agora dentro de endWeek(), em 0160-treino-semana.js */

