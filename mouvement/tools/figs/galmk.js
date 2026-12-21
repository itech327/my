const ROOT = require('path').resolve(__dirname, '../..');
const fs = require('fs'), vm = require('vm'); const out = []; 
for (const f of process.argv.slice(3)) { let def; const ctx = { MV: { lesson: d => def = d }, document: {}, console }; ctx.window = ctx; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(ROOT + '/core/fig.js', 'utf8'), ctx); try { vm.runInContext(fs.readFileSync(ROOT + '/lessons/' + f + '.js', 'utf8'), ctx); } catch (e) { out.push(`<div>${f} ERR ${e.message}</div>`); continue; }
  const F = def.figs || { prep: [], seul: [] }; out.push(`<div class="row"><b>${f}</b>${[...F.prep, ...F.seul].map(x => `<div class="c">${typeof x === 'function' ? x() : x}</div>`).join('')}</div>`); }
const css = fs.readFileSync(ROOT + '/core/mv.css', 'utf8');
fs.writeFileSync(process.argv[2], `<!doctype html><html data-s="maths"><head><meta charset="utf-8"><style>${css}</style><style>html,body{height:auto!important;overflow:visible!important;min-height:0!important}body{background:var(--bg);color:var(--ink);font:12px sans-serif;width:1500px}.row{display:grid;grid-template-columns:120px repeat(7,1fr);gap:4px;margin:4px 0;align-items:start}.c .fig{max-height:none;margin:0}</style></head><body>${out.join('')}</body></html>`);
