import assert from 'node:assert/strict';

let captured = null;
globalThis.window = {
  devicePixelRatio: 2,
  __ModuleLoader__: { load: (definition) => { captured = definition; } },
  addEventListener: () => {},
  removeEventListener: () => {},
  setTimeout: (fn, ms) => setTimeout(fn, ms),
  clearTimeout: (id) => clearTimeout(id),
};
Object.defineProperty(globalThis, 'navigator', { value: { language: 'zh-CN' }, configurable: true });
const store = new Map();
globalThis.localStorage = {
  getItem: (key) => (store.has(key) ? store.get(key) : null),
  setItem: (key, value) => store.set(key, String(value)),
  removeItem: (key) => store.delete(key),
};
globalThis.ResizeObserver = class { observe() {} disconnect() {} };
globalThis.requestAnimationFrame = () => 1;
globalThis.cancelAnimationFrame = () => {};
globalThis.Path2D = class Path2D { constructor() {} };

const gradient = { addColorStop() {} };
const context2d = new Proxy({}, {
  get(target, prop) {
    if (prop === 'measureText') return () => ({ width: 18 });
    if (prop === 'createRadialGradient' || prop === 'createLinearGradient') return () => gradient;
    if (prop === 'getTransform') return () => ({ a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 });
    if (prop in target) return target[prop];
    return () => {};
  },
  set(target, prop, value) { target[prop] = value; return true; },
});

const canvas = {
  width: 0,
  height: 0,
  style: {},
  isConnected: true,
  getContext: () => context2d,
  addEventListener: () => {},
  removeEventListener: () => {},
  getBoundingClientRect: () => ({ left: 0, top: 0, width: 900, height: 700 }),
  focus: () => {},
  setPointerCapture: () => {},
  releasePointerCapture: () => {},
  hasPointerCapture: () => false,
};
const host = {
  getBoundingClientRect: () => ({ left: 0, top: 0, width: 900, height: 700 }),
  contains: () => true,
};

const ReactStub = {
  createElement: (type, props, ...children) => ({ type, props, children }),
  useState: (initial) => [typeof initial === 'function' ? initial() : initial, () => {}],
  useEffect: () => {},
  useRef: (initial) => ({ current: initial }),
  useMemo: (factory) => factory(),
  Component: class { constructor(props) { this.props = props; this.state = {}; } setState(next) { this.state = { ...this.state, ...next }; } },
  Fragment: 'fragment',
};

await import('../client.js');
assert.ok(captured, 'client definition captured');
const plugin = captured.factory(() => ReactStub);
const { LabEditor, LabView, TEMPLATES, partDefaults, PART_DEFS } = plugin.__test;
assert.ok(LabEditor && LabView && TEMPLATES);

// The shell's first render must not throw with the standard slot props.
const tree = LabView({ sessionId: 'test-session' });
assert.equal(tree.type, 'div');
assert.equal(tree.props.className, 'elab-root');

const editor = new LabEditor(canvas, host, {
  sessionId: 'test-session',
  tr: (key) => key,
  lang: 'zh',
  onStatus: () => {},
  onSelection: () => {},
  onToast: () => {},
});
assert.ok(editor.sim, 'board simulated at mount');
assert.ok(editor.board.parts.length > 10, 'default template loaded');
editor.draw();

const viewPoint = (world) => ({
  x: world.x * editor.view.scale + editor.view.x,
  y: world.y * editor.view.scale + editor.view.y,
});

// Press and release the green start button through pointer events.
const sb2 = editor.board.parts.find(p => p.label === 'SB2');
const sb2Point = viewPoint({ x: sb2.x + 50, y: sb2.y + 23 });
editor.onPointerDown({ button: 0, clientX: sb2Point.x, clientY: sb2Point.y, pointerId: 1, preventDefault() {} });
assert.equal(sb2.pressed, true, 'pointer down presses the button');
editor.onPointerUp({ button: 0, pointerId: 1 });
assert.equal(sb2.pressed, false, 'pointer up releases the button');
assert.equal(editor.sim.coils.KM1, true, 'KM1 picks up');

// Move the same part by dragging.
const km1 = editor.board.parts.find(p => p.type === 'contact3');
const km1Point = viewPoint({ x: km1.x + 50, y: km1.y + 50 });
editor.onPointerDown({ button: 0, clientX: km1Point.x, clientY: km1Point.y, pointerId: 2, preventDefault() {} });
editor.onPointerMove({ clientX: km1Point.x + 20, clientY: km1Point.y + 10, pointerId: 2 });
editor.onPointerUp({ button: 0, pointerId: 2 });
assert.notEqual(km1.x, 580, 'drag moved the contactor');
assert.ok(Number.isFinite(km1.x) && Number.isFinite(km1.y), 'drag keeps finite coordinates');
editor.draw();

