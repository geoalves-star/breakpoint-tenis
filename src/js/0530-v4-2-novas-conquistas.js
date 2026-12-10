// =============== v4.2: novas conquistas ===============
ACH.push(
 ['bigw','🎯','Gigante abatido','Vença um top 10',m=>!!m.st.b10],['kingw','👊','Derrubou o rei','Vença o número 1 do mundo',m=>!!m.st.b1],
 ['homet','🏠','Campeão em casa','Ganhe um título no seu país',m=>(m.st.homeT||0)>=1],['world','✈️','Volta ao mundo','Jogue em 15 países diferentes',m=>(m.st.ctry||[]).length>=15],
 ['miles','🛫','Milhas de ouro','Viaje 250 mil km na carreira',m=>(m.st.km||0)>=250000],['rainw','🌧️','Dança na chuva','Vença uma partida interrompida pela chuva',m=>(m.st.rainW||0)>=1],
 ['press','🎤','Queridinho da imprensa','Responda 15 perguntas em coletivas',m=>(m.st.press||0)>=15],['rev','🔁','Revanche','Vença o rival depois de perder uma final para ele',m=>(m.st.rev||0)>=1],
 ['bagel','🥯','Pneu','Vença um set por 6-0',m=>!!m.st.bagel],['tb3','🧠','Nervos de aço','Vença 3 tie-breaks numa partida',m=>!!m.st.tb3],['cb','💫','Virada','Vença depois de perder o primeiro set',m=>!!m.st.cb],
 ['stk10','📈','Embalado','10 vitórias seguidas',m=>(m.st.stkB||0)>=10],['hero','🛡️','Herói da pátria','Vença 5 partidas pela seleção',m=>(m.st.teamW||0)>=5],
 ['retro','🎬','Retrospectiva','Veja a retrospectiva de uma temporada',m=>!!m.st.retro],['share','📲','Viralizou','Gere um card para compartilhar',m=>!!m.st.shared],['board','🤝','Desafio aceito','Compare o placar da temporada com um amigo',m=>!!m.st.board],
 ['cm1','🧑‍🏫','Mentor','Tenha um aluno além do atleta principal',m=>!!(S.cm&&(S.cm.pupN||0)>=1)],['cmteam','👥','Equipe completa','Treine 3 atletas ao mesmo tempo',m=>!!(S.cm&&cmPups().length>=CMMAX)],
 ['cmy','🏅','Treinador do Ano','Ganhe o prêmio de Treinador do Ano',m=>!!(S.cm&&(S.cm.awards||[]).length)],['cmback','🔄','Volta por cima','Recomece com outro atleta depois de uma demissão',m=>!!(S.cm&&(S.cm.backs||0)>=1)],
 ['cmacad','🏟️','Centro de excelência','Construa a academia de alto rendimento',m=>!!(S.cm&&(S.cm.acad||0)>=3)],['cmpt','🎓','Formador de campeões','Um aluno seu ganha um título',m=>!!(S.cm&&(S.cm.pupT||0)>=1)]);
Object.assign(RARE,{bigw:1,kingw:2,homet:1,world:1,miles:2,rainw:1,press:1,rev:2,bagel:0,tb3:2,cb:1,stk10:1,hero:2,retro:0,share:0,board:0,cm1:1,cmteam:2,cmy:2,cmback:1,cmacad:2,cmpt:2});

