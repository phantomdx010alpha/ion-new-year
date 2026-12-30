// Headless test: node tools/check.mjs
// Loads the scripts listed in index.html with a stubbed canvas and plays them.
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const html = readFileSync(new URL('index.html', root), 'utf8');
const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
const DT = 1 / 60;
let failures = 0;
const ok = (cond, msg) => { console.log((cond ? 'ok   ' : 'FAIL ') + msg); if (!cond) failures++; };

function load(search = '', storage) {
  const ctx2d = { fillStyle: '', fillRect() {}, drawImage() {} };
  const sandbox = {
    Math,
    document: { createElement: () => ({ width: 0, height: 0, getContext: () => ctx2d }) },
  };
  sandbox.window = sandbox;
  if (storage) sandbox.localStorage = storage;
  sandbox.location = { search };
  vm.createContext(sandbox);
  for (const src of scripts) vm.runInContext(readFileSync(new URL(src, root), 'utf8'), sandbox, { filename: src });
  return { G: sandbox.G, ctx: ctx2d };
}
const none = () => ({ hold: false, tap: null, swipeUp: false });
function run(G, ctx, seconds, input = none, until = () => false) {
  for (let i = 0; i < Math.round(seconds / DT); i++) {
    G.step(input(i), DT);
    if (i % 6 === 0) G.render(ctx);
    if (until()) return (i + 1) * DT;
  }
  return null;
}

for (const src of scripts) execFileSync(process.execPath, ['--check', fileURLToPath(new URL(src, root))]);
ok(true, `node --check passes on ${scripts.length} scripts`);

{ // start screen waits for a tap
  const { G, ctx } = load();
  run(G, ctx, 10);
  ok(G.state().mode === 'title', 'start screen waits for a tap');
  G.step({ hold: false, tap: { x: 90, y: 200 }, swipeUp: false }, DT);
  run(G, ctx, 2);
  ok(G.state().mode === 'scene' && G.state().index === 0, 'a tap starts the first scene');
}

const count = load().G.scenes.length;
for (let n = 0; n < count; n++) {
  const { G, ctx } = load();
  G.jump(n);
  const scene = G.scenes[n];
  const secs = run(G, ctx, 90, none, () => scene.done);
  ok(secs !== null, `scene "${scene.id}" finishes on autoplay (${secs ? secs.toFixed(1) + ' s' : 'not within 90 s'})`);
}

{ // full run on autoplay with a long letter reaches the letter's end
  const { G, ctx } = load();
  G.setLetter('a long test line that has to wrap and scroll\n\n'.repeat(30));
  G.jump(0);
  const last = G.scenes.findIndex(s => s.id === 'finale');
  const secs = run(G, ctx, 600, none, () => G.state().index === last && G.scenes[last].done);
  ok(secs !== null, `full autoplay run reaches the end of the letter (${secs ? secs.toFixed(0) + ' s' : 'no'})`);
  let drawn = 0;
  G.drawPortraits({ fillRect: () => drawn++, drawImage: () => drawn++ }, 'finale');
  ok(drawn === 0, 'no close-up is drawn over the letter');
  G.step({ hold: false, tap: { x: 90, y: 150 }, swipeUp: false }, DT);
  run(G, ctx, 2);
  ok(G.state().index === last, 'a tap on the finished letter does not restart the game');
  G.step({ hold: false, tap: { x: 90, y: 305 }, swipeUp: false }, DT);
  run(G, ctx, 2);
  ok(G.state().index === 0, '"again?" tap starts over');
}

{ // autoplay rules
  const { G, ctx } = load();
  G.jump(0);
  run(G, ctx, 2.9);
  ok(!G.state().driving, 'autoplay waits 3 s');
  run(G, ctx, 0.3);
  ok(G.state().driving, 'autoplay takes over after 3 s');
  G.step({ hold: true, tap: null, swipeUp: false }, DT);
  ok(!G.state().driving, 'a touch gives control back');
  G.pressIcon('auto');
  run(G, ctx, 30);
  ok(!G.state().driving && !G.scenes[0].done, 'auto icon off: nothing moves by itself');
  const secs = run(G, ctx, 90, () => ({ hold: true, tap: null, swipeUp: false }), () => G.scenes[0].done);
  ok(secs !== null, 'holding alone finishes the first scene');
}

