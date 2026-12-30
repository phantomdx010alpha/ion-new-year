// Builds phone-test.html: the whole game in a phone frame, for testing on a PC.
// Run again after changing the game or the letter: node tools/make-simulator.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const root = new URL('../', import.meta.url);
const read = f => readFileSync(new URL(f, root), 'utf8');
const inline = s => '<script>' + s.replace(/<\/script/gi, '<\\/script') + '</' + 'script>';
const json = s => JSON.stringify(s).replace(/</g, '\\u003c');

let game = read('index.html')
  .replace('<link rel="stylesheet" href="style.css">', () => '<style>' + read('style.css') + '</style>')
  .replace(/<script src="([^"]+)"><\/script>/g, (_, f) => inline(read(f)))
  .replace('<script>G.boot();</script>', () => inline('G.setLetter(' + json(read('letter.txt')) + '); G.boot();'));

// In the tester only: a song picked on the page stands in for music.mp3.
const swap = 'var A = window.Audio; window.Audio = function (src) { var p = parent.document.getElementById("player"); return src === "music.mp3" && p.src ? p : new A(src); };';
game = game.replace('<head>', () => '<head>' + inline(swap));

const page = `<!doctype html>
<meta charset="utf-8">
<title>Akii & Ion - phone test</title>
<style>
  body { margin: 0; height: 100vh; display: flex; gap: 32px; align-items: center; justify-content: center; background: #262633; color: #eee; font: 14px system-ui, sans-serif; overflow: hidden; }
  #box { position: relative; }
  #phone { position: absolute; top: 0; left: 0; transform-origin: 0 0; padding: 12px; background: #08080c; border: 2px solid #55556a; border-radius: 48px; }
  iframe { display: block; border: 0; border-radius: 36px; background: #0f1026; }
  aside { width: 230px; display: grid; gap: 10px; }
  button, select { font: inherit; padding: 8px; }
  p { margin: 0; line-height: 1.5; color: #bbc; }
</style>
<div id="box"><div id="phone"><iframe id="game" title="game" allow="autoplay"></iframe></div></div>
<aside>
  <select id="size">
    <option value="390,844">iPhone (390 x 844)</option>
    <option value="375,667">Small iPhone (375 x 667)</option>
    <option value="360,780">Android (360 x 780)</option>
    <option value="430,932">Large phone (430 x 932)</option>
  </select>
  <select id="jump"><option value="">Jump to a chapter...</option></select>
  <button id="reload">Reload (tests "continue")</button>
  <button id="fresh">Start fresh, as she will</button>
  <p>Click = tap. Press and hold = hold. Drag upwards = swipe up. Click the phone once for sound.</p>
  <label>Try your song (mp3):<br><input id="song" type="file" accept=".mp3,audio/mpeg"></label>
  <audio id="player" controls loop style="width:100%" hidden></audio>
  <button id="nosong">Remove song (built-in music)</button>
  <p id="note">No song picked. A music.mp3 next to this file also works.</p>
</aside>
<script>
  var GAME = ${json(game)};
  var $ = function (id) { return document.getElementById(id); };
  var frame = $('game');
  function fit() {
    var s = $('size').value.split(','), w = +s[0], h = +s[1], k = Math.min(1, (innerHeight - 24) / (h + 28));
    frame.style.width = w + 'px'; frame.style.height = h + 'px';
    $('phone').style.transform = 'scale(' + k + ')';
    $('box').style.width = (w + 28) * k + 'px'; $('box').style.height = (h + 28) * k + 'px';
  }
  function load() { frame.srcdoc = GAME; }
  frame.onload = function () {
    var G = frame.contentWindow.G;
    if (!G || $('jump').length > 1) return;
    G.scenes.forEach(function (s, i) { $('jump').add(new Option((i + 1) + '. ' + s.id, i)); });
  };
  $('size').onchange = fit; addEventListener('resize', fit);
  $('jump').onchange = function () { if (this.value !== '') frame.contentWindow.G.jump(+this.value); this.value = ''; this.blur(); };
  $('reload').onclick = load;
  $('fresh').onclick = function () { try { frame.contentWindow.localStorage.removeItem('akii-and-ion:chapter'); } catch (e) {} load(); };
  var player = $('player'), url = '';
  function say(text) { $('note').textContent = text; }
  function useSong(file) {
    player.pause(); player.removeAttribute('src'); player.load(); player.hidden = !file;
    if (url) URL.revokeObjectURL(url);
    url = '';
    if (file) {
      url = URL.createObjectURL(file); player.src = url; player.muted = false;
      say(file.name + ' is loaded. Click the phone, or press play above.');
    } else { $('song').value = ''; say('No song picked. A music.mp3 next to this file also works.'); }
    load();
  }
  player.onplaying = function () { say(player.muted ? 'Song is muted: click the speaker icon in the phone.' : 'Song is playing. Before pushing, copy it into the project folder as music.mp3.'); };
  player.onvolumechange = function () { if (!player.paused) player.onplaying(); };
  player.onerror = function () { if (url) say('This browser cannot play that file. It may not really be an MP3. Convert it to MP3 and pick it again.'); };
  $('song').onchange = function () { if (this.files[0]) useSong(this.files[0]); this.blur(); };
  $('nosong').onclick = function () { useSong(null); };
  fit(); load();
</script>
`;
writeFileSync(new URL('phone-test.html', root), page);
console.log('wrote phone-test.html');
