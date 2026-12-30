// Finale: fireworks, he crosses the bridge on his own, the hug, 2027, the letter.
(function () {
  var P = G.PAL, FROM = 14, TO = 116, HUG = 123, VIEW_TOP = 46, VIEW_H = 214, LH = 11;
  var calm = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var t, x, hugAt, phase, scroll, rest, next, n, shots, set;
  var text = G.STORY.letterMissing, lines = [];
  function box(ctx, px, py, w, h, c) { ctx.fillStyle = c; ctx.fillRect(px, py, w, h); }

  // Akii's words, exactly as written; only wrapped to fit.
  function layout() {
    lines = [];
    text.split('\n').forEach(function (par) {
      var out = '';
      G.wrap(par, 138).forEach(function (l) {
        while (G.textWidth(l) > 138) {                  // break a very long word
          var i = l.length - 1;
          while (G.textWidth(l.slice(0, i)) > 138) i--;
          lines.push(l.slice(0, i)); l = l.slice(i);
        }
        lines.push(l);
      });
    });
  }
  G.setLetter = function (s) {
    s = String(s).replace(/\r/g, '').replace(/^\uFEFF/, '').trim();
    text = s || G.STORY.letterMissing; layout();
  };
  if (window.fetch) window.fetch('letter.txt', { cache: 'no-store' })
    .then(function (r) { if (r.ok) return r.text().then(G.setLetter); })
    .catch(function () {});

  function deck(px) {                                    // height of the bridge at px
    return px > 40 && px < 106 ? 256 - Math.round(Math.sin((px - 40) / 66 * Math.PI) * 13) : 256;
  }
  function firework(fx, fy) {
    var cols = [[P.P, P.p], [P.Y, P.C], [P.N, P.M], [P.p, P.N]];
    G.sfx('pop');
    shots.push({ x: Math.round(fx), y: Math.round(fy), t: 0, c: cols[n++ % 4] });
  }
  function water(ctx) {
    box(ctx, 46, 256, 54, 64, P['1']); box(ctx, 46, 256, 2, 64, P['6']); box(ctx, 98, 256, 2, 64, P['6']);
    box(ctx, 48, 259, 50, 2, P['2']);
    for (var i = 0; i < 22; i++) {
      var y = 263 + i * 3 % 52, w = 3 + i % 5, px = 49 + Math.round((i * 17 + Math.sin(G.time * 1.3 + i) * 4 + 48) % 44);
      box(ctx, px, y, w, 1, i % 6 ? P['3'] : P.y);
    }
  }
  function bridge(ctx) {
    for (var px = 40; px <= 106; px++) {
      var y = deck(px);
      box(ctx, px, y, 1, 4, px % 5 ? P['8'] : P['6']); box(ctx, px, y, 1, 1, P['9']);
      box(ctx, px, y - 9, 1, 1, P['7']);                 // rail
      if (px % 13 === 1) { box(ctx, px, y - 10, 2, 10, P['7']); box(ctx, px - 1, y - 13, 4, 3, P.Y); G.glow(ctx, px, y - 12, 2, 8, P.A, 0.5); }
    }
  }
  // Every keepsake comes down from the strip and becomes part of the bridge.
  function keepsakes(ctx) {
    var ids = G.scenes.filter(function (s) { return s.keep; }).map(function (s) { return s.keep; });
    ids.forEach(function (id, i) {
      var k = Math.max(0, Math.min(1, (set.t - 0.8 - i * 0.35) / 1.1)), e = k * k * (3 - 2 * k);
      var from = G.slot(i), px = 41 + Math.round(i * 64 / Math.max(1, ids.length - 1)), low = (i % 2) * 13, py = deck(px) + 9 + low;
      var cx = from[0] + (px - from[0]) * e, cy = from[1] + (py - from[1]) * e - Math.sin(k * Math.PI) * 30;
      if (k >= 1) { G.glow(ctx, px, py, 4, 9, P.y, 0.4); box(ctx, px - 4, py - 5, 9, 11, P.E); box(ctx, px - 5, py - 4, 11, 9, P.E); box(ctx, px, deck(px) + 3, 1, 2 + low, P['7']); }
      // the climax: each memory lifts and lights as he steps on it
      var lit = phase === 'walk' && k >= 1 ? Math.max(0, Math.min(1, 2 - 2 * Math.abs(x - px) / (32 / (ids.length - 1) + 0.3))) : 0;   // one at a time
      if (lit > 0) {
        var hy = Math.round(cy - 70);             // always clear of his head
        G.glow(ctx, px, hy, 8, 30, P.y, 0.8 * lit); G.disc(ctx, px, hy, 19, P.E); G.keepBig(ctx, id, px, hy);
      }
      if (lit === 0 && (set.gone || k > 0)) G.keepIcon(ctx, id, cx, cy);
      if (k >= 1 && x > px + 9) box(ctx, px, py - 9 - (Math.floor(G.time * 6 + i) % 3), 1, 1, P.Y);
    });
  }
  var DIGITS = { '2': '.###.#...#....#...#...#...#...#####', '0': '.###.#...##...##...##...##...#.###.', '7': '#####....#...#...#...#....#....#...' };
  function year(ctx, age) {
    var s = '2027', show = Math.floor(age * 70);
    for (var d = 0, k = 0; d < 4; d++) for (var i = 0; i < 35; i++) {
      if (DIGITS[s[d]][i] !== '#' || k++ > show) continue;
      var px = 41 + d * 26 + (i % 5) * 4, py = 92 + (i / 5 | 0) * 4, tw = Math.sin(G.time * 4 + k);
      box(ctx, px, py, 3, 3, tw > 0.85 ? P.N : d % 2 ? P.p : P.C);
    }
  }
  function panel(ctx) {
    var k = Math.min(1, t), y = 32 + Math.round((1 - k) * (1 - k) * 300), i;
    box(ctx, 13, y + 3, 160, 240, P['0']); box(ctx, 9, y, 162, 240, P.P); box(ctx, 10, y + 1, 160, 238, P.C);
    G.heart(ctx, 90, y + 4);
    if (k < 1) return;
    for (i = 0; i < lines.length; i++) {
      var ly = VIEW_TOP + i * LH - Math.floor(scroll);
      if (ly >= VIEW_TOP && ly <= VIEW_TOP + VIEW_H - 9) G.drawText(ctx, lines[i], 20, ly, P.E);
    }
    if (scroll < bottom()) for (i = 0; i < 3; i++) box(ctx, 87 + i, 264 + i + (G.time % 1 < 0.5 ? 1 : 0), 7 - i * 2, 1, P.P);
  }
  function bottom() { return Math.max(0, lines.length * LH - VIEW_H); }

  G.scenes.push({
    id: 'finale', done: false, land: [150, 188],
    live: true,                       // the letter still scrolls after "again?" shows
    reread: function () { scroll = 0; },
    stripCount: function (have) { return set.gone ? 0 : have; },     // they leave the strip for the bridge
    enter: function () {
      t = 0; x = FROM; hugAt = 0; phase = 'walk'; scroll = 0; rest = 0; next = 0.6; n = 0; shots = []; set = { t: 0, gone: false };
      layout(); G.captions.limit(2);
    },
    update: function (dt, input) {
      t += dt; next -= dt; set.t += dt; if (set.t > 0.8) set.gone = true;
      if (next <= 0) { next = (phase === 'letter' ? 2.4 : 1.1) * (calm ? 2 : 1); firework(24 + (n * 67) % 134, 46 + (n * 41) % 100); }
      for (var i = shots.length - 1; i >= 0; i--) { shots[i].t += dt; if (shots[i].t > 1.5) shots.splice(i, 1); }
      if (phase !== 'letter' && input.tap && input.tap.y < 200) firework(input.tap.x, input.tap.y);
      if (phase === 'walk' && t > 2.5) {                 // no input needed: he comes to her
        x = Math.min(TO, x + 11 * dt);
        if (x >= TO) { phase = 'hug'; hugAt = t; G.cue(3); }
      } else if (phase === 'hug' && t - hugAt > 7 && G.captions.read()) { phase = 'letter'; t = 0; G.captions.off(); }
      else if (phase === 'letter' && t > 1) {
        // on autoplay the top of the letter waits to be read, then creeps at reading pace
        if (input.hold) scroll += (input.auto ? (t > 9 ? 5.5 : 0) : 8) * dt;
        if (input.swipeUp) scroll += 55;
        scroll = Math.min(scroll, bottom());
        if (scroll >= bottom()) rest += dt;
        if (rest > 3 && !this.done) { this.done = true; G.hint(G.STORY.again); }
      }
    },
    auto: function () { return { hold: true, tap: null, swipeUp: false, auto: true }; },
    draw: function (ctx) {
      var i, j;
      G.backdrop(ctx, 0);
      shots.forEach(function (s) {
        if (s.t < 0.35) { box(ctx, s.x, s.y + Math.round((0.35 - s.t) * 140), 1, 4, s.c[1]); return; }
        var a = s.t - 0.35, r = 34 * (1 - Math.pow(1 - a / 1.15, 3));
        if (a < 0.25) G.glow(ctx, s.x, s.y, 2, 16, s.c[1], 0.3);
        for (j = 0; j < 20; j++) {
          if (a > 0.85 && (j + Math.floor(G.time * 8)) % 2) continue;
          var an = j * Math.PI / 10, far = j % 2 ? 1 : 0.6, sz = a < 0.7 ? 2 : 1;
          for (var tr = 0; tr < 3; tr++) {                  // each spark leaves a short tail
            var d = r * far * (1 - tr * 0.13);
            box(ctx, s.x + Math.round(Math.cos(an) * d), s.y + Math.round(Math.sin(an) * d + a * a * 9), tr ? 1 : sz, tr ? 1 : sz, s.c[tr ? 0 : 1]);
          }
        }
      });
      G.drawCabin(ctx, 140, 256);
      water(ctx); bridge(ctx); if (phase !== 'walk') keepsakes(ctx);
      if (phase === 'walk') {
        G.shadow(ctx, 131, 256, 14);
        G.drawCharacter(ctx, 'ion', 'idle', 131, 256, { look: -1, blush: x > 80 });
        var ax = Math.floor(x);
        G.drawCharacter(ctx, 'akii', t > 2.5 ? 'walk' : 'idle', ax, deck(ax), { look: 1 });
        keepsakes(ctx);
      } else {
        G.glow(ctx, HUG, 240, 12, 34, P.P, 0.35);
        G.shadow(ctx, HUG, 256, 30);
        G.drawHug(ctx, HUG, 256);
        var since = phase === 'hug' ? t - hugAt : 7;
        for (i = 0; i < 4; i++) {
          var k = (G.time * 0.4 + i / 4) % 1;
          G.heart(ctx, HUG - 15 + i * 10 + Math.round(Math.sin(k * 6 + i) * 3), 220 - Math.round(k * 40));
        }
        if (phase === 'hug' && since > 0.8) year(ctx, since - 0.8);
      }
      G.foreground(ctx, 0);
      if (phase === 'letter') panel(ctx);
    }
  });
})();
