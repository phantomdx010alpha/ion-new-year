// Original music and sounds. If a music.mp3 sits next to index.html it plays
// instead of the built-in music. Only use a file you have the right to publish.

// The score: one arrangement per chapter. Four bars of eighth notes; 0 = rest.
(function () {
  // their harmony, and the two older tunes
  var HOME = { bass: [48, 45, 41, 43], chord: [[60, 64, 67], [57, 60, 64], [57, 60, 65], [59, 62, 67]] };
  var ALONE = { bass: [45, 40, 41, 38], chord: [[57, 60, 64], [55, 59, 64], [57, 60, 65], [57, 62, 65]] };
  function tune(s) { return s.split(' ').map(Number); }
  var LONELY = tune('76 0 0 0 0 72 0 0 71 0 0 0 0 0 0 0 72 0 0 0 69 0 0 0 69 0 0 0 0 0 0 0');
  var THEIRS = tune('76 0 79 0 0 76 74 0 72 0 0 0 76 0 0 0 77 0 76 0 72 0 69 0 74 0 0 71 0 0 0 0');

  // bpm, harmony, tune, lead voice, how the chord is played, how the bass moves
  function ch(bpm, h, t, lead, chords, bass) {
    return { bpm: bpm, bass: h.bass, chord: h.chord, tune: t, lead: lead || 'square', chords: chords, low: bass || 'long' };
  }
  var SCORE = G.SCORE = {
    s1: ch(72, ALONE, LONELY, 'square', 'one', 'tick'),          // busy, on his own
    s2: ch(66, ALONE, tune('76 0 0 0 0 72 0 0 71 0 0 0 0 0 0 0 72 0 0 0 69 0 81 0 69 0 0 0 84 0 0 0'), 'square', 'one'),   // someone answers
    s3: ch(70, HOME, THEIRS, 'square', 'beats'),                 // their theme, gently
    s3b: ch(74, HOME, tune('72 76 0 0 0 0 0 0 0 0 0 0 76 79 0 0 77 81 0 0 0 0 0 0 0 0 0 0 74 79 0 0'), 'square', 'roll'),   // a call
    s4: ch(64, ALONE, tune('69 0 0 72 0 0 71 0 68 0 0 0 0 0 0 0 69 0 0 72 0 0 76 0 74 0 0 0 68 0 0 0'), 'square', 'off'),   // playful spooky
    s5: ch(84, HOME, tune('79 0 76 79 0 0 81 0 76 0 72 76 0 0 0 0 77 0 81 77 0 0 76 0 74 0 79 0 74 0 0 0'), 'square', 'off', 'walk'),
    s6: ch(62, HOME, tune('84 0 88 0 91 0 88 0 84 0 88 0 93 0 0 0 89 0 88 0 84 0 81 0 86 0 83 0 79 0 0 0'), 'triangle', 'one'),   // music box
    s6b: ch(56, ALONE, tune('0 0 0 0 81 0 0 0 0 0 0 0 0 0 79 0 0 0 84 0 0 0 0 0 0 0 0 0 81 0 0 0'), 'triangle', 'beats'),   // late night
    s7: ch(68, HOME, THEIRS, 'triangle', 'roll', 'walk'),        // the gift
    s7b: ch(76, HOME, THEIRS, 'square', 'beats', 'tick'),        // busy again, but warm
    s8: ch(58, HOME, tune('64 0 67 0 69 0 0 0 0 0 0 0 76 0 79 0 65 0 69 0 72 0 0 0 0 0 0 0 79 0 74 0'), 'triangle', 'roll'),   // one calls, one answers
    s9: ch(64, HOME, LONELY, 'square', 'roll'),                  // the first tune, not lonely now
    finale: ch(70, HOME, THEIRS, 'square', 'full', 'walk')
  };

  // Notes starting on one eighth: [midi, length in eighths, wave, volume, echo].
  G.notes = function (id, step) {
    var p = SCORE[id] || SCORE.s1, i = step % 32, bar = i >> 3, k = i % 8, c = p.chord[bar], out = [];
    if (p.tune[i]) out.push([p.tune[i], 3, p.lead, p.lead === 'square' ? 0.045 : 0.09, true]);
    if (p.low === 'tick') { if (k % 2 === 0) out.push([p.bass[bar], 1.2, 'triangle', k ? 0.09 : 0.15]); }
    else {
      if (k === 0) out.push([p.bass[bar], p.low === 'walk' ? 3.5 : 7, 'triangle', 0.16]);
      if (p.low === 'walk' && k === 4) out.push([p.bass[bar] + 7, 3, 'triangle', 0.1]);
    }
    if (p.chords === 'one' && k === 4) out.push([c[1], 3, 'triangle', 0.05, true]);
    if (p.chords === 'beats' && (k === 2 || k === 6)) out.push([c[k >> 2], 2.5, 'triangle', 0.06, true]);
    if (p.chords === 'off' && k % 4 === 2) out.push([c[1], 0.8, 'triangle', 0.06], [c[2], 0.8, 'triangle', 0.045]);
    if ((p.chords === 'roll' || p.chords === 'full') && k % 2 === 0) out.push([c[(k / 2) % 3], 2.5, 'triangle', 0.07, true]);
    if (p.chords === 'full' && k % 2) out.push([c[k % 3] + 12, 1.5, 'square', 0.018, true]);
    return out;
  };
})();

