// Prints scripts/guild-doc/out/guild-technical-overview.html to public/projects/guild/guild-technical-overview.pdf
// with headless Chrome (the page's own @page sizes, a page-number footer). Run after build.py:
//   python3 scripts/guild-doc/build.py && node scripts/guild-doc/print.mjs
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(here, 'out', 'guild-technical-overview.html');
const out = path.join(here, '..', '..', 'public', 'projects', 'guild', 'guild-technical-overview.pdf');
const chrome = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const port = 9341;
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'guild-doc-'));
const browser = spawn(chrome, ['--headless=new', '--disable-gpu', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

try {
    let ws;
    for (let i = 0; i < 50 && !ws; i++) {
        try {
            const page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page');
            if (page) ws = new WebSocket(page.webSocketDebuggerUrl);
        } catch {}
        if (!ws) await sleep(200);
    }
    if (!ws) throw new Error('Chrome did not start');
    await new Promise((r) => ws.addEventListener('open', r));
    let id = 0;
    const waiting = new Map();
    ws.addEventListener('message', (e) => {
        const m = JSON.parse(e.data);
        if (m.id && waiting.has(m.id)) {
            waiting.get(m.id)(m);
            waiting.delete(m.id);
        }
    });
    const send = (method, params = {}) =>
        new Promise((resolve, reject) => {
            const n = ++id;
            waiting.set(n, (m) => (m.error ? reject(new Error(`${method}: ${m.error.message}`)) : resolve(m.result)));
            ws.send(JSON.stringify({ id: n, method, params }));
        });

    await send('Page.enable');
    await send('Page.navigate', { url: `file://${src}` });
    await sleep(1500);
    await send('Runtime.evaluate', { expression: 'document.fonts.ready', awaitPromise: true });

    const footer = `<div style="width:100%;font:7.5px -apple-system,Helvetica,Arial,sans-serif;color:#6b7280;padding:0 14mm;display:flex;justify-content:space-between">
        <span>Guild Lab · Technical overview</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`;
    const { data } = await send('Page.printToPDF', {
        preferCSSPageSize: true,
        printBackground: true,
        displayHeaderFooter: true,
        headerTemplate: '<span></span>',
        footerTemplate: footer,
    });
    fs.writeFileSync(out, Buffer.from(data, 'base64'));
    console.log(out);
    ws.close();
} finally {
    const exited = new Promise((r) => browser.once('exit', r));
    browser.kill();
    await exited;
    fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
