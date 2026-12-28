// Teste de equivalência: confere que duas versões do jogo se comportam exatamente igual.
//
// Uso: node dev/tests/equiv.js ANTIGO.html [NOVO.html]     (NOVO = index.html da raiz, se omitido)
//      ANOS=3 SEMENTES=1,2,3 MODOS=ATP,coach-rapido node dev/tests/equiv.js /tmp/antigo.html
//      SEMCENA=1 ignora o desenho das janelas e a memória dos textos variados (S.kfr e md.kv)
// Para comparar com o site publicado: git show origin/main:index.html > /tmp/antigo.html
//
// Para cada semente e cada modo (ATP, WTA, técnico), as duas versões jogam a mesma carreira com o
// mesmo sorteio (Math.random com semente fixa e relógio parado). A cada semana compara o estado salvo
// inteiro (S) e o desenho da tela. Também responde as janelas (S.modals) em vez de descartá-las,
// para passar pelo caminho das escolhas. Termina com código 1 na primeira diferença.
// Serve para mudanças que não deveriam alterar o jogo (reorganizar código, juntar camadas).
const path = require('path');
const { chromium } = require('playwright');

const A = path.resolve(process.argv[2] || '');
const B = path.resolve(process.argv[3] || path.join(__dirname, '../../index.html'));
if (!process.argv[2]) { console.error('Uso: node dev/tests/equiv.js ANTIGO.html [NOVO.html]'); process.exit(2) }
const ANOS = +(process.env.ANOS || 2);
const SEMENTES = (process.env.SEMENTES || '1,2').split(',').map(Number);
const MODOS = (process.env.MODOS || 'ATP,WTA,coach,ATP-rapido,WTA-rapido,coach-rapido').split(',');

function initScript(seed) {
  // gerador mulberry32: o mesmo sorteio nas duas versões
  let a = seed >>> 0;
  Math.random = function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 };
  try { localStorage.clear() } catch (e) {}
  // sem rede: respostas chegam em tempo real e deixariam o resultado variar de uma rodada para outra
  window.fetch = () => new Promise(() => {});
}

