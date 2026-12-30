// s6: her card opens into flowers, and the room warms.
(function () {
  var P = G.PAL, N = 12, open, n, t, cool, held, wait, grown;
  var AT = [[90,112],[62,128],[119,126],[76,152],[106,150],[45,155],[136,154],[91,135],[60,175],[122,176],[90,172],[104,111]];
  function box(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(x, y, w, h); }
  function ring(ctx, x, y, count, d, r, col, turn) {
    for (var i = 0; i < count; i++) { var a = i * Math.PI * 2 / count + turn; G.disc(ctx, x + Math.round(Math.cos(a) * d), y + Math.round(Math.sin(a) * d), r, col); }
  }
  function flower(ctx, x, y, kind, k) {
    var s = Math.min(1, k), r = function (v) { return Math.max(1, Math.round(v * s)); };
    if (kind === 0) {                                   // rose
      G.disc(ctx, x, y, r(10), P.D); ring(ctx, x, y, 5, r(5), r(5), P.R, 0); G.disc(ctx, x, y, r(5), P.D);
      ring(ctx, x, y, 3, r(2), r(3), P.r, 1); G.disc(ctx, x, y, 1, P.D);
    } else if (kind === 1) {                            // dahlia
      ring(ctx, x, y, 12, r(9), r(2), P.P, 0); ring(ctx, x, y, 9, r(6), r(2), P.p, 0.3); ring(ctx, x, y, 6, r(3), r(2), P.r, 0); G.disc(ctx, x, y, r(2), P.y);
    } else if (kind === 2) {                            // orchid
      ring(ctx, x, y, 5, r(6), r(4), '#b59ae0', -1.57); ring(ctx, x, y, 5, r(4), r(2), P.H, -1.57); G.disc(ctx, x, y + 2, r(3), P.P); box(ctx, x, y, 1, 2, P.Y);
    } else {                                            // daisy
      ring(ctx, x, y, 10, r(7), r(2), P.H, 0); ring(ctx, x, y, 10, r(4), r(2), P.N, 0); G.disc(ctx, x, y, r(3), P.y); box(ctx, x - 1, y - 1, 2, 2, P.Y);
    }
  }
  G.scenes.push({
    id: 's6', done: false, keep: 'flowers', land: [116, 147],
    enter: function () { open = false; n = 0; t = 0; cool = 0; held = 0; wait = 0; grown = []; this.w = 0; G.captions.limit(1); G.hint(G.STORY.openHint); },
    update: function (dt, input) {
      t += dt; cool -= dt; held = input.hold ? held + dt : 0;
      if ((input.tap || input.swipeUp || held > 1.8) && cool <= 0 && n < N) {
        held = 0; cool = 0.45;
        if (!open) { open = true; G.hint(''); G.cue(2); } else { grown[n++] = t; if (n > 5) G.cue(3); if (n === N) G.cue(4); }
      }
      if (n === N) { wait += dt; if (wait > 4) this.done = true; }
    },
    auto: function (dt) {
      this.w = (this.w || 0) + dt; var go = this.w > 1.7; if (go) this.w = 0;
      return { hold: false, tap: go ? { x: 90, y: 200 } : null, swipeUp: false };
    },
    draw: function (ctx) {
      var i, x, warm = n / N;
      box(ctx, 0, 0, G.W, G.H, P['2']);
      for (x = 3; x < G.W; x += 14) box(ctx, x, 0, 2, 244, P['1']);
      ctx.globalAlpha = warm * 0.55; box(ctx, 0, 0, G.W, 244, P['8']); ctx.globalAlpha = 1;
      G.glow(ctx, 90, 140, 2, 100, P.A, 0.25 + warm * 0.55);
      box(ctx, 14, 36, 42, 46, P['6']); box(ctx, 17, 39, 36, 40, P['0']); G.disc(ctx, 42, 50, 6, P.C); box(ctx, 34, 39, 2, 40, P['6']);
      box(ctx, 0, 244, G.W, 76, P['6']); box(ctx, 0, 244, G.W, 3, P['8']);
      G.depth.s6(ctx, warm);
      if (!open) {                                     // the card, waiting
        var y = 150 + Math.round(Math.sin(G.time * 2) * 2);
        box(ctx, 56, y + 3, 72, 92, P['0']); box(ctx, 52, y, 72, 92, P.p); box(ctx, 56, y + 4, 64, 84, P.C);
        G.heart(ctx, 88, y + 40); box(ctx, 52, y, 4, 92, P.P);
      } else {
        for (i = 0; i < n; i++) for (var s = 0; s < 40; s++)    // stems
          box(ctx, Math.round(AT[i][0] + (90 - AT[i][0]) * s / 40), Math.round(AT[i][1] + (222 - AT[i][1]) * s / 40), 2, 2, s % 13 === 6 ? P.l : P.L);
        for (i = 0; i < n; i++) flower(ctx, AT[i][0], AT[i][1], i % 4, (t - grown[i]) * 2.5);
        for (i = 0; i < 40; i++) box(ctx, 68 + (i >> 1), 196 + i, 45 - (i >> 1) * 2, 1, i % 7 ? P.c : P.C);   // paper wrap
        box(ctx, 78, 214, 25, 4, P.P); G.heart(ctx, 90, 212);
      }
      for (i = 0; i < 4 + n; i++) box(ctx, Math.round((i * 47 + Math.sin(G.time + i) * 9 + 180) % 180), Math.floor((i * 61 + G.time * 12) % 244), 2, 1 + (i % 2), i % 2 ? P.p : P.C);
    }
  });
})();
