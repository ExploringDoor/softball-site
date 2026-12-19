'use strict';
// Writes every "Add to my calendar" file as a real .ics file in <site>/cal/, so phones open them
// with their own calendar sheet. Run again whenever tryout dates, practice times or teams change:
//   node make-cal.js <site folder>
// How: the site's calLink() points at cal/<name>.ics. This tool runs a throwaway copy of the site in
// which calLink() puts the file text inside the link instead, draws every page that has calendar
// links, and saves what it finds.
const fs = require('fs'), path = require('path'), os = require('os');
const { run } = require('./dom.js');
const dir = path.resolve(process.argv[2]);
const TODAY = [2026, 12, 18];
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'd1cal-'));
fs.cpSync(dir, tmp, { recursive: true, filter: s => !/\/img(\/|$)/.test(s) });
const sp = path.join(tmp, 'js/site.js');
let src = fs.readFileSync(sp, 'utf8');
const A = `href="cal/' + file + '.ics" type="text/calendar"`;
if (src.split(A).length !== 2) throw new Error('calLink() no longer looks the way this tool expects');
src = src.replace(A, `href="data:text/calendar;charset=utf-8,' + encodeURIComponent(ics(events)) + '" download="' + file + '.ics"`);
fs.writeFileSync(sp, src);
global.window = {}; require(path.join(dir, 'js/data.js'));
const D = Object.values(global.window)[0];
const out = {};
function take(page, search) {
  const r = run({ dir: tmp, page, search: search || '', today: TODAY });
  r.app.querySelectorAll('a').forEach(a => {
    const h = a.getAttribute('href') || '', name = a.getAttribute('download');
    if (!h.startsWith('data:text/calendar') || !name) return;
    const body = decodeURIComponent(h.replace('data:text/calendar;charset=utf-8,', ''));
    if (out[name] && out[name] !== body) throw new Error('two different files named ' + name);
    out[name] = body;
  });
}
take('calendar'); take('tryouts');
D.teams.forEach(t => { take('calendar', '?team=' + t.id); take('team', '?id=' + t.id); });
const cal = path.join(dir, 'cal');
fs.rmSync(cal, { recursive: true, force: true }); fs.mkdirSync(cal, { recursive: true });
Object.keys(out).sort().forEach(n => fs.writeFileSync(path.join(cal, n), out[n]));
fs.rmSync(tmp, { recursive: true, force: true });
console.log(Object.keys(out).length + ' files written to cal/');
console.log(Object.keys(out).sort().join('\n'));
