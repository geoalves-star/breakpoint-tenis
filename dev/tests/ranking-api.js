// Teste do servidor do ranking online (api/ranking.js) com um Redis falso em memória.
// Uso: node dev/tests/ranking-api.js
process.env.KV_REST_API_URL = 'http://redis.falso';
process.env.KV_REST_API_TOKEN = 'x';
const db = new Map(), zs = new Map();
const run = c => {
  const [op, k, ...a] = c;
  switch (op) {
    case 'GET': return db.has(k) ? db.get(k) : null;
    case 'SET': if (a.includes('NX') && db.has(k)) return null; db.set(k, a[0]); return 'OK';
    case 'DEL': return db.delete(k) ? 1 : 0;
    case 'INCR': { const v = (+db.get(k) || 0) + 1; db.set(k, String(v)); return v; }
    case 'EXPIRE': return 1;
    case 'ZADD': { const z = zs.get(k) || new Map(); z.set(a[1], a[0]); zs.set(k, z); return 1; }
    case 'ZREM': { const z = zs.get(k); return z && z.delete(a[0]) ? 1 : 0; }
    case 'ZREVRANGE': return [...(zs.get(k) || new Map())].sort((x, y) => y[1] - x[1]).slice(a[0], a[1] + 1).map(x => x[0]);
  }
  throw new Error('comando não simulado: ' + op);
};
global.fetch = async (url, o) => ({ ok: true, json: async () => JSON.parse(o.body).map(c => ({ result: run(c) })) });
const api = require('../../api/ranking.js');

const call = (method, body, query, ip = '1.1.1.1') => new Promise(ok => {
  const res = { code: 200, setHeader() {}, status(c) { this.code = c; return this }, json(j) { ok({ code: this.code, j }) } };
  api({ method, body, query: query || {}, headers: { 'x-forwarded-for': ip } }, res);
});
const K1 = 'a'.repeat(32), K2 = 'b'.repeat(32);
const base = { id: 'abc12345', key: K1, nick: 'Saque', circ: 'ATP', pais: 'BRA', best: 400, titles: 1, slams: 0, w: 30, l: 20, prize: 50000, age: 18 };
let fails = 0;
const expect = async (name, p, code) => { const r = await p; const ok = r.code === code; if (!ok) fails++; console.log((ok ? 'ok   ' : 'FALHA') + ' ' + name + ' → ' + r.code + (r.j.error ? ' (' + r.j.error + ')' : '')); };
const wait = () => { for (const k of [...db.keys()]) if (k.startsWith('bp:t:')) db.delete(k); }; // pula a espera de 15 s

(async () => {
  await expect('entrar no ranking', call('POST', base), 200);
  await expect('atualizar logo em seguida (frequência)', call('POST', { ...base, w: 31 }), 429); wait();
  await expect('sem chave', call('POST', { ...base, key: undefined }), 401);
  await expect('chave de outra pessoa', call('POST', { ...base, key: K2, w: 0, l: 0 }), 403);
  await expect('apagar com chave errada', call('DELETE', { id: base.id, key: K2 }), 403);
  await expect('Slams acima de títulos', call('POST', { ...base, slams: 2 }), 409); wait();
  await expect('títulos sem vitórias', call('POST', { ...base, titles: 40 }), 409); wait();
  await expect('vitórias caindo', call('POST', { ...base, w: 10 }), 409); wait();
  await expect('salto de um ano para o outro grande demais', call('POST', { ...base, w: 400, age: 18 }), 409); wait();
  await expect('evolução normal', call('POST', { ...base, w: 90, l: 50, titles: 3, best: 150, age: 19 }), 200); wait();
  await expect('novo jogador já com 20 Slams aos 16', call('POST', { ...base, id: 'zzz99999', key: K2, slams: 20, titles: 25, w: 140, best: 1, age: 16 }), 409);
  const top = await call('GET', null, { circ: 'ATP' });
  if (top.j.list.length !== 1 || 'key' in top.j.list[0]) { fails++; console.log('FALHA lista geral expõe chave ou está errada'); } else console.log('ok    lista geral sem chave');
  await expect('sair do ranking com a chave certa', call('DELETE', { id: base.id, key: K1 }), 200);
  const after = await call('GET', null, { circ: 'ATP' });
  if (after.j.list.length) { fails++; console.log('FALHA entrada continua na lista'); } else console.log('ok    entrada removida da lista');
  for (let i = 0; i < 20; i++) await call('POST', { ...base, id: 'ip' + String(i).padStart(6, '0'), key: K2, w: 0, l: 0, titles: 0, best: 0 }, null, '9.9.9.9');
  await expect('21º jogador novo do mesmo endereço no dia', call('POST', { ...base, id: 'ipextra1', key: K2, w: 0, l: 0, titles: 0, best: 0 }, null, '9.9.9.9'), 429);
  console.log(fails ? `\n${fails} falha(s)` : '\nranking online: tudo certo');
  process.exit(fails ? 1 : 0);
})();
