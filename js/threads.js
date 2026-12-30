// The three threads: keepsakes, the travelling butterfly, and chapter cards.
(function () {
  var P = G.PAL;
  function box(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(x, y, w, h); }

  // ---- keepsakes: 9x9 icons for the strip ----
  var SMALL = {
    controller: ['.........', '.wwwwwww.', 'wwkwwwwPw', 'wkkkwwYwG', 'wwkwwwwBw', 'wwwwwwwww', 'ww.....ww', 'w.......w', '.........'],
    note:       ['....R....', '.CCCRCCC.', '.CCCCCCC.', '.CmmmmmC.', '.CCCCCCC.', '.CmmmCCC.', '.CCCCPCP.', '.CCCCCPC.', '.ccccccc.'],
    clock:      ['..88888..', '.8CCECC8.', '8CCCECCC8', '8CCCECCC8', '8CCCEEEC8', '8CCCCCCC8', '8CCCCCCC8', '.8CCCCC8.', '..88888..'],
    popcorn:    ['..CC.CC..', '.CCyCCyC.', 'CyCCCCCCC', '.RHHRHHR.', '.RHHRHHR.', '.RHHRHHR.', '..RHRHR..', '..RHRHR..', '..RRRRR..'],
    notice:     ['..kkkkRR.', '.kwwwwRR.', '.kwwwwwk.', '.kwPwPwk.', '.kwPPPwk.', '.kwwPwwk.', '.kwwwwwk.', '.kwwjwwk.', '..kkkkk..'],
    flowers:    ['.RR..pp..', 'RrRRpYpp.', '.RR.Hpp..', '..HHyHHh.', '.hhLHHh..', '..ooLoo..', '...oLo...', '...CCC...', '....C....'],
    heart:      ['.........', '.PP...PP.', 'PpNP.PPPP', 'PpPPPPPPP', 'PPPPPPPPP', '.PPPPPPP.', '..PPPPP..', '...PPP...', '....P....'],
    bridge:     ['.........', '..99999..', '.9888889.', '988...889', '98.....89', '9.......9', '3.3.3.3.3', '.3.3.3.3.', '.........']
  };
  SMALL.phones = ['..kkkkk..', '.k.....k.', 'k.......k', 'k.......k', 'kk.....kk', 'PPk...kPP', 'PPk...kPP', 'PPk...kPP', '.........'];
  SMALL.phones = SMALL.phones.map(function (r) { return r.replace(/k/g, 'w'); });
  SMALL.bunny = ['.PP...PP.', '.Pp...pP.', '.PP...PPR', '.PPPPPPPR', 'PPPPPPPPP', 'PPEPPPEPP', 'PpPPEPPpP', '.PPPPPPP.', '..PPPPP..'];
  SMALL.flowers[5] = '..LLLLL..'; SMALL.flowers[6] = '...LLL...';
  SMALL.okay = ['ppppRpppp', 'ppppppppp', 'pEpEpEEEp', 'pEpEpEpEp', 'pEEEpEEEp', 'ppppppppp', 'pppPpPppp', 'ppppPpppp', 'PPPPPPPPP'];
  SMALL.butterfly = ['..E...E..', '...E.E...', 'EE..E..EE', 'EWE.E.EWE', 'EWWEEEWWE', '.EWWEWWE.', '..EWEWE..', '.EWWEWWE.', '..EE.EE..'];
  var COL = { o: P.L };
  G.keepIcon = function (ctx, id, x, y) {                  // x, y = centre
    var rows = SMALL[id]; if (!rows) return;
    x = Math.round(x) - 4; y = Math.round(y) - 4;
    for (var j = 0; j < 9; j++) for (var i = 0; i < 9; i++) if (rows[j][i] !== '.') box(ctx, x + i, y + j, 1, 1, COL[rows[j][i]] || P[rows[j][i]]);
  };

  // ---- keepsakes: the large drawings (about 32 x 30, centred) ----
  function round(c, x, y, w, h, col) { box(c, x + 1, y, w - 2, h, col); box(c, x, y + 1, w, h - 2, col); }
  function bloom(c, x, y, petal, mid, turn) {
    var i, a;
    for (i = 0; i < 6; i++) { a = i * Math.PI / 3 + turn; G.disc(c, x + Math.round(Math.cos(a) * 5), y + Math.round(Math.sin(a) * 5), 4, P.E); }
    for (i = 0; i < 6; i++) { a = i * Math.PI / 3 + turn; G.disc(c, x + Math.round(Math.cos(a) * 5), y + Math.round(Math.sin(a) * 5), 3, petal); }
    G.disc(c, x, y, 3, mid); box(c, x - 1, y - 2, 2, 1, P.N);
  }
  var BIG = {
    controller: function (c, x, y) {
      G.disc(c, x - 11, y + 5, 9, P.E); G.disc(c, x + 11, y + 5, 9, P.E); round(c, x - 17, y - 10, 35, 18, P.E);
      G.disc(c, x - 11, y + 5, 8, P.v); G.disc(c, x + 11, y + 5, 8, P.v); round(c, x - 16, y - 9, 33, 16, P.w);
      box(c, x - 14, y - 9, 29, 2, P.W); box(c, x - 11, y - 5, 3, 9, P.k); box(c, x - 14, y - 2, 9, 3, P.k);
      [[9, -5, P.Y], [13, -1, P.r], [9, 3, P.G], [5, -1, P.M]].forEach(function (b) { round(c, x + b[0] - 1, y + b[1] - 1, 4, 4, b[2]); });
      box(c, x - 3, y - 3, 3, 2, P.m); box(c, x + 1, y - 3, 3, 2, P.m);
    },
    note: function (c, x, y) {
      box(c, x - 13, y - 13, 29, 31, P.E); box(c, x - 14, y - 14, 29, 31, P.E); box(c, x - 13, y - 13, 27, 29, P.C); box(c, x - 13, y + 11, 27, 5, P.c);
      for (var j = 0; j < 4; j++) for (var i = 0; i < (j === 3 ? 10 : 20); i += 2) box(c, x - 10 + i, y - 6 + j * 5 + ((i * 3 + j) % 5 > 2 ? 1 : 0), (i + j) % 7 ? 2 : 1, 1, P.B);
      G.disc(c, x, y - 14, 4, P.E); G.disc(c, x, y - 14, 3, P.R); box(c, x - 1, y - 16, 2, 2, P.r); G.heart(c, x + 8, y + 8);
    },
    clock: function (c, x, y) {
      G.disc(c, x - 10, y - 12, 5, P.E); G.disc(c, x + 10, y - 12, 5, P.E); G.disc(c, x - 10, y - 12, 4, P.y); G.disc(c, x + 10, y - 12, 4, P.y);
      box(c, x - 11, y + 12, 4, 6, P.E); box(c, x + 8, y + 12, 4, 6, P.E);
      G.disc(c, x, y, 16, P.E); G.disc(c, x, y, 15, P['8']); G.disc(c, x, y, 12, P.C);
      [[0, -10], [10, 0], [0, 10], [-10, 0]].forEach(function (d) { box(c, x + d[0], y + d[1], 1, 2, P['6']); });
      box(c, x, y - 8, 2, 9, P.E); box(c, x, y, 8, 2, P.E); G.disc(c, x, y, 2, P.P);
    },
    popcorn: function (c, x, y) {
      var i;
      [[-9, -8], [0, -12], [9, -8], [-4, -6], [5, -6], [-12, -3], [12, -3]].forEach(function (k) { G.disc(c, x + k[0], y + k[1], 5, P.E); });
      [[-9, -8], [0, -12], [9, -8], [-4, -6], [5, -6], [-12, -3], [12, -3]].forEach(function (k, n) { G.disc(c, x + k[0], y + k[1], 4, n % 3 ? P.C : P.Y); box(c, x + k[0] - 1, y + k[1] - 2, 2, 2, P.N); });
      for (i = 0; i < 18; i++) { var w = 14 - (i >> 2); box(c, x - w - 1, y - 2 + i, w * 2 + 3, 1, P.E); for (var p = -w; p <= w; p++) box(c, x + p, y - 2 + i, 1, 1, ((p + 30) / 5 | 0) % 2 ? P.H : P.R); }
      box(c, x - 11, y + 16, 23, 1, P.E); box(c, x - 15, y - 3, 31, 3, P.E); box(c, x - 14, y - 2, 29, 1, P.H);
    },
    notice: function (c, x, y) {
      round(c, x - 12, y - 17, 24, 35, P.E); round(c, x - 11, y - 16, 22, 33, P.j); box(c, x - 9, y - 12, 18, 25, P['2']); box(c, x - 4, y - 15, 8, 1, P.K);
      round(c, x - 14, y - 6, 29, 13, P.E); round(c, x - 13, y - 5, 27, 11, P.H); G.heart(c, x - 8, y - 2);
      box(c, x - 2, y - 2, 12, 1, P.B); box(c, x - 2, y + 1, 9, 1, P.h);
      G.disc(c, x + 12, y - 15, 6, P.E); G.disc(c, x + 12, y - 15, 5, P.R); box(c, x + 12, y - 18, 1, 7, P.N); box(c, x + 11, y - 17, 1, 1, P.N);
    },
    flowers: function (c, x, y) {
      var i;
      for (i = 0; i < 20; i++) { box(c, x - 9 + (i >> 2), y - 3 + i, 2, 1, P.L); box(c, x + 8 - (i >> 2), y - 3 + i, 2, 1, P.L); box(c, x, y - 6 + i, 2, 1, P.l); }
      bloom(c, x - 9, y - 6, P.R, P.D, 0); bloom(c, x + 9, y - 6, P.P, P.y, 0.5); bloom(c, x - 1, y - 11, '#b59ae0', P.p, 0.2); bloom(c, x, y - 1, P.H, P.y, 0);
      for (i = 0; i < 11; i++) { box(c, x - 10 + (i >> 1) * 1, y + 7 + i, 21 - (i >> 1) * 2, 1, i % 4 ? P.c : P.C); }
      box(c, x - 7, y + 11, 15, 3, P.P); G.disc(c, x, y + 12, 2, P.p);
    },
    heart: function (c, x, y) {
      function shape(r, col) {
        G.disc(c, x - 7, y - 5, r, col); G.disc(c, x + 7, y - 5, r, col);
        for (var i = 0; i <= r + 9; i++) { var w = Math.round((7 + r) * (1 - i / (r + 9.5))); box(c, x - w, y - 2 + i, w * 2 + 1, 1, col); }
      }
      shape(10, P.E); shape(9, P.D); shape(8, P.P); G.disc(c, x - 9, y - 8, 3, P.p); box(c, x - 10, y - 10, 2, 2, P.N);
    },
    bridge: function (c, x, y) {
      var i;
      for (i = -17; i <= 17; i++) {
        var up = Math.round(Math.cos(i / 17 * Math.PI / 2) * 11);
        box(c, x + i, y + 5 - up, 1, 6, P.E); box(c, x + i, y + 6 - up, 1, 4, i % 4 ? P['8'] : P['6']); box(c, x + i, y + 6 - up, 1, 1, P['9']);
        box(c, x + i, y - 2 - up, 1, 1, P.Y); if (i % 8 === 0) box(c, x + i, y - 2 - up, 1, 8, P['7']);
        box(c, x + i, y + 13 + ((i + Math.floor(G.time * 4)) % 7 ? 0 : 1), 1, 1, i % 3 ? P['3'] : P.M);
      }
    }
  };
  BIG.phones = function (c, x, y) {
    for (var a = 0; a <= 40; a++) { var r = Math.PI * a / 40; box(c, x - Math.round(Math.cos(r) * 14) - 2, y - Math.round(Math.sin(r) * 14) - 2, 5, 5, P.E); }
    for (a = 0; a <= 40; a++) { r = Math.PI * a / 40; box(c, x - Math.round(Math.cos(r) * 14) - 1, y - Math.round(Math.sin(r) * 14) - 1, 3, 3, P.w); }
    [-14, 14].forEach(function (d) { round(c, x + d - 6, y - 3, 13, 19, P.E); round(c, x + d - 5, y - 2, 11, 17, P.P); box(c, x + d - 3, y + 1, 3, 8, P.p); });
  };
  BIG.bunny = function (c, x, y) {
    [-7, 7].forEach(function (d) { round(c, x + d - 5, y - 18, 10, 22, P.E); round(c, x + d - 4, y - 17, 8, 20, P.P); box(c, x + d - 2, y - 14, 4, 12, P.p); });
    G.disc(c, x, y + 5, 13, P.E); G.disc(c, x, y + 5, 12, P.P); box(c, x - 6, y + 1, 3, 5, P.E); box(c, x + 4, y + 1, 3, 5, P.E);
    box(c, x - 1, y + 8, 3, 2, P.D); box(c, x - 10, y + 8, 4, 2, P.p); box(c, x + 7, y + 8, 4, 2, P.p);
    G.disc(c, x + 8, y - 7, 4, P.R); G.disc(c, x + 15, y - 7, 4, P.R); G.disc(c, x + 11, y - 7, 2, P.D);
  };
  BIG.okay = function (c, x, y) {
    box(c, x - 14, y - 13, 31, 30, P.E); box(c, x - 15, y - 14, 31, 30, P.p); box(c, x - 15, y + 11, 31, 5, P.P);
    var s = G.STORY.ok; G.drawText(c, s, x - (G.textWidth(s) >> 1), y - 6, P.E);
    G.heart(c, x, y + 4); G.disc(c, x, y - 14, 3, P.R);
  };
  BIG.butterfly = function (c, x, y) { bigButterfly(c, x, y, Math.sin(G.time * 4) > -0.6 ? 0 : 4); };
  G.keepBig = function (ctx, id, x, y) { if (BIG[id]) BIG[id](ctx, Math.round(x), Math.round(y)); };

  // His butterfly, large. fold = how far the wings have closed.
  var WING = ['.kkkk.........', 'kjjjjkk.......', 'kjNjjjjkk.....', 'kjjjjjjjjkk...', 'kjjjNjjjjjjk..', '.kjjjjjMMjjjk.', '..kkjjMMMjjjk.',
    '....kkkjjjjjk.', '...kjjjjMjjk..', '..kjjNjjjjk...', '..kjjjjjkk....', '...kkkkk......'];
  function bigButterfly(c, x, y, fold) {
    for (var j = 0; j < WING.length; j++) for (var i = 0; i < 14; i++) {
      var ch = WING[j][i]; if (ch === '.') continue;
      var dx = Math.round((14 - i) * (14 - fold) / 14);
      var col = { k: P.E, j: P.W, M: P.w, N: P.M }[ch];
      box(c, x - dx - 1, y - 6 + j, 1, 1, col); box(c, x + dx, y - 6 + j, 1, 1, col);
    }
    box(c, x - 1, y - 5, 2, 14, P.E); box(c, x - 3, y - 9, 1, 3, P.E); box(c, x + 2, y - 9, 1, 3, P.E);
  }

  // ---- the strip along the top ----
  function order() { return G.scenes.filter(function (s) { return s.keep; }).map(function (s) { return s.keep; }); }
  G.slot = function (n) { var w = Math.min(14, Math.floor(120 / order().length)); return [5 + w * n + (w >> 1), 13]; };
  G.drawStrip = function (ctx, count) {
    var ids = order(), w = Math.min(14, Math.floor(120 / ids.length)), total = w * ids.length + 2;
    box(ctx, 4, 6, total, 15, '#14142c'); box(ctx, 3, 7, total + 2, 13, '#14142c');
    box(ctx, 5, 19, total - 2, 1, P['2']);
    for (var n = 0; n < ids.length; n++) {
      var at = G.slot(n);
      if (n < count) G.keepIcon(ctx, ids[n], at[0], at[1]);
      else box(ctx, at[0] - 1, at[1], 2, 2, P['3']);
    }
  };

  // ---- the butterfly that travels between chapters ----
  var b = null;
  function ease(k) { return k < 0.5 ? 2 * k * k : 1 - 2 * (1 - k) * (1 - k); }
  G.away = false;                       // true: his wandering butterfly is off travelling
  G.traveller = {
    fly: function (to, dur, leaf, from) {
      var a = from || (b ? [b.x, b.y] : [20, 230]);
      b = { x: a[0], y: a[1], fx: a[0], fy: a[1], tx: to[0], ty: to[1], t: 0, dur: dur, leaf: leaf }; G.away = true;
    },
    home: function () { b = null; G.away = false; },
    update: function (dt) {
      if (!b) return;
      b.t += dt;
      var k = Math.min(1, b.t / b.dur), e = ease(k), arc = Math.sin(k * Math.PI);
      b.x = b.fx + (b.tx - b.fx) * e + Math.sin(k * 9) * 10 * arc;
      b.y = b.fy + (b.ty - b.fy) * e - 34 * arc + Math.sin(k * 17) * 3 * arc;
      b.flying = k < 1;
    },
    draw: function (ctx) {
      if (!b) return;
      var x = Math.round(b.x), y = Math.round(b.y), flap = b.flying ? Math.floor(G.time * 10) % 2 : (G.time % 1.6 < 0.25 ? 1 : 0);
      if (b.flying) for (var i = 1; i < 4; i++)
        box(ctx, x - Math.round((b.tx - b.fx > 0 ? 1 : -1) * i * 5), y + 2 + Math.round(Math.sin(G.time * 9 + i * 2) * 3), 1, 1, i === 1 ? P.N : P.M);
      if (b.leaf) {                                      // a strawberry leaf, drifting along
        var lx = x + 9 + Math.round(Math.sin(G.time * 2.2) * 2), ly = y + 4 + Math.round(Math.cos(G.time * 1.7) * 2);
        ['.EEE...', 'ElLlEE.', 'ELlLLlE', '.ELLLE.', '..EEE.E'].forEach(function (row, j) {
          for (var k = 0; k < row.length; k++) if (row[k] !== '.') box(ctx, lx + k, ly + j, 1, 1, P[row[k]]);
        });
      }
      G.butterfly(ctx, x - 3, y - 2, flap);
    }
  };

  // ---- chapter card: a little postcard with the month and two clocks ----
  G.CARD_KEEP = [90, 110];
  function clock(ctx, x, y, hour, name, col) {
    G.disc(ctx, x, y, 17, P.E); G.disc(ctx, x, y, 16, col); G.disc(ctx, x, y, 13, P.H);
    for (var i = 0; i < 12; i++) box(ctx, x + Math.round(Math.sin(i * Math.PI / 6) * 11), y - Math.round(Math.cos(i * Math.PI / 6) * 11), 1, 1, i % 3 ? P.h : P['6']);
    var a = hour * Math.PI / 6, m = (hour % 1) * Math.PI * 2, r;
    for (r = 0; r < 7; r++) box(ctx, x + Math.round(Math.sin(a) * r), y - Math.round(Math.cos(a) * r), 2, 2, P.E);
    for (r = 0; r < 11; r++) box(ctx, x + Math.round(Math.sin(m) * r), y - Math.round(Math.cos(m) * r), 1, 1, P.D);
    G.drawText(ctx, name, x - (G.textWidth(name) >> 1), y + 22, P.E);
  }
  G.drawCard = function (ctx, id, keep, t) {
    var ch = G.STORY.chapters[id] || { month: '', hour: 9 }, i, x, y;
    G.backdrop(ctx, 40 + t * 9);
    G.foreground(ctx, 40 + t * 9);
    ctx.globalAlpha = 0.6; box(ctx, 0, 0, G.W, G.H, '#0f1026'); ctx.globalAlpha = 1;
    for (i = 0; i < 16; i++) {                            // fireflies in front of the dark
      x = Math.round((i * 53 + Math.sin(G.time * 0.8 + i) * 12 + 180) % 180); y = Math.round(300 - (i * 47 + G.time * 9) % 290);
      box(ctx, x, y, 1 + i % 2, 1 + i % 2, i % 3 ? P.y : P.p);
    }
    var top = 48 + Math.round(Math.pow(1 - Math.min(1, t * 2.5), 2) * 24);
    G.glow(ctx, 90, top + 98, 60, 130, P.A, 0.3);
    box(ctx, 17, top + 4, 154, 198, P['0']);
    box(ctx, 12, top - 1, 156, 198, P.E); box(ctx, 13, top, 154, 196, P.C); box(ctx, 13, top + 190, 154, 6, P.c);
    for (x = 17; x < 163; x += 10) {                      // airmail edge
      box(ctx, x, top + 3, 4, 3, P.P); box(ctx, x + 5, top + 3, 4, 3, P['3']);
      box(ctx, x, top + 184, 4, 3, P['3']); box(ctx, x + 5, top + 184, 4, 3, P.P);
    }
    G.drawText(ctx, ch.month, 90 - (G.textWidth(ch.month) >> 1), top + 18, P.E);
    for (x = 38; x < 142; x += 4) box(ctx, x, top + 31, 2, 1, P.c);
    var bob = Math.round(Math.sin(G.time * 2.4) * 2), ky = top + 62 + bob;
    if (keep) {
      G.glow(ctx, 90, ky, 8, 32, P.y, 0.45);
      G.keepBig(ctx, keep, 90, ky);
    } else {                                              // the very first card: his butterfly and her heart
      G.glow(ctx, 90, ky, 8, 32, P.p, 0.55);
      bigButterfly(ctx, 90, ky, Math.sin(G.time * 5) > -0.3 ? 0 : 4);
    }
    var h = ch.hour + G.time / 40;
    clock(ctx, 52, top + 134, h, G.NAMES.him.toLowerCase(), P.m);
    clock(ctx, 128, top + 134, h + 2.5, G.NAMES.her.toLowerCase(), P.P);
    G.drawText(ctx, '+2:30', 90 - (G.textWidth('+2:30') >> 1), top + 131, P.B);
  };

  // A circle that opens from (cx, cy) onto the new scene.
  G.iris = function (ctx, cx, cy, r) {
    for (var y = 0; y < G.H; y++) {
      var d = y - cy, w = Math.abs(d) < r ? Math.round(Math.sqrt(r * r - d * d)) : 0;
      if (!w) { box(ctx, 0, y, G.W, 1, '#0f1026'); continue; }
      if (cx - w > 0) box(ctx, 0, y, cx - w, 1, '#0f1026');
      if (cx + w < G.W) box(ctx, cx + w, y, G.W - cx - w, 1, '#0f1026');
      if (y % 2) { box(ctx, cx - w, y, 2, 1, P.p); box(ctx, cx + w - 2, y, 2, 1, P.p); }
    }
  };
})();
