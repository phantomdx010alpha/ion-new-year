// Master palette and characters. Sprites are 22 wide; '.' is empty.
// Outlines are added by code, in a dark tint of whatever they surround.
(function () {
  var P = {
    // his hair, silver, blacks
    W: '#f4f5fa', w: '#c9cbdc', v: '#9493b4', M: '#c3c8d4', m: '#7d8093',
    K: '#17171c', k: '#2a2a37', j: '#474761',
    // skin: his (warm tan), hers
    S: '#d9a878', s: '#b67c66', T: '#edc391', F: '#f4cba6', f: '#d39a86',
    // hat, leaves, hair, dress
    R: '#d8303a', r: '#f4695a', D: '#94203f', L: '#3f8f45', l: '#79c25c',
    Y: '#ffe48a', y: '#ecbb4e', u: '#c0843f', C: '#fbf0c8', c: '#dcc092',
    G: '#a9c673', g: '#6f9458', H: '#fffaf2', h: '#cfc4da', B: '#94807c',
    P: '#f590a6', p: '#fbc1c9', E: '#2a1830', N: '#ffffff', A: '#e8a860',
    // world: night ramp and wood
    '0': '#0f1026', '1': '#191f3f', '2': '#2b2a5a', '3': '#46447c', '4': '#2a5150', '5': '#3d7363',
    '6': '#4a2c42', '7': '#7a4a58', '8': '#a86a62', '9': '#cf9474'
  };
  G.PAL = P;
  var OUTLINE = { W: '#5d5c86', w: '#5d5c86', v: '#4a4870', Y: '#8a5434', y: '#8a5434', u: '#7a4630',
    S: '#6e3f44', s: '#6e3f44', T: '#6e3f44', F: '#8a4f56', f: '#8a4f56', R: '#4e1430', r: '#4e1430', D: '#4e1430',
    L: '#1e4434', l: '#1e4434', C: '#8c6a58', c: '#8c6a58', G: '#3c5a44', g: '#3c5a44', H: '#8a7c9c', h: '#8a7c9c', B: '#4a3840' };
  var W = 22;

  var AKII_HEAD = [
    '...........W..........',
    '.......W..WW...W......',
    '......WWWWWWWWWW.W....',
    '....WWWWWWWwWWWWWW....',
    '...WWWWwWWWWWWwWWWW...',
    '..WWWWWWWwWWWWWwWWWW..',
    '...WWwWWWWWwWWWWwWW...',
    '....WvTWwSWTWwSWTvW...',
    '...wWvSSSSSSSSSSvWw...',
    '.....vSKKSSSSKKSv.....',
    '......KSSKSSKSSK......',
    '......SSSSSSSSSS......',
    '......SSSKSSKSSS......',
    '.......sSSKKSSs.......'
  ];
  var AKII_TORSO = [
    '......kMMMssMMMk......',
    '......kkkkkmkkkj......',
    '......kkkkNNNkkk......',
    '......kkkkNkkkkk......',
    '......kkkkNNkkkk......',
    '......kkkkNkkkkk......',
    '......kkjkNNNkkk......',
    '......KKKKKKKMMK......',
    '......kkkkkkkMMk......'
  ];
  var AKII_ARM = ['jkk', 'kkk', 'kkk', 'kkK', 'SSs', 'SSs', 'SSs', 'TTS', 'SSs'];
  var AKII_LEG = ['kkkj', 'kkkk', 'kkkk', 'jjjj', 'kkkk', 'kkkk', 'KKKK'];
  var BUTTERFLY = [       // white open, white closing, black open, black closing
    ['WW...WW', 'WWWkWWW', '.WWkWW.', '.wW.Ww.'],
    ['.......', '.WWkWW.', '..WkW..', '..w.w..'],
    ['jj...jj', 'jNjKjNj', '.jjKjj.', '.jN.Nj.'],
    ['.......', '.jjKjj.', '..jKj..', '..N.N..']
  ];

  var ION_HAT = [
    '...........L..........',
    '........lLLLLLl.......',
    '......RrrLlLlRRR......',
    '....HrrrrRRRRRRRRR....',
    '...HAHrrRRCRRRRCRRR...',
    '...rHrRCRRRRRRRRRRRD..',
    '..rrRRRRRRRCRRRRCRRDD.',
    '.rrRRCRRRRRRRRRRRRRRD.',
    '.RRRDRRRRDRRRDRRRRDRR.',
    '..DD.DDDD.DDD.DDDD.DD.'
  ];
  var ION_FACE = [   // drawn from row 9, under the hat brim
    '.....YYYYYyYYYYYY.....',
    '....YYyFYYYFFYFyYY....',
    '....YyFEEFFFFEEFyY....',
    '....YyFEHFFFFEHFyY....',
    '...YYyFEEFFFFEEFyYY...',
    '...YyYPPFFffFFPPYyY...',
    '...yYyfFFFFFFFFfyYy...'
  ];
  var ION_BACKHAIR = [ // drawn from row 9, behind the body
    '....YYYYYYYYYYYYYY....',
    '...YYYYYYYYYYYYYYYY...',
    '..YYYYYYYYYYYYYYYYYY..',
    '..YyYYYYYYYYYYYYYYyY..',
    '..YYyYYYYYYYYYYYYyYY..',
    '.YYYuYYYYYYYYYYYYuYYY.',
    '.YyYYyYYYYYYYYYYyYYyY.',
    '..yYYuYYyyyyyyYYuYYy..',
    '.YYyYYyYyyyyyyYyYYyYY.',
    '.YuYYyYuyyyyyyuYyYYuY.',
    '..YYuYYy......yYYuYY..',
    '.YyYYyY........YyYYyY.',
    '.yYuYYu........uYYuYy.',
    '..yYYy..........yYYy..',
    '...uu............uu...'
  ];
  var ION_TORSO = [
    '.......CfFFFFfC.......',
    '.......gGgGgGgG.......',
    '.......CCccccCC.......',
    '.......CcCccCcC.......',
    '.......gggggggg.......',
    '......CCcCCcCCcC......',
    '.....cCCcCCcCCcCC.....',
    '....GgGGgGGgGGgGgG....',
    '....g.gg.gg.gg.gg.....'
  ];
  var ION_ARM = ['FFf', 'FFf', 'FF.', 'FF.', 'FF.', 'Ff.', 'FF.'];
  var ION_LEG = ['FFFf', 'HHHH', 'HHHh', 'HHHh', 'HHHh', 'HHHh', 'BBBB'];

  function blank(h) { var g = []; for (var y = 0; y < h; y++) g.push(new Array(W).fill('.')); return g; }
  function stamp(g, rows, x, y, mirror) {
    for (var j = 0; j < rows.length; j++) for (var i = 0; i < rows[j].length; i++) {
      var ch = rows[j][mirror ? rows[j].length - 1 - i : i];
      if (ch !== '.' && g[y + j] && x + i >= 0 && x + i < W) g[y + j][x + i] = ch;
    }
  }
  function put(g, x, y, ch) { if (g[y] && x >= 0 && x < W) g[y][x] = ch; }

  // pose: idle | walk | sit | hug.  o: frame, blink, look (-1, 0, 1), blush
  var H = 30;
  function akii(pose, o) {
    var g = blank(H), f = o.frame || 0;
    var up = pose === 'walk' ? (f % 2 ? 1 : 0) : 0;           // body rises on passing frames
    var breathe = pose === 'idle' && f % 2 ? 1 : 0;
    var sit = pose === 'sit' ? 4 : 0;
    var top = 1 - up + sit;                                   // head row
    var liftL = pose === 'walk' && f === 0 ? 2 : 0, liftR = pose === 'walk' && f === 2 ? 2 : 0;
    if (pose === 'sit') {
      stamp(g, ['kkkkkkkkkk', 'jjjj..jjjj', 'kkkk..kkkk', 'kkkk..kkkk', 'KKKK..KKKK'], 6, 25);
    } else {
      stamp(g, AKII_LEG.slice(liftL), 6, 23);
      stamp(g, AKII_LEG.slice(liftR), 12, 23);
      stamp(g, ['kkkkkkkkkk'], 6, 23 - up);
    }
    var ty = top + 13 + breathe;
    var torso = AKII_TORSO.slice(0, sit ? 8 : 9 - breathe);
    stamp(g, torso, 0, ty);
    var armR = pose === 'walk' && f === 0 ? 1 : 0, armL = pose === 'walk' && f === 2 ? 1 : 0;
    var arm = AKII_ARM.slice(0, sit ? 8 : 9);
    stamp(g, arm, 3, ty - armL);
    if (pose !== 'hug') stamp(g, arm, 16, ty - armR, true);
    stamp(g, ['.k', 'kk', 'kj', 'kk'], 15, ty + 8 - sit / 4);  // side pouch
    stamp(g, AKII_HEAD, 0, top + breathe - 1);
    if (o.look) for (var i = 0; i < 2; i++) {                  // face shifts toward where he walks
      var row = g[top + breathe + 8 + i];
      if (row) { var seg = row.slice(7, 15); for (var k = 0; k < 8; k++) row[7 + k + o.look] = seg[k]; }
    }
    if (o.blush) { put(g, 7, top + breathe + 10, 'P'); put(g, 14, top + breathe + 10, 'P'); }
    if (f % 2) { put(g, 2, top + breathe + 4, 'W'); put(g, 19, top + breathe + 6, 'w'); }   // hair stirs
    return g;
  }

  function ion(pose, o) {
    var g = blank(H), f = o.frame || 0;
    var up = pose === 'walk' ? (f % 2 ? 1 : 0) : 0;
    var breathe = pose === 'idle' && f % 2 ? 1 : 0;
    var sit = pose === 'sit' ? 4 : 0;
    var top = -up + sit + breathe;
    var sway = pose === 'walk' ? (f === 0 ? -1 : f === 2 ? 1 : 0) : 0;
    ION_BACKHAIR.forEach(function (row, j) {                    // ends of the hair swing
      if (j > 5) row = row.split('').map(function (ch, i) {     // shade behind the body
        return ch !== '.' && i >= 3 && i <= 18 ? (i <= 4 || i >= 17 ? 'y' : 'u') : ch;
      }).join('');
      stamp(g, [row], j > 9 ? (sway || (f % 2 && j > 11 ? 1 : 0)) : 0, top + 9 + j);
    });
    if (pose === 'sit') {
      stamp(g, ['FFFF..FFFF', 'HHHH..HHHH', 'HHHh..HHHh', 'HHHh..HHHh', 'BBBB..BBBB'], 6, 25);
    } else {
      var liftL = f === 0 && pose === 'walk' ? 2 : 0, liftR = f === 2 && pose === 'walk' ? 2 : 0;
      stamp(g, ION_LEG.slice(liftL), 7, 23);
      stamp(g, ION_LEG.slice(liftR), 11, 23);
      if (up) stamp(g, ['FFFF', 'FFFF'], 7, 22), stamp(g, ['FFFF', 'FFFF'], 11, 22);
    }
    stamp(g, ION_TORSO.slice(0, sit ? 8 : 9), 0, top + 16);
    var armL = pose === 'walk' && f === 2 ? 1 : 0, armR = pose === 'walk' && f === 0 ? 1 : 0;
    if (pose !== 'hug') stamp(g, ION_ARM, 4, top + 17 - armL);
    stamp(g, ION_ARM, 15, top + 17 - armR, true);
    var face = ION_FACE.slice();
    if (o.blink || pose === 'hug') {
      face[2] = '....YyFFFFFFFFFFyY....';
      face[3] = '....YyFEEFFFFEEFyY....';
      face[4] = '...YYyFFFFFFFFFFyYY...';
    }
    stamp(g, face, o.look || 0, top + 9);
    stamp(g, ION_HAT, 0, top);
    return g;
  }

  function outline(g) {
    var h = g.length, out = [];
    for (var y = -1; y <= h; y++) for (var x = -1; x <= W; x++) {
      if (g[y] && g[y][x] && g[y][x] !== '.') { out.push([x, y, P[g[y][x]]]); continue; }
      var n = [[0, 1], [0, -1], [1, 0], [-1, 0]];
      for (var i = 0; i < 4; i++) {
        var c = g[y + n[i][1]] && g[y + n[i][1]][x + n[i][0]];
        if (c && c !== '.') { out.push([x, y, OUTLINE[c] || '#08080f']); break; }
      }
    }
    return out;
  }

  var cache = {};
  function image(who, pose, o) {
    var key = [who, pose, o.frame || 0, o.blink ? 1 : 0, o.look || 0, o.blush ? 1 : 0].join();
    if (cache[key]) return cache[key];
    var c = document.createElement('canvas');
    c.width = W + 2; c.height = H + 2;
    var ctx = c.getContext('2d');
    outline((who === 'akii' ? akii : ion)(pose, o)).forEach(function (px) {
      ctx.fillStyle = px[2]; ctx.fillRect(px[0] + 1, px[1] + 1, 1, 1);
    });
    return (cache[key] = c);
  }

  function butterfly(ctx, x, y, frame) {
    var rows = BUTTERFLY[frame], h = rows.length, w = rows[0].length, i, j;
    function at(a, b) { return rows[b] && rows[b][a] && rows[b][a] !== '.'; }
    for (j = -1; j <= h; j++) for (i = -1; i <= w; i++) {
      var ch = at(i, j) ? rows[j][i] : null;
      if (!ch && !(at(i - 1, j) || at(i + 1, j) || at(i, j - 1) || at(i, j + 1))) continue;
      ctx.fillStyle = ch ? P[ch] : '#08080f';
      ctx.fillRect(x + i, y + j, 1, 1);
    }
  }
  G.butterfly = butterfly;

  // x = centre, feet = ground line. Blink and breathing come from G.time.
  G.drawCharacter = function (ctx, who, pose, x, feet, o) {
    o = o || {};
    var t = G.time + (who === 'ion' ? 1.7 : 0);
    var frame = o.frame !== undefined ? o.frame : pose === 'walk' ? Math.floor(t * 7) % 4 : (t % 2.2 < 1.1 ? 0 : 1);
    var blink = o.blink !== undefined ? o.blink : t % 3.6 < 0.13;
    var left = Math.round(x) - 12, y = Math.round(feet) - 31;
    ctx.drawImage(image(who, pose, { frame: frame, blink: who === 'ion' && blink, look: o.look, blush: o.blush }), left, y);
    if (who === 'akii') G.shoulder = [left + 3, y + 13];
    if (who === 'akii') {                       // butterflies on his right shoulder
      var sit = pose === 'sit' ? 4 : 0, b = pose === 'walk' ? frame % 2 : 0;
      var sy = y + 13 + sit - b;
      var flap = Math.floor(G.time * 5) % 2;
      butterfly(ctx, left - 4, sy - 3, 2);
      butterfly(ctx, left - 1, sy + 1, flap);
      butterfly(ctx, left - 3, sy + 7, 2 + 1 - flap);
      // one that wanders off and comes back
      if (!G.away) butterfly(ctx, left - 7 + Math.round(Math.sin(G.time * 1.3) * 3), sy - 12 + Math.round(Math.sin(G.time * 2.1) * 2), Math.floor(G.time * 8) % 2);
    }
  };

  var HEART = ['.PP.PP.', 'PpPPPPP', 'PPPPPPP', '.PPPPP.', '..PPP..', '...P...'];
  G.heart = function (ctx, x, y) {
    for (var j = 0; j < HEART.length; j++) for (var i = 0; i < 7; i++)
      if (HEART[j][i] !== '.') { ctx.fillStyle = P[HEART[j][i]]; ctx.fillRect(Math.round(x) - 3 + i, Math.round(y) + j, 1, 1); }
  };

  // The shared hug: side by side, pressed close, his arm round her shoulders.
  G.drawHug = function (ctx, x, feet) {
    x = Math.round(x); feet = Math.round(feet);
    function box(px, py, w, h, color) { ctx.fillStyle = color; ctx.fillRect(x + px, feet + py, w, h); }
    G.drawCharacter(ctx, 'akii', 'hug', x - 7, feet, { look: 1, blush: true });
    G.drawCharacter(ctx, 'ion', 'hug', x + 8, feet, { look: -1 });
    // his hand comes round to her far shoulder
    box(13, -15, 3, 1, '#6e3f44'); box(12, -14, 5, 3, '#6e3f44'); box(13, -11, 3, 1, '#6e3f44');
    box(13, -14, 3, 3, P.S); box(13, -14, 2, 1, P.T);
    // her arm reaching across him, hand resting on his side
    var arm = [[0, -13], [-2, -12], [-4, -11], [-6, -11]];
    arm.forEach(function (a) { box(a[0] - 1, a[1], 5, 3, '#8a4f56'); box(a[0], a[1] - 1, 3, 5, '#8a4f56'); });
    arm.forEach(function (a) { box(a[0], a[1], 3, 3, P.F); box(a[0], a[1] + 2, 3, 1, P.f); });
    G.heart(ctx, x + 1, feet - 40 + Math.round(Math.sin(G.time * 2.5)));
  };
})();
