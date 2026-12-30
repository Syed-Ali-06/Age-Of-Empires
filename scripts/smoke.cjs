const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1]).filter(s => s.trim());
assert.ok(scripts.length, 'Expected an inline game script');
const script = scripts.at(-1);
new Function(script); // Parse check before runtime checks.

const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
assert.equal(new Set(ids).size, ids.length, 'HTML contains duplicate IDs');
const references = [...script.matchAll(/\$\(['"]([^'"]+)['"]\)/g)].map(m => m[1]);
for (const id of new Set(references)) assert.ok(ids.includes(id), 'Missing DOM element #' + id);

// Verify the vendored CC0 glTF models and every relative dependency.
for (const name of ['house', 'castle', 'tree']) {
  const gltfPath = path.join(__dirname, '..', 'assets', 'kaykit', name + '.gltf');
  const gltf = JSON.parse(fs.readFileSync(gltfPath, 'utf8'));
  for (const uri of [...gltf.buffers.map(x => x.uri), ...gltf.images.map(x => x.uri)]) {
    assert.ok(fs.existsSync(path.join(path.dirname(gltfPath), uri)), name + ' missing asset dependency ' + uri);
  }
}
assert.ok(fs.existsSync(path.join(__dirname, '..', 'assets', 'kaykit', 'LICENSE.txt')), 'Missing CC0 asset licence');
assert.match(html, /three-r128\.min\.js/);
const threePath = path.join(__dirname, '..', 'assets', 'vendor', 'three-r128.min.js');
const loaderPath = path.join(__dirname, '..', 'assets', 'vendor', 'GLTFLoader-r128.js');
assert.ok(fs.existsSync(threePath), 'Three.js must be vendored locally, not depend on a CDN');
assert.ok(fs.existsSync(loaderPath), 'GLTFLoader must be vendored locally');
new Function(fs.readFileSync(threePath, 'utf8'));
new Function(fs.readFileSync(loaderPath, 'utf8'));
assert.match(html, /src="assets\/vendor\/three-r128\.min\.js"/);
assert.match(html, /src="assets\/vendor\/GLTFLoader-r128\.js"/);
assert.doesNotMatch(html, /cdn\.jsdelivr\.net\/npm\/three@0\.128\.0/);
assert.ok(script.includes("3D engine file missing"), 'Missing Three.js must not silently fall back to 2D');

assert.match(html, /\.three-world\{[^}]*z-index:2;pointer-events:none/, '3D canvas must render above the 2D input canvas without blocking input');
assert.match(html, /#world\{[^}]*z-index:1;background:transparent;pointer-events:auto/, '2D interaction canvas must remain transparent and interactive above the page');
assert.ok(script.includes("Three.js initialisation failed:"), 'WebGL initialisation failures must be visible to the user');
assert.ok(script.includes("Three.js frame render failed:"), 'WebGL render failures must be visible to the user');

assert.match(script, /inputMode==='pan'/);
assert.ok(script.includes('function renderThree('), 'Three.js render loop missing');
assert.ok(script.includes('function createBuilding3(b){const age=S.age[b.p],asset='), '3D building age must be defined before bundled model branch');
assert.ok(script.includes('threeRenderFailed=true'), '3D runtime errors must switch to 2D fallback');
assert.ok(script.includes('draw2d()'), '2D fallback renderer missing');
assert.match(script, /function makeTerrainTexture3\(\)/, 'Procedural terrain texture generator missing');
assert.match(script, /new THREE\.CanvasTexture\(c\)/, 'Terrain must use a canvas texture');
assert.match(script, /opacity:\.32,depthWrite:false/, 'Fog must remain translucent so the battlefield is visible');
assert.ok(script.includes("u.type==='scout'?11:8"), 'Scout visibility radius should reveal a useful starting area');
assert.ok(script.includes("<9)"), 'Building visibility radius should reveal the local battlefield');




function boot(width, height) {
  const noop = () => {};
  const context = new Proxy({}, {
    get(target, key) { return target[key] ?? (target[key] = noop); },
    set(target, key, value) { target[key] = value; return true; }
  });
  const makeElement = id => {
    const listeners = {};
    const classes = new Set();
    return {
      id, children: [], listeners, dataset: {}, style: {}, value: '', textContent: '', disabled: false,
      classList: { add: x => classes.add(x), remove: x => classes.delete(x), contains: x => classes.has(x) },
      addEventListener: (name, fn) => { listeners[name] = fn; },
      appendChild(child) { this.children.push(child); },
      set innerHTML(value) { this.children = []; },
      getBoundingClientRect() { return { left: 0, top: 0, width, height }; },
      getContext() { return context; },
      querySelector() { return makeElement('strong'); },
      setPointerCapture: noop,
      get clientWidth() { return width; },
      get clientHeight() { return height; }
    };
  };
  const elements = Object.fromEntries(ids.map(id => [id, makeElement(id)]));
  const document = { getElementById: id => elements[id] || null, createElement: tag => makeElement(tag) };
  const window = { addEventListener: noop, devicePixelRatio: 1 };
  const frames = [];
  const run = new Function('window', 'document', 'requestAnimationFrame', 'devicePixelRatio', 'setTimeout', 'clearTimeout', script);
  run(window, document, fn => frames.push(fn), 1, () => 1, noop);
  assert.equal(typeof elements.solo.onclick, 'function', 'Practice button handler was not attached');
  assert.equal(typeof elements.host.onclick, 'function', 'Host button handler was not attached');
  assert.equal(typeof elements.join.onclick, 'function', 'Join button handler was not attached');
  elements.solo.onclick();
  assert.ok(elements.overlay.classList.contains('hidden'), 'Practice did not close the start overlay');
  assert.ok(elements.actions.children.some(b => b.textContent === 'Build'), 'Core Build action did not appear');
  assert.ok(elements.actions.children.some(b => /Map drag|Box select/.test(b.textContent)), 'Map drag / box select toggle missing');
  assert.ok(elements.actions.children.some(b => b.textContent === 'Villager'), 'Core Villager action did not appear');
  for (let i = 0; i < 8; i++) {
    const frame = frames.shift();
    assert.equal(typeof frame, 'function', 'Animation frame was not scheduled');
    frame(16 * (i + 1));
  }
  const build = elements.actions.children.find(b => b.textContent === 'Build');
  build.onclick();
  assert.ok(elements.actions.children.some(b => b.textContent.startsWith('house')), 'Build menu did not open');
  return { width, height, practice: 'PASS', animationFrames: 8, buildMenu: 'PASS' };
}

const desktop = boot(1440, 900);
const mobile = boot(390, 844);
console.log(JSON.stringify({
  syntax: 'PASS',
  domIds: 'PASS',
  desktop,
  mobile,
  note: 'Headless DOM smoke test; not a substitute for real-device/browser and network testing.'
}, null, 2));