// Wire two terminals with an intermediate bend.
const source = editor.board.parts.find(p => p.type === 'source3');
const coil = editor.board.parts.find(p => p.type === 'coil');
editor.startWire({ partId: source.id, termId: 'L3', point: { x: source.x + 124, y: source.y + 106 } });
editor.wireDraft.cursor = { x: source.x + 300, y: source.y + 300 };
let emptyScreen = { x: 16, y: 16 };
for (let i = 0; i < 40; i++) {
  const wp = editor.screenToWorld(emptyScreen.x, emptyScreen.y);
  if (!editor.partAt(wp) && !editor.terminalAt(wp) && !editor.wireAt(wp) && !editor.insideMinimap(emptyScreen)) break;
  emptyScreen = { x: 16 + (i % 8) * 60, y: 16 + Math.floor(i / 8) * 60 };
}
editor.onPointerDown({ button: 0, clientX: emptyScreen.x, clientY: emptyScreen.y, pointerId: 3, preventDefault() {} });
assert.equal(editor.wireDraft.via.length, 1, 'click adds a bend while wiring');
editor.finishWire({ partId: coil.id, termId: 'A1', point: { x: coil.x, y: coil.y + 23 } });
assert.ok(editor.board.wires.some(w => w.from.partId === source.id && w.to.partId === coil.id), 'wire committed');
const committed = editor.board.wires[editor.board.wires.length - 1];
if (committed.via) {
  assert.ok(committed.via.every(p => Number.isFinite(p.x) && Number.isFinite(p.y)), 'wire bends keep finite coordinates');
}
editor.draw();

// Every painter path: add a lamp and an auxiliary contact, then redraw.
editor.board.parts.push({ id: 'lamp1', type: 'lamp', x: 700, y: 520, ...partDefaults('lamp') });
editor.board.parts.push({ id: 'no1', type: 'contactNO', x: 700, y: 620, ...partDefaults('contactNO'), tag: 'KM1' });
editor.recompute();
editor.draw();

// Zoom, pan, templates, protection, undo/redo and persistence.
editor.zoomBy(1.4);
editor.focusSection('main');
editor.focusSection('control');
editor.focusSection('all');
editor.minimapPanTo({ x: 470, y: 700 });
editor.updatePart(km1.id, { rot: 90 });
assert.equal(km1.rot, 90, 'rotation updates on the part');
const rotatedHit = editor.terminalAt({ x: km1.x + 93, y: km1.y + 25 });
assert.ok(rotatedHit && rotatedHit.partId === km1.id && rotatedHit.termId === '1', 'rotated terminal is hittable');
assert.equal(editor.partAt({ x: km1.x + 52, y: km1.y + 77 }).id, km1.id, 'rotated part bounds are hittable');
editor.draw();
editor.updatePart(km1.id, { rot: 0 });
editor.loadTemplate('blank');
editor.draw();
editor.clearBoard();
assert.equal(editor.board.parts.length, 0, 'clear removes the board');
editor.undo();
assert.ok(editor.board.parts.length > 0, 'undo restores the cleared board');
editor.redo();
assert.equal(editor.board.parts.length, 0, 'redo clears again');
editor.loadTemplate('selfHold');
assert.equal(editor.saveNow(), true, 'save works');
editor.resetProtection();

// Meter template: power flows, energy accumulates, reset clears it.
editor.loadTemplate('metering');
const meter = editor.board.parts.find(p => p.type === 'meter1');
assert.ok(meter && editor.sim.parts[meter.id].meter, 'meter is simulated');
editor.accumulateEnergy(1);
assert.ok(meter.energy > 0, 'meter energy accumulates');
editor.updatePart(meter.id, { energy: 0 });
assert.equal(editor.board.parts.find(p => p.type === 'meter1').energy, 0, 'meter energy resets');
editor.draw();

