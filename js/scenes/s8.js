// s8: her night, his day. Every greeting lays one plank between them.
(function () {
  var P = G.PAL, N = 8, sent, t, cool, held, wait, last;
  function box(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(x, y, w, h); }
  function clock(ctx, x, y, h) {
    G.disc(ctx, x, y, 11, P['6']); G.disc(ctx, x, y, 9, P.C);
    var a = h * Math.PI / 6, m = (h % 1) * Math.PI * 2, r;
    for (r = 0; r < 5; r++) box(ctx, x + Math.round(Math.sin(a) * r), y - Math.round(Math.cos(a) * r), 1, 1, P.E);
    for (r = 0; r < 8; r++) box(ctx, x + Math.round(Math.sin(m) * r), y - Math.round(Math.cos(m) * r), 1, 1, P.D);
  }
  G.scenes.push({
    id: 's8', done: false, keep: 'bridge', land: [36, 48],
    enter: function () { sent = 0; t = 0; cool = 0; held = 0; wait = 0; last = -9; this.w = 0; G.captions.limit(2); G.hint(G.STORY.sendHint); },
    update: function (dt, input) {
      t += dt; cool -= dt; held = input.hold ? held + dt : 0;
      if ((input.tap || input.swipeUp || held > 1.8) && cool <= 0 && sent < N) { sent++; cool = 0.9; held = 0; last = t; G.hint(''); }
      if (sent === N) { G.cue(3); wait += dt; if (wait > 4) this.done = true; }
    },
    auto: function (dt) {
      this.w = (this.w || 0) + dt; var go = this.w > 2.3; if (go) this.w = 0;
      return { hold: false, tap: go ? { x: 90, y: 200 } : null, swipeUp: false };
    },
    draw: function (ctx) {
      var i, x;
      box(ctx, 0, 0, 90, G.H, P['1']); box(ctx, 90, 0, 90, G.H, '#8fc0d8');
      for (i = 0; i < 90; i += 2) box(ctx, 90 + i, 180 + (i % 4), 1, 76, P.C);
      for (i = 0; i < 22; i++) box(ctx, i * 37 % 88, 30 + i * 53 % 130, 1, 1, Math.sin(G.time * 2 + i) > 0 ? P.C : P['3']);
      G.glow(ctx, 24, 60, 10, 24, P['3'], 0.8); G.disc(ctx, 24, 60, 10, P.C); G.disc(ctx, 29, 56, 8, P['1']);
      G.glow(ctx, 150, 64, 12, 28, P.Y, 0.8); G.disc(ctx, 150, 64, 11, P.Y);
      for (i = 0; i < 2; i++) { x = 92 + Math.floor((G.time * (3 + i * 2) + i * 50) % 80); G.disc(ctx, x, 96 + i * 26, 4, P.N); G.disc(ctx, x + 6, 98 + i * 26, 3, P.N); }
      G.depth.s8(ctx);
      clock(ctx, 62, 58, 7); clock(ctx, 116, 58, 4.5);   // she is 2.5 hours ahead
      // her lab bench: microscope, tubes, bubbles
      G.glow(ctx, 24, 216, 6, 26, '#7f9cc0', 0.5);
      box(ctx, 2, 232, 48, 4, P.w); box(ctx, 6, 236, 3, 20, P.m); box(ctx, 43, 236, 3, 20, P.m);
      box(ctx, 8, 228, 14, 4, P.H); box(ctx, 17, 212, 4, 16, P.H); box(ctx, 9, 208, 11, 5, P.w); box(ctx, 9, 213, 3, 6, P.m);
      for (i = 0; i < 3; i++) { x = 27 + i * 6; box(ctx, x, 218, 4, 14, P.H); box(ctx, x, 224, 4, 8, [P.P, P.G, '#b59ae0'][i]); box(ctx, x + 1, 214 - Math.floor((G.time * 8 + i * 5) % 12), 1, 1, P.p); }
      // his desk: laptop and a steaming mug
      box(ctx, 130, 232, 48, 4, P['8']); box(ctx, 134, 236, 3, 20, P['7']); box(ctx, 171, 236, 3, 20, P['7']);
      box(ctx, 146, 214, 24, 18, P.k); box(ctx, 148, 216, 20, 13, P['3']); box(ctx, 134, 225, 7, 7, P.N);
      for (i = 0; i < 3; i++) box(ctx, 137 + Math.round(Math.sin(G.time * 3 + i)), 221 - Math.floor((G.time * 6 + i * 4) % 12), 1, 2, P.H);
      box(ctx, 0, 256, 56, 64, P['6']); box(ctx, 124, 256, 56, 64, P['8']); box(ctx, 56, 262, 68, 58, P['2']);
      for (i = 0; i < 12; i++) box(ctx, 59 + Math.round((i * 19 + Math.sin(G.time + i) * 3 + 3) % 58), 270 + i * 4, 5, 1, P['3']);
      G.depth.bridge(ctx, sent);
      G.drawCharacter(ctx, 'ion', 'idle', 44, 256, { look: 1, blush: sent === N });
      G.drawCharacter(ctx, 'akii', 'idle', 138, 256, { look: -1, blush: sent === N });
      if (sent) {                                        // a speech bubble over whoever is saying it
        var k = Math.min(1, (t - last) / 0.3), his = sent % 2, who = his ? 138 : 44, col = his ? P.H : P.p;
        var rows = G.wrap(G.STORY.greetings[(sent - 1) % 4], 80), w = 0, h = rows.length * 11 + 4;
        rows.forEach(function (r) { w = Math.max(w, G.textWidth(r)); });
        w += 10;
        var ny = 214 - h + Math.round((1 - k) * (1 - k) * 8);
        var bx = Math.max(3, Math.min(G.W - 3 - w, who - (w >> 1)));
        box(ctx, bx - 1, ny, w + 2, h, P.E); box(ctx, bx, ny - 1, w, h + 2, P.E); box(ctx, bx, ny, w, h, col);
        for (i = 0; i < 4; i++) { box(ctx, who - 4 + i, ny + h + i, 9 - i * 2, 1, P.E); if (i < 3) box(ctx, who - 3 + i, ny + h + i, 7 - i * 2, 1, col); }
        rows.forEach(function (r, j) { G.drawText(ctx, r, bx + ((w - G.textWidth(r)) >> 1), ny + 3 + j * 11, P.E); });
      }
      if (sent === N) G.heart(ctx, 90, 214 + Math.round(Math.sin(G.time * 3) * 2));
    }
  });
})();
