// Tree, cabin, note board and swings. x = centre, y = ground line.
(function () {
  var P = G.PAL;
  function box(ctx, x, y, w, h, c) { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); }
  function shadow(ctx, x, y, w) { box(ctx, x - (w >> 1), y, w, 2, P['0']); box(ctx, x - (w >> 1) - 3, y + 1, w + 6, 1, P['0']); }
  G.shadow = shadow;

  var leafCache = null;
  // A round clump built from small leaves: cool underneath, moonlit on top.
  function clump(ctx, cx, cy, r) {
    G.disc(ctx, cx, cy, r - 2, P['1']);
    for (var y = -r; y <= r; y += 3) for (var x = -r; x <= r; x += 4) {
      var n = ((x * 7 + y * 13 + cx * 3 + cy) % 11 + 11) % 11;
      var lx = x + n % 3 - 1 + ((y / 3) & 1) * 2, ly = y + (n >> 2) - 1;
      if (lx * lx + ly * ly > r * r) continue;
      var light = (-lx - ly * 1.7) / r + (n - 5) * 0.09;
      var c = light > 1.15 ? P.L : light > 0.35 ? P['5'] : light > -0.45 ? P['4'] : P['2'];
      box(ctx, cx + lx, cy + ly, 3, 1, c); box(ctx, cx + lx + 1, cy + ly + 1, 3, 1, c);
    }
  }
  function treeImage() {
    var c = document.createElement('canvas'); c.width = 90; c.height = 130;
    var x = c.getContext('2d'), i;
    for (i = 40; i < 130; i++) {                       // trunk, flaring at the roots
      var w = 10 + (i > 118 ? (i - 118) : 0);
      box(x, 45 - (w >> 1), i, w, 1, P['6']);
      box(x, 45 - (w >> 1), i, 3, 1, P['7']);
      if (i % 9 < 3) box(x, 45 - (w >> 1) + 5, i, 1, 1, P['0']);
    }
    for (i = 0; i < 12; i++) box(x, 50 + i, 78 - i, 3, 3, P['6']);   // branch
    [[22, 52, 17], [68, 54, 17], [45, 58, 16], [30, 32, 20], [62, 32, 20], [46, 20, 19], [15, 40, 12], [76, 40, 12], [66, 74, 11]]
      .forEach(function (b) { clump(x, b[0], b[1], b[2]); });
    return c;
  }
  G.drawTree = function (ctx, x, y) {
    if (!leafCache) leafCache = treeImage();
    shadow(ctx, x, y, 34);
    ctx.drawImage(leafCache, x - 45, y - 129);
    for (var i = 0; i < 9; i++) {                      // leaves catching the breeze
      var lx = x - 36 + (i * 37) % 72, ly = y - 108 + (i * 23) % 52;
      var s = Math.sin(G.time * 2 + i * 1.7) > 0.3 ? 1 : 0;
      box(ctx, lx + s, ly, 2, 1, P.L); box(ctx, lx + s, ly + 1, 1, 1, P['5']);
    }
  };

  G.drawCabin = function (ctx, x, y) {
    var l = x - 36, i, t = G.time;
    shadow(ctx, x, y, 80);
    // chimney and smoke
    box(ctx, l + 52, y - 74, 10, 18, P['6']); box(ctx, l + 52, y - 74, 3, 18, P['7']); box(ctx, l + 50, y - 76, 14, 3, P['8']);
    for (i = 0; i < 5; i++) {
      var k = (t * 0.35 + i / 5) % 1;
      G.disc(ctx, l + 57 + Math.round(Math.sin(k * 5 + i) * 4 + k * 8), y - 80 - Math.round(k * 30), 1 + Math.round(k * 2), k < 0.6 ? P['3'] : P['2']);
    }
    // log walls
    for (i = 0; i < 40; i += 5) {
      var wy = y - 40 + i;
      box(ctx, l + 4, wy, 64, 5, P['7']); box(ctx, l + 4, wy, 64, 1, P['8']); box(ctx, l + 4, wy + 4, 64, 1, P['6']);
      box(ctx, l + 1, wy + 1, 3, 3, P['8']); box(ctx, l + 68, wy + 1, 3, 3, P['8']);
    }
    // roof with shingles and snowless moonlit ridge
    for (i = 0; i < 26; i++) {
      var half = 8 + Math.round(i * 1.3);
      box(ctx, x - half, y - 66 + i, half * 2, 1, i % 5 === 4 ? P['0'] : P['2']);
      box(ctx, x - half, y - 66 + i, 2, 1, P['3']); box(ctx, x + half - 2, y - 66 + i, 2, 1, P['1']);
      if (i % 5 < 4) for (var sx = x - half + 4 + ((i / 5) | 0) % 2 * 4; sx < x + half - 3; sx += 8) box(ctx, sx, y - 66 + i, 1, 1, P['1']);
    }
    box(ctx, x - 9, y - 67, 18, 2, P['3']); box(ctx, x - 43, y - 40, 86, 2, P['6']);
    // door
    box(ctx, l + 9, y - 31, 20, 31, P['0']); box(ctx, l + 11, y - 29, 16, 29, P['6']);
    box(ctx, l + 14, y - 29, 1, 29, P['0']); box(ctx, l + 20, y - 29, 1, 29, P['0']); box(ctx, l + 23, y - 15, 2, 2, P.A);
    // lit window, the light source here
    var flick = Math.sin(t * 7) + Math.sin(t * 11) > 1.2;
    G.glow(ctx, l + 50, y - 20, 13, 27, P.A, flick ? 0.2 : 0.26);
    box(ctx, l + 39, y - 30, 23, 20, P['0']); box(ctx, l + 41, y - 28, 19, 16, P.y);
    box(ctx, l + 43, y - 26, 15, 12, P.Y); box(ctx, l + 45, y - 24, 6, 5, P.C);
    box(ctx, l + 50, y - 28, 1, 16, P['6']); box(ctx, l + 41, y - 21, 19, 1, P['6']);
    box(ctx, l + 41, y - 28, 3, 11, P.R); box(ctx, l + 57, y - 28, 3, 11, P.R);     // curtains
    box(ctx, l + 38, y - 10, 25, 2, P['8']);
    // a cat asleep on the sill, tail flicking
    box(ctx, l + 52, y - 15, 7, 5, P.K); box(ctx, l + 57, y - 17, 4, 4, P.K);
    box(ctx, l + 57, y - 18, 1, 1, P.K); box(ctx, l + 60, y - 18, 1, 1, P.K);
    box(ctx, l + 51, y - 11 + (Math.sin(t * 2) > 0 ? 0 : 1), 1, 3, P.K);
    // warm light on the ground
    box(ctx, l + 36, y + 3, 30, 1, P['9']); box(ctx, l + 42, y + 5, 18, 1, P['8']);
  };

  // Notes left for others. One flaps.
  G.drawBoard = function (ctx, x, y) {
    shadow(ctx, x, y, 22);
    box(ctx, x - 9, y - 16, 3, 16, P['6']); box(ctx, x + 7, y - 16, 3, 16, P['6']);
    box(ctx, x - 14, y - 34, 29, 22, P['0']); box(ctx, x - 13, y - 33, 27, 20, P['8']); box(ctx, x - 11, y - 31, 23, 16, P['7']);
    box(ctx, x - 16, y - 37, 33, 3, P['6']); box(ctx, x - 16, y - 37, 33, 1, P['9']);
    var notes = [[-9, -29, P.C], [-1, -30, P.p], [6, -28, P.W], [-6, -22, P.G], [3, -21, P.Y]];
    for (var i = 0; i < notes.length; i++) {
      var n = notes[i], f = i === 2 && Math.sin(G.time * 3) > 0.5 ? 1 : 0;
      box(ctx, x + n[0], y + n[1], 5, 6 - f, n[2]);
      box(ctx, x + n[0] + 2, y + n[1], 1, 1, P.R);
      box(ctx, x + n[0] + 1, y + n[1] + 2, 3, 1, P.m); box(ctx, x + n[0] + 1, y + n[1] + 4, 2, 1, P.m);
    }
  };

  // Two swings. o.sway = pixels for each seat; o.riders = ['akii','ion'] to seat them.
  G.drawSwings = function (ctx, x, y, o) {
    o = o || {};
    var sway = o.sway || [Math.round(Math.sin(G.time * 1.4) * 2), Math.round(Math.sin(G.time * 1.4 + 2) * 2)];
    shadow(ctx, x - 32, y, 10); shadow(ctx, x + 32, y, 10);
    var i, s;
    for (i = 0; i < 58; i++) {
      var d = Math.round(i * 0.14);
      box(ctx, x - 29 - d, y - 58 + i, 3, 1, P['7']); box(ctx, x + 27 + d, y - 58 + i, 3, 1, P['6']);
    }
    box(ctx, x - 34, y - 61, 69, 4, P['7']); box(ctx, x - 34, y - 61, 69, 1, P['9']); box(ctx, x - 34, y - 58, 69, 1, P['6']);
    for (s = 0; s < 2; s++) {
      var cx = x - 13 + s * 27, dx = sway[s];
      for (i = 0; i < 46; i++) {
        var ox = Math.round(dx * i / 46), c = i % 3 ? P.m : P.M;
        box(ctx, cx - 9 + ox, y - 57 + i, 1, 1, c); box(ctx, cx + 9 + ox, y - 57 + i, 1, 1, c);
      }
      box(ctx, cx - 10 + dx, y - 11, 21, 3, P['8']); box(ctx, cx - 10 + dx, y - 11, 21, 1, P['9']);
      box(ctx, cx - 8 + dx, y + 1, 17, 1, P['0']);
      if (o.riders && o.riders[s]) G.drawCharacter(ctx, o.riders[s], 'sit', cx + dx, y - 3);
    }
  };
})();
