// node scripts/interact.mjs <baseUrl>   (env PW). Acceptance checks that need clicking/tapping, run with touch emulation.
import { chromium } from 'playwright-core';
import { createClient } from '@supabase/supabase-js';

const base = process.argv[2];
const sb = createClient('https://lunwgpvxnhswfrbopxok.supabase.co', 'sb_publishable_LlRVWeh4l0Tqm7JlYma49w_TnE0FhfK', { auth: { persistSession: false } });
const { data, error } = await sb.auth.signInWithPassword({ email: 'bunnybisanda05@gmail.com', password: process.env.PW });
if (error) throw error;
const val = 'base64-' + Buffer.from(JSON.stringify(data.session)).toString('base64url');
const cookies = []; for (let i = 0; i * 3180 < val.length; i++) cookies.push({ name: `sb-lunwgpvxnhswfrbopxok-auth-token.${i}`, value: val.slice(i * 3180, (i + 1) * 3180), domain: new URL(base).hostname, path: '/', secure: base.startsWith('https'), sameSite: 'Lax' });
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const results = [];
const check = (name, ok, extra = '') => { results.push(`${ok ? 'PASS' : 'FAIL'}  ${name}${extra ? '  (' + extra + ')' : ''}`); };

async function open(ctx, path) {
  const page = await ctx.newPage();
  await page.goto(base + path);
  await page.waitForLoadState('load');
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1800);
  return page;
}
const stats = page => page.evaluate(() => {
  const v = document.querySelector('.mm-view'); const vr = v.getBoundingClientRect();
  const nodes = [...document.querySelectorAll('.mmn')]; let out = 0;
  nodes.forEach(e => { const b = e.getBoundingClientRect(); if (b.left < vr.left - 2 || b.right > vr.right + 2 || b.top < vr.top - 2 || b.bottom > vr.bottom + 2) out++; });
  const sc = document.querySelector('.mm-scene'); const m = new DOMMatrix(getComputedStyle(sc).transform);
  return { n: nodes.length, out, k: +m.a.toFixed(2), x: Math.round(m.e), y: Math.round(m.f), badges: document.querySelectorAll('.mmbadge').length };
});
const pos = (page, sel) => page.evaluate(s => { const e = document.querySelector(s); const b = e.getBoundingClientRect(); return { x: Math.round(b.left), y: Math.round(b.top) }; }, sel);

// ---------- touch iPad landscape (1024x768) ----------
const ctx = await browser.newContext({ viewport: { width: 1024, height: 768 }, hasTouch: true, colorScheme: 'light' });
await ctx.addCookies(cookies);
await ctx.addInitScript(() => { try { if (!sessionStorage.getItem('ayya-test-init')) { sessionStorage.setItem('ayya-test-init', '1'); localStorage.removeItem('ayya-map-layout'); localStorage.removeItem('ayya-map-flip'); localStorage.removeItem('ayya-recall'); } } catch {} });
let page = await open(ctx, '/map/abdominal-pain');
const tools = page.locator('.mm-tools');

