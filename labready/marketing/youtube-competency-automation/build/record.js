// Records each scene of the YouTube video as a 1280x720 WebM using the LabReady demo lab.
// Usage: node record.js <outDir> <emailHtml> [sceneNumbers...]
// The site is served straight from the repo through Playwright routing; the live backend is blocked,
// so everything shown is the in-browser demo lab (fictional staff, no patient data).
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '../../../..');
const OUT = path.resolve(process.argv[2]);
const EMAIL = path.resolve(process.argv[3]);
const ONLY = process.argv.slice(4).map(Number);
const DUR = { 1: 17.4, 2: 29.8, 3: 22.1, 4: 15.7, 5: 22.5, 6: 18.8, 7: 12.0, 8: 20.1, 9: 20.3 }; // narration seconds
const PAD = 0.8;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.json': 'application/json', '.md': 'text/markdown' };
const APP = 'https://labreadypro.com/labready/app/';

const CURSOR = `
(() => {
  const add = () => {
    if (document.getElementById('__cur') || !location.pathname.includes('/app/')) return;
    const c = document.createElement('div'); c.id = '__cur';
    c.style.cssText = 'position:fixed;left:640px;top:420px;width:22px;height:22px;z-index:2147483647;pointer-events:none;transition:left .7s cubic-bezier(.3,.7,.3,1),top .7s cubic-bezier(.3,.7,.3,1)';
    c.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24"><path d="M3 2l7 19 2.6-7.4L20 11z" fill="#0b1f2e" stroke="#fff" stroke-width="1.6"/></svg>';
    document.body.appendChild(c);
    const r = document.createElement('div'); r.id = '__ring';
    r.style.cssText = 'position:fixed;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;border:3px solid #0e7490;opacity:0;z-index:2147483646;pointer-events:none';
    document.body.appendChild(r);
    const h = document.createElement('div'); h.id = '__hl';
    h.style.cssText = 'position:absolute;border:3px solid #16a34a;border-radius:12px;box-shadow:0 0 0 9999px rgba(11,31,46,.28);opacity:0;transition:opacity .35s;z-index:2147483645;pointer-events:none';
    document.body.appendChild(h);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add();
})();`;

async function newCtx(browser, scene) {
    const dir = path.join(OUT, 'raw' + scene);
    fs.rmSync(dir, { recursive: true, force: true });
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, recordVideo: { dir, size: { width: 1280, height: 720 } } });
    await ctx.route('https://labreadypro.com/**', route => {
        let p = decodeURIComponent(new URL(route.request().url()).pathname);
        if (p.endsWith('/')) p += 'index.html';
        const f = path.join(ROOT, p);
        if (!fs.existsSync(f)) return route.fulfill({ status: 404, body: 'not found' });
        route.fulfill({ status: 200, contentType: TYPES[path.extname(f)] || 'application/octet-stream', body: fs.readFileSync(f) });
    });
    await ctx.route(/supabase\.co/, r => r.abort());
    await ctx.addInitScript(() => { try { localStorage.setItem('labready.app.mode', 'demo'); } catch (e) {} });
    await ctx.addInitScript(CURSOR);
    return { ctx, dir };
}

const wait = (p, s) => p.waitForTimeout(s * 1000);

