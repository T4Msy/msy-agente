import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';

const script = fs.readFileSync(new URL('../public/conectar.js', import.meta.url), 'utf8');
const tick = () => new Promise((resolve) => setImmediate(resolve));
const json = (body, status = 200) => Response.json(body, { status });
function fixture(auth) {
  const nodes = new Map();
  const el = (id) => {
    if (!nodes.has(id)) nodes.set(id, { focus() {}, addEventListener(_, f) { this.submit = f; } });
    return nodes.get(id);
  };
  const requests = [];
  const location = { hash: '#pedido=ficticio', pathname: '/conectar', replace(url) { this.destino = url; } };
  vm.runInNewContext(script, {
    document: { getElementById: el }, location, history: { replaceState() {} }, URLSearchParams,
    fetch: async (url, options) => {
      requests.push(url);
      if (url.startsWith('/conectar/pedido?')) return json({ app: 'Muse', destino: 'agent.meta.ai', supabaseUrl: 'https://portal.test', anonKey: 'ficticia' });
      if (url.includes('/auth/v1/token')) return auth.shift();
      if (url.includes('/rpc/')) return new Response(null, { status: 204 });
      assert.equal(url, '/conectar/aprovar');
      assert.equal(JSON.parse(options.body).refresh_token, 'refresh-ficticio');
      return json({ redirect: 'https://agent.meta.ai/api/hatch/oauth/callback?code=ficticio' });
    },
  });
  return { el, requests, location, submit: async () => {
    el('email').value = 'membro@example.test';
    el('senha').value = 'senha de teste';
    el('form').submit({ preventDefault() {} });
    await tick();
  } };
}
test('504 em texto exibe orientação, não aprova conexão e permite repetir o login', async () => {
  const f = fixture([
    new Response('upstream request timeout', { status: 504 }),
    json({ access_token: 'access-ficticio', refresh_token: 'refresh-ficticio' }),
  ]);
  await tick();
  assert.equal(f.el('formulario').hidden, false);
  await f.submit();
  assert.match(f.el('erro').textContent, /não respondeu/i);
  assert.equal(f.el('botao').disabled, false);
  assert.equal(f.requests.length, 2);
  assert.equal(f.location.destino, undefined);
  await f.submit();
  assert.match(f.location.destino, /^https:\/\/agent\.meta\.ai\//);
});
test('credenciais inválidas e limite de tentativas mantêm avisos distintos', async () => {
  const f = fixture([
    json({ error_code: 'invalid_credentials' }, 400),
    new Response('<h1>Slow down</h1>', { status: 429 }),
  ]);
  await tick();
  await f.submit();
  assert.match(f.el('erro').textContent, /senha inválidos/i);
  await f.submit();
  assert.match(f.el('erro').textContent, /muitas tentativas/i);
  assert.equal(f.el('botao').disabled, false);
  assert.equal(f.requests.length, 3);
});
