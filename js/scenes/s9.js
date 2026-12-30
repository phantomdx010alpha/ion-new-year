// s9: one year on. Off the bridge, back to the cabin; the board holds everything.
(function () {
  var P = G.PAL, FROM = 14, TO = 82, x, t, pinned, wait, held, moving;
  function box(c, px, y, w, h, col) { c.fillStyle = col; c.fillRect(px, y, w, h); }
  function cell(i) { return [33 + i % 4 * 38, 64 + (i / 4 | 0) * 37]; }
  function ids() {                                    // everything collected before this scene
    var out = [];
    for (var i = 0; i < G.scenes.length && G.scenes[i].id !== 's9'; i++) if (G.scenes[i].keep) out.push(G.scenes[i].keep);
    return out;
  }
  function bridge(c) {
    box(c, 0, 257, 62, 63, P['1']);
    for (var i = 0; i < 14; i++) box(c, 2 + Math.round((i * 17 + Math.sin(G.time * 1.3 + i) * 4 + 52) % 50), 261 + i * 4 % 46, 3 + i % 5, 1, i % 5 ? P['3'] : P.y);
    for (var px = 0; px <= 62; px++) {
      var y = deck(px);
      box(c, px, y, 1, 4, px % 5 ? P['8'] : P['6']); box(c, px, y, 1, 1, P['9']); box(c, px, y - 9, 1, 1, P['7']);
      if (px % 20 === 4) { box(c, px, y - 10, 2, 10, P['7']); box(c, px - 1, y - 13, 4, 3, P.Y); G.glow(c, px, y - 12, 2, 9, P.A, 0.5); }
    }
  }
  function deck(px) { return px < 62 ? 256 - Math.round(Math.sin(px / 62 * Math.PI) * 11) : 256; }
  function board(c) {
    [26, 153].forEach(function (rx) { for (var y = 20; y < 44; y += 3) box(c, rx, y, 2, 2, P['9']); });
    G.glow(c, 90, 100, 60, 112, P.A, 0.3);
    box(c, 9, 41, 162, 120, P.E); box(c, 11, 43, 158, 116, P['8']); box(c, 11, 43, 158, 2, P['9']);
    box(c, 14, 46, 152, 110, P['7']);
    for (var i = 0; i < 150; i++) box(c, 15 + i * 37 % 150, 47 + i * 23 % 108, 1, 1, i % 2 ? P['6'] : P['8']);
  }
  function newNote(c, cx, cy) {                       // what he pins: his own note
    box(c, cx - 13, cy - 13, 29, 31, P.E); box(c, cx - 14, cy - 14, 29, 31, P.C); box(c, cx - 14, cy + 12, 29, 5, P.c);
    for (var j = 0; j < 3; j++) box(c, cx - 10, cy - 7 + j * 5, 20 - j * 3, 1, P.B);
    G.heart(c, cx + 6, cy + 8); G.disc(c, cx, cy - 14, 3, P.R);
  }
  G.scenes.push({
    id: 's9', done: false, keep: 'butterfly', land: [20, 214],
    enter: function () { x = FROM; t = 0; pinned = -1; wait = 0; held = 0; moving = false; G.captions.limit(1); },
    update: function (dt, input) {
      t += dt; moving = input.hold && x < TO;
      if (moving) x = Math.min(TO, x + 13 * dt);
      if (input.tap && x < TO) x = Math.min(TO, x + 6);
      var ready = x >= TO && t > 1.7 + ids().length * 0.45;
      if (ready && pinned < 0) {
        G.hint(G.STORY.pinHint); held = input.hold ? held + dt : 0;
        if (input.tap || input.swipeUp || held > 1.8) { pinned = t; G.hint(''); G.cue(2); G.sfx('chime'); }
      }
      if (pinned >= 0) { wait += dt; if (wait > 4) this.done = true; }
    },
    auto: function () { return { hold: true, tap: null, swipeUp: false }; },
    draw: function (ctx) {
      var i, T = G.time, list = ids(), ax = Math.floor(x);
      G.backdrop(ctx, 0);
      G.drawCabin(ctx, 130, 256);
      board(ctx);
      for (i = 0; i <= list.length; i++) {            // empty pins wait for their memory
        var q = cell(i); box(ctx, q[0] - 1, q[1] - 1, 3, 3, P['6']);
      }
      list.forEach(function (id, n) {
        var p = Math.max(0, Math.min(1, (t - 0.8 - n * 0.45) / 0.9)), e = p * p * (3 - 2 * p), from = G.slot(n), to = cell(n);
        if (p <= 0) return;
        var cx = from[0] + (to[0] - from[0]) * e, cy = from[1] + (to[1] - from[1]) * e - Math.sin(p * Math.PI) * 14;
        if (p < 0.5) G.keepIcon(ctx, id, cx, cy);
        else G.keepBig(ctx, id, cx, cy);
        if (p >= 1) { box(ctx, to[0] - 1, to[1] - 18, 3, 3, n % 2 ? P.P : P.y); if (Math.sin(T * 2 + n * 2.3) > 0.93) box(ctx, to[0] + 13, to[1] - 12, 2, 2, P.N); }
      });
      bridge(ctx);
      G.shadow(ctx, ax, deck(ax), 14);
      G.drawCharacter(ctx, 'akii', moving ? 'walk' : 'idle', ax, deck(ax), { look: 1, blush: pinned >= 0 });
      if (pinned >= 0) {
        var k = Math.min(1, (t - pinned) / 1), end = cell(list.length);
        var nx = Math.round(ax + (end[0] - ax) * k), ny = Math.round(232 + (end[1] - 232) * k - Math.sin(k * Math.PI) * 30);
        if (k >= 1) G.glow(ctx, nx, ny, 12, 28, P.y, 0.6);
        newNote(ctx, nx, ny);
        if (k >= 1) for (i = 0; i < 5; i++) G.heart(ctx, nx - 18 + i * 9, ny + 16 - Math.floor((wait * 22 + i * 13) % 46));
      }
      for (i = 0; i < 12; i++)                        // fireflies
        if (Math.sin(T * 3 + i) > -0.4) box(ctx, Math.round((i * 43 + Math.sin(T * 0.7 + i) * 14 + 194) % 180), 170 + Math.round(i * 29 % 100 + Math.sin(T + i * 2) * 7), 2, 2, P.Y);
      G.foreground(ctx, 0);
    }
  });
})();
