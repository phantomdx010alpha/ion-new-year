// Extra scenery for s1-s5: more layers, light and movement.
(function () {
  var P = G.PAL;
  function box(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(x, y, w, h); }
  function mod(v, m) { return ((v % m) + m) % m; }
  function lamp(c, x, top, foot) {
    G.glow(c, x, top, 4, 30, P.A, 0.5);
    box(c, x, top, 2, foot - top, P.E); box(c, x - 3, foot - 2, 8, 2, P.E);
    box(c, x - 4, top - 6, 10, 8, P.E); box(c, x - 3, top - 5, 8, 6, P.Y); box(c, x - 1, top - 4, 3, 3, P.C);
  }
  G.depth = {
    s1: function (c, cam) {                       // far city, a hurrying clock, paper planes
      var i, x, y, T = G.time;
      for (i = 0; i < 12; i++) {
        x = Math.round(mod(i * 31 - cam * 0.08, 372)) - 30; y = 180 - i * 53 % 46;
        box(c, x, y, 22, 256 - y, '#2c3045'); box(c, x + 9, y - 6, 2, 6, '#2c3045');
        for (var w = 0; w < 6; w++) box(c, x + 4 + w % 3 * 6, y + 6 + (w / 3 | 0) * 9, 2, 3, (i + w + (T / 2 | 0)) % 7 ? '#3d425a' : P.y);
      }
      G.disc(c, 146, 100, 13, '#14142c'); G.disc(c, 146, 100, 11, '#9397a8');
      for (i = 0; i < 9; i++) box(c, 146 + Math.round(Math.sin(T * 4) * i), 100 - Math.round(Math.cos(T * 4) * i), 1, 1, '#171a2a');
      for (i = 0; i < 6; i++) box(c, 146 + Math.round(Math.sin(T / 3) * i), 100 - Math.round(Math.cos(T / 3) * i), 2, 2, '#171a2a');
      for (i = 0; i < 3; i++) {
        x = Math.round(mod(T * (14 + i * 5) + i * 77, 210)) - 15; y = 92 + i * 34 + Math.round(Math.sin(T * 2 + i) * 4);
        box(c, x, y, 9, 1, '#c4c6d0'); box(c, x + 2, y + 1, 6, 1, '#9397a8'); box(c, x + 4, y + 2, 3, 1, '#6b7086');
      }
    },
    s3back: function (c) {                        // lantern string between the trees
      for (var x = 0; x < G.W; x++) {
        var y = 62 + Math.round(Math.sin(x / G.W * Math.PI) * 18);
        box(c, x, y, 1, 1, P['6']);
        if (x % 22 === 11) {
          var s = Math.round(Math.sin(G.time * 1.6 + x)), col = x % 44 === 11 ? P.P : P.y;
          G.glow(c, x + s, y + 6, 3, 11, col, 0.45);
          box(c, x + s - 2, y + 2, 5, 8, P.E); box(c, x + s - 1, y + 3, 3, 6, col); box(c, x + s, y + 4, 1, 3, P.C);
        }
      }
    },
    s3front: function (c) {                       // lamp post, flower beds, a stone path
      var i, x, y;
      lamp(c, 166, 196, 258);
      for (i = 0; i < 9; i++) box(c, 8 + i * 20, 266 + i % 2 * 3, 12, 3, P['3']);
      for (i = 0; i < 26; i++) {
        x = i < 13 ? i * 4 + 2 : 128 + (i - 13) * 4; y = 262 + i * 7 % 9;
        var s = Math.sin(G.time * 2 + i) > 0.4 ? 1 : 0;
        box(c, x, y - 4, 1, 5, P['5']); box(c, x - 1 + s, y - 6, 3, 3, [P.p, P.C, '#b59ae0'][i % 3]); box(c, x + s, y - 5, 1, 1, P.y);
      }
      for (i = 0; i < 10; i++) {
        x = Math.round(mod(i * 41 + Math.sin(G.time * 0.7 + i) * 14, 180)); y = 130 + Math.round(i * 29 % 110 + Math.sin(G.time + i * 2) * 7);
        if (Math.sin(G.time * 3 + i) > -0.3) box(c, x, y, 2, 2, P.Y);
      }
    },
    s4back: function (c) {                        // shelf and frames on the wall
      box(c, 24, 188, 132, 3, P['7']); box(c, 24, 188, 132, 1, P['9']);
      [[34, P.P], [52, P.G], [118, P.y]].forEach(function (f) { box(c, f[0], 172, 13, 16, P.E); box(c, f[0] + 2, 174, 9, 12, P.C); box(c, f[0] + 4, 178, 5, 5, f[1]); });
      for (var i = 0; i < 5; i++) box(c, 76 + i * 5, 176 + i % 2 * 2, 4, 12 - i % 2 * 2, [P.R, P.N, P['5'], P.p, P.u][i]);
    },
    s4front: function (c) {                       // floor boards, lamp, plant, dust in the screen light
      var i;
      for (i = 0; i < 6; i++) { box(c, 0, 290 + i * 6, 180, 1, P['0']); box(c, i * 37 % 160, 291 + i * 6, 1, 5, P['0']); }
      lamp(c, 7, 190, 258);
      box(c, 167, 240, 11, 18, P['8']); box(c, 166, 238, 13, 3, P['9']);
      for (i = 0; i < 9; i++) { var s = Math.round(Math.sin(G.time * 1.5 + i)); box(c, 170 + (i % 3 - 1) * 5 + s, 234 - i * 3, 5, 3, i % 2 ? P.L : P['5']); }
      for (i = 0; i < 14; i++) box(c, 40 + Math.round(mod(i * 23 + Math.sin(G.time * 0.6 + i) * 9, 100)), 160 + Math.round(mod(i * 17 + G.time * 5, 56)), 1, 1, P.M);
    },
    s5: function (c) {                            // two depths of messages drifting past the phone
      for (var i = 0; i < 10; i++) {
        var near = i % 2, x = (i % 4 < 2 ? 3 : 157) + i * 5 % 7, y = Math.round(mod(i * 67 - G.time * (near ? 18 : 9), 330)) - 10;
        var w = near ? 17 : 11, col = near ? (i % 4 === 1 ? P.p : P.H) : P['3'];
        box(c, x + 1, y, w - 2, near ? 11 : 7, col); box(c, x, y + 1, w, near ? 9 : 5, col); box(c, x + 2, y + (near ? 11 : 7), 3, 2, col);
        if (near) G.heart(c, x + 8, y + 2); else box(c, x + 3, y + 3, 5, 1, P.m);
      }
    }
  };
})();

