import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const canvasKit = require(require.resolve('@napi-rs/canvas', { paths: [path.join(process.env.DSH_PROFILE_DIR, 'node_modules')] }));
const { createCanvas, Path2D } = canvasKit;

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
globalThis.Path2D = Path2D;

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
const plugin = captured.factory(() => ReactStub);
const { LabEditor, partDefaults } = plugin.__test;

function makeEditor(width, height) {
  const canvas = createCanvas(width * 2, height * 2);
  canvas.style = {};
  canvas.isConnected = true;
  canvas.addEventListener = () => {};
  canvas.removeEventListener = () => {};
  canvas.getBoundingClientRect = () => ({ left: 0, top: 0, width, height });
  canvas.focus = () => {};
  canvas.setPointerCapture = () => {};
  canvas.releasePointerCapture = () => {};
  canvas.hasPointerCapture = () => false;
  const host = {
    getBoundingClientRect: () => ({ left: 0, top: 0, width, height }),
    contains: () => true,
  };
  const editor = new LabEditor(canvas, host, {
    sessionId: `render-${width}x${height}`,
    tr: (key) => key,
    lang: 'zh',
    onStatus: () => {},
    onSelection: () => {},
    onToast: () => {},
  });
  return { editor, canvas };
}

const outDir = path.join(process.cwd(), 'tmp');
fs.mkdirSync(outDir, { recursive: true });

// 1. The default forward/reverse board fitted into a 520x760 sidebar.
{
  const { editor, canvas } = makeEditor(520, 760);
  editor.fit();
  editor.draw();
  fs.writeFileSync(path.join(outDir, 'board-fit.png'), canvas.toBuffer('image/png'));
  editor.focusInitial();
  editor.draw();
  fs.writeFileSync(path.join(outDir, 'board-default.png'), canvas.toBuffer('image/png'));
  const sb2 = editor.board.parts.find(p => p.label === 'SB2');
  sb2.pressed = true;
  editor.recompute();
  editor.draw();
  fs.writeFileSync(path.join(outDir, 'board-start.png'), canvas.toBuffer('image/png'));
  editor.dispose();
}

// 2. Close-up of the control ladder after self-holding.
{
  const { editor, canvas } = makeEditor(520, 760);
  const sb2 = editor.board.parts.find(p => p.label === 'SB2');
  sb2.pressed = true;
  editor.recompute();
  const sim = editor.sim;
  editor.hardware.coils = sim.coils;
  sb2.pressed = false;
  editor.recompute();
  const scale = 0.46;
  editor.view.scale = scale;
  editor.view.x = 940 * -scale + 30;
  editor.view.y = 500 * -scale + 70;
  editor.draw();
  fs.writeFileSync(path.join(outDir, 'board-ladder.png'), canvas.toBuffer('image/png'));
  editor.dispose();
}

// 3. A free-wiring draft close-up over the self-holding template.
{
  const { editor, canvas } = makeEditor(520, 760);
  editor.loadTemplate('selfHold');
  const source = editor.board.parts.find(p => p.type === 'source3');
  const motor = editor.board.parts.find(p => p.type === 'motor3');
  editor.startWire({ partId: motor.id, termId: 'U', point: { x: motor.x, y: motor.y + 43 } });
  editor.wireDraft.cursor = { x: source.x + 40, y: source.y + 220 };
  editor.view.scale = 0.62;
  editor.view.x = 60;
  editor.view.y = 120;
  editor.draw();
  fs.writeFileSync(path.join(outDir, 'board-wiring.png'), canvas.toBuffer('image/png'));
  editor.dispose();
}

// 4. A clean 588x262 board image used by the plugin detail preview.
{
  const { editor, canvas } = makeEditor(588, 262);
  editor.fit();
  editor.draw();
  fs.writeFileSync(path.join(process.cwd(), 'tmp', 'preview-board.png'), canvas.toBuffer('image/png'));
  editor.dispose();
}

// 5. A self-holding control close-up for the detail preview.
{
  const { editor, canvas } = makeEditor(588, 262);
  const sb2 = editor.board.parts.find(p => p.label === 'SB2');
  sb2.pressed = true;
  editor.recompute();
  editor.hardware.coils = editor.sim.coils;
  sb2.pressed = false;
  editor.recompute();
  editor.view.scale = 0.55;
  editor.view.x = 294 - 1450 * 0.55;
  editor.view.y = 131 - 760 * 0.55;
  editor.draw();
  fs.writeFileSync(path.join(process.cwd(), 'tmp', 'preview-control.png'), canvas.toBuffer('image/png'));
  editor.dispose();
}

// 6. Mirrored parts: terminals swap sides, labels stay upright.
{
  const { editor, canvas } = makeEditor(640, 360);
  const part = (id, type, x, y, extra = {}) => ({ id, type, x, y, ...partDefaults(type), ...extra });
  editor.setBoard({
    parts: [
      part('a', 'contact3', 40, 50, { label: 'KM1', tag: 'KM1' }),
      part('b', 'contact3', 200, 50, { label: 'KM1', tag: 'KM1', flipX: true }),
      part('c', 'coil', 40, 250, { label: 'KM1', tag: 'KM1' }),
      part('d', 'coil', 200, 250, { label: 'KM1', tag: 'KM1', flipX: true }),
      part('e', 'motor3', 390, 60, { label: 'M 3~' }),
      part('f', 'motor3', 390, 230, { label: 'M 3~', flipY: true }),
    ],
    wires: [],
  }, { resetView: true, silent: true });
  editor.focusInitial();
  editor.draw();
  fs.writeFileSync(path.join(process.cwd(), 'tmp', 'flip.png'), canvas.toBuffer('image/png'));
  editor.dispose();
}

