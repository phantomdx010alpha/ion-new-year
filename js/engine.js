// Loop, scenes, fades, autoplay, caption, the two icons and tap sparkles.
(function () {
  var W = 180, H = 320, STEP = 1 / 60, IDLE = 3, FADE = 0.55, CARD = 2.8, IRIS = 0.8, OUTRO = 2.1, BEAT = 0.9;
  G.W = W; G.H = H;
  G.scenes = [];          // order of registration is play order
  G.title = null;         // the start screen (not a scene: it always waits for a tap)
  G.autoplay = true;
  G.muted = false;
  G.time = 0;

  var mode = 'title';     // 'title' | 'scene'
  var phase = 'play';     // in a scene: 'card' | 'play' | 'outro'
  var index = 0, idle = 0, fade = null, pt = 0, sparks = [], driving = false, rest = 0, resume = null;

  G.sfx = function () {};     // phase 7
  G.music = function () {};   // phase 7

  function empty() { return { hold: false, tap: null, swipeUp: false }; }

  // Icon hit boxes are bigger than the art so thumbs can find them.
  var ICONS = { auto: { x: 128, y: 2, w: 24, h: 24 }, mute: { x: 154, y: 2, w: 24, h: 24 } };
  G.hitIcon = function (x, y) {
    for (var k in ICONS) {
      var r = ICONS[k];
      if (x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h) return k;
    }
    return null;
  };
  G.pressIcon = function (k) {
    if (k === 'auto') { G.autoplay = !G.autoplay; idle = 0; }
    if (k === 'mute') G.muted = !G.muted;
  };

  // The chapter she is in is remembered, so a reload can carry on from it.
  // Private browsing can refuse storage; then the game simply starts over.
  var KEY = 'akii-and-ion:chapter';
  function save(i) {
    resume = i;
    try { window.localStorage.setItem(KEY, G.scenes[i].id); } catch (e) {}
  }
  G.resumeAt = function () {               // 0 = nothing to continue
    if (resume !== null) return resume;
    resume = 0;
    try {
      var id = window.localStorage.getItem(KEY);
      for (var i = 0; i < G.scenes.length; i++) if (G.scenes[i].id === id) resume = i;
    } catch (e) {}
    return resume;
  };

  // Each chapter starts on its card, then opens from the last keepsake.
  function enter(i, noCard) {
    mode = 'scene'; index = i; idle = 0; sparks = []; pt = 0; rest = 0;
    if (!noCard) save(i);
    var s = G.scenes[i];
    s.done = false;
    G.captions.load(s.id);
    G.sfx('chime');
    s.enter();
    phase = noCard ? 'play' : 'card';
    if (noCard) pt = IRIS;
    else G.traveller.fly([139, 104], 1.4, i >= 2, i ? null : [46, 116]);
  }
  function fadeTo(i) { fade = { t: 0, to: i, switched: false }; }
  function kept(upTo) {                   // keepsakes collected before a scene
    var n = 0;
    for (var i = 0; i < (upTo === undefined ? index : upTo); i++) if (G.scenes[i].keep) n++;
    return n;
  }
  G.keptBefore = kept;
  function open() {
    var s = G.scenes[index];
    phase = 'play'; pt = 0; idle = 0;
    var land = s.land || [90, 60];
    G.traveller.fly([land[0], land[1]], 1.5, index >= 2);
  }

  function burst(x, y) {
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      sparks.push({ x: x, y: y, vx: Math.cos(a) * 34, vy: Math.sin(a) * 34 - 8, t: 0 });
    }
    G.sfx('tap');
  }

  G.step = function (input, dt) {
    G.time += dt;
    for (var i = sparks.length - 1; i >= 0; i--) {
      var p = sparks[i];
      p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 60 * dt;
      if (p.t > 0.45) sparks.splice(i, 1);
    }

    if (fade) {
      fade.t += dt;
      if (!fade.switched && fade.t >= FADE) { fade.switched = true; enter(fade.to); }
      if (fade.t >= FADE * 2) fade = null;
    }

    if (input.tap) burst(input.tap.x, input.tap.y);
    G.traveller.update(dt);

    if (mode === 'title') {
      G.title.update(dt);
      if (!fade && input.tap) fadeTo(G.resumeAt());
      else if (!fade && input.swipeUp && G.resumeAt()) fadeTo(0);      // start over
      return;
    }

    var scene = G.scenes[index];
    var touched = input.hold || input.tap || input.swipeUp || input.touched;
    idle = touched ? 0 : idle + dt;
    driving = phase === 'play' && G.autoplay && idle >= IDLE && !scene.done;
    pt += dt;

    if (phase === 'card') {
      if (!fade && (pt >= CARD || (input.tap && pt > 0.6))) open();
      return;
    }
    if (phase === 'outro') {
      scene.update(dt, empty());
      if (pt >= OUTRO && !fade) fadeTo(index + 1);
      return;
    }
    if (fade || pt < IRIS) return;                      // the new scene is still opening
    if (pt > IRIS + 2.6) G.traveller.home();            // back to his shoulder

    G.captions.update(dt);
    // A tap on the caption (or anywhere, once the play is over) reads on.
    if (input.tap && (scene.done || G.captions.hit(input.tap.x, input.tap.y))) {
      var tapY = input.tap.y;
      G.captions.tap();
      input = { hold: input.hold, tap: null, swipeUp: input.swipeUp };
      if (scene.done && index === G.scenes.length - 1 && G.captions.read()) {
        // Only the "again?" line starts over; a tap on the letter goes back to its top.
        if (tapY >= 280) fadeTo(0); else if (scene.reread) scene.reread();
      }
    }

    if (scene.done) {
      G.cue(99);
      scene.update(dt, scene.live ? input : empty());
      // never leave before the last line has been read, then hold it for a beat
      rest = G.captions.read() ? rest + dt : 0;
      if (index < G.scenes.length - 1 && rest >= BEAT) {
        phase = 'outro'; pt = 0; G.hint('');
        if (scene.keep) G.sfx('chime');
        G.traveller.fly([G.W + 8, 90], OUTRO + 0.4, index >= 1, G.shoulder || [20, 230]);
      }
      return;
    }
    scene.update(dt, driving ? scene.auto(dt) : input);
  };

  // The keepsake rises, glows, then flies up to its place in the strip.
  function drawOutro(ctx, scene) {
    if (!scene.keep) return;
    var n = kept(), at = G.slot(n), k;
    ctx.globalAlpha = Math.min(0.55, pt * 1.5); ctx.fillStyle = '#0f1026'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1;
    if (pt < 1.4) {
      k = 1 - Math.pow(1 - Math.min(1, pt / 0.6), 3);
      var y = 190 - Math.round(k * 56);
      G.glow(ctx, 90, y, 6, 42, G.PAL.y, 0.7 * k);
      G.disc(ctx, 90, y, 25, '#14142c');
      G.keepBig(ctx, scene.keep, 90, y);
      for (var i = 0; i < 8; i++) {
        var a = i * Math.PI / 4 + G.time * 1.5, r = 30 + Math.round(Math.sin(G.time * 5 + i) * 3);
        ctx.fillStyle = i % 2 ? G.PAL.p : G.PAL.Y;
        ctx.fillRect(90 + Math.round(Math.cos(a) * r), y + Math.round(Math.sin(a) * r), 2, 2);
      }
    } else {
      k = Math.min(1, (pt - 1.4) / 0.6); k = k * k;
      G.keepIcon(ctx, scene.keep, 90 + (at[0] - 90) * k, 134 + (at[1] - 134) * k);
    }
  }

  var BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  G.bayer = function (x, y) { return BAYER[(y & 3) * 4 + (x & 3)] / 16; };

  function ditherCover(ctx, amount) {
    ctx.fillStyle = '#0f1026';
    if (amount >= 1) { ctx.fillRect(0, 0, W, H); return; }
    for (var by = 0; by < 4; by++) for (var bx = 0; bx < 4; bx++) {
      if (BAYER[by * 4 + bx] / 16 >= amount) continue;
      for (var y = by; y < H; y += 4) for (var x = bx; x < W; x += 4) ctx.fillRect(x, y, 1, 1);
    }
  }

  var ART = {
    play: ['#......', '###....', '#####..', '#######', '#####..', '###....', '#......'],
    speaker: ['...#...', '..##...', '####...', '####...', '####...', '..##...', '...#...'],
    waves: ['#..', '.#.', '#.#', '#.#', '#.#', '.#.', '#..'],
    cross: ['...', '#.#', '.#.', '#.#', '...', '...', '...']
  };
  function blit(ctx, rows, x, y, color) {
    ctx.fillStyle = color;
    for (var j = 0; j < rows.length; j++)
      for (var i = 0; i < rows[j].length; i++)
        if (rows[j][i] === '#') ctx.fillRect(x + i, y + j, 1, 1);
  }
  function chip(ctx, r, lit) {
    var x = r.x + 3, y = r.y + 4;
    ctx.fillStyle = lit ? '#f3e6b8' : '#4a4a7a';
    ctx.fillRect(x + 1, y, 16, 17); ctx.fillRect(x, y + 1, 18, 15);
    ctx.fillStyle = '#1b1c3a';
    ctx.fillRect(x + 1, y + 1, 16, 15);
  }
  function drawIcons(ctx) {
    var a = ICONS.auto, m = ICONS.mute;
    chip(ctx, a, driving && mode === 'scene' && (G.time % 1.2) < 0.8);
    blit(ctx, ART.play, a.x + 9, a.y + 9, G.autoplay ? '#f3e6b8' : '#5c5c8a');
    if (!G.autoplay) { ctx.fillStyle = '#e85a4f'; for (var i = 0; i < 10; i++) ctx.fillRect(a.x + 7 + i, a.y + 17 - i, 1, 1); }
    chip(ctx, m, false);
    blit(ctx, ART.speaker, m.x + 6, m.y + 9, G.muted ? '#5c5c8a' : '#f3e6b8');
    blit(ctx, G.muted ? ART.cross : ART.waves, m.x + 14, m.y + 9, G.muted ? '#e85a4f' : '#f3e6b8');
  }

  G.render = function (ctx) {
    if (mode === 'title') G.title.draw(ctx);
    else {
      var scene = G.scenes[index], prev = index ? G.scenes[index - 1].keep : null;
      if (phase === 'card') G.drawCard(ctx, scene.id, prev, pt);
      else {
        scene.draw(ctx);
        if (phase === 'play' && pt < IRIS) {
          var k = pt / IRIS;
          G.iris(ctx, G.CARD_KEEP[0], G.CARD_KEEP[1], Math.round(k * k * 210));
        }
        var n = kept() + (phase === 'outro' && pt >= 2 && scene.keep ? 1 : 0);
        if (scene.stripCount) n = scene.stripCount(n);
        G.drawStrip(ctx, n);
        if (phase === 'outro') drawOutro(ctx, scene);
        else if (pt >= IRIS) { G.drawPortraits(ctx, scene.id); G.captions.draw(ctx); }
      }
    }
    for (var i = 0; i < sparks.length; i++) {
      var p = sparks[i], x = Math.round(p.x), y = Math.round(p.y);
      ctx.fillStyle = p.t < 0.2 ? '#fff6d8' : '#f7a8b8';
      ctx.fillRect(x, y, 1, 1);
      if (p.t < 0.2) { ctx.fillRect(x - 1, y, 3, 1); ctx.fillRect(x, y - 1, 1, 3); }
    }
    if (fade) ditherCover(ctx, fade.t < FADE ? fade.t / FADE : 2 - fade.t / FADE);
    G.traveller.draw(ctx);                 // flies over the transition
    drawIcons(ctx);
  };

  // Read-only view for tools/check.mjs.
  G.state = function () { return { mode: mode, phase: phase, index: index, driving: driving, fading: !!fade, idle: idle }; };
  G.jump = function (i) { fade = null; G.traveller.home(); enter(i, true); };

  // Whole device pixels when that costs little size, so art pixels stay even.
  function fit(canvas) {
    var box = canvas.parentNode, dpr = window.devicePixelRatio || 1;
    var best = Math.min(box.clientWidth / W, box.clientHeight / H);
    var whole = Math.floor(best * dpr) / dpr;
    var scale = whole >= best * 0.92 ? whole : best;
    canvas.style.width = (W * scale) + 'px';
    canvas.style.height = (H * scale) + 'px';
  }

  G.boot = function () {
    var canvas = document.getElementById('game');
    var ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    function resize() { fit(canvas); }
    window.addEventListener('resize', resize);
    window.addEventListener('orientationchange', resize);
    if (window.visualViewport) window.visualViewport.addEventListener('resize', resize);
    resize();
    G.input.attach(canvas);

    // Dev only: ?scene=walk jumps straight to a scene.
    var want = /[?&]scene=([\w-]+)/.exec(window.location.search);
    if (want) for (var i = 0; i < G.scenes.length; i++) if (G.scenes[i].id === want[1]) enter(i, true);

    var last = null, acc = 0;
    function frame(now) {
      if (last !== null) acc += Math.min((now - last) / 1000, 0.25);
      last = now;
      while (acc >= STEP) { G.step(G.input.read(), STEP); acc -= STEP; }
      G.render(ctx);
      window.requestAnimationFrame(frame);
    }
    window.requestAnimationFrame(frame);
  };
})();
