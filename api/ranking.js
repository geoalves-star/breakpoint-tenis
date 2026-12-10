// Ranking online do Breakpoint Tênis (função serverless da Vercel)
// Usa o Redis da Upstash conectado ao projeto (variáveis KV_REST_API_URL e KV_REST_API_TOKEN,
// ou UPSTASH_REDIS_REST_URL e UPSTASH_REDIS_REST_TOKEN). Guarda só apelido e números da carreira.
//
// Proteção contra trapaça (v8.6):
// - Cada jogador tem uma chave secreta criada no próprio aparelho (fica no save). O servidor guarda só o
//   resumo SHA-256 dela em bp:k:<id>. Sem a chave certa, ninguém atualiza nem apaga a entrada de outro.
//   Entradas antigas, de antes da chave, ficam com a primeira chave que chegar (o dono, ao abrir o jogo novo).
// - Os números precisam fazer sentido (Slams <= títulos, vitórias suficientes para os títulos, idade possível)
//   e não podem andar para trás nem crescer mais do que uma carreira cresce no tempo de jogo que passou.
// - Limites de frequência: uma atualização a cada 15 s por jogador e no máximo 20 jogadores novos por dia
//   por endereço de internet.
const crypto = require('crypto');
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const YEAR = 60 * 60 * 24 * 365;

