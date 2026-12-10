// Teste rápido do jogo publicado (index.html na raiz do repositório).
// Uso: node dev/tests/smoke.js            (ATP, 1 temporada)
//      CIRC=WTA ANOS=3 node dev/tests/smoke.js
// Cria uma carreira, simula as temporadas jogando torneios e abre todas as abas.
// Termina com código 1 se aparecer qualquer erro de JavaScript.
const path = require('path');
const { chromium } = require('playwright');
const FILE = 'file://' + path.resolve(__dirname, '../../index.html');
const CIRC = process.env.CIRC || 'ATP', ANOS = +(process.env.ANOS || 1);
(async () => {
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(e.message + ' ' + ((e.stack || '').split('\n')[1] || '')));
  p.on('console', m => { if (m.type() === 'error' && !/Audio|favicon/.test(m.text())) errs.push(m.text()); });
  await p.goto(FILE); await p.waitForTimeout(600);
  const out = await p.evaluate(([circ, anos]) => {
    MENU = false; FORM.leg = false; newGame({ ...FORM, age: 17, circ, name: 'Smoke' });
    BCWEL = false; S.acad.mode = 'skip'; S.ob.on = 0; QUIET = true;
    const log = [];
    for (let w = 0; w < anos * 52; w++) {
      S.modals = []; S.tour = null; LIVE = null; const m = S.me;
      try {
        if (m.injury > 0 || m.energy < 40 || (S.w % 52) >= 48) rest(true);
        else {
          const evs = weekEvents(S.w).filter(e => { try { return entryStatus(e).ok } catch (x) { return false } })
            .sort((a, b) => TIERS[b.tier].w - TIERS[a.tier].w);
          if (evs[0] && S.w % 4 !== 3) {
            enter(evs[0].key); SIMALL = true; let k = 0;
            while (S.tour && !S.tour.over && k++ < 12) { S.modals = []; playMatch() }
            SIMALL = false; S.modals = []; S.tour = null; endWeek();
          } else train(true);
        }
      } catch (e) { log.push('ERRO semana ' + S.w + ': ' + e.message); S.modals = []; S.tour = null; try { endWeek() } catch (x) {} }
      if (S.ended) break;
    }
    QUIET = false; S.modals = [];
    // abre cada tela para pegar erros de desenho
    const telas = [["TAB='home'"], ["TAB='tour';TOURTAB='week'"], ["TAB='tour';TOURTAB='cal'"], ["TAB='tour';TOURTAB='hist'"],
      ["TAB='train'"], ["TAB='social';SOCTAB='feed'"], ["TAB='rank';RKTAB='pro'"], ["TAB='rank';RKTAB='hof'"],
      ["TAB='me';PROFTAB='stats'"], ["TAB='me';PROFTAB='career'"], ["TAB='me';PROFTAB='bens'"], ["TAB='me';PROFTAB='spon'"]];
    for (const [c] of telas) { try { (0, eval)(c); render() } catch (e) { log.push('ERRO tela ' + c + ': ' + e.message) } }
    try { bcHelpOpen(); BCHELP = false; INMENU = true; render(); INMENU = false; render() } catch (e) { log.push('ERRO menu: ' + e.message) }
    log.push(`${CIRC()} ${year()} · idade ${meAge()} · ranking pro ${myRank('pro') || '-'} · caixa ${Math.round(S.me.money)} · V-D ${S.me.st.w}-${S.me.st.l}`);
    return log.join('\n');
  }, [CIRC, ANOS]);
  console.log(out);
  console.log(errs.length ? 'ERROS JS:\n' + errs.slice(0, 10).join('\n') : 'sem erros de JavaScript');
  await b.close();
  process.exit(errs.length || /ERRO/.test(out) ? 1 : 0);
})();
