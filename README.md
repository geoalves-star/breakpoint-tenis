# Breakpoint Tênis

Jogo de navegador de carreira no tênis. Criado por Geovanne.

Versão atual: 8.5

O jogo publicado é um único arquivo (`index.html`). Ele é gerado a partir da pasta `src/` com `node dev/build.js` e vai pronto no commit: a Vercel não roda build. As instruções para trabalhar no projeto com o Claude Code estão em `CLAUDE.md`. Funciona offline e pode ser instalado como app (PWA).

## Publicação

Cada envio para o ramo `main` é publicado automaticamente pela Vercel.
Outros ramos ganham um link de teste próprio, sem mexer no site oficial.

Configuração do projeto na Vercel:

- Framework Preset: Other
- Build Command: vazio
- Output Directory: vazio (raiz)

## Arquivos do site

| Arquivo | Para que serve |
|---|---|
| `index.html` | o jogo completo (gerado a partir de `src/`; não edite direto) |
| `sw.js` | cache offline; o nome do cache muda a cada versão para os celulares receberem a atualização |
| `manifest.webmanifest` | dados do app instalável |
| `icon-*.png`, `apple-touch-icon.png` | ícones |
| `og-image.jpg` | imagem de compartilhamento em redes sociais |

## Ranking online

A pasta `api/` tem a função `ranking.js`, que guarda o ranking entre amigos num banco Redis da Upstash.
Para ativar: na Vercel, abra o projeto → Storage → crie um banco Upstash for Redis e conecte ao projeto.
As variáveis `KV_REST_API_URL` e `KV_REST_API_TOKEN` são criadas sozinhas; depois é só publicar de novo.
Sem o banco, o jogo funciona normalmente e a aba Online avisa que o ranking ainda não está ativo.

## Pacotes da comunidade

O jogo vem só com nomes fictícios. Cada pessoa pode trocar nomes e imagens dos torneios no próprio aparelho
(menu ☰ → Editor de jogadores / Imagens dos torneios) e exportar um pacote `.json`.
Para importar por link, publique o arquivo num GitHub Gist e cole o link em Importar lista ou pacote.

## Pasta `src/`

O código do jogo, dividido em partes: `shell.html` (esqueleto da página), `css/` (estilos) e `js/` (módulos numerados,
juntados em ordem). Depois de mudar qualquer arquivo, rode `node dev/build.js` para gerar o `index.html`.
Não é publicada no site (ver `.vercelignore`).

## Pasta `dev/`

Arquivos usados para montar e testar o jogo. Não são publicados no site (ver `.vercelignore`).

- `dev/build.js`: junta `src/` e gera o `index.html` (`--check` só confere se está atualizado).
- `dev/patches/`: histórico dos módulos e scripts que geram cada versão a partir da anterior.
- `dev/tests/`: testes automáticos de tela (Playwright) e o simulador de carreiras usado no balanceamento. O teste rápido atual é `node dev/tests/smoke.js`; `dev/tests/equiv.js` confere se duas versões jogam exatamente igual.
  O teste rápido roda sozinho no GitHub a cada envio e a cada pull request (aba **Actions**), junto com `node dev/build.js --check`,
  para ATP e WTA. A configuração fica em `.github/workflows/testes.yml`.

## Ao lançar uma versão nova

1. Mude os arquivos em `src/` (inclusive `const VERSION`) e rode `node dev/build.js`.
2. Troque o nome do cache em `sw.js` (por exemplo, `breakpoint-v52` → `breakpoint-v53`).
3. Faça o commit no `main`.

## Fontes e bibliotecas

- Archivo, Newsreader e JetBrains Mono: SIL Open Font License 1.1.
- qrcode-generator: licença MIT.
