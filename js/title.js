// Start screen: hanging sign, lantern-lit, one line to tap.
(function () {
  var t = 0;
  function bob2(time) { return Math.round(Math.sin(time * 2)); }
  G.title = {
    update: function (dt) { t += dt; },
    draw: function (ctx) {
      var cam = t * 4;
      G.backdrop(ctx, cam);

      var sway = Math.round(Math.sin(t * 1.1));
      var x = 40 + sway, y = 122, w = 100, h = 32;
      ctx.fillStyle = '#8b7a9e';                       // ropes
      for (var i = 0; i < 22; i++) {
        var rx = Math.round(sway * i / 22);
        ctx.fillRect(52 + rx, 100 + i, 1, 1); ctx.fillRect(127 + rx, 100 + i, 1, 1);
      }
      ctx.fillStyle = '#4a3050'; ctx.fillRect(44, 98, 92, 3);           // beam
      ctx.fillStyle = '#7a4f66'; ctx.fillRect(44, 98, 92, 1);
      ctx.fillStyle = '#2a1830'; ctx.fillRect(x + 1, y - 1, w - 2, h + 2); ctx.fillRect(x - 1, y + 1, w + 2, h - 2);
      ctx.fillStyle = '#8a5560'; ctx.fillRect(x, y + 1, w, h - 2);
      ctx.fillStyle = '#b87a6a'; ctx.fillRect(x + 1, y + 1, w - 2, 2);
      ctx.fillStyle = '#643a54'; ctx.fillRect(x + 1, y + h - 4, w - 2, 3);
      ctx.fillStyle = '#74475a';
      ctx.fillRect(x + 6, y + 8, 14, 1); ctx.fillRect(x + 72, y + 24, 18, 1); ctx.fillRect(x + 4, y + 22, 8, 1);
      ctx.fillStyle = '#f3e6b8';
      ctx.fillRect(x + 4, y + 4, 2, 2); ctx.fillRect(x + w - 6, y + 4, 2, 2);

      var s = G.STORY.title, tx = x + Math.round((w - G.textWidth(s)) / 2);
      G.drawText(ctx, s, tx, y + 13, '#2a1830');
      G.drawText(ctx, s, tx, y + 12, '#fff6d8');

      // butterfly (his) and strawberry (hers) resting on the sign
      var open = Math.sin(t * 7) > -0.2, bx = x + 2, by = y - 6 + bob2(t);
      ctx.fillStyle = '#eef0f4';
      if (open) { ctx.fillRect(bx - 4, by - 3, 4, 3); ctx.fillRect(bx + 1, by - 3, 4, 3); ctx.fillRect(bx - 3, by, 3, 2); ctx.fillRect(bx + 1, by, 3, 2); }
      else { ctx.fillRect(bx - 2, by - 4, 2, 3); ctx.fillRect(bx + 1, by - 4, 2, 3); ctx.fillRect(bx - 1, by - 1, 1, 2); ctx.fillRect(bx + 1, by - 1, 1, 2); }
      ctx.fillStyle = '#17171c'; ctx.fillRect(bx, by - 2, 1, 5);
      if (open) { ctx.fillRect(bx - 4, by - 3, 1, 1); ctx.fillRect(bx + 4, by - 3, 1, 1); ctx.fillRect(bx - 2, by - 2, 1, 1); ctx.fillRect(bx + 2, by - 2, 1, 1); }
      var sx = x + w - 8, sy = y - 7;
      ctx.fillStyle = '#c92a2a'; ctx.fillRect(sx - 3, sy, 7, 3); ctx.fillRect(sx - 2, sy + 3, 5, 2); ctx.fillRect(sx - 1, sy + 5, 3, 1);
      ctx.fillStyle = '#e85a4f'; ctx.fillRect(sx - 2, sy, 2, 2);
      ctx.fillStyle = '#f3e6b8'; ctx.fillRect(sx - 1, sy + 2, 1, 1); ctx.fillRect(sx + 2, sy + 1, 1, 1); ctx.fillRect(sx + 1, sy + 4, 1, 1);
      ctx.fillStyle = '#3f8f45'; ctx.fillRect(sx - 2, sy - 1, 5, 1); ctx.fillRect(sx, sy - 3, 1, 2);

      var bob = (t % 1.6) < 0.8 ? 0 : 1;
      // coming back: one line that takes turns, and her keepsakes so far
      var at = G.resumeAt(), line = G.STORY.start;
      if (at) line = t % 6 < 3.6 ? G.STORY.resume : G.STORY.restart;
      G.drawCaption(ctx, line, 206 + bob, '#fff6d8');
      G.foreground(ctx, cam);
      if (at) G.drawStrip(ctx, G.keptBefore(at));
    }
  };
})();