// Low-voltage electronics: a DC supply, resistor and LED solve in the DC
// solver, and editing the supply/resistance updates the LED state.
const dcParts = [
  { id: 'dv', type: 'dcSupply', x: 60, y: 100, ...partDefaults('dcSupply') },
  { id: 'dr', type: 'resistor', x: 220, y: 120, ...partDefaults('resistor'), resistance: 330 },
  { id: 'dled', type: 'led', x: 360, y: 110, ...partDefaults('led') },
];
const dcWires = [
  { id: 'dw1', from: { partId: 'dv', termId: '+' }, to: { partId: 'dr', termId: '1' } },
  { id: 'dw2', from: { partId: 'dr', termId: '2' }, to: { partId: 'dled', termId: 'A' } },
  { id: 'dw3', from: { partId: 'dled', termId: 'K' }, to: { partId: 'dv', termId: '-' }, via: [{ x: 440, y: 260 }, { x: 116, y: 260 }] },
];
editor.setBoard({ parts: dcParts, wires: dcWires }, { resetView: true, silent: true });
assert.ok(editor.dcSim.ok, 'DC solver runs');
assert.ok(editor.dcSim.parts.dled.lit, 'LED lights');
assert.ok(editor.dcSim.parts.dled.current > 0.001, 'LED current flows');
editor.draw();
editor.updatePart('dv', { voltage: 3 });
assert.ok(editor.dcSim.parts.dled.current < 0.02, 'lower voltage reduces LED current');
const beforeBlue = editor.dcSim.parts.dled.current;
editor.updatePart('dled', { color: '#3b82f6', vf: 3.2 });
assert.equal(editor.board.parts.find(p => p.id === 'dled').color, '#3b82f6', 'LED palette colour updates');
assert.ok(editor.dcSim.parts.dled.current < beforeBlue, 'blue LED has a larger forward drop');
editor.loadTemplate('electronics');
const tplLed = editor.board.parts.find(p => p.type === 'led');
assert.ok(tplLed && editor.dcSim.parts[tplLed.id].lit, 'electronics template LED lights');
editor.draw();

editor.loadTemplate('timer555');
const timer = editor.board.parts.find(p => p.type === 'ne555');
assert.ok(timer && editor.dcSim.parts[timer.id].kind === 'ne555', '555 template loads');
let lastOut = editor.dcSim.parts[timer.id].out;
let timerEdges = 0;
for (let i = 0; i < 500; i++) {
  editor.transientStep(0.002);
  const out = editor.dcSim.parts[timer.id].out;
  if (out !== lastOut) timerEdges++;
  lastOut = out;
}
assert.ok(timerEdges >= 2, '555 template blinks');
editor.draw();

// An op-amp without a DC supply has no operating-point state; it must still
// paint (this used to throw reading out.toFixed on the AC zero-result).
editor.setBoard({ parts: [{ id: 'oa', type: 'opamp', x: 200, y: 200, ...partDefaults('opamp') }], wires: [] }, { resetView: true, silent: true });
assert.equal(editor.dcSim.ok, false);
editor.draw();
editor.dispose();

// Boards saved while the early drag bug existed carry {x,y} objects in the
// coordinate fields; loading must recover the numeric values.
localStorage.setItem('dsh.electric-lab.v1.repair', JSON.stringify({
  v: 1,
  parts: [{ id: 'p1', type: 'lamp', x: { x: 120 }, y: { y: 220 } }],
  wires: [],
}));
const repaired = new LabEditor(canvas, host, {
  sessionId: 'repair',
  tr: (key) => key,
  lang: 'zh',
  onStatus: () => {},
  onSelection: () => {},
  onToast: () => {},
});
assert.equal(repaired.board.parts[0].x, 120, 'repairs an object x coordinate');
assert.equal(repaired.board.parts[0].y, 220, 'repairs an object y coordinate');
repaired.dispose();

// Older kWh meters exposed terminals 1/2/3/4 on their sides; loading one
// migrates its wires to the new bottom strip (1/3/4/5).
localStorage.setItem('dsh.electric-lab.v1.legacy-meter', JSON.stringify({
  v: 1,
  parts: [
    { id: 'm', type: 'meter1', x: 120, y: 100 },
    { id: 'l', type: 'lamp', x: 420, y: 140 },
  ],
  wires: [{ id: 'w1', from: { partId: 'm', termId: '2' }, to: { partId: 'l', termId: '1' } }],
}));
const legacy = new LabEditor(canvas, host, {
  sessionId: 'legacy-meter',
  tr: (key) => key,
  lang: 'zh',
  onStatus: () => {},
  onSelection: () => {},
  onToast: () => {},
});
assert.equal(legacy.board.wires[0].from.termId, '3', 'old meter terminal 2 migrates to 3');
assert.equal(legacy.board.parts[0].meterLayout, 2, 'legacy meter is marked migrated');
legacy.dispose();

console.log('ui smoke: shell render, canvas draw, pointer, wiring, templates, undo, persist OK');
