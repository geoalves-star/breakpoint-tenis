# Breakpoint Tênis — instruções para o Claude

Jogo de navegador de carreira no tênis (ATP e WTA), do juvenil à aposentadoria. Autor: Geovanne.
Site oficial: https://breakpoint-vercel-one.vercel.app (publicado pela Vercel a cada envio para o `main`).

## Como falar com o Geovanne

- Responda sempre em português do Brasil e comece a resposta chamando-o pelo primeiro nome: "Geovanne, ...".
- Ele não é programador no dia a dia do jogo: explique o que mudou para quem joga, não o código.
- Ao terminar uma versão, mande um resumo curto: o que mudou, o que foi testado e o que ficou de fora.

## Regras do jogo que não mudam

- Nenhum nome, foto ou logo de jogador real. Nomes de torneios, cidades e estádios reais são permitidos.
- Todas as marcas (patrocínios, raquetes, roupas, clubes) são inventadas.
- Nomes que o próprio jogador importa ficam só no aparelho dele (editor de jogadores e pacotes da comunidade).
- A linha de crédito é "Criado por Geovanne".
- Nunca envie o e-mail do Geovanne para lugar nenhum.
- Criar banco na Upstash, aceitar termos ou qualquer coisa que gere custo: só com permissão explícita dele.
- O jogo é em português, com tradução para inglês e espanhol (veja "Traduções").
- Ilustrações são SVG desenhado no próprio código. Nada de fotos ou imagens baixadas da internet.

## Como o código está organizado hoje

- `index.html` (~2,2 MB) é o jogo inteiro e é a fonte da verdade. Não há build na Vercel.
- `dev/patches/` guarda o histórico: cada versão foi montada aplicando `batchNN.js` (módulos colados antes da linha
  `// =============== tutorial ===============`) e `patchNN.py` (trocas de texto) sobre a versão anterior.
  Esse caminho não é mais reproduzível sozinho: o arquivo-base `tenis46.html`, o `bc.css` atual e o `i18n_v68.py`
  não estão no repositório. Use a pasta só como referência de onde cada recurso nasceu (o comentário no topo de cada
  `batchNN.js` diz a versão e o assunto).
- O código cresceu em camadas: muitas funções são "embrulhadas" por versões posteriores, no padrão
  `{const _f=fn;fn=function(){...;return _f.apply(this,arguments)}}`. Antes de mudar uma função, procure todas as
  ocorrências de `fn=function` e `const _x=fn` para ver a cadeia inteira. Funções declaradas com `const` não podem
  ser reatribuídas.

### Primeira tarefa sugerida: reorganizar em módulos

Separar o `index.html` em arquivos de verdade (por exemplo `src/shell.html`, `src/css/*.css`, `src/js/NN-assunto.js`)
com um script simples que junta tudo e gera um `index.html` idêntico. Fazer em passos pequenos, conferindo a cada passo
que o arquivo gerado é igual byte a byte ao atual e que `dev/tests/smoke.js` continua passando. Só depois disso
começar a juntar as camadas de embrulho de cada função.

## Peças principais (nomes no código)

- Estado salvo: `S` (carreira), `S.me` (atleta), `S.pro` e `S.jr` (jogadores da IA), `IDX` (id → jogador), `RK`/`ORD` (rankings).
- Semana: `endWeek()`, `rest()`, `train()`, `enter(key)` (inscrição), `weekEvents(w)`, `entryStatus(ev)`.
- Partida: `playMatch()`, `LIVE` (partida em andamento), motor em `ePoint`/`simMatch`, ritmo em `BCPACE`.
- Telas: `render()` redesenha tudo em `#app`; abas em `TAB` (`home`, `tour`, `train`, `social`, `rank`, `me`) e
  subabas `TOURTAB`, `PROFTAB`, `RKTAB`, `SOCTAB`. Janelas pendentes ficam em `S.modals`.
- Textos em três idiomas no código novo: `L3(pt, en, es)`; idioma atual: `v5Lang()`.
- Central de ajuda e tour guiado: `BCTC`, `bcTourStart`, `bcHelpOpen` (v8.2).
- Ilustrações: `BASC` (cenas 400×170), `BAT` (miniaturas 48×48), `bcArt(cena, opções, classe)` (v8.3–8.4).
- Duplas: `S.dteams`, `bcDblWeek`, `bcDblUserRun` (v8.0–8.1). Renda extra e crédito: `bcXtraCard`, `BCCRED` (v8.2, v8.5).

## Traduções

O tradutor roda sobre o texto da tela: troca frases exatas em português por inglês ou espanhol e também aplica
expressões regulares para frases com partes variáveis. Para texto novo, prefira `L3('pt','en','es')` direto no código.
Se precisar traduzir um texto antigo em português, adicione a frase no dicionário do tradutor dentro do `index.html`
(procure por `V5I18N`) seguindo o formato das entradas existentes.

## Antes de publicar uma versão

1. Atualize `const VERSION='x.y'` no `index.html`.
2. Troque o nome do cache em `sw.js` (`breakpoint-vNNN` → próximo número), senão os celulares não recebem a atualização.
3. Rode os testes:
   - `node dev/tests/smoke.js` e `CIRC=WTA node dev/tests/smoke.js` (uma temporada simulada e todas as telas; precisa
     terminar com "sem erros de JavaScript"). Use `ANOS=3` para mudanças de equilíbrio.
   - Para mudanças visuais, abra o `index.html` num navegador com tela de celular (390×844) e confira as telas mexidas.
4. Commit no `main` com mensagem no formato `vX.Y: resumo em português`. A Vercel publica sozinha.
5. Outros ramos ganham um link de teste próprio na Vercel, sem mexer no site oficial.

## Equilíbrio (números de referência, v8.5)

Simulações de 7 a 10 temporadas deram, para o top 100 da IA: idade média 26–27 anos, 8–9 jogadores com 33 anos ou mais,
cerca de 3% dos juvenis com potencial 90+. Um jogador com potencial médio (70–77) chega entre o top 200 e o top 75
entre 21 e 23 anos. Abaixo de −US$ 15 mil de caixa, só dá para viajar para torneios perto de casa.
Se mexer em evolução, idade ou dinheiro, rode simulações longas e compare com esses números.
