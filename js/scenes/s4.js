// s4: movie night. The ghost jumps, the popcorn flies, tap to catch it.
(function () {
  var P = G.PAL, t, got, jump, wait, flying;
  function box(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(x, y, w, h); }
  function ghost(ctx, x, y, r) {
    G.disc(ctx, x, y, r, P.H); box(ctx, x - r, y, r * 2 + 1, r, P.H);
    for (var i = 0; i < 3; i++) G.disc(ctx, x - r + 3 + i * (r - 3), y + r + Math.round(Math.sin(G.time * 5 + i * 2)), 3, P.H);
    var e = r / 3 | 0;
    box(ctx, x - e - 2, y - 3, 3, 5, P.E); box(ctx, x + e, y - 3, 3, 5, P.E);
    G.disc(ctx, x, y + e + 1, jump > 0 ? 4 : 2, P.E);
  }
  function kernel(ctx, x, y) { box(ctx, x - 2, y - 1, 5, 3, P.C); box(ctx, x - 1, y - 2, 3, 5, P.C); box(ctx, x, y, 2, 2, P.y); }
  G.scenes.push({
    id: 's4', done: false, keep: 'popcorn', land: [146, 62],
    enter: function () { this.last = -1; t = 0; got = 0; jump = 0; wait = 0; flying = []; },
    update: function (dt, input) {
      t += dt;
      var was = jump; jump = got < 6 && t % 3.2 > 2 ? t % 3.2 - 2 : 0;
      if (jump > 0 && was === 0) {
        for (var i = 0; i < 4; i++) flying.push({ x: 90, y: 236, vx: (i - 1.5) * 34, vy: -150 - (i % 2) * 30 });
        if (t < 3.2) G.hint(G.STORY.popHint);
      }
      if (t > 3.6) G.hint('');
      flying.forEach(function (k) { k.x += k.vx * dt; k.y += k.vy * dt; k.vy += 130 * dt; });
      flying = flying.filter(function (k) { return k.y < 250; });
      if (input.tap && flying.length && got < 6) { flying.shift(); got++; G.hint(''); }
      if (got >= 6 || t > 26) { wait += dt; if (wait > 3) this.done = true; }
    },
    auto: function () {                       // one catch per jump, so the film lasts
      var j = Math.floor(t / 3.2), go = flying.length && t % 3.2 > 2.5 && this.last !== j;
      if (go) this.last = j;
      return { hold: false, tap: go ? { x: 90, y: 200 } : null, swipeUp: false };
    },
    draw: function (ctx) {
      var i, x;
      box(ctx, 0, 0, G.W, G.H, P['1']);
      for (x = 0; x < G.W; x += 12) box(ctx, x, 0, 5, 256, P['0']);          // wallpaper
      for (x = 4; x < G.W; x += 12) {                                       // string lights
        var y = 36 + Math.round(Math.sin(x / G.W * Math.PI * 3) * 6);
        box(ctx, x, y, 2, 3, Math.sin(G.time * 2 + x) > 0 ? P.Y : x % 24 > 12 ? P.P : P.u);
      }
      G.glow(ctx, 90, 112, 50, 100, P['3'], 0.8);
      box(ctx, 23, 66, 134, 94, P.K); box(ctx, 27, 70, 126, 86, P['2']);
      G.disc(ctx, 46, 88, 8, P.C);
      for (x = 27; x < 153; x += 9) box(ctx, x, 140 - (x * 7 % 13), 9, 16 + (x * 7 % 13), P['0']);
      G.depth.s4back(ctx);
      var r = jump > 0 ? 26 : 13;
      ghost(ctx, 90 + Math.round(Math.sin(G.time * 1.5) * (jump > 0 ? 2 : 30)), jump > 0 ? 112 : 114, r);
      box(ctx, 0, 256, G.W, 64, P['6']); box(ctx, 14, 262, 152, 26, P.D);    // floor and rug
      box(ctx, 26, 214, 128, 36, P['2']); box(ctx, 26, 214, 128, 3, P['3']);  // sofa
      G.drawCharacter(ctx, 'akii', 'sit', 56, 248, { look: 1 });
      G.drawCharacter(ctx, 'ion', 'sit', 124, 248, { look: -1, blush: jump > 0 });
      box(ctx, 20, 248, 140, 14, P['3']); box(ctx, 16, 228, 14, 34, P['3']); box(ctx, 150, 228, 14, 34, P['3']);
      for (i = 0; i < 7; i++) kernel(ctx, 81 + i * 3, 238 - (i % 2) * 3);
      for (i = 0; i < 20; i++) box(ctx, 80 + i, 240, 1, 18 - (i < 2 || i > 17 ? 2 : 0), (i / 4 | 0) % 2 ? P.H : P.R);
      G.depth.s4front(ctx);
      flying.forEach(function (k) { kernel(ctx, Math.round(k.x), Math.round(k.y)); });
      for (i = 0; i < 6; i++) i < got ? kernel(ctx, 65 + i * 10, 50) : box(ctx, 64 + i * 10, 49, 3, 3, P['3']);
    }
  });
})();
