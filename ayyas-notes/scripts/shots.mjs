// node scripts/shots.mjs <baseUrl> [outDir]   (env: PW = password for the test login)
// Signs in as an existing editor, takes screenshots at 4 viewports x light/dark, and checks that every map fits after auto-fit.
import { chromium } from 'playwright-core';
import { createClient } from '@supabase/supabase-js';
import fs from 'node:fs';

const base = process.argv[2] ?? 'http://localhost:3200';
const out = process.argv[3] ?? 'shots';
fs.mkdirSync(out, { recursive: true });
const URL_ = 'https://lunwgpvxnhswfrbopxok.supabase.co', KEY = 'sb_publishable_LlRVWeh4l0Tqm7JlYma49w_TnE0FhfK';

const sb = createClient(URL_, KEY, { auth: { persistSession: false } });
const { data, error } = await sb.auth.signInWithPassword({ email: process.env.EMAIL ?? 'bunnybisanda05@gmail.com', password: process.env.PW });
if (error) throw error;
const val = 'base64-' + Buffer.from(JSON.stringify(data.session)).toString('base64url');
const name = 'sb-lunwgpvxnhswfrbopxok-auth-token';
const host = new URL(base).hostname;
const cookies = [];
for (let i = 0; i * 3180 < val.length; i++) cookies.push({ name: `${name}.${i}`, value: val.slice(i * 3180, (i + 1) * 3180), domain: host, path: '/', httpOnly: false, secure: base.startsWith('https'), sameSite: 'Lax' });

const VIEWPORTS = [
  { key: 'laptop-1280x800', w: 1280, h: 800, touch: false },
  { key: 'ipad-landscape-1024x768', w: 1024, h: 768, touch: true },
  { key: 'ipad-portrait-820x1180', w: 820, h: 1180, touch: true },
  { key: 'phone-390x844', w: 390, h: 844, touch: true },
];
const PAGES = [
  { key: 'home', path: '/' },
  { key: 'card-achalasia-search', path: '/card/achalasia?q=bird%20beak' },
  { key: 'map-abdominal-pain', path: '/map/abdominal-pain?q=virchow' },
];
const only = process.env.ONLY?.split(',');
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const report = { scroll: [], errors: [], fit: [] };

async function ready(page) {
  await page.waitForLoadState('load').catch(() => {});
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1600);
}

for (const vp of VIEWPORTS) {
  if (only && !only.some(o => vp.key.includes(o))) continue;
  for (const mode of ['light', 'dark']) {
    const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h }, hasTouch: vp.touch, isMobile: vp.w < 600, colorScheme: mode, deviceScaleFactor: 1 });
    await ctx.addCookies(cookies);
    await ctx.addInitScript(m => { try { localStorage.setItem('ayya-theme', m); localStorage.removeItem('ayya-map-layout'); } catch {} }, mode);
    const page = await ctx.newPage();
    page.on('console', m => { if (m.type() === 'error') report.errors.push(`${vp.key}/${mode}: ${m.text().slice(0, 160)}`); });
    page.on('pageerror', e => report.errors.push(`${vp.key}/${mode}: ${String(e).slice(0, 160)}`));
    for (const pg of PAGES) {
      await page.goto(base + pg.path);
      await ready(page);
      const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (over > 1) report.scroll.push(`${vp.key}/${mode}/${pg.key}: +${over}px`);
      await page.screenshot({ path: `${out}/${vp.key}-${mode}-${pg.key}.png` });
    }
    await ctx.close();
  }
}

// every map must be fully visible after auto-fit (laptop + iPad landscape + iPad portrait)
const slugs = ['abdominal-pain', 'dysphagia', 'external-fixators', 'haematuria', 'long-case-rhc-pain', 'lumps', 'malignant-melanoma', 'peptic-ulcer-disease', 'peripheral-arterial-disease', 'surgery-long-cases', 'thyroid-examination', 'ulcers', 'varicose-veins'];
for (const vp of VIEWPORTS.slice(0, 3)) {
  if (only && !only.some(o => vp.key.includes(o))) continue;
  const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h }, hasTouch: vp.touch, colorScheme: 'light' });
  await ctx.addCookies(cookies);
  await ctx.addInitScript(() => { try { localStorage.removeItem('ayya-map-layout'); } catch {} });
  const page = await ctx.newPage();
  for (const s of slugs) {
    await page.goto(`${base}/map/${s}`);
    await ready(page);
    await page.locator('.mm-view').scrollIntoViewIfNeeded().catch(() => {});
    if (vp.w < 1024) { const b = page.getByRole('button', { name: 'Mind map', exact: true }); if (await b.count()) { await b.first().click(); await page.waitForTimeout(900); } }
    const r = await page.evaluate(() => {
      const v = document.querySelector('.mm-view'); if (!v) return null;
      const vr = v.getBoundingClientRect(); let out = 0, n = 0, minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
      document.querySelectorAll('.mmn').forEach(e => { const b = e.getBoundingClientRect(); n++; minX = Math.min(minX, b.left); maxX = Math.max(maxX, b.right); minY = Math.min(minY, b.top); maxY = Math.max(maxY, b.bottom);
        if (b.left < vr.left - 2 || b.right > vr.right + 2 || b.top < vr.top - 2 || b.bottom > vr.bottom + 2) out++; });
      const sc = document.querySelector('.mm-scene'); const k = sc ? new DOMMatrix(getComputedStyle(sc).transform).a : 0;
      return { n, out, k: +k.toFixed(2), vw: Math.round(vr.width), vh: Math.round(vr.height) };
    });
    report.fit.push(`${vp.key} ${s}: ${r ? `${r.n} nodes, ${r.out} outside, zoom ${r.k}, panel ${r.vw}x${r.vh}` : 'NO MAP VIEW'}`);
  }
  await ctx.close();
}
await browser.close();
console.log(JSON.stringify(report, null, 1));
