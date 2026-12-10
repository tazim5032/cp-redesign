// Mobile/tablet screenshots + overflow self-check via Chrome DevTools Protocol.
// Usage: node mobile-shots.js            (launches and kills its own headless Chrome)
const { spawn, execSync } = require('child_process');
const fs = require('fs'), os = require('os'), path = require('path');
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const PORT = 9333, OUT = __dirname;
const BASE = 'file:///E:/claude/design/cp-redesign/index.html';
const sleep = ms => new Promise(r => setTimeout(r, ms));

const SHOTS = [ // [name, hash, width, height, after-script]
  ['m-projects', '#/projects', 390, 844],
  ['m-projects-light', '#/projects?theme=light', 390, 844],
  ['m-viewer', '#/projects/Showroom_Configurator/viewer', 390, 844],
  ['m-vx-session', '#/projects/Showroom_Configurator/viewer?sec=session', 390, 844],
  ['m-vx-controls', '#/projects/Showroom_Configurator/viewer?sec=controls', 390, 844],
  ['m-vx-voice', '#/projects/Showroom_Configurator/viewer?sec=voice&oldnames=1', 390, 844],
  ['m-vx-search', '#/projects/Showroom_Configurator/viewer', 390, 844, `var i=document.getElementById("vq");i.value="crash email";i.dispatchEvent(new Event("input",{bubbles:true}))`],
  ['m-builds', '#/projects/Showroom_Configurator/builds', 390, 844],
  ['m-overview', '#/projects/Showroom_Configurator/overview', 390, 844],
  ['m-legacy', '#/legacy', 390, 844],
  ['m-legacy-convert', '#/legacy', 390, 844, `document.querySelector('[data-act=convert]').click()`],
  ['m-legacy-filter', '#/legacy', 390, 844, `document.querySelector('[data-act=lfilter][data-a=nm]').click()`],
  ['m-legacy-done', '#/legacy?allmoved=1', 390, 844],
  ['m-legacy-light', '#/legacy?theme=light', 390, 844],
  ['t-legacy', '#/legacy', 768, 1024],
  ['m-usage', '#/usage', 390, 844],
  ['m-analytics', '#/analytics', 390, 844],
  ['m-team', '#/team', 390, 844],
  ['m-newproj', '#/projects?open=newproj', 390, 844],
  ['m-newproj2', '#/projects?open=newproj2', 390, 844],
  ['m-cmd', '#/projects?open=cmd', 390, 844],
  ['m-dirty', '#/projects/Showroom_Configurator/viewer?dirty=1', 390, 844],
  ['m-drawer', '#/projects', 390, 844, `document.querySelector('.hamb').click()`],
  ['m-proto', '#/projects', 390, 844, `document.querySelector('#proto .pbtn').click()`],
  ['t-projects', '#/projects', 768, 1024],
  ['t-viewer', '#/projects/Showroom_Configurator/viewer', 768, 1024],
  ['t-vx', '#/projects/Showroom_Configurator/viewer?sec=start&advanced=1', 768, 1024],
  ['t-drawer', '#/projects', 768, 1024, `document.querySelector('.hamb').click()`],
  ['l-projects', '#/projects', 1100, 800],
];
const ROUTES = ['projects', 'projects?account=team', 'projects?empty=1', 'projects?view=list',
  'projects/Showroom_Configurator/overview', 'projects/Showroom_Configurator/builds', 'projects/Showroom_Configurator/viewer',
  ...['link','session','start','controls','input','picture','mic','voice','alerts','dev'].map(x=>'projects/Showroom_Configurator/viewer?advanced=1&oldnames=1&sec='+x), 'projects/Showroom_Configurator/viewer?dirty=1',
  'projects/Showroom_Configurator/sharing', 'projects/Showroom_Configurator/settings',
  'legacy', 'multiplayer', 'showcase', 'machines', 'computers', 'usage', 'plans', 'analytics', 'team', 'team?account=team', 'developer',
  'projects?open=newproj', 'projects?open=newproj2', 'projects?open=cmd', 'legacy?open=convert','legacy?allmoved=1','legacy?theme=light', 'projects?account=team&open=acct', 'projects/Factory_Twin/settings?open=delete'];

(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cdp-'));
  const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--remote-debugging-port=${PORT}`, `--user-data-dir=${dir}`, '--no-first-run', 'about:blank'], { stdio: 'ignore' });
  let targets;
  for (let i = 0; i < 50; i++) { try { targets = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); if (targets.find(t => t.type === 'page')) break; } catch (e) {} await sleep(200); }
  const ws = new WebSocket(targets.find(t => t.type === 'page').webSocketDebuggerUrl);
  await new Promise(r => ws.addEventListener('open', r));
  let id = 0; const pend = new Map(); let errors = [];
  ws.addEventListener('message', m => {
    const d = JSON.parse(m.data);
    if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); }
    else if (d.method === 'Runtime.consoleAPICalled' && (d.params.type === 'error' || d.params.type === 'assert')) errors.push('console.' + d.params.type + ': ' + d.params.args.map(a => a.value || a.description).join(' '));
    else if (d.method === 'Runtime.exceptionThrown') errors.push('exception: ' + (d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text));
    else if (d.method === 'Log.entryAdded' && d.params.entry.level === 'error') errors.push('log: ' + d.params.entry.text + ' ' + (d.params.entry.url || ''));
  });
  const send = (method, params = {}) => new Promise(res => { const i = ++id; pend.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async expr => (await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true })).result?.result?.value;
  await send('Runtime.enable'); await send('Page.enable'); await send('Log.enable');
  const open = async (hash, w, h) => {
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 2, mobile: w < 768 });
    await send('Page.navigate', { url: 'about:blank' }); await sleep(120);
    await send('Page.navigate', { url: BASE + hash }); await sleep(900);
  };
  const report = [];
  for (const [name, hash, w, h, after] of SHOTS) {
    errors = [];
    await open(hash, w, h);
    if (after) { await ev(after); await sleep(450); }
    const chk = await ev('JSON.stringify(window.__selfCheck())');
    const jsErr = await ev('(document.getElementById("selftest-error")||{}).textContent||""');
    const shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(OUT, name + '.png'), Buffer.from(shot.result.data, 'base64'));
    const c = JSON.parse(chk);
    report.push(`${c.ok ? 'OK  ' : 'FAIL'} ${name} (${w}px) doc=${c.doc} content=${c.content} ${c.offenders.join('; ')} errors=${errors.length + (jsErr ? 1 : 0)} ${errors.concat(jsErr ? [jsErr] : []).join(' | ')}`);
  }
  report.push('--- overflow sweep at 360px ---');
  for (const r of ROUTES) {
    errors = [];
    await open('#/' + r, 360, 740);
    const c = JSON.parse(await ev('JSON.stringify(window.__selfCheck())'));
    const jsErr = await ev('(document.getElementById("selftest-error")||{}).textContent||""');
    report.push(`${c.ok ? 'OK  ' : 'FAIL'} ${r} doc=${c.doc} content=${c.content} ${c.offenders.join('; ')} errors=${errors.length + (jsErr ? 1 : 0)} ${errors.join(' | ')}`);
  }
  console.log(report.join('\n'));
  ws.close(); chrome.kill();
  try { execSync('taskkill /F /T /PID ' + chrome.pid, { stdio: 'ignore' }); } catch (e) {}
  setTimeout(() => process.exit(0), 300);
})();
