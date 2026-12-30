// s2: the quiet place. A note on the board, then Ion by the swings.
(function () {
  var P = G.PAL, START = 24, BOARD = 148, STOP = 354, SWINGS = 400, SPEED = 24;
  var x, mode, t, wait, moving;
  function box(ctx, px, py, w, h, c) { ctx.fillStyle = c; ctx.fillRect(px, py, w, h); }
  function bubble(ctx, cx, y) {
    var s = G.STORY.hi, w = G.textWidth(s) + 10, l = cx - (w >> 1);
    box(ctx, l, y - 1, w, 15, P.E); box(ctx, l - 1, y, w + 2, 13, P.E);
    box(ctx, l, y, w, 13, P.H); box(ctx, cx - 2, y + 13, 5, 2, P.H); box(ctx, cx - 1, y + 15, 3, 1, P.H);
    G.drawText(ctx, s, l + 5, y + 3, P.E);
  }
  function paper(ctx, k) {                       // the note, held up close
    var y = 84 + Math.round((1 - k) * (1 - k) * 40);
    G.glow(ctx, 90, y + 46, 40, 76, P.A, 0.45);
    box(ctx, 53, y + 3, 78, 90, P['0']); box(ctx, 50, y, 78, 90, P.C); box(ctx, 50, y + 84, 78, 6, P.c);
    box(ctx, 85, y - 3, 8, 8, P.R); box(ctx, 86, y - 2, 3, 3, P.r);
    for (var i = 0; i < 4; i++)                  // scribbles, not readable words
      for (var j = 0; j < 60 - (i === 3 ? 26 : 0); j += 2) box(ctx, 59 + j, y + 18 + i * 12 + ((j * 7 + i) % 5 > 2 ? 1 : 0), (j * 3 + i) % 11 ? 2 : 0, 1, P.B);
    G.heart(ctx, 111, y + 70);
  }
  G.scenes.push({
    id: 's2', done: false, keep: 'note', land: [174, 216],
    enter: function () { x = START; mode = 'toNote'; t = 0; wait = 0; moving = false; G.captions.limit(2); },
    update: function (dt, input) {
      t += dt; moving = false;
      if (mode === 'toNote' || mode === 'toHer') {
        var goal = mode === 'toNote' ? BOARD : STOP;
        if (input.hold) { x = Math.min(goal, x + SPEED * dt); moving = x < goal; }
        if (x >= goal) {
          if (mode === 'toNote') { mode = 'atNote'; G.hint(G.STORY.noteHint); }
          else { mode = 'hi'; G.cue(3); }
          t = 0; wait = 0;
        }
      } else if (mode === 'atNote') {
        if (input.hold) wait += dt;              // holding alone also opens it
        if (input.tap || wait > 2) { mode = 'reading'; t = 0; G.hint(''); }
      } else if (mode === 'reading') {
        if (t > 4 || (input.tap && t > 0.8)) mode = 'toHer';
      } else if (mode === 'hi' && t > 4.5) this.done = true;
    },
    auto: function () { return { hold: true, tap: null, swipeUp: false }; },
    draw: function (ctx) {
      var cam = Math.floor(Math.max(0, Math.min(x - 60, SWINGS - 100))), ax = Math.floor(x) - cam;
      G.backdrop(ctx, cam);
      G.drawCabin(ctx, 92 - cam, 256);
      G.drawTree(ctx, 270 - cam, 256);
      G.drawBoard(ctx, BOARD + 26 - cam, 256);
      G.drawSwings(ctx, SWINGS - cam, 256, { riders: ['ion'], sway: [Math.round(Math.sin(G.time * 1.4) * 3), 0] });
      G.shadow(ctx, ax, 256, 14);
      G.drawCharacter(ctx, 'akii', moving ? 'walk' : 'idle', ax, 256, { look: 1, blush: mode === 'hi' && t > 1.8 });
      G.foreground(ctx, cam);
      if (mode === 'atNote') {                   // bouncing arrow over the board
        var ay = 204 + Math.round(Math.sin(G.time * 5) * 2), bx = BOARD + 26 - cam;
        for (var i = 0; i < 4; i++) box(ctx, bx - 3 + i, ay + i, 7 - i * 2, 1, P.Y);
      }
      if (mode === 'reading') paper(ctx, Math.min(1, t * 2));
      if (mode === 'hi') {
        if (t > 0.6) bubble(ctx, ax, 204);
        if (t > 1.8) bubble(ctx, SWINGS - 13 - cam, 199);
        if (t > 3) G.heart(ctx, (ax + SWINGS - 13 - cam) >> 1, 190 - Math.round((t - 3) * 8));
      }
    }
  });
})();
