// Night forest used by the Phase 1 screens: sky, two pine layers, moon, fireflies.
// Colours are temporary; the master palette arrives with js/sprites.js in phase 2.
(function () {
  var TILE = 360;
  function canvas(w, h) {
    var c = document.createElement('canvas');
    c.width = w; c.height = h;
    return c;
  }
  var seed = 7;
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }

  function disc(ctx, cx, cy, r, color) {
    ctx.fillStyle = color;
    for (var y = -r; y <= r; y++) {
      var w = Math.floor(Math.sqrt(r * r - y * y) + 0.5);
      ctx.fillRect(cx - w, cy + y, w * 2 + 1, 1);
    }
  }
  // Dithered ring of light: density falls off with distance.
  function glow(ctx, cx, cy, r0, r1, color, strength) {
    ctx.fillStyle = color;
    for (var y = -r1; y <= r1; y++) for (var x = -r1; x <= r1; x++) {
      var d = Math.sqrt(x * x + y * y);
      if (d < r0 || d > r1) continue;
      var k = (1 - (d - r0) / (r1 - r0)) * strength;
      if (G.bayer(cx + x, cy + y) < k) ctx.fillRect(cx + x, cy + y, 1, 1);
    }
  }
  G.disc = disc; G.glow = glow;

  var BANDS = ['#0f1026', '#171a3a', '#222552', '#343169', '#544079', '#84507f', '#b4687c'];
  function sky() {
    var c = canvas(G.W, G.H), x = c.getContext('2d');
    var stops = [0, 46, 92, 138, 176, 208, 232];
    for (var y = 0; y < G.H; y++) {
      var i = 0;
      while (i < stops.length - 1 && y >= stops[i + 1]) i++;
      x.fillStyle = BANDS[i]; x.fillRect(0, y, G.W, 1);
      if (i < stops.length - 1) {
        var t = (y - stops[i]) / (stops[i + 1] - stops[i]);
        x.fillStyle = BANDS[i + 1];
        for (var px = 0; px < G.W; px++) if (G.bayer(px, y) < t) x.fillRect(px, y, 1, 1);
      }
    }
    glow(x, 40, 62, 13, 30, '#4a4a86', 0.75);
    disc(x, 40, 62, 12, '#f3e6b8');
    disc(x, 38, 60, 9, '#fff6d8');
    disc(x, 44, 59, 2, '#e3cfa6'); disc(x, 36, 67, 2, '#e3cfa6'); disc(x, 46, 68, 1, '#e3cfa6');
    return c;
  }

  function pine(ctx, cx, base, h, dark, lit) {
    for (var y = 0; y < h; y++) {
      var w = Math.floor((y % 9) * 0.7 + y * 0.22) + 1;
      ctx.fillStyle = dark; ctx.fillRect(cx - w, base - h + y, w * 2 + 1, 1);
      ctx.fillStyle = lit; ctx.fillRect(cx - w, base - h + y, y % 9 > 6 ? 3 : 1, 1); // moonlit edge
    }
  }
  function forest(base, minH, maxH, gap, dark, lit) {
    var c = canvas(TILE, G.H), x = c.getContext('2d');
    for (var px = 0; px < TILE; px += gap) {
      var h = Math.floor(minH + rnd() * (maxH - minH));
      var cx = px + Math.floor(rnd() * 6);
      for (var k = -TILE; k <= TILE; k += TILE) pine(x, cx + k, base, h, dark, lit);
    }
    x.fillStyle = dark; x.fillRect(0, base, TILE, G.H - base);
    return c;
  }

  // Ground strip from y 256 down: moss, path, then earth with stones and roots.
  function ground() {
    var c = canvas(TILE, G.H - 256), x = c.getContext('2d'), i, px, py;
    function band(y0, h, color) { x.fillStyle = color; x.fillRect(0, y0, TILE, h); }
    function blend(y0, h, color) {          // dithered hand-over into the next band
      x.fillStyle = color;
      for (py = 0; py < h; py++) for (px = 0; px < TILE; px++)
        if (G.bayer(px, py) < (py + 1) / (h + 1)) x.fillRect(px, y0 + py, 1, 1);
    }
    function wrapRect(rx, ry, w, h) { x.fillRect(rx, ry, w, h); x.fillRect(rx - TILE, ry, w, h); }
    band(0, 3, '#3d7363'); band(3, 5, '#2a5150'); blend(5, 3, '#4d3c5c');
    band(8, 10, '#4d3c5c'); blend(14, 4, '#2c2a4c');
    band(18, 14, '#2c2a4c'); blend(24, 8, '#1d2244');
    band(32, 14, '#1d2244'); blend(38, 8, '#14172f');
    band(46, G.H - 302, '#14172f');
    for (i = 0; i < 34; i++) {              // buried stones, lit from above
      var sx = Math.floor(rnd() * TILE), sy = 20 + Math.floor(rnd() * 38), w = 3 + Math.floor(rnd() * 5);
      x.fillStyle = sy < 34 ? '#45406a' : '#2b2e55'; wrapRect(sx + 1, sy, w - 2, 1); wrapRect(sx, sy + 1, w, 2);
      x.fillStyle = sy < 34 ? '#6a5d8c' : '#3d416c'; wrapRect(sx + 1, sy, Math.max(1, w - 3), 1);
    }
    for (i = 0; i < 16; i++) {              // roots
      var rx = Math.floor(rnd() * TILE), ry = 8;
      x.fillStyle = '#6b4a60';
      for (var k = 0; k < 6 + rnd() * 12; k++) { wrapRect(rx, ry + k, 1, 1); if (rnd() < 0.4) rx += rnd() < 0.5 ? -1 : 1; }
    }
    return c;
  }

  var layers = null, stars = [], flies = [], tufts = [], leaves = [];
  function build() {
    layers = {
      sky: sky(),
      far: forest(236, 26, 52, 11, '#2b2a5a', '#46447c'),
      near: forest(252, 34, 74, 23, '#191f3f', '#2f4a63'),
      ground: ground()
    };
    for (var i = 0; i < 46; i++) stars.push({ x: Math.floor(rnd() * G.W), y: Math.floor(rnd() * 150), p: rnd() * 6 });
    for (i = 0; i < 12; i++) flies.push({ x: rnd() * G.W, y: 196 + rnd() * 66, p: rnd() * 6, s: 0.4 + rnd() * 0.6 });
    for (i = 0; i < 70; i++) tufts.push({ x: Math.floor(rnd() * TILE), y: Math.floor(rnd() * 56), p: rnd() * 6 });
    for (i = 0; i < 6; i++) leaves.push({ x: rnd() * G.W, y: rnd() * 260, p: rnd() * 6 });
  }

  function scroll(ctx, layer, offset) {
    var x = -(((Math.floor(offset) % TILE) + TILE) % TILE);
    ctx.drawImage(layer, x, 0); ctx.drawImage(layer, x + TILE, 0);
  }

  // cam = world x of the left edge; ground starts at y 256.
  G.backdrop = function (ctx, cam) {
    if (!layers) build();
    var t = G.time, i;
    ctx.drawImage(layers.sky, 0, 0);
    for (i = 0; i < stars.length; i++) {
      var s = stars[i], tw = Math.sin(t * 1.6 + s.p * 3);
      if (Math.abs(s.x - 40) < 22 && Math.abs(s.y - 62) < 22) continue;
      ctx.fillStyle = tw > 0.3 ? '#fff6d8' : '#7d7cb4';
      ctx.fillRect(s.x, s.y, 1, 1);
      if (i % 9 === 0 && tw > 0.8) { ctx.fillRect(s.x - 1, s.y, 3, 1); ctx.fillRect(s.x, s.y - 1, 1, 3); }
    }
    scroll(ctx, layers.far, cam * 0.2);
    scroll(ctx, layers.near, cam * 0.5);

    var gx = -(((Math.floor(cam) % TILE) + TILE) % TILE);
    ctx.drawImage(layers.ground, gx, 256); ctx.drawImage(layers.ground, gx + TILE, 256);
    for (i = 0; i < tufts.length; i++) {
      var f = tufts[i], fx = (((f.x - Math.floor(cam)) % TILE) + TILE) % TILE;
      if (fx >= G.W) continue;
      var sway = Math.sin(t * 2 + f.p) > 0.4 ? 1 : 0;
      if (f.y < 14) {               // swaying grass on the lip
        ctx.fillStyle = '#62a07a';
        ctx.fillRect(fx, 254, 1, 2); ctx.fillRect(fx + sway, 252, 1, 2); ctx.fillRect(fx + 2, 255, 1, 1);
      } else if (f.y < 24) {        // pebbles on the path
        ctx.fillStyle = '#7a6288'; ctx.fillRect(fx, 265 + (f.y - 14), 2, 1);
      } else if (f.y < 34) {        // small flowers: pink, cream, white, lilac
        ctx.fillStyle = '#62a07a'; ctx.fillRect(fx, 254, 1, 2);
        ctx.fillStyle = ['#f7a8b8', '#f3e6b8', '#eef0f4', '#b59ae0'][i % 4];
        ctx.fillRect(fx - 1 + sway, 253, 3, 1); ctx.fillRect(fx + sway, 252, 1, 3);
        ctx.fillStyle = '#e8a860'; ctx.fillRect(fx + sway, 253, 1, 1);
      }
    }
  };

  // Drawn after characters so they pass in front.
  G.foreground = function (ctx, cam) {
    var t = G.time, i;
    for (i = 0; i < leaves.length; i++) {
      var l = leaves[i];
      var ly = Math.floor((l.y + t * 11) % 262);
      var lx = Math.floor(((l.x + Math.sin(t * 1.3 + l.p) * 9 - cam * 0.8) % G.W + G.W) % G.W);
      ctx.fillStyle = i % 2 ? '#d98a7a' : '#c9a15f';
      ctx.fillRect(lx, ly, 2, 1); ctx.fillRect(lx + (Math.sin(t * 5 + l.p) > 0 ? 1 : 0), ly + 1, 1, 1);
    }
    for (i = 0; i < flies.length; i++) {
      var f = flies[i];
      var x = Math.floor(((f.x + Math.sin(t * f.s + f.p) * 14 - cam * 0.6) % G.W + G.W) % G.W);
      var y = Math.floor(f.y + Math.sin(t * f.s * 1.7 + f.p * 2) * 7);
      var on = Math.sin(t * 2.2 + f.p * 4);
      if (on < -0.3) continue;
      if (on > 0.5) glow(ctx, x, y, 1, 3, '#b8c96a', 0.4);
      ctx.fillStyle = '#f6ff9e'; ctx.fillRect(x, y, 1, 1);
    }
  };
})();