{ // script wording is exactly docs/SCRIPT.md (skipped when the private docs are absent)
  let md = '';
  try { md = readFileSync(new URL('docs/SCRIPT.md', root), 'utf8'); } catch {}
  if (md) {
    const { G } = load(), want = {};
    let key;
    for (const l of md.split('\n')) {
      const m = /^## (\S+)/.exec(l);
      if (m) key = m[1];
      else if (key && l.startsWith('- ')) (want[key] ||= []).push(l.slice(2).trimEnd());
    }
    const bad = G.scenes.filter(s => JSON.stringify(G.STORY.script[s.id]) !== JSON.stringify(want[s.id])).map(s => s.id);
    ok(!bad.length, 'captions match docs/SCRIPT.md word for word' + (bad.length ? ': ' + bad : ''));
    const tall = Object.values(G.STORY.script).flat().filter(l => G.wrap(l, 158).length > 3);
    ok(!tall.length, 'every caption fits in 3 rows');
  }
}

{ // from the start screen, through every card: no scene is left before its last line
  const { G, ctx } = load();
  G.setLetter('short letter');
  G.step({ hold: false, tap: { x: 90, y: 200 }, swipeUp: false }, DT);
  const seen = {}, cut = [];
  let was = '';
  run(G, ctx, 500, none, () => {
    const s = G.state();
    if (s.mode !== 'scene') return false;
    const c = G.captions.info(), id = G.scenes[s.index].id;
    if (s.phase === 'outro' && was !== 'outro') { seen[id] = 1; if (!G.captions.read() || c.line !== c.total - 1) cut.push(id); }
    was = s.phase;
    return id === 'finale' && G.scenes[s.index].done;
  });
  ok(Object.keys(seen).length === G.scenes.length - 1, 'every chapter plays in turn from the start screen');
  ok(!cut.length, 'no scene ends before its last line is read' + (cut.length ? ': ' + cut : ''));
}

{ // auto off: lines wait for taps, and tapping is enough to move on
  const { G, ctx } = load();
  G.pressIcon('auto');
  G.jump(3);
  run(G, ctx, 40);
  ok(G.captions.info().line === 0, 'auto off: the story waits for the reader');
  const secs = run(G, ctx, 90, i => i % 40 === 0 ? { hold: false, tap: { x: 90, y: 305 }, swipeUp: false } : i % 40 === 20 ? { hold: false, tap: { x: 90, y: 150 }, swipeUp: false } : none(), () => G.state().index === 4);
  ok(secs !== null, 'auto off: taps alone reach the next chapter');
}

{ // a reload carries on from the chapter she was in
  const data = {};
  const store = { getItem: k => data[k] ?? null, setItem: (k, v) => { data[k] = String(v); } };
  const tap = { hold: false, tap: { x: 90, y: 200 }, swipeUp: false };
  const swipe = { hold: false, tap: null, swipeUp: true };
  const reload = (input = tap, s = store) => { const g = load('', s); g.G.step(input, DT); run(g.G, g.ctx, 2); return g.G.state(); };
  const n = load().G.scenes.length;
  const bad = [];
  for (let i = 0; i < n; i++) {
    const id = load().G.scenes[i].id;
    data['akii-and-ion:chapter'] = id;
    const s = reload();
    if (s.mode !== 'scene' || s.index !== i) bad.push(id);
    else {                                              // and the resumed chapter still finishes
      const { G, ctx } = load('', store);
      G.step(tap, DT);
      if (run(G, ctx, 100, none, () => G.state().index === i && G.scenes[i].done) === null) bad.push(id + ' (stuck)');
    }
  }
  ok(!bad.length, 'every chapter can be continued after a reload and finishes' + (bad.length ? ': ' + bad : ''));
  data['akii-and-ion:chapter'] = 's5';
  ok(reload(swipe).index === 0 && data['akii-and-ion:chapter'] === 's1', 'swipe up on the start screen starts over');
  data['akii-and-ion:chapter'] = 'gone';
  ok(reload().index === 0, 'an unknown saved chapter starts at the beginning');
  const locked = { getItem() { throw new Error('denied'); }, setItem() { throw new Error('denied'); } };
  ok(reload(tap, locked).index === 0, 'blocked storage does not break the game');
}

{ // music: every chapter has its own arrangement
  const { G } = load();
  const bars = G.scenes.map(s => JSON.stringify([G.SCORE[s.id]?.bpm, Array.from({ length: 32 }, (_, i) => G.notes(s.id, i))]));
  ok(G.scenes.every(s => G.SCORE[s.id] && G.SCORE[s.id].tune.length === 32), 'every chapter has a 4 bar score');
  ok(new Set(bars).size === G.scenes.length, 'no two chapters sound the same');
}

console.log(failures ? `\n${failures} check(s) failed` : '\nall checks passed');
process.exit(failures ? 1 : 0);
