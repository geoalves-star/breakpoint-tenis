// =============== botão avançar ===============
function fabAdvance(){if(S.tour){go('home');return}if(S.modals.length){render();return}if(S.busy===S.w){endWeek();render();return}const fut=Object.keys(S.plan).some(w=>+w>=S.w);if(fut){autoAdvance();return}if(S.me.injury>0||S.me.energy<45)rest(true);else train(true);TAB='home';render();window.scrollTo(0,0)}
function fabView(){if(!S||!S.me||S.ended||MENU||IM||LIVE||INMENU||S.modals.length)return'';const lbl=S.tour?(TAB==='home'?'':'Ir para a partida'):Object.keys(S.plan).some(w=>+w>=S.w)?'Avançar até o torneio':'Avançar semana';if(!lbl)return'';return `<button class="fab" onclick="fabAdvance()">${lbl} <span>▸</span></button>`}

