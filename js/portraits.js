// Close-ups for key lines: large heads, same pixel size as everything else.
(function () {
  var P = G.PAL;
  function box(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(x, y, w, h); }
  function oval(c, x, y, rx, ry, col) {
    for (var j = -ry; j <= ry; j++) { var w = Math.round(rx * Math.sqrt(1 - j * j / (ry * ry + ry))); box(c, x - w, y + j, w * 2 + 1, 1, col); }
  }
  function eye(c, x, y, mood, shut) {
    if (shut || mood === 'happy') { box(c, x - 2, y, 5, 1, P.E); box(c, x - 3, y + 1, 1, 1, P.E); box(c, x + 3, y + 1, 1, 1, P.E); return; }
    oval(c, x, y + 1, 2, 3, P.E); box(c, x - 1, y - 1, 2, 2, P.N);
    if (mood === 'tired') { box(c, x - 3, y - 2, 7, 3, P.S); box(c, x - 3, y + 1, 7, 1, P.E); box(c, x - 2, y + 6, 5, 1, P.s); }
  }
  function face(c, x, y, skin, shade, mood, shut) {
    oval(c, x, y, 15, 15, P.E); oval(c, x, y, 14, 14, shade); oval(c, x - 1, y - 1, 13, 13, skin);
    eye(c, x - 6, y - 1, mood, shut); eye(c, x + 6, y - 1, mood, shut);
    if (mood !== 'tired') { box(c, x - 12, y + 5, 5, 2, P.P); box(c, x + 8, y + 5, 5, 2, P.P); }
    if (mood === 'tired') box(c, x - 2, y + 9, 5, 1, P.E);
    else { box(c, x - 3, y + 8, 7, 1, P.E); box(c, x - 2, y + 9, 5, 2, P.D); box(c, x - 1, y + 10, 3, 1, P.P); }
  }
  function akii(c, x, y, mood, shut) {
    oval(c, x, y + 27, 18, 9, P.E); oval(c, x, y + 28, 17, 8, P.k);          // shoulders
    for (var i = -9; i <= 9; i += 3) box(c, x + i, y + 22 - (i * i >> 5), 2, 2, i % 2 ? P.M : P.m);   // chain
    face(c, x, y + 4, P.T, P.S, mood, shut);
    oval(c, x, y - 9, 18, 11, P.v); oval(c, x, y - 10, 17, 10, P.W);
    [[-16, -3, 9], [-11, -5, 11], [-5, -6, 8], [1, -5, 12], [7, -6, 9], [13, -4, 11]].forEach(function (s) {   // fringe
      for (var j = 0; j < s[2]; j++) box(c, x + s[0] + (j >> 2), y + s[1] + j, Math.max(1, 5 - (j >> 1)), 1, j > s[2] - 3 ? P.w : P.W);
    });
    [[-13, -21], [-3, -24], [8, -22], [15, -16]].forEach(function (s) {       // spikes
      for (var j = 0; j < 6; j++) box(c, x + s[0] - (j >> 1), y + s[1] + j, j + 1, 1, P.W);
    });
  }
  function ion(c, x, y, mood, shut) {
    oval(c, x, y + 8, 20, 20, P.u); oval(c, x, y + 7, 19, 19, P.y);           // hair
    box(c, x - 19, y + 8, 6, 19, P.y); box(c, x + 14, y + 8, 6, 19, P.u);
    oval(c, x, y + 28, 13, 7, P.E); oval(c, x, y + 29, 12, 6, P.C);
    for (var i = -10; i < 10; i += 4) box(c, x + i, y + 26, 2, 7, P.G);
    face(c, x, y + 5, P.F, P.f, mood, shut);
    for (i = -13; i <= 11; i += 4) box(c, x + i, y - 8, 4, 4 + (i & 4 ? 2 : 0), P.Y);
    oval(c, x, y - 14, 19, 9, P.E); oval(c, x, y - 14, 18, 8, P.R); box(c, x - 19, y - 9, 39, 3, P.D);
    oval(c, x - 6, y - 18, 6, 2, P.r);
    [[-12, -14], [-3, -12], [6, -16], [12, -11], [0, -18]].forEach(function (s) { box(c, x + s[0], y + s[1], 2, 2, P.C); });
    box(c, x - 1, y - 27, 3, 5, P.L); oval(c, x - 5, y - 22, 5, 2, P.L); oval(c, x + 6, y - 22, 5, 2, P.l);
  }

  // scene -> the caption line (from 0) that gets a close-up, where, and who
  var SHOTS = {
    s1: { line: 1, y: 132, who: ['akii'], mood: 'tired' },
    s2: { line: 2, y: 128, who: ['akii', 'ion'], mood: 'soft' },
    s3: { line: 3, y: 156, who: ['akii', 'ion'], mood: 'happy' },
    s3b: { line: 1, y: 206, who: ['akii', 'ion'], mood: 'happy' },
    s6b: { line: 1, y: 190, x: 44, who: ['akii'], mood: 'tired' },
    s4: { line: 2, y: 176, who: ['akii', 'ion'], mood: 'soft' },
    s5: { line: 2, y: 132, who: ['akii', 'ion'], mood: 'happy' },
    s6: { line: 2, y: 206, x: 40, who: ['akii'], mood: 'happy' },
    s7: { line: 2, y: 116, who: ['akii', 'ion'], mood: 'happy' },
    s7b: { line: 1, y: 150, who: ['akii', 'ion'], mood: 'soft' },
    s9: { line: 1, y: 210, x: 40, who: ['akii'], mood: 'happy' },
    s8: { line: 2, y: 126, who: ['akii', 'ion'], mood: 'soft' },
    finale: { line: 2, y: 166, who: ['akii', 'ion'], mood: 'happy' }
  };
  var key = '', since = 0;
  G.drawPortraits = function (ctx, id) {
    var s = SHOTS[id], c = G.captions.info();
    if (!s || c.off || c.line !== s.line) { key = ''; return; }   // off: the letter is up
    if (key !== id) { key = id; since = G.time; }
    var k = Math.min(1, (G.time - since) * 3), slide = Math.round((1 - k) * (1 - k) * 100);
    s.who.forEach(function (who, n) {
      var two = s.who.length > 1, x = two ? 47 + n * 86 + (n ? slide : -slide) : (s.x || 90) - slide;
      var y = s.y + Math.round(Math.sin(G.time * 2 + n * 2));
      var warm = who === 'ion';
      G.glow(ctx, x, y, 24, 46, warm ? P.P : P.M, 0.5);
      box(ctx, x - 28, y - 32, 57, 65, P.E); box(ctx, x - 29, y - 31, 59, 63, P.E);
      box(ctx, x - 27, y - 31, 55, 63, warm ? P.p : P.w); box(ctx, x - 25, y - 29, 51, 59, warm ? P['6'] : P['2']);
      for (var i = 0; i < 8; i++) box(ctx, x - 23 + i * 29 % 47, y - 27 + i * 17 % 53, 1, 1, Math.sin(G.time * 3 + i) > 0 ? P.C : P['3']);
      (warm ? ion : akii)(ctx, x, y - 2, s.mood, (G.time + n * 1.3) % 3.4 < 0.13);
      box(ctx, x - 27, y + 30, 55, 2, warm ? P.p : P.w);
    });
  };
})();
