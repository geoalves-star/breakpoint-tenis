// =============== v4.3: níveis de jogo ===============
const LVLS=[['rapido','⚡ Rápido','Menos gestão: entrevistas, coletivas e eventos são respondidos sozinhos, a temporada é montada automaticamente e não há política no Conselho.'],['completo','🎾 Completo','O jogo inteiro, como sempre foi.'],['esp','🧠 Especialista','Tudo do Completo, mais números exatos: chance de vitória antes de cada partida, variação semanal do painel e o voto de cada jogador no Conselho.']];
const LVL=()=>(S&&S.lvl)||'completo';
function lvlChips(cur,set){return `<div class="chips">${LVLS.map(([k,l])=>`<button class="${cur===k?'on':''}" onclick="${set}='${k}';${set==='S.lvl'?'save();':''}render()">${l}</button>`).join('')}</div><div class="xs mut">${(LVLS.find(x=>x[0]===cur)||LVLS[1])[2]}</div>`}

