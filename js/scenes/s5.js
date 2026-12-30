// s5: her favourite hobby. A phone full of small memories.
(function () {
  var P = G.PAL, i, t, slide, wait, still;
  var BG = [P['2'], P['6'], P['0'], P['3'], P.D];
  function box(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(x, y, w, h); }
  function bubble(ctx, x, y, s, col) {
    var w = G.textWidth(s) + 12;
    box(ctx, x + 1, y, w - 2, 17, col); box(ctx, x, y + 1, w, 15, col);
    G.drawText(ctx, s, x + 6, y + 5, P.E);
  }
  function who(ctx, name, x, y, o) { G.drawCharacter(ctx, name, 'sit', x, y, o); }
  function reel(ctx, n, y) {
    var k, T = G.time;
    box(ctx, 34, y, 112, 208, BG[n]);
    for (k = 0; k < 14; k++) box(ctx, 37 + k * 37 % 106, y + 6 + k * 23 % 100, 1, 1, Math.sin(T * 2 + k) > 0 ? P.C : P.m);
    box(ctx, 34, y + 168, 112, 40, P['1']); box(ctx, 34, y + 168, 112, 2, P['4']);
    if (n === 0) {                                  // late call
      G.disc(ctx, 122, y + 30, 11, P.C); G.disc(ctx, 117, y + 27, 9, BG[0]);
      who(ctx, 'akii', 64, y + 168); who(ctx, 'ion', 118, y + 168);
      for (k = 0; k < 7; k++) box(ctx, 76 + k * 5, y + 138 - (Math.floor(T * 6 + k * 3) % 8), 2, 2 + 2 * (Math.floor(T * 6 + k * 3) % 8), P.G);
    } else if (n === 1) {
      bubble(ctx, 46, y + 60, 'u ok?', P.H);
      if (still > 1) G.heart(ctx, 116, y + 92);
      who(ctx, 'ion', 90, y + 168, { blush: still > 1 });
    } else if (n === 2) {                           // movie
      G.glow(ctx, 90, y + 70, 24, 52, P['3'], 0.8);
      box(ctx, 52, y + 46, 76, 50, P.K); box(ctx, 55, y + 49, 70, 44, P['2']);
      var gx = 90 + Math.round(Math.sin(T * 2) * 18);
      G.disc(ctx, gx, y + 68, 10, P.H); box(ctx, gx - 10, y + 68, 21, 13, P.H);
      box(ctx, gx - 5, y + 65, 3, 4, P.E); box(ctx, gx + 3, y + 65, 3, 4, P.E);
      who(ctx, 'akii', 70, y + 168); who(ctx, 'ion', 112, y + 168);
    } else if (n === 3) {                           // sleepy
      who(ctx, 'ion', 82, y + 168, { blink: true });
      for (k = 0; k < 3; k++) { var z = (T * 0.4 + k / 3) % 1; G.drawText(ctx, z > 0.5 ? 'Z' : 'z', 94 + Math.round(z * 26), y + 130 - Math.round(z * 60), P.C); }
    } else {
      G.drawHug(ctx, 90, y + 168);
      for (k = 0; k < 6; k++) { var h = (T * 0.3 + k / 6) % 1; G.heart(ctx, 50 + k * 16, y + 150 - Math.round(h * 120)); }
    }
  }
  function next() { if (i < 4 && slide >= 1) { i++; slide = 0; still = 0; G.hint(''); } }
  G.scenes.push({
    id: 's5', done: false, keep: 'notice', land: [134, 30],
    enter: function () { i = 0; t = 0; slide = 1; still = 0; this.w = 0; G.hint(G.STORY.reelHint); },
    update: function (dt, input) {
      slide = Math.min(1, slide + dt * 3); still += dt;
      if (input.tap || input.swipeUp) next();
      if (i === 4 && still > 3.5) this.done = true;
    },
    auto: function (dt) {
      this.w += dt;
      var go = this.w > 3.2; if (go) this.w = 0;
      return { hold: false, tap: null, swipeUp: go };
    },
    draw: function (ctx) {
      var e = Math.round((1 - Math.pow(1 - slide, 3)) * 208);
      box(ctx, 0, 0, G.W, G.H, P['0']);
      for (var k = 0; k < 24; k++) G.heart(ctx, 8 + k * 47 % 170, Math.floor((k * 71 + 320 - G.time * 8 % 320) % 320));
      box(ctx, 0, 0, G.W, G.H, 'rgba(15,16,38,0.75)');
      G.depth.s5(ctx);
      G.glow(ctx, 90, 148, 90, 130, P.P, 0.35);
      box(ctx, 30, 28, 120, 240, P.K); box(ctx, 28, 32, 124, 232, P.K);
      if (i > 0 && slide < 1) reel(ctx, i - 1, 44 - e);
      reel(ctx, i, i > 0 ? 252 - e : 44);
      box(ctx, 30, 28, 120, 16, P.K); box(ctx, 30, 252, 120, 16, P.K);      // bezel hides the slide
      box(ctx, 74, 34, 32, 4, P.j); box(ctx, 70, 258, 40, 2, P.m);
      for (k = 0; k < 5; k++) box(ctx, 155, 122 + k * 9, 3, 5, k === i ? P.p : P['3']);
    }
  });
})();
