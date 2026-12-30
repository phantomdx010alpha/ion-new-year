// s3: same time every day. Each push is a day, and the colour comes back.
(function () {
  var P = G.PAL, N = 8, days, t, cool, amp, held, wait, shown, note;
  function box(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(x, y, w, h); }
  G.scenes.push({
    id: 's3', done: false, keep: 'clock', land: [100, 193],
    enter: function () { days = 0; t = 0; cool = 0; amp = 1; held = 0; wait = 0; shown = 0; note = 2.6; this.w = 0; G.captions.limit(3); },
    update: function (dt, input) {
      t += dt; cool -= dt; amp = Math.max(1, amp - dt * 2);
      if (note > 0) {                               // her note first: "same time?"
        note -= dt; if (input.tap) note = 0;
        if (note <= 0) G.hint(G.STORY.pushHint);
        return;
      }
      held = input.hold ? held + dt : 0;
      if ((input.tap || input.swipeUp || held > 1.8) && cool <= 0 && days < N) {
        days++; cool = 1.2; amp = 8; held = 0; G.hint('');
        if (days >= 6) G.cue(4);
      }
      shown += (days - shown) * Math.min(1, dt * 3);
      if (days === N) { wait += dt; if (wait > 3.5) this.done = true; }
    },
    auto: function (dt) {
      this.w = (this.w || 0) + dt;
      if (this.w < 2.3) return { hold: false, tap: null, swipeUp: false };
      this.w = 0; return { hold: false, tap: { x: 90, y: 200 }, swipeUp: false };
    },
    draw: function (ctx) {
      var i, s = Math.round(Math.sin(t * 2.4) * amp);
      G.backdrop(ctx, 60);
      G.depth.s3back(ctx);
      G.drawTree(ctx, 22, 256);
      G.drawSwings(ctx, 100, 256, { riders: ['akii', 'ion'], sway: [s, Math.round(Math.sin(t * 2.4 - 0.7) * amp)] });
      // the clock: a full turn for every day, always stopping at the same time
      box(ctx, 89, 122, 3, 73, P['6']);
      G.glow(ctx, 90, 104, 18, 34, P.A, 0.4);
      G.disc(ctx, 90, 104, 19, P['7']); G.disc(ctx, 90, 104, 16, P.C);
      for (i = 0; i < 12; i++) box(ctx, 90 + Math.round(Math.sin(i * Math.PI / 6) * 13), 104 - Math.round(Math.cos(i * Math.PI / 6) * 13), 1, 1, P['6']);
      [[12, shown * Math.PI * 2 + 2.1], [8, shown * Math.PI / 6 - 2.1]].forEach(function (h) {
        for (var r = 0; r < h[0]; r++) box(ctx, 90 + Math.round(Math.sin(h[1]) * r), 104 - Math.round(Math.cos(h[1]) * r), 1, 1, P.E);
      });
      for (i = 0; i < N; i++) {
        if (i < days) G.heart(ctx, 48 + i * 12, 44);
        else box(ctx, 47 + i * 12, 46, 3, 3, P['3']);
      }
      G.foreground(ctx, 0);
      G.depth.s3front(ctx);
      ctx.save && ctx.save();                    // drain the colour, less with each day
      ctx.globalCompositeOperation = 'saturation';
      ctx.globalAlpha = Math.max(0, 1 - shown / N);
      box(ctx, 0, 0, G.W, G.H, '#808080');
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
      ctx.restore && ctx.restore();
      if (note > 0) {                            // the note, still warm from s2
        var y = 112, q = G.STORY.sameTime;
        G.glow(ctx, 90, y + 30, 30, 70, P.A, 0.5);
        box(ctx, 50, y + 3, 84, 58, P['0']); box(ctx, 47, y, 86, 58, P.E); box(ctx, 48, y + 1, 84, 56, P.C); box(ctx, 48, y + 50, 84, 7, P.c);
        G.disc(ctx, 90, y, 4, P.E); G.disc(ctx, 90, y, 3, P.R); box(ctx, 89, y - 2, 2, 2, P.r);
        G.drawText(ctx, q, 90 - (G.textWidth(q) >> 1), y + 20, P.E);
        G.heart(ctx, 90, y + 37);
      }
    }
  });
})();