// s6-s8 scenery and the built bridge.
(function () {
  var P = G.PAL;
  function box(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(x, y, w, h); }
  function lights(c, top, dip) {
    for (var x = 0; x < G.W; x++) {
      var y = top + Math.round(Math.abs(Math.sin(x / 45 * Math.PI)) * dip);
      box(c, x, y, 1, 1, P['7']);
      if (x % 15 === 7) { var on = Math.sin(G.time * 2 + x) > -0.2; if (on) G.glow(c, x, y + 3, 2, 8, P.A, 0.5); box(c, x - 1, y + 1, 3, 4, on ? P.Y : P.u); }
    }
  }
  G.depth.s6 = function (c, warm) {              // fairy lights, shelf, lamp, a table for the bouquet
    var i;
    lights(c, 24, 10);
    box(c, 124, 76, 48, 3, P['7']); box(c, 124, 76, 48, 1, P['9']);
    [[128, P.P, 12], [134, P.C, 15], [139, P.G, 11]].forEach(function (b) { box(c, b[0], 76 - b[2], 4, b[2], b[1]); });
    box(c, 156, 66, 10, 10, P['8']); for (i = 0; i < 5; i++) box(c, 154 + i * 3, 58 + (i % 2) * 3, 3, 9, i % 2 ? P.L : P['5']);
    G.glow(c, 158, 186, 8, 34, P.A, 0.35 + warm * 0.4);
    box(c, 157, 190, 3, 54, P.E); box(c, 151, 242, 15, 3, P.E); box(c, 149, 176, 19, 15, P.E); box(c, 151, 178, 15, 11, P.Y); box(c, 153, 180, 5, 6, P.C);
    box(c, 36, 236, 108, 8, P.E); box(c, 38, 237, 104, 3, P['9']); box(c, 38, 240, 104, 3, P['7']);
    box(c, 46, 244, 5, 26, P['7']); box(c, 129, 244, 5, 26, P['7']);
    box(c, 18, 222, 13, 14 + 8, P.H); box(c, 31, 226, 4, 8, P.H); box(c, 20, 224, 3, 14, P.p);                   // mug
    for (i = 0; i < 4; i++) box(c, 22 + Math.round(Math.sin(G.time * 2 + i)) * 2, 218 - Math.floor((G.time * 7 + i * 5) % 20), 2, 2, P.h);
    for (i = 0; i < 5; i++) box(c, 20 + i * 33, 262 + i % 2 * 5, 20, 2, P['7']);
  };
  G.depth.s7 = function (c, party) {             // birthday: lights, balloons, cake
    var i;
    lights(c, 24, 8);
    [[20, 92, P.P], [32, 122, P.y], [158, 84, P.G], [148, 118, '#b59ae0']].forEach(function (b, n) {
      var x = b[0] + Math.round(Math.sin(G.time * 1.2 + n * 2) * 2), y = b[1] + Math.round(Math.sin(G.time * 1.7 + n) * 3);
      for (var s = 10; s < 48; s += 2) box(c, x + Math.round(Math.sin(s / 7 + G.time) * 1.5), y + s, 1, 1, P.m);
      G.disc(c, x, y, 10, P.E); G.disc(c, x, y, 9, b[2]); box(c, x - 4, y - 5, 3, 3, P.N);
    });
    box(c, 72, 244, 36, 14, P.E); box(c, 73, 245, 34, 12, P.p); box(c, 73, 249, 34, 3, P.C);
    for (i = 0; i < 3; i++) { box(c, 80 + i * 10, 237, 2, 8, P.H); box(c, 80 + i * 10, 233 + (Math.sin(G.time * 9 + i) > 0 ? 0 : 1), 2, 3, P.Y); G.glow(c, 80 + i * 10, 234, 2, 7, P.y, 0.5); }
    if (party) for (i = 0; i < 26; i++) box(c, (i * 37 + Math.round(Math.sin(G.time + i) * 6) + 180) % 180, Math.floor((i * 53 + G.time * 26) % 250), 2, 3, [P.P, P.Y, P.G, P.H][i % 4]);
  };
  G.depth.s8 = function (c) {                    // her shelf and palm, his hills and plant, a thread between
    var i, x;
    box(c, 6, 150, 42, 2, P.m);
    for (i = 0; i < 4; i++) { x = 9 + i * 10; box(c, x + 2, 138, 2, 5, P.H); box(c, x, 143, 6, 7, P.H); box(c, x + 1, 146, 4, 4, [P.G, P.P, P.M, P.y][i]); }
    for (x = 90; x < 180; x++) { var h = Math.round(10 + Math.sin(x / 13) * 6); box(c, x, 186 - h, 1, h + 12, '#6fa0a8'); h = Math.round(6 + Math.sin(x / 8 + 2) * 4); box(c, x, 198 - h, 1, h, P['5']); }
    for (i = 0; i < 40; i++) { x = 6 + Math.round(Math.sin(i / 8) * 2); box(c, x, 182 + i * 2, 2, 2, P['0']); }
    for (i = 0; i < 5; i++) for (var j = 0; j < 11; j++) box(c, 6 + Math.round((i - 2) * j * 0.8 + Math.sin(G.time + i)), 182 + Math.round(j * j * (i % 2 ? 0.12 : 0.06)) - (2 - Math.abs(i - 2)) * j / 2 | 0, 3, 2, P['4']);
    for (x = 63; x < 116; x += 4) box(c, x, 58 + Math.round(Math.sin((x - 62) / 54 * Math.PI) * 9), 2, 1, (x / 4 + (G.time * 6 | 0)) % 4 ? P.m : P.p);
  };
  G.depth.bridge = function (c, sent) {          // an arched bridge, built from both banks
    for (var n = 0; n < sent; n++) {
      var seg = n % 2 ? 7 - (n >> 1) : n >> 1;
      for (var px = 50 + seg * 10; px < 60 + seg * 10; px++) {
        var y = 257 - Math.round(Math.sin((px - 50) / 80 * Math.PI) * 14);
        box(c, px, y - 1, 1, 10, P.E); box(c, px, y, 1, 2, P['9']); box(c, px, y + 2, 1, 5, px % 5 ? P['8'] : P['6']);
        box(c, px, y - 11 + Math.round(Math.abs(Math.sin(px / 10 * Math.PI)) * 3), 1, 1, P.C);
        if (px % 10 === 5) { box(c, px, y - 11, 2, 11, P['7']); G.glow(c, px, y - 13, 2, 8, P.A, 0.5); box(c, px - 1, y - 15, 4, 4, P.Y); }
      }
    }
  };
})();