// 3: Rotate, Layout, Collapse/Expand all, Fit, Fullscreen with touch
const s0 = await stats(page); check('map opens and fits (0 nodes outside)', s0.out === 0 && s0.n > 0, `${s0.n} nodes, zoom ${s0.k}`);
const edgeBefore = await page.locator('.mm-edges path').first().getAttribute('d');
await tools.getByRole('button', { name: 'Rotate layout' }).tap(); await page.waitForTimeout(700);
const edgeAfter = await page.locator('.mm-edges path').first().getAttribute('d');
const s1 = await stats(page);
check('Rotate re-lays out and re-fits', edgeBefore !== edgeAfter && s1.out === 0, `zoom ${s1.k}`);
await tools.getByRole('button', { name: 'Layout', exact: true }).tap();
await page.getByRole('menuitemradio', { name: 'Radial' }).tap(); await page.waitForTimeout(700);
const sr = await stats(page); check('Layout > Radial works and fits', sr.out === 0 && sr.n > 0, `${sr.n} nodes, zoom ${sr.k}`);
await tools.getByRole('button', { name: 'Layout', exact: true }).tap();
await page.getByRole('menuitemradio', { name: 'Top-down' }).tap(); await page.waitForTimeout(700);
const st = await stats(page); check('Layout > Top-down works and fits', st.out === 0, `zoom ${st.k}`);
const saved = await page.evaluate(() => localStorage.getItem('ayya-map-layout')); check('layout choice remembered', saved === 'td', saved ?? 'none');
await tools.getByRole('button', { name: 'Layout', exact: true }).tap();
await page.getByRole('menuitemcheckbox', { name: 'Flip direction' }).tap(); await page.waitForTimeout(500);
check('free flip toggles', (await page.evaluate(() => localStorage.getItem('ayya-map-flip'))) === '1');
await tools.getByRole('button', { name: 'Layout', exact: true }).tap();
await page.getByRole('menuitemcheckbox', { name: 'Flip direction' }).tap(); await page.waitForTimeout(300);

await tools.getByRole('button', { name: 'Expand all branches' }).tap(); await page.waitForTimeout(700);
const se = await stats(page);
await tools.getByRole('button', { name: 'Collapse all branches' }).tap(); await page.waitForTimeout(700);
const sc = await stats(page);
check('Expand all shows more nodes than Collapse all', se.n > sc.n, `${sc.n} -> ${se.n}`);
await tools.getByRole('button', { name: 'Fit whole map' }).tap(); await page.waitForTimeout(700);
const sf = await stats(page); check('Fit after Expand all shows the WHOLE map', sf.out === 0, `${sf.n} nodes, zoom ${sf.k}`);

// collapse badge count + toggle one branch
await tools.getByRole('button', { name: 'Collapse all branches' }).tap(); await page.waitForTimeout(500);
const badgeText = await page.locator('.mmbadge:not(.open)').first().innerText();
check('collapsed node shows hidden-descendant count badge', /^\d+$/.test(badgeText.trim()), `badge "${badgeText.trim()}"`);

// Fullscreen
await tools.getByRole('button', { name: 'Full screen' }).tap(); await page.waitForTimeout(800);
const fsOn = await page.evaluate(() => !!document.fullscreenElement || document.querySelector('.mm-panel.fs') !== null);
check('Fullscreen enters', fsOn);
await tools.getByRole('button', { name: 'Exit full screen' }).tap(); await page.waitForTimeout(600);

// pinch + drag pan via touch-like pointer events (CDP)
await tools.getByRole('button', { name: 'Expand all branches' }).tap(); await page.waitForTimeout(500);
await tools.getByRole('button', { name: 'Fit whole map' }).tap(); await page.waitForTimeout(700);
const before = await stats(page);
const box = await page.locator('.mm-view').boundingBox();
const cdp = await ctx.newCDPSession(page);
const cx = box.x + box.width / 2, cy = box.y + box.height / 2;
await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: cx - 40, y: cy, id: 1 }, { x: cx + 40, y: cy, id: 2 }] });
for (let i = 1; i <= 8; i++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: cx - 40 - i * 10, y: cy, id: 1 }, { x: cx + 40 + i * 10, y: cy, id: 2 }] });
await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
await page.waitForTimeout(300);
const pinched = await stats(page); check('pinch zooms in', pinched.k > before.k * 1.4, `${before.k} -> ${pinched.k}`);
await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: cx, y: cy, id: 1 }] });
for (let i = 1; i <= 8; i++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: cx + i * 15, y: cy + i * 8, id: 1 }] });
await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
await page.waitForTimeout(300);
const panned = await stats(page); check('one-finger drag pans', Math.abs(panned.x - pinched.x) > 60, `dx ${panned.x - pinched.x}`);
await tools.getByRole('button', { name: 'Fit whole map' }).tap(); await page.waitForTimeout(500);
const preZ = await stats(page);
await tools.getByRole('button', { name: 'Zoom in' }).tap(); await page.waitForTimeout(250);
const zi = await stats(page); check('Zoom in button works', zi.k > preZ.k, `${preZ.k} -> ${zi.k}`);
await tools.getByRole('button', { name: 'Zoom out' }).tap(); await page.waitForTimeout(250);
const zo = await stats(page); check('Zoom out button works', zo.k < zi.k, `${zi.k} -> ${zo.k}`);
for (let i = 0; i < 30; i++) await tools.getByRole('button', { name: 'Zoom out' }).tap({ timeout: 2000 }).catch(() => {});
const zmin = await stats(page); check('zoom has a minimum limit', zmin.k >= 0.029, `k ${zmin.k}`);

