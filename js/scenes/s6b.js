// s6b: making IONIC. Late nights at the desk; the bunny appears pixel by pixel.
(function () {
  var P = G.PAL, N = 8, t, n, cool, held, wait;
  function box(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(x, y, w, h); }
  var ART = ['..kk.....kk..', '.kPPk...kPPk.', '.kPpk...kpPk.', '.kPpk...kpPk.', '.kPPk...kPPk.', '..kPPkkkPPk..', '.kPPPPPPPPPk.',
    'kPPPPPPPPPPPk', 'kPPEPPPPPEPPk', 'kPPEPPPPPEPPk', 'kPppPPEPPppPk', '.kPPPPPPPPPk.', '..kkPPPPPkk..', '....kkkkk....'];
  var BOW = [[8, 0], [9, 1], [10, 0], [8, 2], [10, 2], [8, 1], [10, 1]];
  G.scenes.push({
    id: 's6b', done: false, keep: 'bunny', land: [132, 72],
    enter: function () { t = 0; n = 0; cool = 0; held = 0; wait = 0; this.w = 0; G.captions.limit(1); G.hint(G.STORY.drawHint); },
    update: function (dt, input) {
      t += dt; cool -= dt; held = input.hold ? held + dt : 0;
      if ((input.tap || input.swipeUp || held > 1.2) && cool <= 0 && n < N && t > 1.4) {
        n++; cool = 0.6; held = 0; G.sfx('pop'); G.hint(''); if (n >= 3) G.cue(2);
      }
      if (n === N) { wait += dt; if (wait > 3) this.done = true; }
    },
    auto: function (dt) {
      this.w += dt; var go = this.w > 1.8; if (go) this.w = 0;
      return { hold: false, tap: go ? { x: 90, y: 200 } : null, swipeUp: false };
    },
    draw: function (ctx) {
      var i, j, x, T = G.time;
      box(ctx, 0, 0, G.W, 256, P['1']);
      for (x = 5; x < G.W; x += 16) box(ctx, x, 0, 3, 256, P['0']);
      box(ctx, 7, 34, 34, 56, P['6']); box(ctx, 10, 37, 28, 50, P['0']); G.disc(ctx, 30, 48, 5, P.C); box(ctx, 23, 37, 2, 50, P['6']);   // night window
      for (i = 0; i < 8; i++) box(ctx, 12 + i * 11 % 24, 40 + i * 17 % 44, 1, 1, Math.sin(T * 2 + i) > 0 ? P.C : P['3']);
      G.disc(ctx, 160, 52, 12, P['8']); G.disc(ctx, 160, 52, 10, P.C); box(ctx, 160, 44, 1, 9, P.E); box(ctx, 160, 52, 6, 1, P.E);
      G.glow(ctx, 90, 110, 50, 100, P['3'], 0.9);
      box(ctx, 44, 46, 92, 112, P.E); box(ctx, 46, 48, 88, 108, P.k); box(ctx, 50, 52, 80, 100, P.C);                        // monitor
      box(ctx, 82, 158, 16, 74, P.k);
      for (x = 58; x <= 122; x += 5) for (i = 62; i <= 140; i += 5) box(ctx, x, i, 1, 1, P.c);
      var rows = Math.ceil(ART.length * n / N);
      for (j = 0; j < rows; j++) for (i = 0; i < 13; i++) {
        var ch = ART[ART.length - 1 - j][i];                      // built from the bottom up
        if (ch !== '.') box(ctx, 58 + i * 5, 134 - j * 5, 5, 5, ch === 'k' ? P.D : P[ch]);
      }
      var k = Math.min(1, t / 1.3);                               // a flower from her bouquet becomes the bow
      if (n < N) {
        var fx = Math.round(-10 + 142 * k), fy = Math.round(200 - 128 * k - Math.sin(k * Math.PI) * 30);
        for (i = 0; i < 6; i++) G.disc(ctx, fx + Math.round(Math.cos(i) * 5), fy + Math.round(Math.sin(i * 1.05) * 5), 3, P.R);
        G.disc(ctx, fx, fy, 3, P.Y);
      } else BOW.forEach(function (b) { box(ctx, 58 + b[0] * 5, 64 + b[1] * 5, 5, 5, P.R); });
      box(ctx, 0, 256, G.W, 64, P['6']);
      G.drawCharacter(ctx, 'akii', 'sit', 128, 237, { look: -1 });               // behind the desk
      G.glow(ctx, 22, 196, 4, 34, P.A, 0.5);
      box(ctx, 8, 232, 164, 6, P.E); box(ctx, 9, 233, 162, 3, P['9']); box(ctx, 14, 238, 6, 26, P['7']); box(ctx, 160, 238, 6, 26, P['7']);
      box(ctx, 21, 198, 3, 34, P.E); box(ctx, 14, 190, 17, 9, P.E); box(ctx, 15, 191, 15, 7, P.Y);          // lamp
      box(ctx, 60, 227, 46, 5, P.m); box(ctx, 63, 228, 40, 2, Math.floor(T * 8) % 2 ? P.w : P.M);           // keys
      box(ctx, 145, 220, 11, 12, P.H);
      for (i = 0; i < 4; i++) box(ctx, 149 + Math.round(Math.sin(T * 2 + i) * 2), 216 - Math.floor((T * 7 + i * 5) % 18), 2, 2, P.h);
      if (n === N) for (i = 0; i < 8; i++) G.heart(ctx, 30 + i * 18, 190 - Math.floor((wait * 34 + i * 41) % 150));
    }
  });
})();
