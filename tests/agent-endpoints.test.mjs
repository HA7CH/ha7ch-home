import test from 'node:test';
import assert from 'node:assert/strict';
const base = process.env.BASE_URL ?? 'http://localhost:3001';
const get = (path, accept = 'text/html', init = {}) => fetch(new URL(path, base), { ...init, headers: { Accept: accept, ...init.headers } });
const batches = async (items, check) => {
  for (let i = 0; i < items.length; i += 6) await Promise.all(items.slice(i, i + 6).map(check));
};
const markdown = async (path) => {
  const r = await get(path, 'text/markdown');
  assert.equal(r.status, 200, path);
  assert.match(r.headers.get('content-type') ?? '', /^text\/markdown/);
  assert.match(r.headers.get('vary') ?? '', /\bAccept\b/i);
  const body = await r.text(); assert.match(body, /^# /); return body;
};
test('negotiation and cache isolation on identical URLs', async () => {
  for (const accept of ['text/markdown','text/html','text/markdown','text/html','*/*']) {
    const r = await get('/', accept);
    assert.equal(r.status, 200);
    assert.match(r.headers.get('content-type'), accept === 'text/markdown' ? /text\/markdown/ : /text\/html/);
    assert.match(r.headers.get('vary') ?? '', /\bAccept\b/i);
    assert.match(r.headers.get('link') ?? '', /llms\.txt/);
  }
  assert.equal((await get('/', 'application/json')).status, 406);
  assert.match((await get('/', 'text/html;q=0.1,text/markdown;q=0.8')).headers.get('content-type'), /markdown/);
  assert.match((await get('/', 'text/markdown;q=0,*/*;q=0.8')).headers.get('content-type'), /html/);
  const head = await get('/', 'text/markdown', { method: 'HEAD' });
  assert.equal(head.status, 200); assert.equal(await head.text(), '');
});
test('missing resources return real 404 with recovery routes', async () => {
  const browser404 = await get('/agent-audit-nonexistent-98571');
  assert.equal(browser404.status,404); assert.match(browser404.headers.get('content-type'), /html/);
  const default404 = await get('/agent-audit-nonexistent-98571', '*/*');
  assert.equal(default404.status,404); assert.match(default404.headers.get('content-type'), /markdown/);
  for (const path of ['/agent-audit-nonexistent-98571','/writing/agent-audit-nonexistent.md','/writing/agent-audit-nonexistent/md','/docs/missing.md']) {
    const r = await get(path, 'text/markdown'); assert.equal(r.status,404,path);
    const body = await r.text(); assert.match(body,/llms\.txt/); assert.match(body,/sitemap\.xml/);
    assert.equal((await get(path,'text/markdown',{method:'HEAD'})).status,404);
  }
});
test('trust and developer pages, canonical metadata, Markdown parity', async () => {
  for (const path of ['/about','/contact','/privacy','/docs']) {
    const r = await get(path); assert.equal(r.status,200);
    const html = await r.text();
    assert.ok(html.includes(`https://ha7ch.com${path}`));
    assert.match(html, /HA7CH/);
    const md = await markdown(path); assert.ok(md.length > 500); assert.match(md, new RegExp(path === '/privacy' ? '^# HA7CH Website Privacy' : path === '/docs' ? '^# HA7CH Developer' : '^# ' + path.slice(1)[0].toUpperCase() + path.slice(2) + ' HA7CH'));
    assert.equal(await markdown(`${path}.md`), md);
    assert.ok(html.includes(md.split('\n')[0].slice(2).replaceAll('&','&amp;')));
  }
  assert.match(await markdown('/agent-instructions.md'), /When to use HA7CH/);
  const skillResponse = await get('/SKILL.md', '*/*');
  assert.equal(skillResponse.status, 200);
  assert.match(skillResponse.headers.get('content-type') ?? '', /text\/plain/);
  const skill = await skillResponse.text();
  assert.match(skill, /^---\nname: ha7ch\ndescription: /);
  for (const destination of ['/hcn', '/hdc', '/academy', '/anc-fund', '/contact']) {
    assert.ok(skill.includes(`https://ha7ch.com${destination}`), destination);
  }
  assert.match(skill, /https:\/\/night\.ha7ch\.com\/SKILL\.md/);
  assert.match(skill, /https:\/\/camp\.ha7ch\.com\/SKILL\.md/);
  assert.ok(!skill.includes('https://mee7.ha7ch.com/'), 'event discovery should not send visitors to the organizer login');
  assert.match(await markdown('/hdc/diagnosis.md'), /80,000 RMB/);
  assert.match(await markdown('/hdc/diagnosis.md'), /工作说明书及合同/);
  await markdown('/academy/executive-ai-camp.md');
  assert.equal(await markdown('/index.md'), await markdown('/'));
});
test('llms file format and every local index target resolves', async () => {
  const md = await markdown('/llms.txt');
  assert.match(md, /^# HA7CH\n\n> /);
  assert.match(md, /## When to use HA7CH/);
  for (const section of md.split(/^## /m).slice(1)) {
    for (const line of section.split('\n').slice(1).filter(Boolean)) assert.ok(line.startsWith('- ['), line);
  }
  const paths = [...new Set([...md.matchAll(/\]\(https:\/\/ha7ch\.com([^)]*)\)/g)].map(m => m[1]))];
  await batches(paths, async (path) => {
    const r = await get(path, '*/*'); assert.equal(r.status,200,path);
    if (path.endsWith('.md') || path.endsWith('.txt')) assert.match(r.headers.get('content-type'),path === '/SKILL.md' ? /text\/plain/ : /markdown/,path);
    const body = await r.text();
    if (path.startsWith("/writing/") && path.endsWith(".md")) assert.ok(!body.startsWith("# HA7CH\n"), path);
  });
});
test('preserve writing permalinks, exports, languages and queries on the blog', async () => {
  for (const path of ['', '/harvard-is-not-harvard', '/harvard-is-not-harvard/zh?ref=old', '/zero-token-design.md', '/zero-token-design/zh.md', '/zero-token-design/md', '/zero-token-design/cards/zh/0', '/zero-token-design/og-11']) {
    const r = await get('/writing'+path, 'text/markdown', {redirect:'manual'});
    assert.equal(r.status,308,path);
    assert.equal(r.headers.get('location'), 'https://blog.ha7ch.com/'+(path?'writing'+path:''),path);
  }
  assert.match(await markdown('/llms.txt'), /https:\/\/blog\.ha7ch\.com\/writing\/harvard-is-not-harvard\/zh\.md/);
  assert.ok(!(await (await get('/sitemap.xml','*/*')).text()).includes('ha7ch.com/writing/'));
});
test('sitemap public routes and robots', async () => {
  const r = await get('/sitemap.xml', '*/*'); assert.equal(r.status,200);
  const xml = await r.text();
  for (const path of ['/about','/contact','/privacy','/docs']) assert.ok(xml.includes(`https://ha7ch.com${path}`));
  await batches([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]), async (url) => {
    const path = new URL(url).pathname;
    const response = await get(path, '*/*'); assert.equal(response.status,200,path); await response.arrayBuffer();
  });
  assert.match(await (await get('/robots.txt','*/*')).text(), /Sitemap: https:\/\/ha7ch.com\/sitemap.xml/);
});
test('organization contact and preserved redirects/assets/Flight', async () => {
  const html = await (await get('/')).text();
  assert.ok(html.includes('<link rel="alternate" type="text/plain" href="https://ha7ch.com/SKILL.md"'), 'root metadata preserves the public Skill alternate');
  assert.ok(html.includes('id="home-language"'), 'explicit language choice is available');
  assert.ok(html.includes('帮我了解 ha7ch.com'), 'Chinese fallback prompt is server-rendered');
  assert.ok(!html.includes('<details'), 'homepage has no About disclosure');
  const rootMarkdown = await (await get('/', 'text/markdown')).text();
  for (const fact of ['shared AI operating layer', 'lawtedwu@gmail.com', 'https://night.ha7ch.com/SKILL.md', 'https://camp.ha7ch.com/SKILL.md']) assert.ok(rootMarkdown.includes(fact), fact);
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map(m => JSON.parse(m[1]));
  const org = blocks.flatMap(b => b['@graph'] ?? [b]).find(b => b['@type'] === 'Organization');
  assert.equal(org.contactPoint.email, 'lawtedwu@gmail.com');
  assert.equal(org.contactPoint['@type'], 'ContactPoint');
  for (const path of ['/event','/event/example','/raily']) {
    const r = await get(path,'text/markdown',{redirect:'manual'}); assert.ok([301,302,307,308].includes(r.status),path);
  }
  const asset = await get('/ha7ch.svg','*/*'); assert.equal(asset.status,200); assert.match(asset.headers.get('content-type'), /image\/svg/);
  const flight = await get('/','*/*',{headers:{RSC:'1'}}); assert.match(flight.headers.get('content-type'),/text\/x-component/);
});
test('homepage first HTML contains the chosen language and cannot enter a shared cache', async () => {
  for (const [path, language, cookie, expected] of [
    ['/', 'zh-CN,zh;q=0.9,en;q=0.8', '', 'zh'],
    ['/', 'en-US,en;q=0.9', '', 'en'],
    ['/', '', '', 'zh'],
    ['/', 'fr-FR', '', 'zh'],
    ['/', 'zh-CN', 'ha7ch-home-language=en', 'en'],
    ['/', 'en-US', 'ha7ch-home-language=zh', 'zh'],
    ['/?lang=en', 'zh-CN', 'ha7ch-home-language=zh', 'en'],
    ['/?lang=zh', 'en-US', 'ha7ch-home-language=en', 'zh'],
    ['/?lang=invalid', 'zh-CN', '', 'zh'],
    ['/', 'zh-CN', '', 'zh']
  ]) {
    const response = await get(path, 'text/html', { headers: { 'Accept-Language': language, Cookie: cookie } });
    assert.equal(response.status, 200);
    assert.match(response.headers.get('cache-control') ?? '', /private/);
    assert.match(response.headers.get('cache-control') ?? '', /no-store/);
    const html = await response.text();
    const main = html.match(/<main\b[^>]*>[\s\S]*?<\/main>/)?.[0];
    assert.ok(main, 'homepage content exists before JavaScript executes');
    assert.ok(main.includes(`lang="${expected === 'zh' ? 'zh-CN' : 'en'}"`));
    assert.ok(main.includes(expected === 'zh' ? '帮我了解 ha7ch.com' : 'Help me learn about ha7ch.com'));
    assert.ok(!main.includes(expected === 'en' ? '帮我了解 ha7ch.com' : 'Help me learn about ha7ch.com'));
  }
});
test('canonical production domain has no redirect chain', { skip: new URL(base).hostname !== 'ha7ch.com' }, async () => {
  assert.equal((await get('/', '*/*', {redirect:'manual'})).status,200);
  assert.equal((await get('/agent-audit-nonexistent-98571', '*/*', {redirect:'manual'})).status,404);
  const www = await fetch('https://www.ha7ch.com/docs', {redirect:'manual'});
  assert.equal(www.status,308); assert.equal(www.headers.get('location'),'https://ha7ch.com/docs');
});
