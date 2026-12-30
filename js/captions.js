// Story captions: one line at a time in a box at the bottom, plus short hints.
// Autoplay on: a line stays 1.5 s + 0.35 s a word. Tap the box for the next one.
(function () {
  var lines = [], i = 0, t = 0, free = 0, hint = '', off = false, BOTTOM = 317;

  function wait() { return 1.5 + 0.35 * (lines[i] || '').split(' ').length; }
  function shown() { return hint || (off ? '' : lines[i] || ''); }
  function rows(s) {                       // even rows, no single word left alone
    var n = G.wrap(s, 158).length, w = 158;
    while (w > 60 && G.wrap(s, w - 3).length === n) w -= 3;
    return G.wrap(s, w);
  }

  G.hint = function (s) { hint = s || ''; };
  G.cue = function (n) { free = Math.max(free, Math.min(n, lines.length)); };   // let lines up to n play

  G.captions = {
    load: function (id) {
      lines = (G.STORY.script[id] || []).slice(); i = 0; t = 0; free = lines.length; hint = ''; off = false;
    },
    limit: function (n) { free = Math.min(n, lines.length); },
    update: function (dt) {
      if (hint || off || !lines.length) return;           // a hint pauses the story
      t += dt;
      if (G.autoplay && t >= wait() && i + 1 < free) { i++; t = 0; }
    },
    tap: function () {
      if (hint || off || !lines.length || t < 0.35) return;
      if (i + 1 < free) { i++; t = 0; }
      else if (i === lines.length - 1) t = Math.max(t, wait());
    },
    // true once the last line has had its time (or was tapped)
    read: function () { return off || !lines.length || (i === lines.length - 1 && t >= wait()); },
    off: function () { off = true; },
    hit: function (x, y) { var s = shown(); return !!s && !hint && y >= BOTTOM - rows(s).length * 11 - 8; },
    info: function () { return { line: i, total: lines.length, text: shown(), off: off }; },
    draw: function (ctx) {
      var s = shown();
      if (!s) return;
      var r = rows(s), h = r.length * 11 + 8, y = BOTTOM - h, P = G.PAL, n;
      function box(x, by, w, bh, c) { ctx.fillStyle = c; ctx.fillRect(x, by, w, bh); }
      box(5, y - 1, 170, h + 2, P.E); box(4, y, 172, h, P.E);
      box(5, y, 170, h, hint ? P.y : P.P); box(6, y + 1, 168, h - 2, '#14142c');
      box(5, y, 1, 1, P.E); box(174, y, 1, 1, P.E); box(5, y + h - 1, 1, 1, P.E); box(174, y + h - 1, 1, 1, P.E);
      for (n = 0; n < r.length; n++)
        G.drawText(ctx, r[n], Math.round((G.W - G.textWidth(r[n])) / 2), y + 5 + n * 11, hint ? P.Y : P.C);
      var more = !hint && (i + 1 < free || (i === lines.length - 1 && t < wait()));
      if (more) {                                          // "tap me" arrow, on the frame
        var b = G.time % 0.9 < 0.45 ? 0 : 1;
        box(164, y + h - 2 + b, 7, 1, P.C); box(165, y + h - 1 + b, 5, 1, P.C); box(166, y + h + b, 3, 1, P.C); box(167, y + h + 1 + b, 1, 1, P.C);
      }
    }
  };
})();
