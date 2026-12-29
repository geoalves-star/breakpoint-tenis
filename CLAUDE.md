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

- O jogo é escrito na pasta `src/`, e o `index.html` da raiz é **gerado** a partir dela por `node dev/build.js`
  (só Node, sem bibliotecas). A Vercel não roda build: o `index.html` gerado vai junto no commit.
  - `src/shell.html`: o esqueleto da página (cabeçalho, metas, ícone) com marcadores `<!-- @include caminho -->`.
  - `src/css/`: os quatro blocos de estilo, na ordem da página (`01-base`, `02-v5`, `03-fonts` com as fontes
    embutidas, `04-bc` com o visual "transmissão").
  - `src/js/NNNN-assunto.js`: o script do jogo em 158 módulos, um por seção `// ===== ... =====` do código antigo,
    juntados em ordem alfabética do nome. Os números vão de 10 em 10 para caber código novo no meio
    (por exemplo `1495-v8-6-assunto.js` entra antes de `1500-tutorial.js`, onde os `batchNN.js` eram colados).
    Os módulos não são independentes: tudo roda num único `<script>`, então a ordem importa.
- Nunca edite o `index.html` direto. Mude `src/`, rode `node dev/build.js` e faça o commit dos dois.
  `node dev/build.js --check` diz se o `index.html` está igual ao que `src/` gera.
- Onde estão algumas coisas: `const VERSION` em `src/js/0330-opcoes-do-jogador.js`; dicionários do tradutor
  (`V5I18N`) em `1090-v5-9-idiomas-...`, `1220-v6-7-traducoes-...` e `1280-v6-8-traducao-...`.
- `dev/patches/` guarda o histórico: cada versão foi montada aplicando `batchNN.js` (módulos colados antes da linha
  `// =============== tutorial ===============`) e `patchNN.py` (trocas de texto) sobre a versão anterior.
  Esse caminho não é mais reproduzível sozinho: o arquivo-base `tenis46.html`, o `bc.css` atual e o `i18n_v68.py`
  não estão no repositório. Use a pasta só como referência de onde cada recurso nasceu (o comentário no topo de cada
  `batchNN.js` diz a versão e o assunto).
- O código cresceu em camadas: muitas funções são "embrulhadas" por versões posteriores, no padrão
  `{const _f=fn;fn=function(){...;return _f.apply(this,arguments)}}`. Antes de mudar uma função, procure todas as
  ocorrências de `fn=function` e `const _x=fn` em `src/js/` para ver a cadeia inteira. Funções declaradas com `const`
  não podem ser reatribuídas.

### Camadas já juntadas e próximas

As funções mais empilhadas já foram juntadas em uma função só, que mostra em ordem o que roda antes e depois do
núcleo (`xxxCore`), com o número do módulo de onde veio cada parte entre colchetes:
`endWeek` (32 camadas, em `0160-treino-semana.js`), `render` (24, em `1560-interface.js`), `applyFx` (17, em
`0140-modais-...`) e `newYear` (13, em `0160-treino-semana.js`). No lugar das camadas antigas ficou um comentário
`/* camada de ...: agora dentro de ... */`. Para mexer no fechamento da semana, por exemplo, mude `endWeek` ou
`endWeekCore` direto; não crie embrulho novo.

Atenção: além do padrão `{const _f=fn;fn=function(){...}}`, há embrulhos por nome em listas, como
`for(const fn of ['rest','train',...]){const f=window[fn];window[fn]=function(){...}}` (módulos 0980, 1290, 1380).
Procure também `window[` antes de juntar uma função.

Próximas da fila: `newGame` (11), `eff` (11), `render0` (10), `v5Match` e `userMatch` (8 cada). Junte uma por vez e
confira com o teste de equivalência (abaixo): o jogo tem que sair idêntico.

### Teste de equivalência

`node dev/tests/equiv.js ANTIGO.html` joga as mesmas carreiras (ATP, WTA e técnico, com e sem modo silencioso)
na versão antiga e no `index.html` atual, com o mesmo sorteio, e compara semana a semana o estado salvo inteiro
e o desenho da tela. Use para qualquer mudança que não deveria alterar o jogo. Para comparar com o site publicado:
`git show origin/main:index.html > /tmp/antigo.html && ANOS=3 SEMENTES=1,2,3 node dev/tests/equiv.js /tmp/antigo.html`.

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

## Cena: a tela das decisões (v8.11)

O traço, as pessoas e a tela de decisão vêm do Set Point Vôlei e formam um kit comum, que não conhece o jogo e serve
para os outros jogos do Geovanne.

