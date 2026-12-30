// s7: the gift. IONIC, three little things in it, and her heart button.
(function () {
  var P = G.PAL, step, t, cool, held;
  function box(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(x, y, w, h); }
  function sprite(ctx, rows, x, y, col) {
    for (var j = 0; j < rows.length; j++) for (var i = 0; i < rows[j].length; i++)
      if (rows[j][i] !== '.') box(ctx, x + i * 2, y + j * 2, 2, 2, rows[j][i] === '#' ? col : P.E);
  }
  var BUNNY = ['.##...##.', '.##...##.', '.##...##.', '.#######.', '#########', '##o###o##', '#########', '.###o###.', '..#####..'];
  var ICONS = [
    ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'],     // health
    ['#######', '##.#.##', '#..#..#', '##.#.##', '#..#..#', '#######'],     // study
    ['.......', '.#####.', '##.#.##', '#...#.#', '##.#.##', '##...##']      // games
  ];
  function say(ctx, s, cx, y) {
    var w = G.textWidth(s) + 10, x = Math.max(3, Math.min(177 - w, cx - (w >> 1)));
    box(ctx, x - 1, y - 1, w + 2, 15, P.E); box(ctx, x, y, w, 13, P.H); box(ctx, cx - 1, y + 14, 3, 3, P.H);
    G.drawText(ctx, s, x + 5, y + 3, P.E);
  }
  G.scenes.push({
    id: 's7', done: false, keep: 'heart', land: [118, 186],
    enter: function () { step = 0; t = 0; cool = 0; held = 0; this.w = 0; G.captions.limit(1); G.hint(G.STORY.openHint); },
    update: function (dt, input) {                     // 0 box, 1-3 icons, 4 heart, 5 love
      t += dt; cool -= dt; held = input.hold ? held + dt : 0;
      if ((input.tap || input.swipeUp || held > 1.8) && cool <= 0 && step < 5) {
        step++; cool = 0.8; held = 0; t = 0;
        G.hint(step === 4 ? G.STORY.heartHint : '');
        G.cue(step === 5 ? 3 : 2);
      }
      if (step === 5 && t > 6) this.done = true;
    },
    auto: function (dt) {
      this.w = (this.w || 0) + dt; var go = this.w > 3; if (go) this.w = 0;
      return { hold: false, tap: go ? { x: 90, y: 200 } : null, swipeUp: false };
    },
    draw: function (ctx) {
      var i, x, y;
      box(ctx, 0, 0, G.W, G.H, P['1']);
      for (i = 0; i < 40; i++) box(ctx, i * 67 % 180, i * 41 % 250, 1, 1, Math.sin(G.time * 2 + i) > 0 ? P.C : P['3']);
      G.glow(ctx, 90, 130, 2, 110, P.P, step ? 0.55 : 0.25);
      box(ctx, 0, 256, G.W, 64, P['6']); box(ctx, 0, 256, G.W, 3, P['8']);
      G.depth.s7(ctx, step === 5);
      if (!step) {                                     // gift box
        y = 186 + Math.round(Math.abs(Math.sin(G.time * 3)) * -4);
        box(ctx, 56, y + 14, 68, 56, P.P); box(ctx, 50, y, 80, 16, P.p); box(ctx, 84, y, 12, 70, P.C);
        G.disc(ctx, 80, y - 6, 7, P.C); G.disc(ctx, 100, y - 6, 7, P.C); G.disc(ctx, 90, y - 3, 4, P.y);
        G.shadow(ctx, 90, 256, 72);
      } else {
        box(ctx, 44, 40, 92, 172, P.D); box(ctx, 46, 38, 88, 176, P.P); box(ctx, 51, 48, 78, 152, P.C);
        box(ctx, 78, 42, 24, 3, P.D); box(ctx, 80, 205, 20, 3, P.p);
        sprite(ctx, BUNNY, 81, 56, P.P);
        G.drawText(ctx, 'IONIC', 90 - (G.textWidth('IONIC') >> 1), 80, P.D);
        for (i = 0; i < 3; i++) {
          var on = step > i + 1; x = 55 + i * 25; y = 104 - (on ? Math.round(Math.abs(Math.sin(G.time * 4 + i)) * 2) : 0);
          box(ctx, x, y, 20, 20, on ? P.P : step === i + 1 && G.time % 0.8 < 0.4 ? P.p : P.c);
          sprite(ctx, ICONS[i], x + 3, y + 4, on ? P.N : P.H);
        }
        if (step >= 4) {
          var big = step === 4 && G.time % 0.8 < 0.4 ? 2 : 0;
          G.disc(ctx, 90, 164, 17 + big, step === 5 ? P.R : P.P);
          sprite(ctx, ICONS[0], 83, 158, P.N);
        }
        G.drawCharacter(ctx, 'akii', 'idle', 36, 256, { look: 1, blush: step === 5 });
        G.drawCharacter(ctx, 'ion', 'idle', 144, 256, { look: -1, blush: step >= 4 });
        if (step === 5) {
          if (t > 0.6) say(ctx, G.STORY.s7love, 45, 206);
          if (t > 2.2) say(ctx, G.STORY.s7loveBack, 132, 227);
          for (i = 0; i < 9; i++) G.heart(ctx, 14 + i * 19, 250 - Math.floor((t * 40 + i * 53) % 230));
        }
      }
    }
  });
})();
