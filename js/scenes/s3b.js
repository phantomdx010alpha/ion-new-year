// s3b: mutuals. A friend request, a first call, and the call becomes the movie.
(function () {
  var P = G.PAL, t, step, held, wait, st;
  function box(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(x, y, w, h); }
  function mid(c, s, y, col) { G.drawText(c, s, 90 - (G.textWidth(s) >> 1), y, col); }
  function face(c, who, x, y) {
    G.disc(c, x, y, 24, P.E); G.disc(c, x, y, 23, who === 'ion' ? P.p : P.w); G.disc(c, x, y, 21, who === 'ion' ? P['6'] : P['2']);
    G.drawCharacter(c, who, 'sit', x, y + 17);
  }
  G.scenes.push({
    id: 's3b', done: false, keep: 'phones', land: [90, 46],
    enter: function () { t = 0; step = 0; held = 0; wait = 0; st = 0; this.w = 0; G.captions.limit(1); G.hint(G.STORY.addHint); },
    update: function (dt, input) {                  // 0 request, 1 ringing, 2 talking
      t += dt; st += dt; held = input.hold ? held + dt : 0;
      if ((input.tap || input.swipeUp || held > 1.8) && step < 2 && st > 0.8) {
        step++; st = 0; held = 0; G.sfx('chime'); G.hint(step === 1 ? G.STORY.answerHint : ''); if (step === 2) G.cue(2);
      }
      if (step === 2) { wait += dt; if (wait > 8) this.done = true; }
    },
    auto: function (dt) {
      this.w += dt; var go = this.w > 2.4; if (go) this.w = 0;
      return { hold: false, tap: go ? { x: 90, y: 180 } : null, swipeUp: false };
    },
    draw: function (ctx) {
      var i, T = G.time;
      G.backdrop(ctx, T * 3);
      box(ctx, 0, 0, G.W, G.H, 'rgba(15,16,38,0.6)');
      for (i = 0; i < 14; i++) box(ctx, Math.round((i * 43 + Math.sin(T + i) * 8 + 180) % 180), Math.floor(280 - (i * 37 + T * 11) % 260), 2, 2, i % 2 ? P.p : P.M);
      G.glow(ctx, 90, 144, 60, 120, P['3'], 0.8);
      box(ctx, 23, 39, 134, 220, P.E); box(ctx, 24, 40, 132, 218, P.j); box(ctx, 27, 49, 126, 200, P['1']); box(ctx, 76, 43, 28, 3, P.K);
      if (step === 0) {
        face(ctx, 'ion', 90, 100);
        mid(ctx, G.NAMES.her.toLowerCase(), 132, P.C);
        var p = T % 1 < 0.5 ? 1 : 0;
        box(ctx, 50 - p, 160 - p, 80 + p * 2, 22 + p * 2, P.E); box(ctx, 51, 161, 78, 20, P.P); mid(ctx, G.STORY.addFriend, 167, P.E);
      } else {
        var dy = step === 1 ? Math.round(Math.sin(T * 30) * (st % 1.4 < 0.5 ? 1 : 0)) : 0;
        face(ctx, 'akii', 58 + dy, 106); face(ctx, 'ion', 122 - dy, 106);
        if (step === 1) {
          for (i = 0; i < 3; i++) box(ctx, 80 + i * 8, 144, 4, 4, Math.floor(T * 3) % 3 === i ? P.C : P['3']);
          G.disc(ctx, 90, 200, 17, P.E); G.disc(ctx, 90, 200, 15, P.l); box(ctx, 84, 197, 13, 4, P.H); box(ctx, 83, 199, 4, 6, P.H); box(ctx, 94, 199, 4, 6, P.H);
        } else {
          for (i = 0; i < 17; i++) { var h = 2 + Math.round(Math.abs(Math.sin(T * 6 + i * 1.3)) * 14); box(ctx, 40 + i * 6, 162 - (h >> 1), 3, h, i % 2 ? P.p : P.G); }
          G.heart(ctx, 90, 101 + Math.round(Math.sin(T * 3)));
          var k = Math.min(1, Math.max(0, (wait - 4.5) / 2));       // the screen turns into the movie
          if (k > 0) {
            var mh = Math.round(k * 74);
            box(ctx, 32, 214 - (mh >> 1), 116, mh, P.K); box(ctx, 35, 216 - (mh >> 1), 110, Math.max(0, mh - 4), P['2']);
            if (k === 1) { G.disc(ctx, 90, 208, 14, P.H); box(ctx, 76, 208, 29, 20, P.H); box(ctx, 83, 204, 3, 5, P.E); box(ctx, 94, 204, 3, 5, P.E); }
          }
        }
      }
    }
  });
})();
