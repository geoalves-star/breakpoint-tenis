// =============== v4.3: conquistas ===============
ACH.push(['cnel','🏛️','Voz do vestiário','Seja eleito para o Conselho de Jogadores',m=>!!(S.cn&&S.cn.terms)],['cnlaw','📜','Legislador','Aprove uma regra no Conselho',m=>!!(S.cn&&(S.cn.laws||[]).length)],['cn3','⚖️','Reformista','Aprove 3 regras no Conselho',m=>!!(S.cn&&(S.cn.laws||[]).length>=3)],['fed90','🤝','Queridinho da federação','Chegue a 90 de relação com a federação',m=>(m.fed??50)>=90],['idol','👏','Ídolo da torcida','Chegue a 90 de imagem pública',m=>(m.app??50)>=90]);
Object.assign(RARE,{cnel:1,cnlaw:2,cn3:3,fed90:2,idol:2});

