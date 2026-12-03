// node --env-file=.env.local scripts/import/sc-batch2/shots.mjs [baseUrl] [outDir]
// Local test run: opens a session for the project owner's account (admin magic-link -> verifyOtp, nothing is emailed),
// screenshots every new/updated card + map, and checks: gallery images load, full-size viewer opens, video nodes play inline.
import { chromium } from 'playwright-core';
import { createClient } from '@supabase/supabase-js';
import fs from 'node:fs'; import path from 'node:path';

const base = process.argv[2] ?? 'http://localhost:3200';
const out = process.argv[3] ?? path.resolve(import.meta.dirname, '..', '..', '..', 'shots-sc-batch2');
fs.mkdirSync(out, { recursive: true });
const URL_ = process.env.SUPABASE_URL;
const admin = createClient(URL_, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
const email = process.env.EMAIL ?? 'bunnybisanda05@gmail.com';
const link = await admin.auth.admin.generateLink({ type: 'magiclink', email });
if (link.error) throw link.error;
const anon = createClient(URL_, process.env.SUPABASE_PUBLISHABLE_KEY ?? 'sb_publishable_LlRVWeh4l0Tqm7JlYma49w_TnE0FhfK', { auth: { persistSession: false } });
const ver = await anon.auth.verifyOtp({ token_hash: link.data.properties.hashed_token, type: 'magiclink' });
if (ver.error) throw ver.error;
const ref = new URL(URL_).hostname.split('.')[0];
const val = 'base64-' + Buffer.from(JSON.stringify(ver.data.session)).toString('base64url');
const host = new URL(base).hostname, cookies = [];
for (let i = 0; i * 3180 < val.length; i++) cookies.push({ name: `sb-${ref}-auth-token.${i}`, value: val.slice(i * 3180, (i + 1) * 3180), domain: host, path: '/', httpOnly: false, secure: false, sameSite: 'Lax' });

const CARDS = ['external-fixators', 'linear-fixator', 'ilizarov-fixator', 'pop-casts-upper-limb', 'pop-casts-lower-limb', 'intercostal-tube', 'post-mastectomy', 'parotid-lump', 'submandibular-lump', 'thyroid-examination'];
const MAPS = { 'external-fixators': 1, 'pop-casts': 0, 'intercostal-tube': 1, 'post-mastectomy': 1, 'parotid-lump': 1, 'submandibular-lump': 0, 'thyroid-examination': 2 };   // slug -> expected video nodes
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, colorScheme: 'light' });
await ctx.addCookies(cookies);
await ctx.addInitScript(() => { try { localStorage.setItem('ayya-theme', 'light'); localStorage.removeItem('ayya-map-layout'); } catch {} });
const page = await ctx.newPage();
const errors = []; page.on('pageerror', e => errors.push(String(e).slice(0, 200)));
page.on('console', m => { if (m.type() === 'error' && !/favicon|youtube/i.test(m.text())) errors.push(m.text().slice(0, 200)); });
const res = { cards: {}, maps: {}, errors };
const settle = async () => { await page.waitForLoadState('load').catch(() => {}); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(1800); };

for (const s of CARDS) {
  await page.goto(`${base}/card/${s}`); await settle();
  const imgs = await page.$$eval('figure.fig img.zoomable', els => els.map(e => ({ ok: e.complete && e.naturalWidth > 0, w: e.naturalWidth })));
  const strip = await page.$$eval('figure.fig .strip button', b => b.length);
  const heading = await page.$eval('h1.title', e => e.textContent);
  const chips = await page.$$eval('.chiprow .pill', e => e.map(x => x.textContent));
  await page.screenshot({ path: `${out}/card-${s}.png`, fullPage: true });
  // full size viewer: click "View full size" on the first image
  let viewer = 0;
  if (await page.$('button:has-text("View full size")')) {
    await page.click('button:has-text("View full size")'); await page.waitForTimeout(900);
    viewer = await page.$$eval('[role=dialog] img', els => els.filter(e => e.complete && e.naturalWidth > 100).length);
    await page.keyboard.press('Escape'); await page.waitForTimeout(200);
  }
  // cycle every thumbnail: each must load
  let bad = 0;
  for (let k = 0; k < strip; k++) { await page.click(`figure.fig .strip button:nth-child(${k + 1})`); await page.waitForTimeout(120);
    const ok = await page.$eval('img.zoomable', e => e.complete && e.naturalWidth > 0).catch(async () => (await page.locator('text=PDF document').count()) > 0);   // PDF attachment (thyroid source PDF) has no <img>
    if (!ok) bad++; }
  // last thumbnail = a full book page for the new cases: open it full size and report its pixel width
  let lastW = null;
  if (strip && await page.$('button:has-text("View full size")') && await page.$('img.zoomable')) {
    await page.click('button:has-text("View full size")'); await page.waitForTimeout(900);
    lastW = await page.$eval('[role=dialog] img', e => e.naturalWidth).catch(() => null);
    await page.keyboard.press('Escape'); await page.waitForTimeout(200);
  }
  res.cards[s] = { lastImageFullSizeWidth: lastW, heading, chips, gallery: strip || imgs.length, firstOk: imgs[0]?.ok, badThumbs: bad, fullSizeOpens: viewer > 0 };
  await page.goto(`${base}/card/${s}`); await settle();
}
for (const [s, wantVideos] of Object.entries(MAPS)) {
  await page.goto(`${base}/map/${s}`); await settle();
  await page.screenshot({ path: `${out}/map-${s}.png` });
  const r = { videoNodes: 0, played: [] };
  const vids = page.locator('[data-node]:has-text("video walkthrough")');
  r.videoNodes = await vids.count();
  for (let i = 0; i < r.videoNodes; i++) {
    await vids.nth(i).click(); await page.waitForTimeout(500);
    await page.click('button:has-text("Watch video")'); await page.waitForTimeout(1500);
    const src = await page.$eval('iframe.videoframe', e => e.src).catch(() => null);
    r.played.push(src);
    if (i === 0) await page.screenshot({ path: `${out}/map-${s}-video.png` });
    await page.keyboard.press('Escape'); await page.waitForTimeout(300);
    if (await page.$('iframe.videoframe')) await page.click('button[aria-label*="lose"]').catch(() => {});
    await page.click('button[aria-label="Close details"]').catch(() => {}); await page.waitForTimeout(300);
  }
  r.expected = wantVideos; res.maps[s] = r;
}
fs.writeFileSync(path.join(import.meta.dirname, 'shots-result.json'), JSON.stringify(res, null, 1));
console.log(JSON.stringify(res, null, 1));
await browser.close();
