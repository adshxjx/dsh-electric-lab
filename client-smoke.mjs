import assert from 'node:assert/strict';

let opened = null;
const captured = [];
globalThis.window = {
  __ModuleLoader__: {
    load(definition) { captured.push(definition); },
  },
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

const ReactStub = {
  createElement: (type, props, ...children) => ({ type, props, children }),
  useState: (initial) => [initial, () => {}],
  useEffect: () => {},
  useRef: () => ({ current: null }),
  useMemo: (factory) => factory(),
  Component: class { constructor(props) { this.props = props; this.state = {}; } setState(next) { this.state = { ...this.state, ...next }; } },
  Fragment: 'fragment',
};

await import('../client.js');
assert.equal(captured.length, 1, 'one client definition');
assert.equal(captured[0].id, 'dsh-electric-lab');

const plugin = captured[0].factory(() => ReactStub);
assert.ok(plugin && typeof plugin.apply === 'function');
assert.deepEqual(plugin.inject, ['slots', 'sidebarRight', 'sidebarRightTabs']);

const registered = [];
const injected = [];
const ctx = {
  slots: {
    inject(key, callback) {
      injected.push(key);
      return callback();
    },
    register(definition) {
      registered.push(definition);
      return () => {};
    },
  },
  sidebarRightTabs: {
    register(definition) {
      registered.push({ tab: definition });
      return () => {};
    },
  },
  sidebarRight: { openTab(kind) { opened = kind; } },
  get: () => ({ getLocale: () => ({ active: 'zh' }), subscribe: () => () => {} }),
};

const dispose = plugin.apply(ctx);
assert.deepEqual(injected.sort(), ['conversation.input.left', 'sidebar.right.pane.tab']);
assert.ok(registered.some(item => item.tab && item.tab.kind === 'electric-lab'), 'tab type registered');
assert.ok(registered.some(item => item.name === 'sidebar.right.pane.tab' && item.key === 'dsh-electric-lab/view'), 'tab body registered');
assert.ok(registered.some(item => item.name === 'conversation.input.left'), 'composer open button registered');
assert.equal(typeof dispose, 'function');
dispose();

console.log('client smoke: factory, registrations and dispose OK');
