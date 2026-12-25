// =============== v5.8: tutorial inicial refeito (6 passos, alinhado à tela nova) ===============
let V5TUTD=0;function v5TutFix(){if(V5TUTD)return;V5TUTD=1;TUT.length=0;TUT.push(
 {tab:'home',t:'👋 Bem-vindo ao Breakpoint Tênis!',d:'Você comanda uma carreira do juvenil ao topo do mundo. Toda semana são só 2 passos: escolher o que fazer (jogar um torneio, treinar ou descansar) e confirmar no botão grande.'},
 {tab:'home',t:'🔴 Pendências',d:'Se aparecer o cartão vermelho "Obrigatório antes de avançar", responda ali mesmo: a semana só segue depois disso. As pendências amarelas são opcionais, mas ajudam.'},
 {tab:'home',t:'📊 Seus números',d:'No topo ficam Ranking, Caixa, Energia e Confiança. Toque em qualquer um (no "?") para ver o que é. A linha embaixo é o ano: cada tracinho é uma semana.'},
 {tab:'tour',t:'🎾 Torneios',d:'Aqui está o calendário. Cada torneio diz se você entra direto, pelo qualifying ou só com convite. Até os 17 anos você joga o juvenil; depois decide quando virar profissional.'},
 {tab:'train',t:'💪 Equipe',d:'Treinador e equipe fazem você evoluir mais rápido, mas custam dinheiro toda semana. Comece com pouco e contrate conforme os prêmios entram.'},
 {tab:'home',t:'🏁 Na partida',d:'Antes de cada jogo: "Entrar em quadra" para jogar em tempo real, ou "Preparar partida" para escolher assistir, simular e a tática. Dúvidas? Menu ☰ → "O que é cada coisa". Boa sorte!'});}
{const _tv=tutView;tutView=function(){v5TutFix();return _tv()}}{const _tg=tutGo;tutGo=function(i){v5TutFix();return _tg(i)}}

// ---------- guias em passos nas abas Torneios e Equipe ----------
// v8.8: o guia abre sozinho só na primeira vez (por aparelho); depois fica recolhido, a não ser que o jogador abra
let V5GD={};
function v5GuideCard(id,title,steps,extra){OPTS.gdSeen=OPTS.gdSeen||{};
 if(!(id in V5GD)){const seen=OPTS.gdSeen[id]||(OPTS.gdOff&&OPTS.gdOff[id]);V5GD[id]=!seen;if(!OPTS.gdSeen[id]){OPTS.gdSeen[id]=1;try{localStorage.setItem('breakpoint_opts',JSON.stringify(OPTS))}catch(e){}}}
 let tour=false;try{tour=!!BCTR}catch(e){}
 return `<details class="v5gd"${V5GD[id]||tour?' open':''} ontoggle="V5GD['${id}']=this.open"><summary><b>${title}</b><i>›</i></summary><div class="v5gdb">${steps.map((t,i)=>`<div class="v5step"><span class="v5stn">${i+1}</span><div><b>${t[0]}</b><small>${t[1]}</small></div></div>`).join('')}${extra||''}</div></details>`}
{const _tw=tourWeekView;tourWeekView=function(){const s=_tw();try{if(TOURTAB&&TOURTAB!=='week')return s;
 const leg=`<div class="v5leg"><span><b class="lg g">Inscrever</b> você entra direto na chave</span><span><b class="lg y">Qualifying</b> precisa ganhar o quali antes</span><span><b class="lg b">Pedir convite</b> só entra se o torneio aceitar</span><span><b class="lg r">Sem ranking</b> ainda não dá para entrar</span></div>`;
 return v5GuideCard('tour','Como escolher um torneio',[['Veja os torneios desta semana','Cada cartão mostra categoria, piso, pontos, prêmio e o custo da viagem saindo da sua base.'],['Confira o botão de cada um','O texto do botão diz como você entra (veja abaixo).'],['Toque para se inscrever','A partida aparece na aba Semana. Só dá para jogar um torneio por semana.']],leg)+s}catch(e){return s}}}
{const _tr=trainView;trainView=function(){const s=_tr();try{const c=weekCost(),inc=fedSupport()+sponPay()+brandInc();
 const g=v5GuideCard('train','Como montar sua equipe',[['Escolha o plano de treino','Use um modelo pronto e a intensidade. Depois o jogador segue sozinho, toda semana.'],['Contrate um treinador primeiro','É quem mais acelera a evolução. Os de mais estrelas só aceitam quem tem ranking melhor.'],['Acompanhe o custo','Toda a equipe é paga por semana. Contrate o resto conforme os prêmios entram.']],`<div class="v5gdm"><span>Gasto por semana<b>${money(c)}</b></span><span>Entra por semana<b>${money(inc)}</b></span><span>Caixa<b>${money(S.me.money)}</b></span></div><div class="xs mut" style="margin-top:6px">Viagens de torneio são cobradas à parte, quando você se inscreve.</div>`);const i=s.indexOf('</section>');return i>=0?s.slice(0,i+10)+g+s.slice(i+10):g+s}catch(e){return s}}}

