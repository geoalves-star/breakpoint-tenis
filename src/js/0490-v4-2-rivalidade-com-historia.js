// =============== v4.2: rivalidade com história ===============
function h2hCard(opp){if(opp==null)return'';const H=S.hist.filter(h=>h.o===opp).slice(0,3);const rv=opp===S.rival;if(!H.length&&!(rv&&S.rvRev))return'';
 return `<div class="card" style="margin:10px 0 0;padding:10px 12px;${rv?'border-color:var(--pink,#ff5fa2)':''}"><div class="mk">${rv?'⚔️ Histórico da rivalidade':'📜 Últimos confrontos'}</div>${H.map(h=>`<div class="small" style="margin-top:4px"><b class="${h.win?'win':'loss'}">${h.win?'V':'D'}</b> ${esc(h.e)}${h.rd?' · '+esc(h.rd):''} · ${h.s}</div>`).join('')}${rv&&S.rvRev?`<div class="xs" style="margin-top:6px;color:var(--gold)">🔁 Revanche da final de ${esc(S.rvRev.e)}: motivação extra no saque e na devolução.</div>`:''}</div>`}

