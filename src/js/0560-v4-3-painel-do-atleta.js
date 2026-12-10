// =============== v4.3: painel do atleta ===============
function dashVals(){const m=S.me,H=S.hist.filter(h=>h.tier!=='TEAM').slice(0,10);return{forma:H.length?Math.round(H.filter(h=>h.win).length/H.length*100):50,moral:Math.round(m.conf??50),img:Math.round(m.app??50),torc:crowdScore(),fis:Math.round(m.energy),fed:Math.round(m.fed??50),fin:Math.round(m.money),spo:sponPay()}}
function dashSnap(){if(!S.me||S.ended)return;S.me.dsh=dashVals()}
function crowdScore(){const m=S.me;return clamp(Math.round((m.app??50)+((m.boo||0)>S.w?-30:0)),0,100)}
function dashCard(){if(S.ended||S.tour)return'';const v=dashVals(),p=S.me.dsh||v,esp=LVL()==='esp';
 const ar=(k,inv)=>{const d=v[k]-p[k];if(Math.abs(d)<(k==='fin'||k==='spo'?1:1))return'<i class="mut">●</i>';const up=d>0;return `<i class="${up?'win':'loss'}">${up?'▲':'▼'}${esp&&k!=='fin'&&k!=='spo'?Math.abs(d):''}</i>`};
 const bar=x=>`<div class="dbar"><u style="width:${clamp(x,0,100)}%;background:${x<30?'var(--bad)':x<55?'var(--gold)':'var(--acc)'}"></u></div>`;
 const tl=(k,l,val,b)=>`<div class="dt"><span>${l}</span><b>${val} ${ar(k)}</b>${b!=null?bar(b):''}</div>`;
 const tc=v.torc>=70?'Aplaude':v.torc>=40?'Neutra':'Vaia';
 const grid=`<div class="dgrid">${tl('forma','Forma',v.forma,v.forma)}${tl('moral','Moral',v.moral,v.moral)}${tl('img','Imagem',v.img,v.img)}${tl('torc','Torcida',esp?v.torc:tc,v.torc)}${tl('fis','Físico',v.fis+'⚡',v.fis)}${tl('fed','Federação',v.fed,v.fed)}${tl('fin','Dinheiro',(v.fin<0?'−$':'$')+kfmt(Math.abs(v.fin)),null)}${tl('spo','Patrocínio',v.spo?'$'+kfmt(v.spo)+'/sem':'—',null)}</div><div class="xs mut" style="margin-top:6px">Forma = vitórias nas últimas 10 partidas. As setas comparam com o começo da semana. Temporada: ${seasonLoad()} torneio(s) em 12 meses${seasonLoad()>22?' <b class="loss">(acima de 22: o corpo sente e o risco de lesão sobe)</b>':' (ideal: até 22)'}.${(S.me.boo||0)>S.w?' 🗣️ A torcida está na bronca com você.':''}</div>`;
 return acc('dash','📊 Painel do atleta',`forma ${v.forma} · moral ${v.moral} · torcida ${tc.toLowerCase()}`,grid,true)}