async function redis(cmds) {
  const r = await fetch(`${URL_}/pipeline`, { method: 'POST', headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' }, body: JSON.stringify(cmds) });
  if (!r.ok) throw new Error('redis ' + r.status);
  return (await r.json()).map(x => x.result);
}
const clean = (s, n) => String(s || '').replace(/[<>"'`\\]/g, '').replace(/\s+/g, ' ').trim().slice(0, n);
const num = (v, lo, hi) => { v = Math.round(Number(v) || 0); return Math.max(lo, Math.min(hi, v)); };
const okId = id => /^[a-z0-9]{6,12}$/.test(String(id || ''));
const okKey = k => /^[A-Za-z0-9_-]{24,64}$/.test(String(k || ''));
const hashKey = k => crypto.createHash('sha256').update('bp:' + k).digest('hex');
const safeEq = (a, b) => typeof a === 'string' && a.length === b.length && crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));
const ipOf = req => String((req.headers && (req.headers['x-forwarded-for'] || req.headers['x-real-ip'])) || '').split(',')[0].trim().slice(0, 64) || 'x';
const body = req => typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
const scoreOf = e => e.slams * 1000 + e.titles * 40 + (e.best ? Math.max(0, 1001 - e.best) : 0) + Math.floor(e.w / 2);

// Uma temporada de verdade tem no máximo ~120 jogos de simples, uns 15 títulos e 4 Slams.
const PER_YEAR = { games: 150, titles: 20, slams: 4 };

// Devolve um texto com o problema, ou '' se os números fazem sentido.
function insane(e, old) {
  if (e.slams > e.titles) return 'Slams acima de títulos';
  if (e.titles * 2 > e.w + 4) return 'títulos sem vitórias suficientes';
  if (e.slams && (!e.best || e.best > 300)) return 'Slam sem ranking compatível';
  const career = Math.max(1, e.age - 13);
  if (e.w + e.l > PER_YEAR.games * career) return 'jogos demais para a idade';
  if (e.titles > PER_YEAR.titles * career || e.slams > PER_YEAR.slams * career) return 'títulos demais para a idade';
  if (!old) return '';
  if (old.circ !== e.circ) return 'circuito diferente';
  for (const k of ['w', 'l', 'titles', 'slams', 'prize', 'age']) if (e[k] < (old[k] || 0)) return 'números menores que antes';
  if (old.best && (!e.best || e.best > old.best)) return 'melhor ranking pior que antes';
  const years = Math.max(0, e.age - (old.age || e.age)) + 1;
  if ((e.w + e.l) - (old.w + old.l) > PER_YEAR.games * years) return 'jogos demais desde a última vez';
  if (e.titles - old.titles > PER_YEAR.titles * years || e.slams - old.slams > PER_YEAR.slams * years) return 'títulos demais desde a última vez';
  return '';
}

// Confere a chave do jogador. Devolve 'ok', 'new' (id livre, chave registrada agora) ou 'bad'.
async function claim(id, key, ip) {
  const h = hashKey(key);
  const [cur] = await redis([['GET', `bp:k:${id}`]]);
  if (cur) return safeEq(cur, h) ? 'ok' : 'bad';
  const day = new Date().toISOString().slice(0, 10);
  const [n] = await redis([['INCR', `bp:ip:${ip}:${day}`], ['EXPIRE', `bp:ip:${ip}:${day}`, 60 * 60 * 26]]);
  if (n > 20) return 'limit';
  const [set] = await redis([['SET', `bp:k:${id}`, h, 'NX', 'EX', YEAR]]);
  if (set === 'OK') return 'new';
  const [again] = await redis([['GET', `bp:k:${id}`]]);
  return safeEq(again, h) ? 'ok' : 'bad';
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!URL_ || !TOKEN) return res.status(503).json({ error: 'Ranking online ainda não configurado.' });
  try {
    if (req.method === 'POST' || req.method === 'DELETE') {
      let b;
      try { b = body(req) } catch (e) { return res.status(400).json({ error: 'pedido inválido' }) }
      if (!okId(b.id)) return res.status(400).json({ error: 'id inválido' });
      if (!okKey(b.key)) return res.status(401).json({ error: 'chave ausente' });
      const c = await claim(b.id, b.key, ipOf(req));
      if (c === 'bad') return res.status(403).json({ error: 'chave errada' });
      if (c === 'limit') return res.status(429).json({ error: 'muitos jogadores novos hoje' });

      if (req.method === 'DELETE') {
        await redis([['DEL', `bp:p:${b.id}`], ['DEL', `bp:k:${b.id}`], ['ZREM', 'bp:rk:ATP', b.id], ['ZREM', 'bp:rk:WTA', b.id]]);
        return res.status(200).json({ ok: true });
      }

      const [slot] = await redis([['SET', `bp:t:${b.id}`, '1', 'NX', 'EX', 15]]);
      if (slot !== 'OK') return res.status(429).json({ error: 'devagar' });
      const e = {
        id: b.id, nick: clean(b.nick, 18) || 'Anônimo', circ: b.circ === 'WTA' ? 'WTA' : 'ATP', pais: clean(b.pais, 3).toUpperCase(),
        best: num(b.best, 0, 5000), titles: num(b.titles, 0, 400), slams: num(b.slams, 0, 60), w: num(b.w, 0, 3000), l: num(b.l, 0, 3000),
        prize: num(b.prize, 0, 1e9), age: num(b.age, 10, 60), ended: !!b.ended, at: Date.now()
      };
      const [rawOld] = await redis([['GET', `bp:p:${e.id}`]]);
      let old = null;
      try { old = rawOld ? JSON.parse(rawOld) : null } catch (x) { old = null }
      const why = insane(e, old);
      if (why) return res.status(409).json({ error: 'números recusados: ' + why });
      e.score = scoreOf(e);
      await redis([['SET', `bp:p:${e.id}`, JSON.stringify(e), 'EX', YEAR], ['EXPIRE', `bp:k:${e.id}`, YEAR], ['ZADD', `bp:rk:${e.circ}`, e.score, e.id]]);
      return res.status(200).json({ ok: true, score: e.score });
    }
    if (req.method !== 'GET') return res.status(405).json({ error: 'método não aceito' });
    const q = req.query || {};
    const circ = q.circ === 'WTA' ? 'WTA' : 'ATP';
    let ids = [];
    if (q.ids) ids = String(q.ids).split(',').filter(okId).slice(0, 50);
    else ids = (await redis([['ZREVRANGE', `bp:rk:${circ}`, 0, 49]]))[0] || [];
    if (!ids.length) return res.status(200).json({ list: [] });
    const raw = await redis(ids.map(id => ['GET', `bp:p:${id}`]));
    const list = raw.map(x => { try { return JSON.parse(x) } catch (e) { return null } }).filter(Boolean).sort((a, b) => b.score - a.score);
    return res.status(200).json({ list });
  } catch (err) {
    return res.status(500).json({ error: 'Falha no ranking online.' });
  }
};

module.exports._test = { insane, scoreOf, hashKey };
