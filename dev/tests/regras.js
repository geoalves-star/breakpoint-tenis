// Confere regras do jogo que já quebraram, simulando carreiras inteiras em modo silencioso (cerca de 1 minuto).
// Uso: node dev/tests/regras.js [arquivo.html]     Termina com código 1 se alguma regra falhar.
//  1. Modo lenda: a carreira só acaba por idade na idade prometida no começo (S.me.legEnd).
//  2. Copa Davis / BJK Cup: há um campeão no histórico para cada ano, e jogos das Finais só contam se você jogou.
//  3. Dois jogadores do circuito não têm o mesmo nome.
//  4. O botão "Ver a chave completa" abre a chave.
//  5. No top 100, a carreira não acaba por idade antes dos 40.
const path = require('path');
const { chromium } = require('playwright');
const FILE = 'file://' + path.resolve(process.argv[2] || path.join(__dirname, '../../index.html'));
const JOBS = [
  { circ: 'ATP', age: 30, leg: true }, { circ: 'WTA', age: 32, leg: true }, { circ: 'ATP', age: 34, leg: true },
  { circ: 'ATP', age: 18, c: 5, anos: 10 }, { circ: 'WTA', age: 18, c: 9, anos: 23 }, { circ: 'ATP', age: 14, c: 0, anos: 12 },
];
function carreira(j) {
  const falhas = [];
  MENU = false;
  newGame({ ...FORM, leg: !!j.leg, age: j.age, circ: j.circ, c: j.c || 0, name: 'Regras', tal: 'elite' });
  BCWEL = false; S.acad.mode = 'skip'; S.ob.on = 0; QUIET = true;
  const promete = S.me.legEnd;
  const nomes = S.pro.concat(S.jr).map(p => p.n), rep = nomes.length - new Set(nomes).size;
  if (rep) falhas.push(`${rep} nomes repetidos no começo`);
  let fantasma = 0, chave = 0, rkFim = null;
  const fim = endCareer;
  endCareer = function (why) { if (why === 'idade' && !S.me.legEnd) rkFim = myRank('pro'); return fim.apply(this, arguments) };
  const ai = aiTeamWeek;
  aiTeamWeek = function () { const a = S.me.st.w + S.me.st.l; ai.apply(this, arguments); fantasma += S.me.st.w + S.me.st.l - a };
  for (let i = 0; i < (j.anos || 12) * 52 && !S.ended; i++) {
    const m = S.me; S.modals = []; LIVE = null;
    if (S.w % 52 === 0) autoPlan('eq', 0);
    const ev = S.plan[S.w] && weekEvents(S.w).find(e => e.key === S.plan[S.w]);
    if (m.injury > 0 || m.energy < 30) rest(true);
    else if (S.busy !== S.w && ev && entryStatus(ev).ok) {
      enter(ev.key); SIMALL = true;
      for (let k = 0; S.tour && !S.tour.over && k < 16; k++) {
        S.modals = []; playMatch();
        if (!chave && S.tour && S.tour.brs) {
          chave = 1; S.modals = []; QUIET = false; TAB = 'tour'; TOURTAB = 'week'; render();
          const b = [...document.querySelectorAll('#app button')].find(x => /Ver a chave completa/.test(x.innerText));
          if (!b) falhas.push('botão "Ver a chave completa" não apareceu'); else { DRAWV = false; b.click(); if (!DRAWV || TAB !== 'home') falhas.push('"Ver a chave completa" não abriu a chave') }
          DRAWV = false; QUIET = true;
        }
      }
      SIMALL = false; S.modals = []; S.tour = null; endWeek();
    } else if (S.busy === S.w) endWeek(); else train(true);
  }
  if (promete && (!S.ended || meAge() < promete)) falhas.push(`lenda parou aos ${meAge()}, prometido ${promete}`);
  if (rkFim && rkFim <= 100 && meAge() < 40) falhas.push(`aposentou aos ${meAge()} sendo #${rkFim}`);
  if (!promete && S.ended && meAge() > 40) falhas.push(`jogou até os ${meAge()}`);
  if (fantasma) falhas.push(`${fantasma} jogos por seleção sem você ter jogado`);
  if (!j.leg) { const w = (S.ch[TEAMN()] || { w: [] }).w.map(x => x[0]); for (let y = 2027; y < year(); y++) if (!w.includes(y)) falhas.push(`${TEAMN()} ${y} sem campeão`) }
  return { falhas, resumo: `${j.circ} ${j.leg ? 'lenda ' : ''}${j.age}→${meAge()} anos` };
}
(async () => {
  const b = await chromium.launch(); let ruim = 0;
  await Promise.all(JOBS.map(async j => {
    const p = await b.newPage(); const errs = [];
    p.on('pageerror', e => errs.push('erro de JavaScript: ' + e.message));
    await p.goto(FILE); await p.waitForTimeout(600);
    const r = await p.evaluate(carreira, j), f = r.falhas.concat(errs);
    if (f.length) ruim++;
    console.log(`${f.length ? 'FALHOU' : 'ok    '} ${r.resumo}${f.length ? ': ' + f.slice(0, 6).join(' | ') : ''}`);
    await p.close();
  }));
  await b.close(); process.exit(ruim ? 1 : 0);
})();
