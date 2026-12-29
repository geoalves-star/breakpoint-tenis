// Teste da abertura "jogar agora": joga o tie-break até o fim, começa a carreira e confere que a abertura
// não grava nada por cima de uma carreira que já existe. Uso: node dev/tests/abertura.js
const path = require('path');
const { chromium } = require('playwright');
const url = 'file://' + path.join(__dirname, '../../index.html');
const bot = () => { // toca na hora certa no saque e na devolução
  const tap = () => { const c = document.getElementById('v5arc'); if (!c) return; const o = { bubbles: true, clientX: 200, clientY: 400 }; c.dispatchEvent(new PointerEvent('pointerdown', o)); c.dispatchEvent(new PointerEvent('pointerup', o)) };
  let key = 0, at = 0;
  setInterval(() => { const A = V5A; if (!A || !IM) return;
    if (A.phase === 'srvMe') { if (Math.abs((Math.sin((performance.now() - A.t0) / 260) + 1) / 2 - .86) < .05) tap() }
    else if (A.phase === 'incoming' && A.ball) { if (key !== A.ball.t0) { key = A.ball.t0; at = key + A.ball.T } if (at && performance.now() >= at) { at = 0; tap() } } }, 8);
};
(async () => {
  const b = await chromium.launch(); let bad = 0; const ck = (ok, t) => { console.log((ok ? 'ok    ' : 'FALHA ') + t); if (!ok) bad++ };
  for (const [lang, id, H] of [['', 'marina', 844], ['en', 'caio', 844], ['es', 'lia', 640]]) {
    const p = await (await b.newContext({ viewport: { width: 390, height: H } })).newPage(); const errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load|favicon/.test(m.text())) errs.push(m.text()) });
    await p.goto(url); await p.waitForTimeout(400); const L = lang || 'pt';
    await p.evaluate(l => v5SetLang(l), L);
    ck(await p.$('.bcini .tn'), L + ': primeira visita abre na escolha do tenista');
    await p.click(`button[onclick="bcDmStart('${id}')"]`); await p.evaluate(bot);
    ck(await p.evaluate(() => { const y = q => document.querySelector(q).getBoundingClientRect(); return y('.bcdmb').bottom <= y('#v5arc').top + 1 && y('#v5arc').bottom <= innerHeight }), L + ': placar em cima e quadra inteira na tela');
    await p.waitForFunction(() => BCDM && BCDM.st === 'end', null, { timeout: 240000 });
    ck(await p.evaluate(() => { const [x, y] = BCDM.r.sc; return Math.max(x, y) >= 7 && Math.abs(x - y) >= 2 && (x > y) === BCDM.r.win }), L + ': placar final é um tie-break válido ' + (await p.evaluate(() => BCDM.r.sc.join('-'))));
    ck(await p.evaluate(() => ![0, 1, 2].some(i => slotMeta(i))), L + ': nada foi salvo durante a abertura');
    if (L === 'pt') ck(await p.evaluate(() => !/[{}|]|undefined/.test(document.querySelector('.bcini').innerText)), L + ': textos completos');
    await p.click('.bcini .go'); await p.fill('#bcdmn', 'Teste Silva'); await p.click('.bcini .go'); await p.waitForTimeout(900);
    ck(await p.evaluate(() => S.me.name === 'Teste Silva' && meAge() === 14 && !BCDM && !IM && slotMeta(0) && slotMeta(0).name === 'Teste Silva'), L + ': carreira criada e salva');
    if (L === 'pt') { // quem já tem carreira joga pelo menu
      const key = await p.evaluate(() => { toMenu(); return localStorage.getItem(SKEY(0)) });
      await p.click('.bcdmgo'); await p.click(`button[onclick="bcDmStart('teo')"]`); await p.waitForTimeout(1500);
      ck(await p.evaluate(() => { saveNow(); save(); return !!IM }), 'menu: tie-break abre');
      await p.waitForTimeout(700); await p.click('.bcdmv .bcbkb');
      ck(await p.evaluate(k => localStorage.getItem(SKEY(0)) === k && !IM && !S && MENU, key), 'menu: sair do tie-break mantém a carreira salva intacta');
      await p.evaluate(() => openSlot(0)); ck(await p.evaluate(() => S && S.me.name === 'Teste Silva'), 'menu: a carreira continua abrindo');
    }
    ck(!errs.length, L + ': sem erros de JavaScript ' + errs.slice(0, 3).join(' | ')); await p.close();
  }
  await b.close(); console.log(bad ? bad + ' falha(s)' : 'abertura ok'); process.exit(bad ? 1 : 0);
})();