async function moveTo(p, loc) {
    await loc.scrollIntoViewIfNeeded();
    const b = await loc.boundingBox();
    const x = b.x + Math.min(b.width / 2, 60), y = b.y + b.height / 2;
    await p.evaluate(([x, y]) => { const c = document.getElementById('__cur'); if (c) { c.style.left = x + 'px'; c.style.top = y + 'px'; } }, [x, y]);
    await wait(p, 0.8);
    return [x, y];
}
async function click(p, loc) {
    const [x, y] = await moveTo(p, loc);
    await p.evaluate(([x, y]) => {
        const r = document.getElementById('__ring'); if (!r) return;
        r.style.left = x + 'px'; r.style.top = y + 'px';
        r.animate([{ opacity: .9, transform: 'scale(.5)' }, { opacity: 0, transform: 'scale(1.6)' }], { duration: 500 });
    }, [x, y]);
    await loc.click();
    await wait(p, 0.4);
}
async function highlight(p, loc, secs) {
    await loc.scrollIntoViewIfNeeded();
    await p.evaluate(el => {
        const h = document.getElementById('__hl'), r = el.getBoundingClientRect();
        Object.assign(h.style, { left: (r.left + scrollX - 8) + 'px', top: (r.top + scrollY - 8) + 'px', width: (r.width + 16) + 'px', height: (r.height + 16) + 'px', opacity: 1 });
    }, await loc.elementHandle());
    await wait(p, secs);
    await p.evaluate(() => { document.getElementById('__hl').style.opacity = 0; });
    await wait(p, 0.4);
}
async function scrollTo(p, y, secs) {
    await p.evaluate(async ([y, ms]) => {
        const y0 = scrollY, t0 = performance.now();
        await new Promise(res => { const f = t => { const k = Math.min(1, (t - t0) / ms), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; scrollTo(0, y0 + (y - y0) * e); k < 1 ? requestAnimationFrame(f) : res(); }; requestAnimationFrame(f); });
    }, [y, secs * 1000]);
}
async function scrollToEl(p, loc, secs, offset = 90) {
    const y = await loc.evaluate((el, off) => el.getBoundingClientRect().top + scrollY - off, offset);
    await scrollTo(p, y, secs);
}
async function typeSlow(p, loc, text) {
    await click(p, loc);
    await loc.fill('');
    await loc.pressSequentially(text, { delay: 28 });
}

// Each scene: open the page, mark t0 when the shot starts, run the actions, then hold until the narration ends.
const SCENES = {
    1: async p => { await p.goto('https://labreadypro.com/labready/marketing/youtube-competency-automation/build/cards.html?s=s1'); return Date.now(); },
    2: async p => { await p.goto('https://labreadypro.com/labready/marketing/youtube-competency-automation/build/cards.html?s=s2'); return Date.now(); },
    9: async p => { await p.goto('https://labreadypro.com/labready/marketing/youtube-competency-automation/build/cards.html?s=s9'); return Date.now(); },
    7: async p => { await p.goto('https://labreadypro.com/email.html'); return Date.now(); },
    3: async p => {
        await p.goto(APP + '#/dashboard'); await p.waitForSelector('tr.clickable'); await wait(p, 0.6);
        const t0 = Date.now();
        await wait(p, 2.4);
        const stats = p.locator('.stat, .stats > *, .kpi').first();
        const statRow = (await stats.count()) ? stats.locator('xpath=..') : p.locator('text=Overdue').first().locator('xpath=ancestor::*[4]');
        await highlight(p, statRow, 3.2);
        await highlight(p, p.locator('table').first().locator('tbody tr').first(), 2.4);
        await moveTo(p, p.locator('table tbody tr').nth(4).locator('td').nth(4));
        await wait(p, 1.6);
        await scrollToEl(p, p.locator('text=Waiting for sign-off').first(), 1.2, 140);
        await highlight(p, p.locator('text=Waiting for sign-off').first().locator('xpath=ancestor::*[contains(@class,"card")][1]'), 3.0);
        await scrollTo(p, 900, 3.5);
        await wait(p, 1.0);
        await scrollTo(p, 0, 1.6);
        return t0;
    },
    4: async p => {
        await p.goto(APP + '#/schedule'); await p.waitForSelector('text=Create assessments'); await wait(p, 0.6);
        const t0 = Date.now();
        await wait(p, 1.2);
        for (const n of ['Maria Alvarez', 'Ruth Okafor', 'Tanya Brooks']) await click(p, p.getByLabel(n));
        for (const n of ['General chemistry', 'Immunoassay']) await click(p, p.getByLabel(n));
        const kind = p.locator('select').first();
        await click(p, kind);
        await kind.selectOption({ label: 'Initial training' }).catch(() => kind.selectOption({ index: 1 }));
        await wait(p, 0.8);
        await click(p, p.locator('input[type=date]').first());
        await p.locator('input[type=date]').first().fill('2027-01-15');
        await wait(p, 0.6);
        await click(p, p.getByRole('button', { name: 'Create assessments' }));
        await wait(p, 2.5);
        return t0;
    },
    5: async p => {
        await p.goto(APP + '#/dashboard'); await p.waitForSelector('tr.clickable');
        await p.locator('tr.clickable', { hasText: 'Dana Nguyen' }).first().click();
        await p.waitForSelector('text=Six assessment methods'); await wait(p, 0.6);
        const t0 = Date.now();
        await wait(p, 1.2);
        await scrollToEl(p, p.locator('text=Six assessment methods'), 1.4);
        await wait(p, 1.4);
        await scrollToEl(p, p.locator('text=4. Direct observation of maintenance').first(), 2.2, 120);
        const ev = p.locator('textarea').nth(3);
        await typeSlow(p, ev, 'Observed daily maintenance and start-up function checks on Cobas Pure 1. All checks within limits.');
        const row = ev.locator('xpath=ancestor::*[.//input[@type="date"]][1]');
        await row.locator('input[type=date]').first().fill('2026-12-02');
        const ini = row.locator('input[type=text], input:not([type])').last();
        await typeSlow(p, ini, 'LH');
        await row.locator('select').last().selectOption({ index: 1 });
        await wait(p, 0.8);
        await scrollToEl(p, p.locator('text=6. Assessment of problem-solving').first(), 1.8, 120);
        await click(p, p.locator('#sendQuiz'));
        await wait(p, 1.2);
        const create = p.locator('#sqCreate');
        if (await create.count()) { await click(p, create); }
        await wait(p, 3);
        return t0;
    },
    6: async p => {
        await p.goto(APP + '#/dashboard'); await p.waitForSelector('tr.clickable');
        await p.locator('#fStatus').selectOption('complete'); await wait(p, 0.6);
        await p.locator('tr.clickable').first().click();
        await p.waitForSelector('text=Sign-off'); await wait(p, 0.6);
        const t0 = Date.now();
        await wait(p, 1.5);
        const so = p.locator('h3, h2, .card-title, strong', { hasText: /^Sign-off$/ }).first();
        await scrollToEl(p, so, 2.0, 110);
        await highlight(p, so.locator('xpath=ancestor::*[contains(@class,"card")][1]'), 5.0);
        const hist = p.locator('h3, h2, .card-title, strong', { hasText: /^History$/ }).first();
        await scrollToEl(p, hist, 1.6, 110);
        await highlight(p, hist.locator('xpath=ancestor::*[contains(@class,"card")][1]'), 4.5);
        return t0;
    },
    8: async p => {
        await p.goto(APP + '#/reports'); await p.waitForSelector('text=Show matrix'); await wait(p, 0.6);
        const t0 = Date.now();
        await wait(p, 1.2);
        await click(p, p.getByRole('button', { name: 'Show matrix' }));
        await wait(p, 1.0);
        const tbl = p.locator('table').first();
        if (await tbl.count()) { await scrollToEl(p, tbl, 1.4, 100); await highlight(p, tbl, 3.5); }
        await scrollTo(p, 0, 1.0);
        await click(p, p.getByRole('button', { name: 'Build packet' }));
        await wait(p, 1.5);
        await scrollTo(p, 900, 2.5);
        await wait(p, 0.6);
        await scrollTo(p, 2600, 4.0);
        return t0;
    }
};

