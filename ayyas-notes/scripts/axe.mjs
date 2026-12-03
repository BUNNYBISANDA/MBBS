// node scripts/axe.mjs <baseUrl>   (env PW). Runs axe (all WCAG A/AA rules) on key pages in light and dark.
import { chromium } from 'playwright-core';
import { createClient } from '@supabase/supabase-js';
import fs from 'node:fs';
const base = process.argv[2];
const sb = createClient('https://lunwgpvxnhswfrbopxok.supabase.co', 'sb_publishable_LlRVWeh4l0Tqm7JlYma49w_TnE0FhfK', { auth: { persistSession: false } });
const { data, error } = await sb.auth.signInWithPassword({ email: 'bunnybisanda05@gmail.com', password: process.env.PW });
if (error) throw error;
const val = 'base64-' + Buffer.from(JSON.stringify(data.session)).toString('base64url');
const cookies = []; for (let i = 0; i * 3180 < val.length; i++) cookies.push({ name: `sb-lunwgpvxnhswfrbopxok-auth-token.${i}`, value: val.slice(i * 3180, (i + 1) * 3180), domain: new URL(base).hostname, path: '/', secure: base.startsWith('https'), sameSite: 'Lax' });
const axe = fs.readFileSync('node_modules/axe-core/axe.min.js', 'utf8');
const pages = ['/', '/card/achalasia?q=bird%20beak', '/map/abdominal-pain?q=virchow', '/c/surgery/professorial-appointment/surge/lc/dysphagia', '/search?q=virchow', '/past-papers', '/browse', '/account', '/edit/note/achalasia'];
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
let total = 0;
for (const mode of ['light', 'dark']) {
  for (const vp of [{ w: 1280, h: 800 }, { w: 390, h: 844 }]) {
    const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h }, colorScheme: mode });
    await ctx.addCookies(cookies);
    await ctx.addInitScript(m => { try { localStorage.setItem('ayya-theme', m); } catch {} }, mode);
    const page = await ctx.newPage();
    for (const p of pages) {
      await page.goto(base + p, { waitUntil: 'networkidle' }).catch(() => {});
      await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(500);
      if (vp.w < 1024 && p.startsWith('/map')) { const b = page.getByRole('button', { name: 'Mind map', exact: true }); if (await b.count()) { await b.first().click(); await page.waitForTimeout(600); } }
      await page.evaluate(axe);
      const r = await page.evaluate(() => axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } }));
      for (const v of r.violations) { total++; console.log(`${mode} ${vp.w} ${p}: ${v.id} (${v.impact}) x${v.nodes.length} ${v.nodes[0].target.join(' ')} ${v.nodes[0].any[0]?.message?.slice(0, 90) ?? ''}`); }
    }
    await ctx.close();
  }
}
await browser.close();
console.log('TOTAL violations:', total);
