// Hold, tap, swipe up. Pointer events, canvas coordinates.
(function () {
  var TAP_TIME = 450, TAP_MOVE = 8, SWIPE = 24;
  var active = null, tap = null, swipe = false, touched = false;

  G.input = {
    attach: function (canvas) {
      function pos(e) {
        var r = canvas.getBoundingClientRect();
        return { x: (e.clientX - r.left) * G.W / r.width, y: (e.clientY - r.top) * G.H / r.height };
      }
      window.addEventListener('pointerdown', function (e) {
        e.preventDefault();
        if (active) return;                       // first finger only
        var p = pos(e), icon = G.hitIcon(p.x, p.y);
        touched = true;
        active = { id: e.pointerId, x: p.x, y: p.y, at: e.timeStamp, icon: icon, swiped: false, moved: false };
        if (icon) G.pressIcon(icon);
      }, { passive: false });
      window.addEventListener('pointermove', function (e) {
        if (!active || e.pointerId !== active.id || active.icon) return;
        var p = pos(e), dx = p.x - active.x, dy = p.y - active.y;
        if (Math.abs(dx) > TAP_MOVE || Math.abs(dy) > TAP_MOVE) active.moved = true;
        if (!active.swiped && -dy > SWIPE && -dy > Math.abs(dx)) { active.swiped = true; swipe = true; }
      });
      function release(e) {
        if (!active || e.pointerId !== active.id) return;
        if (e.type === 'pointerup' && !active.icon && !active.moved && e.timeStamp - active.at < TAP_TIME)
          tap = { x: active.x, y: active.y };
        active = null;
      }
      window.addEventListener('pointerup', release);
      window.addEventListener('pointercancel', release);
      function drop() { active = null; }
      window.addEventListener('blur', drop);
      document.addEventListener('visibilitychange', drop);
      // Stop iOS from scrolling, zooming or opening a menu on long press.
      var stop = function (e) { e.preventDefault(); };
      document.addEventListener('touchstart', stop, { passive: false });
      document.addEventListener('touchmove', stop, { passive: false });
      document.addEventListener('contextmenu', stop);
      document.addEventListener('gesturestart', stop);
    },
    // One frame of input; tap and swipe are reported once.
    read: function () {
      var out = {
        hold: !!(active && !active.icon && !active.swiped),
        tap: tap, swipeUp: swipe, touched: touched || !!active
      };
      tap = null; swipe = false; touched = false;
      return out;
    }
  };
})();