(async () => {
    fs.mkdirSync(OUT, { recursive: true });
    const browser = await chromium.launch();
    const manifest = fs.existsSync(path.join(OUT, 'manifest.json')) ? JSON.parse(fs.readFileSync(path.join(OUT, 'manifest.json'))) : {};
    for (const n of Object.keys(SCENES).map(Number).sort((a, b) => a - b)) {
        if (ONLY.length && !ONLY.includes(n)) continue;
        const { ctx, dir } = await newCtx(browser, n);
        if (n === 7) await ctx.route('https://labreadypro.com/email.html', r => r.fulfill({ status: 200, contentType: 'text/html', body: fs.readFileSync(EMAIL) }));
        const p = await ctx.newPage();
        const opened = Date.now();
        p.on('dialog', d => d.accept());
        let t0;
        try { t0 = await SCENES[n](p); } catch (e) { console.error('scene', n, 'action failed:', e.message.split('\n')[0]); t0 = t0 || opened; }
        const elapsed = (Date.now() - t0) / 1000;
        const hold = Math.max(0, DUR[n] + PAD - elapsed);
        await wait(p, hold);
        const v = p.video();
        await ctx.close();
        const file = await v.path();
        manifest[n] = { file, start: (t0 - opened) / 1000, dur: DUR[n] + PAD, actions: elapsed };
        console.log('scene', n, JSON.stringify(manifest[n]));
    }
    fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 2));
    await browser.close();
})();