// 7. The single-phase kWh meter template.
{
  const { editor, canvas } = makeEditor(760, 360);
  editor.loadTemplate('metering');
  editor.focusInitial();
  editor.accumulateEnergy(1);
  editor.draw();
  fs.writeFileSync(path.join(process.cwd(), 'tmp', 'metering.png'), canvas.toBuffer('image/png'));
  editor.dispose();
}

// 8. Low-voltage electronics symbols.
{
  const { editor, canvas } = makeEditor(1000, 500);
  const p = (id, type, x, y, extra = {}) => ({ id, type, x, y, ...partDefaults(type), ...extra });
  const v = p('v', 'dcSupply', 30, 30);
  const r = p('r', 'resistor', 210, 48);
  const led = p('led', 'led', 360, 40);
  const d = p('d', 'diode', 360, 150);
  const z = p('z', 'zener', 360, 230);
  const q = p('q', 'npn', 560, 40);
  const qp = p('qp', 'pnp', 700, 40);
  const ga = p('ga', 'gateAND', 40, 310);
  const go = p('go', 'gateOR', 180, 310);
  const gn = p('gn', 'gateNAND', 320, 310);
  const gr = p('gr', 'gateNOR', 460, 310);
  const gt = p('gt', 'gateNOT', 600, 310);
  const gx = p('gx', 'gateXOR', 740, 200);
  const gxn = p('gxn', 'gateXNOR', 880, 200);
  const oa = p('oa', 'opamp', 870, 40);
  const wires = [
    { id: 'w1', from: { partId: v.id, termId: '+' }, to: { partId: r.id, termId: '1' } },
    { id: 'w2', from: { partId: r.id, termId: '2' }, to: { partId: led.id, termId: 'A' } },
    { id: 'w3', from: { partId: led.id, termId: 'K' }, to: { partId: v.id, termId: '-' }, via: [{ x: 440, y: 120 }, { x: 86, y: 120 }] },
  ];
  editor.setBoard({ parts: [v, r, led, d, z, q, qp, oa, ga, go, gn, gr, gt, gx, gxn], wires }, { resetView: true, silent: true });
  editor.focusInitial();
  editor.draw();
  fs.writeFileSync(path.join(process.cwd(), 'tmp', 'electronics.png'), canvas.toBuffer('image/png'));
  editor.dispose();
}

// 9. NE555 astable template.
{
  const { editor, canvas } = makeEditor(1000, 520);
  editor.loadTemplate('timer555');
  editor.focusInitial();
  for (let i = 0; i < 300; i++) editor.transientStep(0.002);
  editor.draw();
  fs.writeFileSync(path.join(process.cwd(), 'tmp', 'timer555.png'), canvas.toBuffer('image/png'));
  editor.dispose();
}

// 10. Rotation: labels upright, terminals and wires rotated with the part.
{
  const { editor, canvas } = makeEditor(900, 460);
  const p = (id, type, x, y, rot, extra = {}) => ({ id, type, x, y, rot, ...partDefaults(type), ...extra });
  const src = p('src', 'source3', 80, 90, 90);
  const q = p('q', 'contact3', 330, 60, 90);
  const r = p('r', 'resistor', 500, 90, 90);
  const oa = p('oa', 'opamp', 620, 230, 90);
  const t = p('t', 'ne555', 700, 40, 90);
  editor.setBoard({
    parts: [src, q, r, oa, t],
    wires: [{ id: 'rw', from: { partId: 'src', termId: 'L1' }, to: { partId: 'r', termId: '1' }, via: [{ x: 300, y: 40 }, { x: 470, y: 40 }] }],
  }, { resetView: true, silent: true });
  editor.focusInitial();
  editor.draw();
  fs.writeFileSync(path.join(process.cwd(), 'tmp', 'rotation.png'), canvas.toBuffer('image/png'));
  editor.dispose();
}

// 11. CT ammeter in a single-phase branch.
{
  const { editor, canvas } = makeEditor(760, 300);
  const p = (id, type, x, y, extra = {}) => ({ id, type, x, y, ...partDefaults(type), ...extra });
  const s = p('s', 'source3', 40, 60);
  const ct = p('ct', 'ct100', 250, 90);
  const l = p('l', 'lamp', 480, 90);
  editor.setBoard({
    parts: [s, ct, l],
    wires: [
      { id: 'w1', from: { partId: 's', termId: 'L1' }, to: { partId: 'ct', termId: '1' } },
      { id: 'w2', from: { partId: 'ct', termId: '2' }, to: { partId: 'l', termId: '1' } },
      { id: 'w3', from: { partId: 'l', termId: '2' }, to: { partId: 's', termId: 'N' }, via: [{ x: 590, y: 240 }, { x: 170, y: 240 }] },
    ],
  }, { resetView: true, silent: true });
  editor.focusInitial();
  editor.draw();
  fs.writeFileSync(path.join(process.cwd(), 'tmp', 'ct.png'), canvas.toBuffer('image/png'));
  editor.dispose();
}

console.log('render-board: wrote board-fit.png, board-start.png, board-ladder.png, board-wiring.png, docs/preview-board.png');