// node select -> detail area with breadcrumb + Open card + Focus branch
await tools.getByRole('button', { name: 'Fit whole map' }).tap(); await page.waitForTimeout(600);
await tools.getByRole('button', { name: 'Collapse all branches' }).tap(); await page.waitForTimeout(500);
await tools.getByRole('button', { name: 'Fit whole map' }).tap(); await page.waitForTimeout(600);
// zoom into the main tree via double-tap on the root, then select a linked node
const rootSel = '.mmn.l1';
const rp = await page.locator(rootSel).first().boundingBox();
await page.touchscreen.tap(rp.x + rp.width / 2, rp.y + rp.height / 2); await page.waitForTimeout(60);
await page.touchscreen.tap(rp.x + rp.width / 2, rp.y + rp.height / 2); await page.waitForTimeout(700);
const dz = await stats(page); check('double-tap on a node zooms to it', dz.k > 0.9, `zoom ${dz.k}`);
const sel1 = await page.locator('.mmn.l1').first().boundingBox();
await page.touchscreen.tap(sel1.x + sel1.width / 2, sel1.y + sel1.height / 2); await page.waitForTimeout(500);
const detail = page.locator('.detail');
check('selecting a node opens the detail area', await detail.count() > 0);
if (await detail.count()) {
  check('detail has Focus branch button', await detail.getByRole('button', { name: 'Focus branch' }).count() > 0);
  await detail.getByRole('button', { name: 'Focus branch' }).tap(); await page.waitForTimeout(300);
  check('Focus branch dims other nodes', (await page.locator('.mmn.dim').count()) > 0);
}
// a node that links to a card offers 'Open card'
await page.getByRole('button', { name: 'Close details' }).tap(); await page.waitForTimeout(300);
const rb = await page.locator('.mmn.l0').first().boundingBox();
await page.touchscreen.tap(rb.x + rb.width / 2, rb.y + rb.height / 2); await page.waitForTimeout(500);
check('linked node detail has Open card button', await page.locator('.detail').getByRole('button', { name: 'Open card' }).count() > 0);
check('detail shows a breadcrumb line', (await page.locator('.detail .crumb').count()) === 1);
// outline view
await page.getByRole('button', { name: 'Outline', exact: true }).tap(); await page.waitForTimeout(500);
check('Outline view lists the tree', (await page.locator('.outline li').count()) > 5, `${await page.locator('.outline li').count()} rows`);
await page.close();

