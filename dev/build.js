// Monta o index.html a partir da pasta src/.
//
// Uso:  node dev/build.js           gera o index.html na raiz do repositório
//       node dev/build.js --check   só confere se o index.html atual é igual ao que seria gerado
//
// Como funciona:
// - src/shell.html é o esqueleto da página. Cada marcador <!-- @include caminho --> é trocado
//   pelo conteúdo do arquivo (caminho relativo a src/).
// - Um caminho terminado em *.js (por exemplo js/*.js) junta todos os .js da pasta, em ordem
//   alfabética do nome. Por isso os módulos começam com um número (0010-, 0020-, ...): para
//   colocar código novo entre dois módulos, use um número no meio (por exemplo 1495-).
// - De cada arquivo sai uma única quebra de linha final, se houver; arquivos juntados por *.js
//   são ligados com uma quebra de linha. Assim tanto faz o editor salvar com ou sem linha final.
// - Também gera o version.json ({"v":"x.y"}, tirado de const VERSION). O jogo aberto confere esse arquivo
//   pequeno para avisar que saiu versão nova, sem baixar o index.html inteiro.
// Não usa nenhuma biblioteca: basta o Node.
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'src');
const OUT = path.join(ROOT, 'index.html');
const VOUT = path.join(ROOT, 'version.json');

const read = f => fs.readFileSync(f, 'utf8');
const strip = s => (s.endsWith('\n') ? s.slice(0, -1) : s);

function include(rel) {
  if (rel.endsWith('/*.js')) {
    const dir = path.join(SRC, rel.slice(0, -'/*.js'.length));
    const files = fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort();
    if (!files.length) throw new Error('Nenhum .js em ' + dir);
    return files.map(f => strip(read(path.join(dir, f)))).join('\n');
  }
  return strip(read(path.join(SRC, rel)));
}

function build() {
  return read(path.join(SRC, 'shell.html')).replace(/<!-- @include (\S+) -->/g, (_, rel) => include(rel));
}

const html = build();
const vm = html.match(/const VERSION='([\d.]+)'/);
if (!vm) throw new Error("const VERSION='x.y' não encontrado em src/js/");
const ver = JSON.stringify({ v: vm[1] }) + '\n';
if (process.argv.includes('--check')) {
  const cur = fs.existsSync(OUT) ? read(OUT) : '';
  let ok = true;
  if (cur === html) {
    console.log('index.html está igual ao gerado a partir de src/ (' + Buffer.byteLength(html) + ' bytes).');
  } else {
    let i = 0;
    while (i < cur.length && cur[i] === html[i]) i++;
    const line = cur.slice(0, i).split('\n').length;
    console.error('index.html é DIFERENTE do gerado a partir de src/ (primeira diferença na linha ' + line + ').');
    ok = false;
  }
  if ((fs.existsSync(VOUT) ? read(VOUT) : '') !== ver) {
    console.error('version.json não bate com const VERSION (' + vm[1] + ').');
    ok = false;
  }
  if (!ok) {
    console.error('Mude os arquivos em src/ e rode: node dev/build.js');
    process.exit(1);
  }
} else {
  fs.writeFileSync(OUT, html);
  fs.writeFileSync(VOUT, ver);
  console.log('index.html gerado (' + Buffer.byteLength(html) + ' bytes) e version.json (versão ' + vm[1] + ').');
}
