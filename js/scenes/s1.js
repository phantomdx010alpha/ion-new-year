// s1: packed days. A grey obby; to-dos pile up; a portal waits.
(function () {
  var P = G.PAL, START = 30, GOAL = 470, SPEED = 17, BOOKS = [110, 190, 290, 380];
  var x, inside, moving, sky;
  var C = { d: '#171a2a', a: '#262a3e', b: '#353a50', c: '#4b5067', e: '#6b7086', f: '#9397a8', g: '#c4c6d0' };
  function box(ctx, px, py, w, h, c) { ctx.fillStyle = c; ctx.fillRect(px, py, w, h); }
  function wrap(v, m) { return ((v % m) + m) % m; }
  function buildSky() {
    var c = document.createElement('canvas'); c.width = G.W; c.height = G.H;
    var s = c.getContext('2d'), cols = [C.d, C.a, C.b, C.c];
    for (var y = 0; y < G.H; y++) for (var px = 0; px < G.W; px++) {
      var k = Math.min(2.99, y / 80), i = k | 0;
      box(s, px, y, 1, 1, cols[G.bayer(px, y) < k - i ? i + 1 : i]);
    }
    return c;
  }
  // note pinned or falling: every one is another thing to do
  function note(ctx, nx, ny, i) {
    box(ctx, nx + 1, ny + 1, 17, 17, C.d);
    box(ctx, nx, ny, 17, 17, i % 3 ? C.g : '#d9d2b8'); box(ctx, nx, ny + 14, 17, 3, C.f);
    box(ctx, nx + 7, ny - 1, 3, 3, i % 4 ? '#8d6470' : '#6d7f96');
    for (var j = 0; j < 3; j++) { box(ctx, nx + 3, ny + 4 + j * 3, 2, 2, C.e); box(ctx, nx + 6, ny + 5 + j * 3, 5 + (i + j) % 4, 1, C.e); }
  }
  function books(ctx, bx) {
    G.shadow(ctx, bx, 256, 18);
    [['#5d6c8a', 18], ['#8d6470', 15], ['#6f8278', 17]].forEach(function (b, i) {
      var y = 251 - i * 5, l = bx - (b[1] >> 1) + (i % 2);
      box(ctx, l, y, b[1], 5, C.d); box(ctx, l + 1, y + 1, b[1] - 2, 3, b[0]); box(ctx, l + b[1] - 4, y + 2, 3, 1, C.g);
    });
  }
  function desk(ctx, dx) {
    G.glow(ctx, dx, 205, 8, 30, '#7f9cc0', 0.5);
    box(ctx, dx - 22, 226, 44, 4, C.e); box(ctx, dx - 19, 230, 3, 26, C.c); box(ctx, dx + 16, 230, 3, 26, C.c);
    box(ctx, dx - 13, 206, 26, 19, C.d); box(ctx, dx - 11, 208, 22, 15, '#a9c4dc');
    for (var i = 0; i < 4; i++) box(ctx, dx - 9, 210 + i * 3, 6 + (i * 5 + (G.time * 2 | 0)) % 12, 1, '#4f6488');
    box(ctx, dx - 16, 224, 32, 2, C.f);
  }
  function portal(ctx, px) {
    G.glow(ctx, px, 232, 14, 44, '#e88fa8', 0.6);
    for (var y = -26; y <= 23; y++) {
      var w = Math.round(14 * Math.sqrt(Math.max(0, 1 - Math.pow(y / 26, 2))));
      box(ctx, px - w - 2, 232 + y, w * 2 + 4, 1, C.g);
      for (var i = -w; i < w; i++) {
        var v = Math.sin(y * 0.3 + i * 0.25 - G.time * 3);
        box(ctx, px + i, 232 + y, 1, 1, v > 0.5 ? P.C : v > -0.2 ? P.p : v > -0.7 ? P.P : '#7a5c9c');
      }
    }
  }
  G.scenes.push({
    id: 's1', done: false, keep: 'controller', land: [90, 60],
    enter: function () { x = START; inside = 0; moving = false; G.hint(G.STORY.walkHint); },
    update: function (dt, input) {
      moving = input.hold && x < GOAL;
      if (moving) x = Math.min(GOAL, x + SPEED * dt);
      if (x > START + 4) G.hint('');
      if (x >= GOAL && !this.done) { inside += dt; if (inside > 1.6) this.done = true; }
    },
    auto: function () { return { hold: true, tap: null, swipeUp: false }; },
    draw: function (ctx) {
      var cam = Math.floor(Math.max(0, Math.min(x - 60, GOAL - 130))), t = G.time, i, px;
      if (!sky) sky = buildSky();
      ctx.drawImage(sky, 0, 0);
      G.depth.s1(ctx, cam);
      for (i = 0; i < 8; i++) {                                   // far: block towers
        px = wrap(i * 47 - cam * 0.2, 376) - 40; var h = 50 + i * 37 % 66;
        box(ctx, px, 256 - h, 26, h, C.b); box(ctx, px, 256 - h, 26, 2, C.c);
        for (var w = 0; w < h - 12; w += 12) box(ctx, px + 6 + w % 24 / 2, 263 - h + w, 3, 4, (i + w) % 5 ? C.a : C.f);
      }
      var n = Math.min(14, Math.floor((x - START) / 30) + 1);     // the pile of to-dos
      for (i = 0; i < n; i++) {
        var age = Math.min(1, (x - START - i * 30) / 14), ny = 34 + (i / 7 | 0) * 24 + (i % 2) * 3;
        note(ctx, 8 + (i % 7) * 24, Math.round(ny - (1 - age) * (1 - age) * 30), i);
      }
      for (i = 0; i < 3; i++) desk(ctx, 75 + i * 165 - Math.floor(cam * 0.7));
      box(ctx, 0, 256, G.W, 64, C.a);                             // obby floor
      for (i = -1; i < 9; i++) {
        px = i * 24 - wrap(cam, 24);
        box(ctx, px, 256, 23, 9, C.e); box(ctx, px, 256, 23, 2, C.f);
        box(ctx, px + 12, 266, 23, 12, C.c); box(ctx, px, 279, 23, 12, C.b);
      }
      portal(ctx, GOAL + 6 - cam);
      var lift = 0;
      BOOKS.forEach(function (b) {
        books(ctx, b - cam);
        if (Math.abs(x - b) < 22) lift = Math.round(Math.cos((x - b) / 22 * Math.PI / 2) * 24);
      });
      if (inside < 0.5) {
        G.shadow(ctx, Math.floor(x) - cam, 256, 14 - (lift >> 2));
        G.drawCharacter(ctx, 'akii', moving ? 'walk' : 'idle', Math.floor(x) - cam, 256 - lift, { look: 1 });
      }
      for (i = 0; i < 9; i++) {                                   // front: loose pages drifting
        px = wrap(i * 61 - cam * 1.2 + Math.sin(t + i) * 8, 196) - 8;
        var py = wrap(i * 53 + t * (9 + i % 3 * 4), 290);
        box(ctx, Math.round(px), Math.round(py), 4, Math.sin(t * 3 + i) > 0 ? 3 : 1, i % 2 ? C.f : C.g);
      }
    }
  });
})();
