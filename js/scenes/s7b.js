// s7b: busy days. s1's to-dos come back, in colour, and every one asks "u ok?".
(function () {
  var P = G.PAL, k, t, wait, moving, sky;
  var COLS = ['#2a1f45', '#5b3566', '#a2527a', '#e08a78', '#f2b880'];
  function box(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(x, y, w, h); }
  function mod(v, m) { return ((v % m) + m) % m; }
  function buildSky() {
    var c = document.createElement('canvas'); c.width = G.W; c.height = G.H;
    var s = c.getContext('2d');
    for (var y = 0; y < G.H; y++) for (var x = 0; x < G.W; x++) {
      var v = Math.min(3.99, y / 58), i = v | 0;
      box(s, x, y, 1, 1, COLS[G.bayer(x, y) < v - i ? i + 1 : i]);
    }
    return c;
  }
  function todo(c, x, y, i) {
    box(c, x + 1, y + 1, 33, 25, P.E); box(c, x, y, 33, 25, i % 2 ? P.C : P.H);
    box(c, x + 15, y - 2, 4, 4, i % 3 ? P.R : P.y);
    for (var j = 0; j < 2; j++) { box(c, x + 3, y + 4 + j * 4, 2, 2, P.B); box(c, x + 7, y + 5 + j * 4, 12 + (i * 7 + j * 5) % 12, 1, P.m); }
    var s = G.STORY.ok, w = G.textWidth(s);
    box(c, x + 1, y + 13, 31, 11, P.p); G.drawText(c, s, x + 17 - (w >> 1), y + 15, P.E);
  }
  function floor(c, y, h, shift, top, face) {
    box(c, 0, y, G.W, h, P.E);
    for (var i = -1; i < 9; i++) {
      var x = i * 24 + mod(shift, 24);
      box(c, x, y, 23, 5, top); box(c, x, y, 23, 1, P.C); box(c, x, y + 5, 23, Math.min(h - 6, 10), face);
      for (var r = y + 18, n = 0; r < y + h - 8; r += 13, n++) box(c, x + n % 2 * 12 - 12, r, 22, 9, n < 2 ? '#4a2c5a' : '#38244a');
    }
  }
  function her(c, x) {                         // her bench: a microscope and tubes
    box(c, x + 7, 214, 11, 2, P.w); box(c, x + 13, 203, 3, 11, P.H); box(c, x + 8, 200, 8, 4, P.w); box(c, x + 8, 204, 2, 4, P.m);
    for (var i = 0; i < 3; i++) { box(c, x + 23 + i * 5, 205, 4, 11, P.H); box(c, x + 23 + i * 5, 210, 4, 6, [P.P, P.G, '#b59ae0'][i]); }
  }
  function his(c, x) {                         // his side: books and a laptop
    [[18, '#5d6c8a'], [15, P.P], [17, P.G]].forEach(function (b, i) { box(c, x, 251 - i * 5, b[0], 5, P.E); box(c, x + 1, 252 - i * 5, b[0] - 2, 3, b[1]); });
    box(c, x + 34, 243, 18, 12, P.k); box(c, x + 36, 245, 14, 9, '#a9c4dc'); box(c, x + 32, 254, 22, 2, P.w);
  }
  G.scenes.push({
    id: 's7b', done: false, keep: 'okay', land: [90, 36],
    enter: function () { k = 0; t = 0; wait = 0; moving = false; G.captions.limit(1); G.hint(G.STORY.walkHint); },
    update: function (dt, input) {
      t += dt;
      moving = input.hold && k < 1;
      if (moving) k = Math.min(1, k + dt / 13);
      if (input.tap || input.swipeUp) k = Math.min(1, k + 0.07);
      if (k > 0.03) G.hint('');
      if (k > 0.55) G.cue(2);
      if (k >= 1) { wait += dt; if (wait > 3.5) this.done = true; }
    },
    auto: function () { return { hold: true, tap: null, swipeUp: false }; },
    draw: function (ctx) {
      var i, x, y, T = G.time, roll = k * 200;
      if (!sky) sky = buildSky();
      ctx.drawImage(sky, 0, 0);
      G.glow(ctx, 90, 222, 26, 70, P.y, 0.55); G.disc(ctx, 90, 222, 26, '#ffd9a0');
      for (i = 0; i < 12; i++) {                                  // the city, lights on
        x = Math.round(mod(i * 31 - roll * 0.25, 372)) - 30; y = 182 + i * 53 % 44;
        box(ctx, x, y, 22, 320 - y, '#4a2c5a'); box(ctx, x, y, 22, 1, '#a2527a');
        for (var w = 0; w < 6; w++) box(ctx, x + 4 + w % 3 * 6, y + 5 + (w / 3 | 0) * 9, 2, 3, (i + w + (T / 2 | 0)) % 3 ? P.y : '#5b3566');
      }
      var n = 2 + Math.floor(k * 8);
      for (i = 0; i < n; i++) {
        var age = i < 2 ? Math.min(1, t * 2 - i * 0.4) : Math.min(1, (k * 8 - i + 2) * 3);
        todo(ctx, 3 + i % 5 * 35, 58 + (i / 5 | 0) * 29 - Math.round(Math.pow(1 - Math.max(0, age), 2) * 24) + i % 2 * 2, i);
      }
      G.glow(ctx, 90, 38, 10, 30, P.p, 0.55);                     // the heart, pinned on top
      G.keepBig(ctx, 'heart', 90, 39); box(ctx, 88, 27, 5, 5, P.E); box(ctx, 89, 28, 3, 3, P.y);
      ctx.globalAlpha = 0.55; box(ctx, 0, 225, G.W, 31, '#2a1f45'); ctx.globalAlpha = 1;
      floor(ctx, 216, 9, roll, P.p, P.P);                         // her lane
      floor(ctx, 256, 64, -roll, '#e08a78', '#8a4a6e');           // his lane
      her(ctx, Math.round(mod(60 + roll, 250)) - 45);
      his(ctx, Math.round(mod(140 - roll, 260)) - 55);
      var ax = Math.round(24 + k * 56), ix = Math.round(156 - k * 56);
      G.shadow(ctx, ix, 216, 14); G.drawCharacter(ctx, 'ion', moving ? 'walk' : 'idle', ix, 216, { look: -1, blush: k >= 1 });
      G.shadow(ctx, ax, 256, 14); G.drawCharacter(ctx, 'akii', moving ? 'walk' : 'idle', ax, 256, { look: 1, blush: k >= 1 });
      var c = (T * 0.45) % 1, up = Math.floor(T * 0.45) % 2;      // checking on each other
      var bx = Math.round(up ? ax + (ix - ax) * c : ix + (ax - ix) * c), by = Math.round(up ? 222 - 40 * c : 182 + 40 * c);
      if (k > 0.1 && k < 1) G.heart(ctx, bx, by);
      if (k >= 1) for (i = 0; i < 6; i++) G.heart(ctx, 66 + i * 10 + Math.round(Math.sin(T * 2 + i) * 3), 250 - Math.floor((wait * 30 + i * 19) % 70));
      for (i = 0; i < 16; i++) {                                  // petals on the evening air
        x = Math.round(mod(i * 41 - T * (7 + i % 4 * 3), 190)) - 5; y = Math.round(mod(i * 67 + T * 9 + Math.sin(T + i) * 6, 300));
        box(ctx, x, y, 3, Math.sin(T * 3 + i) > 0 ? 2 : 1, i % 3 ? P.p : P.C);
      }
    }
  });
})();
