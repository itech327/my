const ROOT = require('path').resolve(__dirname, '../..');
const fs = require('fs'), vm = require('vm'); const f = process.argv[2]; let def;
const ctx = { MV: { lesson: d => def = d }, window: {}, document: {}, console }; ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(ROOT + '/core/fig.js', 'utf8'), ctx); try { vm.runInContext(fs.readFileSync(f, 'utf8'), ctx); } catch (e) { console.log('ERR', e.message); }
const c = (s, n = 120) => String(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').slice(0, n);
console.log('##', f.split('/').slice(-2).join('/'), '|', c(def.title || def.meta && def.meta.title || '', 60));
(def.prepare || []).forEach((p, i) => console.log(' P' + i, c(p[0])));
(def.seul || []).forEach((x, i) => console.log(' S' + i, c(x.q || x.text || x.html || JSON.stringify(x).slice(0, 200), 150)));