// The player (phones and browsers only).
(function () {
  if (!window.addEventListener) return;                 // headless test
  var AC = window.AudioContext || window.webkitAudioContext;
  var ac, out, echo, file, useFile = false, step = 0, next = 0, song = 's1';
  var STEP = 60 / 70 / 2;                                // eighth notes at 70 bpm
  function tone(midi, at, len, type, vol, wet) {
    var o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.value = 440 * Math.pow(2, (midi - 69) / 12);
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(vol, at + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, at + len);
    o.connect(g); g.connect(out); if (wet) g.connect(echo);
    o.start(at); o.stop(at + len + 0.05);
  }
  // The chapter on screen picks the music; it changes on the next bar line.
  function chapter() {
    var s = G.state();
    return s.mode === 'scene' ? G.scenes[s.index].id : 's1';
  }
  function play(at) {
    if (step % 8 === 0 && chapter() !== song) { song = chapter(); step = 0; }
    var len = 60 / G.SCORE[song].bpm / 2;
    G.notes(song, step).forEach(function (n) { tone(n[0], at, len * n[1], n[2], n[3], n[4]); });
    step++;
    return len;
  }
  function tick() {
    out.gain.value = G.muted ? 0 : 0.8;
    if (file) file.muted = G.muted;
    if (useFile || ac.state !== 'running') return;
    if (next < ac.currentTime) next = ac.currentTime + 0.05;
    while (next < ac.currentTime + 0.3) next += play(next);
  }

  // Phones only allow sound after a touch.
  function start() {
    if (ac) { if (ac.state !== 'running' && !document.hidden) ac.resume(); return; }
    if (!AC) return;
    ac = new AC(); ac.resume();
    out = ac.createGain(); out.connect(ac.destination);
    echo = ac.createDelay(1); echo.delayTime.value = STEP * 1.5;
    var soft = ac.createBiquadFilter(), back = ac.createGain();
    soft.type = 'lowpass'; soft.frequency.value = 1800; back.gain.value = 0.38;
    echo.connect(soft); soft.connect(back); back.connect(echo); soft.connect(out);
    useFile = true;                                      // try her song slot first
    file = new Audio('music.mp3'); file.loop = true; file.volume = 0.6; file.muted = G.muted;
    var p = file.play();
    if (p) p.catch(function () { useFile = false; file = null; });
    window.setInterval(tick, 80);
  }
  window.addEventListener('pointerup', start);
  window.addEventListener('touchend', start);
  document.addEventListener('visibilitychange', function () {
    if (!ac) return;
    if (document.hidden) { ac.suspend(); if (file) file.pause(); }
    else { ac.resume(); if (file) file.play().catch(function () {}); }
  });

  G.sfx = function (name) {
    if (!ac || G.muted || ac.state !== 'running') return;
    var t = ac.currentTime;
    if (name === 'tap') { tone(84, t, 0.12, 'square', 0.04); tone(91, t + 0.05, 0.15, 'square', 0.03, true); }
    if (name === 'chime') [72, 76, 79].forEach(function (n, i) { tone(n, t + i * 0.09, 0.5, 'triangle', 0.08, true); });
    if (name === 'pop') { tone(60, t, 0.25, 'triangle', 0.07); tone(96, t + 0.04, 0.3, 'square', 0.015, true); }
  };
})();