// ---------- search 'bird beak' -> Achalasia -> map highlighted ----------
page = await open(ctx, '/');
await page.locator('.bigsearch input').fill('bird beak'); await page.keyboard.press('Enter');
await page.waitForURL(/\/search\?q=/); await page.waitForTimeout(900);
const links = await page.locator('a.rowbtn').allInnerTexts();
check('search "bird beak" finds Achalasia', links.some(t => /Achalasia/.test(t)), links[0]?.split('\n')[0] ?? 'no results');
await page.locator('a.rowbtn', { hasText: 'Achalasia' }).first().tap();
await page.waitForURL(/\/card\/achalasia/); await page.waitForTimeout(2500);
check('result opens card + map side by side', (await page.locator('.map-panel').count()) === 1 && (await page.locator('.card-panel').count()) === 1);
check('map highlights the matched node (Match pill)', (await page.locator('.mmn.match .matchpill').count()) > 0);
check('top bar says it is an alias', /alias of Achalasia/.test(await page.locator('.topstatus').innerText().catch(() => '')));
await page.close();
// map-node result -> map opens with node highlighted
page = await open(ctx, '/search?q=virchow');
const nodeLink = page.locator('section[aria-label="Map nodes"] a.rowbtn').first();
if (await nodeLink.count()) { await nodeLink.tap(); await page.waitForTimeout(2800); check('map-node result opens map with node highlighted', (await page.locator('.mmn.match').count()) > 0 && /node=/.test(page.url())); }
else check('map-node result exists for "virchow"', false);
await page.close();

// ---------- recall mode ----------
page = await open(ctx, '/card/achalasia');
await page.getByRole('switch', { name: 'Recall mode' }).tap(); await page.waitForTimeout(300);
const hidden = await page.getByRole('button', { name: /^Reveal / }).count();
check('Recall ON hides every section except Definition', hidden >= 4, `${hidden} hidden`);
check('Definition stays visible', (await page.locator('.sec', { hasText: 'Primary oesophageal motility disorder' }).count()) === 1);
await page.getByRole('button', { name: 'Reveal Symptoms' }).tap(); await page.waitForTimeout(200);
check('tap reveals only that section', (await page.getByRole('button', { name: /^Reveal / }).count()) === hidden - 1);
await page.reload(); await page.waitForTimeout(1500);
check('recall setting remembered after reload', (await page.getByRole('switch', { name: 'Recall mode' }).getAttribute('aria-checked')) === 'true');
await page.getByRole('switch', { name: 'Recall mode' }).tap(); await page.waitForTimeout(300);
check('Recall OFF shows everything', (await page.getByRole('button', { name: /^Reveal / }).count()) === 0);
await page.close();

// ---------- layout / tap targets ----------
for (const [w, h, name] of [[1280, 800, 'laptop'], [1024, 768, 'ipad landscape']]) {
  const c = await browser.newContext({ viewport: { width: w, height: h } }); await c.addCookies(cookies);
  const p = await open(c, '/card/achalasia');
  const z = await p.evaluate(() => ({ sb: !!document.querySelector('.sidebar') && getComputedStyle(document.querySelector('.sidebar')).transform === 'none', card: !!document.querySelector('.card-panel')?.offsetParent, map: !!document.querySelector('.map-panel')?.offsetParent, hs: document.documentElement.scrollWidth - innerWidth }));
  check(`${name}: sidebar + card + map visible, no horizontal scroll`, z.sb && z.card && z.map && z.hs <= 1, JSON.stringify(z));
  const small = await p.evaluate(() => [...document.querySelectorAll('button, a, [role=button], input, select')].filter(e => e.offsetParent && !e.closest('.mm-scene')).map(e => { const b = e.getBoundingClientRect(); return { t: (e.getAttribute('aria-label') || e.textContent || e.className).trim().slice(0, 28), w: Math.round(b.width), h: Math.round(b.height) }; }).filter(b => b.h < 43.5 || b.w < 43.5));
  check(`${name}: tap targets >= 44px (outside map canvas)`, small.length === 0, small.slice(0, 4).map(b => `${b.t} ${b.w}x${b.h}`).join('; '));
  await c.close();
}
// ---------- signed out ----------
const anon = await browser.newContext(); const ap = await anon.newPage();
const resp = await ap.goto(base + '/card/achalasia'); check('signed-out visitor is sent to login', /\/login$/.test(ap.url()), ap.url().replace(base, ''));
await anon.close();
await browser.close();
console.log(results.join('\n'));
console.log(`\n${results.filter(r => r.startsWith('PASS')).length} passed, ${results.filter(r => r.startsWith('FAIL')).length} failed`);
