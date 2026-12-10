// =============== v4.3: sala de imprensa ===============
const COLS=[['Beto Linhares','Diário do Saibro'],['Clara Moura','Revista Ponto Final'],['Rafa Quadra','Podcast Fundo de Quadra']];
function pressCol(k,c){try{const m=S.me;if(!m||S.ended)return;S.press=S.press||[];if(S.press.some(x=>x.k===k&&x.w>S.w-4))return;c=c||{};const nm=m.name,f=nm.split(' ')[0],cn=COUNTRIES[m.c][1];
 const T={elected:[1,'A voz que faltava no vestiário',`Eleit${G('o','a')} para o Conselho de Jogadores, ${nm} chega com a bandeira de ${c.plat||'mudanças'}. Agora vem a parte difícil: transformar discurso em regra aprovada.`],
  lostEl:[-1,'Campanha sem força',`${nm} tentou uma vaga no Conselho de Jogadores, mas o vestiário não comprou a ideia. Faltou apoio entre os colegas, e talvez sobrou pressa.`],
  lawY:[1,`${c.rule||'Nova regra'}: vitória de ${f}`,`A proposta de ${nm} passou no Conselho por ${c.y} a ${c.n}. Quem ganha com a mudança já comemora; quem perdeu promete voltar ao assunto.`],
  lawN:[-1,'Derrota no Conselho',`${nm} levou "${c.rule||'a proposta'}" à votação e perdeu por ${c.n} a ${c.y}. O recado do vestiário foi claro.`],
  declTeam:[-1,'Faltou vestir a camisa',`${nm} recusou a convocação para a ${TEAMN()}. Pode até fazer sentido para o calendário, mas a torcida de ${cn} não costuma esquecer.`],
  skip:[-1,'Trocou a torcida pela agenda',`${nm} deixou de lado o ${c.alt} para jogar o ${c.ev}. Em casa, a escolha pegou mal.`],
  provoc:[-1,'Língua afiada',`As declarações de ${nm} rendem cliques, mas cada frase atravessada vira munição para os adversários e afasta patrocinadores.`],
  title:[1,`${f} merece o destaque`,`O título em ${c.ev} confirma o que já se via nas últimas semanas: ${nm} está jogando com outra confiança.`],
  slump:[-1,'Fase para esquecer',`São ${c.n} derrotas seguidas para ${nm}. Ainda não é crise, mas a equipe precisa encontrar respostas logo.`],
  teamY:[1,`${f} pela ${cn}`,`Quando o país chamou, ${nm} respondeu. Atitude que conta pontos com a torcida e com a federação.`]}[k];if(!T)return;
 const col=pick(COLS);S.press.unshift({w:S.w,k,a:col[0],o:col[1],tone:T[0],t:T[1],b:T[2]});S.press=S.press.slice(0,30)}catch(e){}}
function pressView(){const P=S.press||[],H=S.news.filter(n=>/^(🏆|📈|⚔️|🔁|🏅|🏛️|🗣️|📜|🚀|🎆)/.test(n.t)).slice(0,6);
 return `<div class="card"><h3>📰 Manchetes</h3>${H.map(n=>`<div class="small" style="padding:6px 0;border-bottom:1px solid var(--line)">${n.t}<div class="xs mut">${wkDate(n.w)}</div></div>`).join('')||'<div class="small mut">Sem manchetes por enquanto.</div>'}</div>
 <div class="sec-t" style="margin:12px 4px 6px">Colunas de opinião</div>${P.map(c=>`<div class="card"><div class="row" style="gap:10px"><div class="av sm" style="display:flex;align-items:center;justify-content:center;font-weight:800;background:var(--card2)">${c.a.split(' ').map(x=>x[0]).join('')}</div><div style="flex:1;min-width:0"><b class="small">${esc(c.a)}</b><div class="xs mut">${esc(c.o)} · ${wkDate(c.w)}</div></div><span class="xs ${c.tone>0?'win':'loss'}" style="font-weight:700">${c.tone>0?'ELOGIO':'CRÍTICA'}</span></div><h4 style="margin:10px 0 4px">${esc(c.t)}</h4><p class="small" style="margin:0">${esc(c.b)}</p></div>`).join('')||'<div class="card small mut">Os colunistas ainda não escreveram sobre você. Decisões polêmicas, títulos e o Conselho de Jogadores rendem colunas.</div>'}`}