async function run(browser, file, seed, modo) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const p = await ctx.newPage();
  await p.clock.install({ time: new Date('2026-06-01T12:00:00Z') });
  await p.clock.pauseAt(new Date('2026-06-01T12:00:01Z'));
  await p.addInitScript(initScript, seed);
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + file);
  await p.clock.runFor(600);
  const res = await p.evaluate(([modo, anos, dump, seed, SEMCENA]) => {
    // recomeça o sorteio aqui: eventos assíncronos da abertura (animações, imagens) podem ter gasto números
    { let a = seed >>> 0; Math.random = function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 }; RNG = Math.random }
    const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) } return (h >>> 0).toString(16) };
    const snap = () => { let st; try { st = JSON.stringify(S, (k, v) => SEMCENA && (k === 'kfr' || k === 'kv') ? undefined : v); if (SEMCENA) st = st.replace(/\bba\d+/g, 'ba') } catch (e) { st = 'ERRO ' + e.message } const app = document.getElementById('app'), h = app && !(SEMCENA && (S.modals.length || app.querySelector('.modal'))) ? (SEMCENA ? app.innerHTML.replace(/\bba\d+/g, 'ba') : app.innerHTML) : ''; if (dump) full.push(st + '\n=====\n' + h); return hash(st) + ':' + hash(h) };
    const full = []; window.__full = full;
    const out = [], log = [];
    let pick = 0;
    MENU = false; FORM.leg = false;
    // "-rapido": como o smoke.js (QUIET liga o modo silencioso e não trava a semana com pendências)
    const rapido = /-rapido$/.test(modo), base = modo.replace(/-rapido$/, '');
    if (base === 'coach') { Object.assign(FORM, { cname: 'Teste', circ: 'ATP' }); bcPenOpen(); bcPenGo() }
    else newGame({ ...FORM, age: 17, circ: base, name: 'Equiv' });
    if (rapido) QUIET = true;
    BCWEL = false; try { S.acad.mode = 'skip' } catch (e) {} try { S.ob.on = 0 } catch (e) {}
    out.push('inicio ' + snap());
    const answerAll = () => { let k = 0; while (S.modals && S.modals.length && k++ < 15) { const md = S.modals[0]; const n = (md.o || []).length || 1; try { answer((pick++) % n) } catch (e) { log.push('ERRO janela ' + e.message); S.modals.shift() } } };
    for (let w = 0; w < Math.round(anos * 52); w++) {
      LIVE = null; const m = S.me;
      try {
        answerAll();
        if (m.injury > 0 || m.energy < 40 || (S.w % 52) >= 48) rest(true);
        else {
          const evs = weekEvents(S.w).filter(e => { try { return entryStatus(e).ok } catch (x) { return false } })
            .sort((a, b) => TIERS[b.tier].w - TIERS[a.tier].w);
          if (evs[0] && S.w % 4 !== 3) {
            enter(evs[0].key); SIMALL = true; let k = 0;
            while (S.tour && !S.tour.over && k++ < 12) { answerAll(); playMatch() }
            SIMALL = false; answerAll(); S.tour = null; endWeek();
          } else train(true);
        }
      } catch (e) { log.push('ERRO semana ' + S.w + ': ' + e.message); S.modals = []; S.tour = null; try { endWeek() } catch (x) {} }
      try { render() } catch (e) { log.push('ERRO render ' + e.message) }
      out.push('semana ' + S.w + ' ' + snap());
      if (S.ended) break;
    }
    QUIET = false; S.modals = [];
    const telas = ["TAB='home'", "TAB='tour';TOURTAB='week'", "TAB='tour';TOURTAB='cal'", "TAB='tour';TOURTAB='hist'", "TAB='train'",
      "TAB='social';SOCTAB='feed'", "TAB='rank';RKTAB='pro'", "TAB='rank';RKTAB='hof'", "TAB='me';PROFTAB='stats'",
      "TAB='me';PROFTAB='career'", "TAB='me';PROFTAB='bens'", "TAB='me';PROFTAB='spon'"];
    for (const c of telas) { try { (0, eval)(c); render() } catch (e) { log.push('ERRO tela ' + c + ': ' + e.message) } out.push('tela ' + c + ' ' + snap()) }
    try { bcHelpOpen(); render(); BCHELP = false; INMENU = true; render() } catch (e) { log.push('ERRO menu: ' + e.message) } out.push('menu ' + snap());
    try { INMENU = false; TAB = 'home'; render() } catch (e) {} out.push('volta ' + snap());
    try { newYear() } catch (e) { log.push('ERRO newYear ' + e.message) } out.push('newYear ' + snap());
    try { endCareer() } catch (e) { log.push('ERRO endCareer ' + e.message) } try { render() } catch (e) {} out.push('fim ' + snap());
    return { out, log, full, resumo: `${S.me.name} ${year()} ranking ${myRank('pro') || '-'} V-D ${S.me.st.w}-${S.me.st.l}` };
  }, [modo, ANOS, !!process.env.DUMP, seed, !!process.env.SEMCENA]);
  await ctx.close();
  return { ...res, errs };
}

(async () => {
  const browser = await chromium.launch();
  let bad = 0;
  for (const seed of SEMENTES) for (const modo of MODOS) {
    const [ra, rb] = [await run(browser, A, seed, modo), await run(browser, B, seed, modo)];
    const n = Math.max(ra.out.length, rb.out.length);
    let diff = -1;
    for (let i = 0; i < n; i++) if (ra.out[i] !== rb.out[i]) { diff = i; break }
    const same = diff < 0 && JSON.stringify(ra.log) === JSON.stringify(rb.log) && JSON.stringify(ra.errs) === JSON.stringify(rb.errs);
    console.log(`${same ? 'IGUAL    ' : 'DIFERENTE'} semente ${seed} ${modo.padEnd(12)} ${ra.out.length} pontos · ${ra.resumo}${ra.log.length ? ' · ' + ra.log.length + ' avisos' : ''}`);
    if (!same) {
      bad++;
      if (diff >= 0) console.log('  primeira diferença: ' + (ra.out[diff] || '(nada)') + '  ≠  ' + (rb.out[diff] || '(nada)'));
      if (diff >= 0 && process.env.DUMP) { const fs = require('fs'); fs.writeFileSync(process.env.DUMP + '.antigo.txt', ra.full[diff] || ''); fs.writeFileSync(process.env.DUMP + '.novo.txt', rb.full[diff] || ''); console.log('  estado e tela gravados em ' + process.env.DUMP + '.*.txt') }
      console.log('  avisos antigo: ' + ra.log.slice(0, 3).join(' | ') + ' · erros: ' + ra.errs.slice(0, 3).join(' | '));
      console.log('  avisos novo:   ' + rb.log.slice(0, 3).join(' | ') + ' · erros: ' + rb.errs.slice(0, 3).join(' | '));
    }
  }
  await browser.close();
  console.log(bad ? `${bad} carreira(s) diferente(s)` : 'todas as carreiras iguais');
  process.exit(bad ? 1 : 0);
})();