- Kit: `src/js/1493-kit-cena.js` (`KIT`: pessoas `fig`/`look`, salas `rooms`, tela `decision`, sorteio sem repetir `vary`)
  e `src/css/05-kit-cena.css` (cores nas variáveis `--k-*`; o Breakpoint usa verde).
- Adaptação ao tênis: `1494-v8-11-cena-salas.js` (salas), `-telas.js` (`kcOf` diz sala, quem fala e opções de cada
  janela; devolve `null` para manter a janela antiga) e `-textos.js` (falas).
- Texto novo: uma linha `'português|inglês|espanhol'`. Eventos em `KCEV`, entrevistas em `KCIV`, outras janelas em `KCX`,
  frases fixas em `KCS`. `{nome}` vira o valor e `{o/a}` escolhe o gênero pelo circuito.
- A janela em `S.modals` não muda; a versão sorteada fica em `md.kv` e a memória do que já saiu em `S.kfr`.
- Antes da escolha aparecem só o custo em dinheiro e as semanas parado. O resto do efeito aparece na reação, depois.
- Os botões da Cena chamam `kcAns(i)`. `answer(i)` continua sem reação, para as respostas automáticas.
- Para conferir que uma mudança só na Cena não altera a carreira: `SEMCENA=1` no teste de equivalência.

## Jogar agora: a abertura (v8.12)

Quem abre o jogo sem carreira e sem ter visto a abertura escolhe um tenista e joga os últimos pontos de um tie-break
(4 a 4, final em Miami) na quadra de verdade. Depois dá nome e país e a carreira começa aos 14 anos.
Tudo em `src/js/1496-v8-12-jogar-agora.js` e `src/css/06-jogar-agora.css`. `BCDM` guarda a abertura em andamento: enquanto
ela existe, `save`/`saveNow` não gravam nada. `localStorage.bp_ini812` marca quem já viu. No menu, "Jogar um tie-break de
2 minutos" abre de novo. Teste: `node dev/tests/abertura.js`. Avisos desenhados na quadra são traduzidos por `BCCVT`.

## Traduções

O tradutor roda sobre o texto da tela: troca frases exatas em português por inglês ou espanhol e também aplica
expressões regulares para frases com partes variáveis. Para texto novo, prefira `L3('pt','en','es')` direto no código.
Se precisar traduzir um texto antigo em português, adicione a frase no dicionário do tradutor em `src/js/`
(procure por `V5I18N`) seguindo o formato das entradas existentes.

## Antes de publicar uma versão

1. Atualize `const VERSION='x.y'` em `src/js/0330-opcoes-do-jogador.js` e rode `node dev/build.js`.
2. Troque o nome do cache em `sw.js` (`breakpoint-vNNN` → próximo número), senão os celulares não recebem a atualização.
3. Rode os testes:
   - `node dev/build.js --check` (o `index.html` tem que estar igual ao gerado a partir de `src/`).
   - `node dev/tests/smoke.js` e `CIRC=WTA node dev/tests/smoke.js` (uma temporada simulada e todas as telas; precisa
     terminar com "sem erros de JavaScript"). Use `ANOS=3` para mudanças de equilíbrio.
   - `node dev/tests/regras.js`: simula carreiras inteiras e confere regras que já quebraram (idade no modo lenda, campeão da
     Copa Davis todo ano, nomes sem repetir, botão da chave). Achou um erro de regra novo? Acrescente a conferência ali.
   - `node dev/tests/abertura.js`: joga a abertura nos três idiomas e confere que ela não mexe numa carreira salva.
   - O GitHub roda o `--check` e o teste rápido (ATP e WTA) sozinho a cada envio e pull request
     (`.github/workflows/testes.yml`); confira se ficou verde antes de juntar um pull request.
   - Para mudanças visuais, abra o `index.html` num navegador com tela de celular (390×844) e confira as telas mexidas.
4. Commit no `main` com mensagem no formato `vX.Y: resumo em português`. A Vercel publica sozinha.
5. Outros ramos ganham um link de teste próprio na Vercel, sem mexer no site oficial.

## Equilíbrio (números de referência, v8.5)

Simulações de 7 a 10 temporadas deram, para o top 100 da IA: idade média 26–27 anos, 8–9 jogadores com 33 anos ou mais,
cerca de 3% dos juvenis com potencial 90+. Um jogador com potencial médio (70–77) chega entre o top 200 e o top 75
entre 21 e 23 anos. Abaixo de −US$ 15 mil de caixa, só dá para viajar para torneios perto de casa.
Se mexer em evolução, idade ou dinheiro, rode simulações longas e compare com esses números.
