import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';

const read = path => readFileSync('_site/' + path);
const sha = readFileSync('cupbokki/revision','utf8').trim();
const assets = 'cupbokki/assets/' + sha + '/';
const home = read('index.html').toString();
for (const [,path] of home.matchAll(/src="\.\/([^"]+)"/g)) assert.ok(read(path).length);
assert.match(home,/href="\.\/cupbokki\/"/);
const gallery = read('cupbokki/index.html').toString();
assert.ok(gallery.includes('assets/' + sha + '/engine/'));
const examples = JSON.parse(read('cupbokki/examples.json'));
const {entries} = JSON.parse(read('cupbokki/results.json'));
assert.ok(examples.length > 0);
for (const name of ['play', ...examples.map(e => e.name)]) {
  const page = read('cupbokki/' + name + '/index.html').toString();
  assert.ok(page.includes('assets/' + sha + '/' + name + '/main.js'));
  assert.ok(read(assets + name + '/main.js').length);
  const preview = read('cupbokki/previews/' + name.replace(/^example-/, '') + '.png');
  assert.equal(preview.subarray(1,4).toString(),'PNG');
  const wasm = read(assets + name + (name === 'play' ? '/game.wasm' : '/scene.wasm'));
  assert.ok(WebAssembly.validate(wasm));
  if (name === 'play') assert.ok(read(assets + 'play/game.mjs').length);
  else {
    const trials = entries.filter(e => e.example === name);
    const hash = createHash('sha256').update(wasm).digest('hex');
    assert.ok(trials.length && trials.every(e => e.sha256 === hash), name);
  }
}
console.log(examples.length + ' scenes and Cup Catch verified');
