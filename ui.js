/* ==================================================================== */
/* Electric Lab — Canvas simulator UI (vanilla canvas + React chrome)    */
/* ==================================================================== */

const TAB_KIND = 'electric-lab';
const TAB_ID = 'dsh-electric-lab/view';
const STORE_PREFIX = 'dsh.electric-lab.v1';
const PACKAGE_NAME = 'dsh-electric-lab';

/* ----------------------------- copy ---------------------------------- */

const PART_NAMES = {
  source3: { zh: '三相电源', en: '3-phase supply' },
  breaker3: { zh: '断路器', en: 'Breaker' },
  fuse: { zh: '熔断器', en: 'Fuse' },
  switch1: { zh: '单极开关', en: 'SP switch' },
  contact3: { zh: '接触器主触点', en: 'Contactor poles' },
  contactNO: { zh: '辅助常开', en: 'Aux NO' },
  contactNC: { zh: '辅助常闭', en: 'Aux NC' },
  buttonNO: { zh: '常开按钮', en: 'NO button' },
  buttonNC: { zh: '常闭按钮', en: 'NC button' },
  coil: { zh: '接触器线圈', en: 'Contactor coil' },
  thermal3: { zh: '热继电器', en: 'Thermal relay' },
  thermalNC: { zh: '热继常闭', en: 'Thermal NC' },
  motor3: { zh: '三相电机', en: '3-phase motor' },
  meter1: { zh: '单相电能表', en: 'Single-phase kWh meter' },
  ct100: { zh: '互感电流表 100A', en: 'CT ammeter 100A' },
  dcSupply: { zh: '可调低压电源', en: 'Adjustable DC supply' },
  resistor: { zh: '电阻', en: 'Resistor' },
  diode: { zh: '二极管', en: 'Diode' },
  zener: { zh: '稳压二极管', en: 'Zener diode' },
  led: { zh: '发光二极管', en: 'LED' },
  npn: { zh: 'NPN 三极管', en: 'NPN transistor' },
  pnp: { zh: 'PNP 三极管', en: 'PNP transistor' },
  gateAND: { zh: '与门', en: 'AND gate' },
  gateOR: { zh: '或门', en: 'OR gate' },
  gateNAND: { zh: '与非门', en: 'NAND gate' },
  gateNOR: { zh: '或非门', en: 'NOR gate' },
  gateNOT: { zh: '非门', en: 'NOT gate' },
  gateXOR: { zh: '异或门', en: 'XOR gate' },
  gateXNOR: { zh: '同或门', en: 'XNOR gate' },
  capacitor: { zh: '电容', en: 'Capacitor' },
  ne555: { zh: 'NE555 定时器', en: 'NE555 timer' },
  opamp: { zh: '集成运放', en: 'Op-amp' },
  lamp: { zh: '指示灯', en: 'Lamp' },
};

const STRINGS = {
  zh: {
    view: '电工仿真',
    viewMode: '视图',
    viewAll: '全图',
    viewMain: '主回路',
    viewControl: '控制回路',
    subtitle: '自由布线 · 实时电气逻辑',
    template: '模板',
    tplForwardReverse: '正反转互锁',
    tplSelfHold: '自锁控制',
    tplJog: '点动控制',
    tplMetering: '电能表计量',
    tplElectronics: 'LED 限流',
    tplTimer555: '555 闪烁',
    tplBlank: '空白画板',
    components: '元件库',
    power: '电源',
    command: '主令电器',
    contactor: '接触器',
    metering: '计量',
    electronics: '电子元件',
    semiconductor: '半导体',
    logic: '逻辑门',
    load: '负载',
    select: '选择',
    wire: '接线',
    undo: '撤销',
    redo: '重做',
    fit: '适应画布',
    zoomIn: '放大',
    zoomOut: '缩小',
    help: '帮助',
    save: '保存',
    saved: '已保存',
    savedTip: '画板已保存到本会话',
    templateLoaded: '模板已载入',
    boardCleared: '画板已清空',
    breakerClosed: 'QF 合闸',
    breakerOpened: 'QF 分闸',
    switchClosed: 'QS 合闸',
    switchOpened: 'QS 分闸',
    fuseReplaced: '已更换熔断器',
    thermalManualTrip: 'FR 手动脱扣',
    thermalReset: 'FR 复位',
    reset: '复位保护',
    resetDone: '保护状态已复位',
    clear: '清空',
    delete: '删除',
    close: '关闭',
    status: '运行状态',
    details: '详情',
    powerLabel: '三相电源',
    lineVoltage: '线电压',
    frequency: '频率',
    sourceCurrent: '电源电流',
    motor: '电动机',
    forward: '正转',
    reverse: '反转',
    stopped: '停转',
    running: '运转',
    coil: '线圈',
    energized: '吸合',
    released: '释放',
    selfHolding: '自锁保持',
    interlock: '互锁',
    shortCircuit: '短路',
    shortHint: '相间短路！保护即将动作',
    openLoop: '断路',
    unstable: '接触器抖动',
    unstableHint: '互锁冲突：两个方向不能同时吸合',
    noSource: '缺少三相电源',
    overload: '过载',
    protection: '保护动作',
    breakerTripped: 'QF 跳闸（短路保护）',
    fuseBlown: 'FU 熔断',
    thermalTripped: 'FR 过载脱扣',
    idle: '待机',
    wireLive: '带电',
    unconnected: '悬空端子',
    unconnectedHint: '有端子没有接线，回路无法闭合',
    controlOpen: '控制回路断路',
    controlOpenHint: '已按下起动按钮，但线圈没有得到电压，检查停止按钮、热继常闭和线圈回路',
    phaseLoss: '主回路缺相',
    mainOpen: '主回路断路',
    mainOpenHint: '接触器已吸合，但电动机绕组没有电流，检查主回路接线与熔断器',
    interlockBlocked: '互锁阻止',
    interlockHint: '另一方向接触器吸合，常闭触点断开，本方向无法起动',
    selfHoldHint: '松开起动按钮后，并联的常开触点维持线圈吸合',
    hintIdle: '从元件库拖入元件；点住端子拉到另一个端子接线。滚轮缩放，拖动空白平移；用“视图”切换主回路或控制回路。',
    hintWire: '依次点击两个端子完成接线；接线途中点击空白处可加拐点，右键删除拐点，Esc 取消。',
    hintButton: '按住按钮为点动，短按为起动；松开后由自锁触点保持。',
    hintSelect: '拖动元件移动；点击端子也能开始接线；选中后可在属性卡里左旋/右旋 90°。',
    hintEmpty: '画板是空的。从左侧元件库拖入三相电源和电机，或选择一个模板。',
    emptyTitle: '空白画板',
    hintZoom: '当前缩放较小，接线时建议放大（滚轮或 + 按钮）。',
    hintFirst: '先合上断路器 QF，再按住绿色起动按钮 SB2。',
    propLabel: '标签',
    propTag: '线圈代号',
    propRating: '额定电流 A',
    propVoltage: '输出电压 V',
    propResistance: '阻值 Ω',
    propBeta: '放大倍数 β',
    propZener: '稳压值 V',
    propCapacitance: '容量 µF',
    propGain: '开环增益',
    ledColor: 'LED 颜色',
    ledVf: '正向压降',
    propSetting: '整定电流 A',
    propLive: '电压',
    propCurrent: '电流',
    noSelection: '点选一个元件或一根导线查看参数。',
    selectedWire: '导线',
    deletePart: '删除元件',
    flipX: '水平翻转',
    flipY: '垂直翻转',
    rotateLeft: '左旋90°',
    rotateRight: '右旋90°',
    resetRotation: '复位',
    deleteHint: '删除请按 Delete 或点顶部垃圾桶；拖动元件可移动。',
    deleteWire: '删除导线',
    helpTitle: '电工仿真实验台',
    helpLines: [
      '1. 元件库：把断路器、单极开关、单相电能表、互感电流表、接触器、按钮、线圈、热继电器与电机拖到画布，或载入内置模板。',
      '2. 低压电子：可调 1–15V 电源、可编辑电阻/电容、二极管/稳压管/LED、NPN/PNP 三极管（β 可调）、与/或/非/与非/或非/异或/同或门、NE555 定时器和集成运放；LED 属性卡可选红/橙/黄/绿/蓝/白，正向压降会随颜色变化。DC 电路以第一个低压电源的负极为地。',
      '2. 接线：点住一个端子再点另一个端子。接线途中点击空白处加拐点，右键撤销拐点，Esc 取消。',
      '3. 操作：按住按钮是点动；短按是起动。断路器点击可合闸；熔断器熔断后点击可更换。',
      '4. 物理：按真实控制逻辑求解线圈电压、触点状态和电机相序。绿色/黄色/红色导线表示 L1/L2/L3 相位，亮点表示电流。',
      '5. 反馈：短路、断路、过载、自锁、互锁与失压都会在状态栏提示；保护动作后可用“复位保护”恢复。',
      '6. 快捷键：V 选择、W 接线、Delete 删除、Ctrl+Z 撤销、F 适应画布。',
      '7. 旋转：选中元件后，用属性卡的“左旋90°/右旋90°”调整方向，端子、导线和文字会一起更新；“复位”可恢复 0°。',
      '8. 电能表：数字窗在上方，端子 1/3 为相线进/出，4/5 为中性线进/出；选中后可清零 kWh。',
    ],
    threePhase: '三相 380V · 50Hz',
    coilShort: '线圈',
    unconnectedCount: '个悬空端子',
    isolated: '未接线元件',
    resetEnergy: '清零',
    meterWiringHint: '端子 1/3 为相线进/出，4/5 为中性线进/出。',
    ctHint: '一次侧 1/2 串入被测相线；变比 20:1，最大 100A，二次侧内置电流表。',
    dcGroundHint: '低压电路以第一个可调电源的负极为地；逻辑门由该电源隐式供电。',
    dcHint: '低压电路：拖动电阻、三极管和门电路并接线；LED、三极管和逻辑电平会实时变化。',
    resetHint: '短路后断路器会跳闸；点击“复位保护”重新合闸。',
    fullscreenHint: '窄面板可点击右上角的全屏按钮放大画布。',
    tapToOpen: '打开电工仿真',
    partsCount: '个元件',
    wiresCount: '根导线',
    saveFailed: '无法保存画板',
  },
  en: {
    view: 'Electric lab',
    viewMode: 'View',
    viewAll: 'Overview',
    viewMain: 'Main circuit',
    viewControl: 'Control circuit',
    subtitle: 'Free wiring · live electrical logic',
    template: 'Template',
    tplForwardReverse: 'Forward / reverse interlock',
    tplSelfHold: 'Self-holding',
    tplJog: 'Jog control',
    tplMetering: 'kWh metering',
    tplElectronics: 'LED current limit',
    tplTimer555: '555 blinker',
    tplBlank: 'Blank board',
    components: 'Parts',
    power: 'Power',
    command: 'Pilot devices',
    contactor: 'Contactors',
    metering: 'Metering',
    electronics: 'Electronics',
    semiconductor: 'Semiconductors',
    logic: 'Logic gates',
    load: 'Loads',
    select: 'Select',
    wire: 'Wire',
    undo: 'Undo',
    redo: 'Redo',
    fit: 'Fit board',
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    help: 'Help',
    save: 'Save',
    saved: 'Saved',
    savedTip: 'Board saved to this session',
    templateLoaded: 'Template loaded',
    boardCleared: 'Board cleared',
    breakerClosed: 'QF closed',
    breakerOpened: 'QF opened',
    switchClosed: 'QS closed',
    switchOpened: 'QS opened',
    fuseReplaced: 'Fuse replaced',
    thermalManualTrip: 'FR tripped manually',
    thermalReset: 'FR reset',
    reset: 'Reset protection',
    resetDone: 'Protection reset',
    clear: 'Clear',
    delete: 'Delete',
    close: 'Close',
    status: 'Status',
    details: 'Details',
    powerLabel: 'Supply',
    lineVoltage: 'Line voltage',
    frequency: 'Frequency',
    sourceCurrent: 'Supply current',
    motor: 'Motor',
    forward: 'Forward',
    reverse: 'Reverse',
    stopped: 'Stopped',
    running: 'Running',
    coil: 'Coil',
    energized: 'Picked up',
    released: 'Released',
    selfHolding: 'Self-holding',
    interlock: 'Interlock',
    shortCircuit: 'Short circuit',
    shortHint: 'Phase-to-phase short! Protection will act',
    openLoop: 'Open circuit',
    unstable: 'Contactor chatter',
    unstableHint: 'Interlock conflict: both directions cannot pick up',
    noSource: 'No three-phase supply',
    overload: 'Overload',
    protection: 'Protection',
    breakerTripped: 'QF tripped (short circuit)',
    fuseBlown: 'FU blown',
    thermalTripped: 'FR overload trip',
    idle: 'Idle',
    wireLive: 'Live',
    unconnected: 'Unconnected terminals',
    unconnectedHint: 'A terminal has no wire, so the loop cannot close',
    controlOpen: 'Open control circuit',
    controlOpenHint: 'A start button is pressed but the coil gets no voltage; check the stop button, thermal NC and coil return',
    phaseLoss: 'Main circuit phase loss',
    mainOpen: 'Open main circuit',
    mainOpenHint: 'The contactor is picked up but no motor winding current flows; check the main-circuit wiring and fuses',
    interlockBlocked: 'Interlock active',
    interlockHint: 'The other contactor is picked up and its NC contact blocks this direction',
    selfHoldHint: 'When the start button is released, the parallel NO contact keeps the coil energized',
    hintIdle: 'Drag parts from the library; drag between terminals to wire. Wheel zooms, drag empty space to pan; use View for the main or control circuit.',
    hintWire: 'Click two terminals to wire. Click empty space to add a bend, right-click to remove it, Esc cancels.',
    hintButton: 'Hold for jog, tap to start; self-holding keeps the coil after release.',
    hintSelect: 'Drag parts to move; clicking a terminal also starts a wire; select a part to rotate it 90° left or right in its card.',
    hintEmpty: 'The board is empty. Drag a supply and a motor from the parts library, or load a template.',
    emptyTitle: 'Empty board',
    hintZoom: 'The view is zoomed out; zoom in (wheel or +) before wiring.',
    hintFirst: 'Close QF first, then hold the green start button SB2.',
    propLabel: 'Label',
    propTag: 'Contactor tag',
    propRating: 'Rating A',
    propVoltage: 'Output V',
    propResistance: 'Resistance Ω',
    propBeta: 'Current gain β',
    propZener: 'Zener V',
    propCapacitance: 'Capacitance µF',
    propGain: 'Open-loop gain',
    ledColor: 'LED colour',
    ledVf: 'Forward drop',
    propSetting: 'Setting A',
    propLive: 'Voltage',
    propCurrent: 'Current',
    noSelection: 'Select a part or a wire to inspect it.',
    selectedWire: 'Wire',
    deletePart: 'Delete part',
    flipX: 'Flip horizontally',
    flipY: 'Flip vertically',
    rotateLeft: 'Rotate left 90°',
    rotateRight: 'Rotate right 90°',
    resetRotation: 'Reset',
    deleteHint: 'Press Delete or use the toolbar bin to remove; drag a part to move it.',
    deleteWire: 'Delete wire',
    helpTitle: 'Electrical lab',
    helpLines: [
      '1. Parts: drag breakers, a single-pole switch, a single-phase kWh meter, a CT ammeter, contactors, buttons, coils, thermal relays and motors onto the canvas, or load a template.',
      '2. Low voltage: 1–15V adjustable supply, editable resistor/capacitor, diode/Zener/LED, NPN/PNP transistors with adjustable β, AND/OR/NOT/NAND/NOR/XOR/XNOR gates, the NE555 timer and an op-amp. The LED card has a red/orange/yellow/green/blue/white palette; its forward drop changes with the chosen colour. DC circuits use the first low-voltage supply negative as ground.',
      '2. Wiring: click a terminal, then another. Click empty space to add a bend, right-click to remove it, Esc cancels.',
      '3. Operation: hold a button to jog; tap to start. Click a breaker to close it; click a blown fuse to replace it.',
      '4. Physics: solves coil voltages, contact states and motor phase sequence. Amber/green/red wires mark L1/L2/L3 phases; moving dots show current.',
      '5. Feedback: shorts, open circuits, overload, self-holding and interlocking appear in the status bar. Use Reset protection after a trip.',
      '6. Keys: V select, W wire, Delete remove, Ctrl+Z undo, F fit.',
      '7. Rotation: select a part and use Rotate left/right 90° in its card; terminals, wires and labels follow. Reset returns it to 0°.',
      '8. kWh meter: the register is on top; terminals 1/3 are line in/out and 4/5 neutral in/out. Select it to reset the kWh reading.',
    ],
    threePhase: '3-phase 380V · 50Hz',
    coilShort: 'Coil',
    unconnectedCount: 'unconnected terminal(s)',
    isolated: 'unwired part(s)',
    resetEnergy: 'Reset',
    meterWiringHint: 'Terminals 1/3 are line in/out; 4/5 are neutral in/out.',
    ctHint: 'Primary 1/2 goes in series with the measured line; 20:1 ratio, 100A max, built-in secondary ammeter.',
    dcGroundHint: 'The first adjustable supply negative is DC ground; logic gates are powered from that supply implicitly.',
    dcHint: 'Low-voltage circuit: wire resistors, transistors and gates; LEDs, transistor state and logic levels update live.',
    resetHint: 'A short trips the breaker; use Reset protection to close it again.',
    fullscreenHint: 'Use the sidebar fullscreen control for a larger canvas.',
    tapToOpen: 'Open electric lab',
    partsCount: 'parts',
    wiresCount: 'wires',
    saveFailed: 'Could not save the board',
  },
};

function resolveLang(locale) {
  let id = '';
  try {
    const snap = locale && locale.getLocale ? locale.getLocale() : null;
    id = (snap && snap.active) || '';
  } catch { /* ignore */ }
  if (!id && typeof navigator !== 'undefined') id = navigator.language || '';
  return /^zh/i.test(id) ? 'zh' : 'en';
}

function trOf(lang) {
  const dict = STRINGS[lang] || STRINGS.en;
  return (key) => (Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : (STRINGS.en[key] || key));
}

/* --------------------------- palette copy ---------------------------- */

const PALETTE_GROUPS = [
  { key: 'power', items: ['source3', 'dcSupply', 'breaker3', 'fuse'] },
  { key: 'command', items: ['switch1', 'buttonNO', 'buttonNC', 'thermalNC'] },
  { key: 'contactor', items: ['contact3', 'contactNO', 'contactNC', 'coil'] },
  { key: 'metering', items: ['meter1', 'ct100'] },
  { key: 'electronics', items: ['resistor', 'capacitor', 'diode', 'zener', 'led'] },
  { key: 'semiconductor', items: ['npn', 'pnp', 'ne555', 'opamp'] },
  { key: 'logic', items: ['gateAND', 'gateOR', 'gateNOT', 'gateNAND', 'gateNOR', 'gateXOR', 'gateXNOR'] },
  { key: 'load', items: ['thermal3', 'motor3', 'lamp'] },
];

const TEMPLATES = buildTemplates();
const LED_COLORS = [
  { zh: '红', en: 'Red', color: '#ef4444', vf: 1.8 },
  { zh: '橙', en: 'Orange', color: '#fb923c', vf: 2.0 },
  { zh: '黄', en: 'Yellow', color: '#facc15', vf: 2.1 },
  { zh: '绿', en: 'Green', color: '#22c55e', vf: 2.2 },
  { zh: '蓝', en: 'Blue', color: '#3b82f6', vf: 3.2 },
  { zh: '白', en: 'White', color: '#f8fafc', vf: 3.2 },
];

const TEMPLATE_ORDER = ['forwardReverse', 'selfHold', 'jog', 'metering', 'electronics', 'timer555', 'blank'];

/* ------------------------------ colors ------------------------------- */

const C = {
  bg: '#0a1120',
  bg2: '#0e1a2e',
  grid: 'rgba(148,163,184,0.10)',
  gridMajor: 'rgba(148,163,184,0.20)',
  body: '#101c31',
  bodySelected: '#152947',
  edge: '#33475f',
  edgeHi: '#64748b',
  text: '#e6edf7',
  muted: '#93a4bd',
  faint: '#5b6b84',
  amber: '#f5a524',
  yellow: '#f7c948',
  green: '#34d399',
  red: '#ef4444',
  cyan: '#38bdf8',
  violet: '#a78bfa',
  steel: '#c7d3e3',
  dead: '#4b5b73',
};

const PHASE_ANGLES = [0, -120, 120];
const PHASE_COLORS = [C.yellow, C.green, C.red];

function phaseIndexOf(angle) {
  let best = 0;
  let bestDiff = Infinity;
  for (let i = 0; i < PHASE_ANGLES.length; i++) {
    let d = Math.abs(angle - PHASE_ANGLES[i]);
    d = Math.min(d, 360 - d);
    if (d < bestDiff) { bestDiff = d; best = i; }
  }
  return best;
}

function phaseColor(angle, magnitude) {
  if (!(magnitude > 18)) return C.dead;
  const base = PHASE_COLORS[phaseIndexOf(angle)];
  return base;
}

/* ------------------------------- utils ------------------------------- */

function roundRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function fmtAmp(value) {
  if (!Number.isFinite(value)) return '0.00 A';
  return value >= 100 ? `${value.toFixed(0)} A` : value >= 10 ? `${value.toFixed(1)} A` : value >= 1 ? `${value.toFixed(2)} A` : `${(value * 1000).toFixed(0)} mA`;
}

function fmtVolt(value) {
  if (!Number.isFinite(value)) return '0 V';
  return `${value >= 100 ? value.toFixed(0) : value.toFixed(1)} V`;
}

function boardKey(sessionId) {
  return `${STORE_PREFIX}.${sessionId || 'board'}`;
}

function cloneBoard(board) {
  return JSON.parse(JSON.stringify(board));
}

function emptyBoard() {
  return { parts: [], wires: [] };
}

function nextCounter(parts, wires) {
  let p = 0;
  let w = 0;
  for (const part of parts) {
    const n = Number(String(part.id).replace(/\D/g, ''));
    if (Number.isFinite(n)) p = Math.max(p, n);
  }
  for (const wire of wires) {
    const n = Number(String(wire.id).replace(/\D/g, ''));
    if (Number.isFinite(n)) w = Math.max(w, n);
  }
  return { part: p, wire: w };
}

/* ------------------------------ pen ---------------------------------- */

function makePen(ctx, scale, opts = {}) {
  const pen = {
    ctx,
    scale,
    time: opts.time || 0,
    preview: !!opts.preview,
    visuals: opts.visuals || {},
    hoverTerm: opts.hoverTerm || null,
    draftFrom: opts.draftFrom || null,
    draftTarget: opts.draftTarget || null,
    unconnected: opts.unconnected || new Set(),
    selected: opts.selected || null,
    mirrorX: 1,
    mirrorY: 1,
    rot: 0,
    detail: !opts.preview && scale > 0.55,
    lw(value = 1.6) {
      return Math.max(value, 1.05 / scale);
    },
    dot() {
      return Math.max(2.4, 2.9 / scale);
    },
    text(x, y, str, options = {}) {
      if (pen.preview || str === undefined || str === null || str === '') return;
      const size = options.size || 11;
      const weight = options.weight || 500;
      ctx.save();
      ctx.translate(x, y);
      // Cancel the part's rotation/mirror so labels stay upright and readable.
      if (pen.rot) ctx.rotate((-pen.rot * Math.PI) / 180);
      if (pen.mirrorX !== 1 || pen.mirrorY !== 1) ctx.scale(pen.mirrorX, pen.mirrorY);
      ctx.font = `${weight} ${size}px ui-sans-serif, system-ui, -apple-system, "Segoe UI", "Microsoft YaHei", sans-serif`;
      ctx.fillStyle = options.color || C.text;
      let align = options.align || 'center';
      let baseline = options.baseline || 'middle';
      if (pen.mirrorX < 0) align = align === 'left' ? 'right' : align === 'right' ? 'left' : align;
      if (pen.mirrorY < 0) baseline = baseline === 'top' ? 'bottom' : baseline === 'bottom' ? 'top' : baseline;
      ctx.textAlign = align;
      ctx.textBaseline = baseline;
      if (options.alpha !== undefined) ctx.globalAlpha = options.alpha;
      ctx.fillText(String(str), 0, 0);
      ctx.restore();
    },
    line(x1, y1, x2, y2, color = C.steel, width = 1.6) {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = color;
      ctx.lineWidth = pen.lw(width);
      ctx.lineCap = 'round';
      ctx.stroke();
    },
    polyline(points, color = C.steel, width = 1.6) {
      if (!points.length) return;
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) ctx.lineTo(points[i].x, points[i].y);
      ctx.strokeStyle = color;
      ctx.lineWidth = pen.lw(width);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();
    },
  };
  return pen;
}

/* --------------------------- part painters --------------------------- */

function paintBody(pen, part, w, h, radius = 9, stroke = C.edge) {
  const ctx = pen.ctx;
  roundRect(ctx, part.x, part.y, w, h, radius);
  const fill = pen.selected && pen.selected === part.id ? C.bodySelected : C.body;
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = pen.lw(1.5);
  ctx.stroke();
}

function terminalState(pen, state, termId) {
  const phasor = state && state.terminalPhasor ? state.terminalPhasor[termId] : null;
  const mag = phasor ? Math.hypot(phasor.re, phasor.im) : 0;
  const angle = phasor ? (Math.atan2(phasor.im, phasor.re) * 180) / Math.PI : 0;
  return { mag, angle, color: phaseColor(angle, mag) };
}

function paintTerminals(pen, part, def, state) {
  const ctx = pen.ctx;
  const r = pen.dot();
  for (const term of def.terminals) {
    const key = `${part.id}:${term.id}`;
    const tx = part.x + term.x;
    const ty = part.y + term.y;
    const ts = terminalState(pen, state, term.id);
    const hot = pen.hoverTerm === key || pen.draftFrom === key || pen.draftTarget === key;
    ctx.beginPath();
    ctx.arc(tx, ty, r, 0, Math.PI * 2);
    ctx.fillStyle = '#0a1120';
    ctx.fill();
    ctx.strokeStyle = hot ? C.cyan : ts.color;
    ctx.lineWidth = pen.lw(hot ? 2.4 : 1.7);
    ctx.stroke();
    if (pen.unconnected.has(key)) {
      ctx.beginPath();
      ctx.arc(tx, ty, r + pen.lw(2.4), 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(245,165,36,0.75)';
      ctx.lineWidth = pen.lw(1.2);
      ctx.setLineDash([pen.lw(2), pen.lw(2.5)]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    if (hot) {
      ctx.beginPath();
      ctx.arc(tx, ty, r + pen.lw(4.2), 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(56,189,248,0.35)';
      ctx.lineWidth = pen.lw(2);
      ctx.stroke();
    }
    if (pen.detail && part.type !== 'meter1' && part.type !== 'ne555' && part.type !== 'opamp' && (hot || pen.scale > 0.8)) {
      const dx = term.side === 'left' ? -14 : term.side === 'right' ? 14 : 0;
      const dy = term.side === 'top' ? -14 : term.side === 'bottom' ? 14 : 0;
      pen.text(tx + dx, ty + dy, term.label, { size: 9.5, color: hot ? C.cyan : C.muted });
    }
  }
}

function paintPins(pen, part, def) {
  for (const term of def.terminals) {
    const tx = part.x + term.x;
    const ty = part.y + term.y;
    const dx = term.side === 'left' ? 13 : term.side === 'right' ? -13 : 0;
    const dy = term.side === 'top' ? 13 : term.side === 'bottom' ? -13 : 0;
    pen.line(tx + dx, ty + dy, tx, ty, C.faint, 1.4);
  }
}

function paintLabel(pen, part, text, options = {}) {
  pen.text(part.x + (options.dx !== undefined ? options.dx : (PART_DEFS[part.type].w / 2)), part.y + (options.dy !== undefined ? options.dy : -12), text, {
    size: options.size || 12,
    weight: options.weight || 600,
    color: options.color || C.text,
  });
}

function paintSource3(pen, part, state) {
  const def = PART_DEFS.source3;
  const w = def.w;
  const h = def.h;
  const live = !!(state && Math.max(...Object.values(state.terminalVoltage || { x: 0 })) > 40);
  paintBody(pen, part, w, h, 10, live ? C.amber : C.edge);
  const ctx = pen.ctx;
  if (normalizeRotation(part.rot) % 180 === 0) {
    pen.text(part.x + w / 2, part.y + 16, pen.preview ? '' : '380V · 50Hz', { size: 9.5, color: C.muted });
  }
  ['L1', 'L2', 'L3'].forEach((name, i) => {
    const cy = part.y + [36, 71, 106][i];
    pen.text(part.x + 20, cy, name, { size: 11, weight: 600, color: PHASE_COLORS[i], align: 'left' });
    ctx.beginPath();
    const start = part.x + w - 62;
    const end = part.x + w - 24;
    for (let k = 0; k <= 24; k++) {
      const t = k / 24;
      const px = start + (end - start) * t;
      const py = cy + Math.sin(t * Math.PI * 2) * 7;
      if (k === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = PHASE_COLORS[i];
    ctx.lineWidth = pen.lw(1.9);
    ctx.stroke();
  });
  const ny = part.y + 146;
  pen.text(part.x + 20, ny, 'N', { size: 11, weight: 600, color: C.muted, align: 'left' });
  pen.line(part.x + w - 54, ny, part.x + w - 22, ny, C.muted, 1.6);
  pen.line(part.x + w - 38, ny + 1, part.x + w - 38, ny + 9, C.muted, 1.4);
  pen.line(part.x + w - 43, ny + 9, part.x + w - 33, ny + 9, C.muted, 1.4);
  pen.line(part.x + w - 47, ny + 13, part.x + w - 29, ny + 13, C.muted, 1.4);
}

function paintBreaker(pen, part, state) {
  const def = PART_DEFS.breaker3;
  paintBody(pen, part, def.w, def.h, 9, part.closed === false ? C.muted : C.cyan);
  const ctx = pen.ctx;
  const closed = part.closed !== false;
  [36, 71, 106].forEach((ry) => {
    const cy = part.y + ry;
    pen.line(part.x, cy, part.x + 18, cy, C.steel, 1.6);
    pen.line(part.x + 18, cy, part.x + 24, cy, C.steel, 2.4);
    const targetX = closed ? part.x + def.w - 24 : part.x + def.w - 36;
    const targetY = closed ? cy : cy - 16;
    pen.line(part.x + 24, cy, targetX, targetY, closed ? C.amber : C.muted, 2.2);
    pen.line(part.x + def.w - 24, cy, part.x + def.w, cy, C.steel, 1.6);
    ctx.beginPath();
    ctx.arc(part.x + def.w - 24, cy, pen.lw(2.2), 0, Math.PI * 2);
    ctx.fillStyle = C.steel;
    ctx.fill();
  });
  pen.line(part.x + def.w / 2 - 20, part.y + 7, part.x + def.w / 2 + 20, part.y + 7, closed ? C.cyan : C.muted, 3);
  pen.text(part.x + def.w / 2, part.y - 12, part.label || 'QF', { size: 12, weight: 600 });
  pen.text(part.x + def.w / 2, part.y + def.h + 14, part.tripped ? 'TRIP' : `${part.rating || 0}A`, { size: 9.5, color: part.tripped ? C.red : C.muted });
}

function paintContact3(pen, part, state) {
  const def = PART_DEFS.contact3;
  const energized = !!(state && state.closed);
  paintBody(pen, part, def.w, def.h, 9, energized ? C.amber : C.edge);
  const ctx = pen.ctx;
  const closed = !!(state && state.closed);
  [36, 71, 106].forEach((ry) => {
    const cy = part.y + ry;
    pen.line(part.x, cy, part.x + 18, cy, C.steel, 1.6);
    pen.line(part.x + 18, cy, part.x + 24, cy, C.steel, 2.4);
    pen.line(part.x + 24, cy, part.x + def.w - 24, closed ? cy : cy - 14, closed ? C.amber : C.muted, 2.2);
    pen.line(part.x + def.w - 24, cy, part.x + def.w, cy, C.steel, 1.6);
    ctx.beginPath();
    ctx.arc(part.x + def.w - 24, cy, pen.lw(2.2), 0, Math.PI * 2);
    ctx.fillStyle = C.steel;
    ctx.fill();
  });
  pen.text(part.x + def.w / 2, part.y + 16, part.tag || part.label || 'KM', { size: 11, weight: 600, color: energized ? C.amber : C.muted });
}

function paintSingleContact(pen, part, state) {
  const def = PART_DEFS[part.type];
  const w = def.w;
  const h = def.h;
  const cy = part.y + 23;
  const isNC = part.type === 'contactNC' || part.type === 'buttonNC' || part.type === 'thermalNC';
  const fallback = isNC;
  const closed = state && typeof state.closed === 'boolean' ? state.closed : fallback;
  const coilOn = !!(state && state.closed);
  paintBody(pen, part, w, h, 9, coilOn ? C.amber : C.edge);
  pen.line(part.x, cy, part.x + 22, cy, C.steel, 1.6);
  pen.line(part.x + w - 22, cy, part.x + w, cy, C.steel, 1.6);
  const ctx = pen.ctx;
  ctx.beginPath();
  ctx.arc(part.x + 22, cy, pen.lw(2.2), 0, Math.PI * 2);
  ctx.fillStyle = C.steel;
  ctx.fill();
  pen.line(part.x + 22, cy, part.x + w - 24, closed ? cy : cy - 14, closed ? C.amber : C.muted, 2.2);
  const label = part.tag || part.label || (isNC ? 'NC' : 'NO');
  pen.text(part.x + w / 2, part.y - 11, label, { size: 11, weight: 600, color: closed ? C.amber : C.text });
  if (part.type === 'thermalNC' && part.tripped) {
    pen.text(part.x + w / 2, part.y + h + 12, 'TRIP', { size: 9, color: C.red });
  }
}

function paintButton(pen, part, state) {
  const def = PART_DEFS[part.type];
  const w = def.w;
  const h = def.h;
  const cy = part.y + 23;
  const pressed = !!part.pressed;
  const isNO = part.type === 'buttonNO';
  const stateClosed = state && typeof state.closed === 'boolean' ? state.closed : (isNO ? pressed : !pressed);
  const capColor = part.type === 'buttonNO' ? C.green : C.red;
  const visualPress = pressVisual(pen, part, pressed);
  paintBody(pen, part, w, h, 9, pressed ? C.cyan : C.edge);
  pen.line(part.x, cy, part.x + 22, cy, C.steel, 1.6);
  pen.line(part.x + w - 22, cy, part.x + w, cy, C.steel, 1.6);
  const ctx = pen.ctx;
  ctx.beginPath();
  ctx.arc(part.x + 22, cy, pen.lw(2.2), 0, Math.PI * 2);
  ctx.fillStyle = C.steel;
  ctx.fill();
  pen.line(part.x + 22, cy, part.x + w - 24, stateClosed ? cy : cy - 13, stateClosed ? C.amber : C.muted, 2.2);
  const cx = part.x + w / 2;
  const plungerY = cy - 8 + visualPress * 5;
  pen.line(cx, plungerY, cx, cy - 26 + visualPress * 5, C.steel, 2);
  pen.line(cx - 11, cy - 26 + visualPress * 5, cx + 11, cy - 26 + visualPress * 5, capColor, 3.2);
  ctx.beginPath();
  ctx.arc(cx, cy - 30 + visualPress * 5, pen.lw(4), 0, Math.PI * 2);
  ctx.fillStyle = capColor;
  ctx.fill();
  pen.text(cx, part.y - 11, part.label || (isNO ? 'SB' : 'SB'), { size: 11, weight: 600, color: pressed ? C.cyan : C.text });
  pen.text(part.x + w - 8, part.y + h + 10, isNO ? 'NO' : 'NC', { size: 8.5, color: C.faint, align: 'right' });
}

function pressVisual(pen, part, pressed) {
  const vis = pen.visuals[part.id];
  if (vis && typeof vis.press === 'number') return vis.press;
  return pressed ? 1 : 0;
}

function paintCoil(pen, part, state) {
  const def = PART_DEFS.coil;
  const energized = !!(state && state.energized);
  const ctx = pen.ctx;
  if (energized) {
    ctx.save();
    ctx.shadowColor = 'rgba(245,165,36,0.75)';
    ctx.shadowBlur = 18;
    roundRect(ctx, part.x, part.y, def.w, def.h, 10);
    ctx.fillStyle = 'rgba(245,165,36,0.16)';
    ctx.fill();
    ctx.restore();
  }
  paintBody(pen, part, def.w, def.h, 10, energized ? C.amber : C.edge);
  const cy = part.y + 23;
  const start = part.x + 32;
  const end = part.x + def.w - 32;
  const humps = 3;
  ctx.beginPath();
  for (let i = 0; i < humps; i++) {
    const x0 = start + ((end - start) / humps) * i;
    const x1 = start + ((end - start) / humps) * (i + 1);
    ctx.moveTo(x0, cy + 6);
    ctx.quadraticCurveTo((x0 + x1) / 2, cy - 14, x1, cy + 6);
  }
  ctx.strokeStyle = energized ? C.amber : C.steel;
  ctx.lineWidth = pen.lw(2);
  ctx.stroke();
  pen.text(part.x + 14, cy + 6, 'A1', { size: 8.5, color: C.muted, align: 'left' });
  pen.text(part.x + def.w - 14, cy + 6, 'A2', { size: 8.5, color: C.muted, align: 'right' });
  pen.text(part.x + def.w / 2, part.y - 11, part.tag || part.label || 'KM', { size: 11, weight: 600, color: energized ? C.amber : C.text });
}

function paintThermal3(pen, part, state) {
  const def = PART_DEFS.thermal3;
  const tripped = !!part.tripped;
  paintBody(pen, part, def.w, def.h, 9, tripped ? C.red : C.edge);
  const ctx = pen.ctx;
  [36, 71, 106].forEach((ry) => {
    const cy = part.y + ry;
    pen.line(part.x, cy, part.x + 18, cy, C.steel, 1.6);
    ctx.beginPath();
    const start = part.x + 20;
    const end = part.x + def.w - 22;
    for (let k = 0; k <= 16; k++) {
      const t = k / 16;
      const px = start + (end - start) * t;
      const py = cy + (k % 2 === 0 ? -6 : 6);
      if (k === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = tripped ? C.red : C.amber;
    ctx.lineWidth = pen.lw(1.8);
    ctx.stroke();
    pen.line(part.x + def.w - 22, cy, part.x + def.w, cy, C.steel, 1.6);
  });
  pen.text(part.x + def.w / 2, part.y + 16, part.tag || 'FR', { size: 11, weight: 600, color: tripped ? C.red : C.muted });
  pen.text(part.x + def.w / 2, part.y + def.h + 14, tripped ? 'TRIP' : `${part.setting || 12}A`, { size: 9.5, color: tripped ? C.red : C.muted });
}

function paintSwitch1(pen, part, state) {
  const def = PART_DEFS.switch1;
  const w = def.w;
  const h = def.h;
  const cy = part.y + 23;
  const closed = state && typeof state.closed === 'boolean' ? state.closed : part.closed !== false;
  paintBody(pen, part, w, h, 9, closed ? C.cyan : C.edge);
  pen.line(part.x, cy, part.x + 22, cy, C.steel, 1.6);
  pen.line(part.x + w - 22, cy, part.x + w, cy, C.steel, 1.6);
  const ctx = pen.ctx;
  ctx.beginPath();
  ctx.arc(part.x + 22, cy, pen.lw(2.2), 0, Math.PI * 2);
  ctx.fillStyle = C.steel;
  ctx.fill();
  const endX = closed ? part.x + w - 24 : part.x + w - 32;
  const endY = closed ? cy : cy - 16;
  pen.line(part.x + 22, cy, endX, endY, closed ? C.amber : C.muted, 2.8);
  ctx.beginPath();
  ctx.arc(endX, endY, pen.lw(2.6), 0, Math.PI * 2);
  ctx.fillStyle = closed ? C.amber : C.muted;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(part.x + w - 22, cy, pen.lw(2.2), 0, Math.PI * 2);
  ctx.fillStyle = C.steel;
  ctx.fill();
  pen.text(part.x + w / 2, part.y - 11, part.label || 'QS', { size: 11, weight: 600, color: closed ? C.text : C.muted });
  pen.text(part.x + w - 8, part.y + h + 10, closed ? 'ON' : 'OFF', { size: 8.5, color: closed ? C.green : C.muted, align: 'right' });
}

function fmtOhm(value) {
  const n = Number(value) || 0;
  if (n >= 1e6) return `${(n / 1e6).toFixed(n >= 1e7 ? 0 : 1)} MΩ`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(n >= 1e4 ? 0 : 1)} kΩ`;
  return `${n.toFixed(n >= 100 ? 0 : 1)} Ω`;
}

function paintDcSupply(pen, part, state) {
  const def = PART_DEFS.dcSupply;
  const v = Math.max(1, Math.min(15, Number(part.voltage) || 9));
  const current = state && state.kind === 'dcSupply' ? state.current : 0;
  paintBody(pen, part, def.w, def.h, 9, current > 0.001 ? C.cyan : C.edge);
  const ctx = pen.ctx;
  roundRect(ctx, part.x + 12, part.y + 14, def.w - 24, 30, 5);
  ctx.fillStyle = '#050e1a';
  ctx.fill();
  ctx.strokeStyle = 'rgba(56,189,248,0.5)';
  ctx.lineWidth = pen.lw(1.1);
  ctx.stroke();
  pen.text(part.x + def.w / 2, part.y + 30, `${v.toFixed(1)} V`, { size: 17, weight: 700, color: C.cyan });
  pen.text(part.x + 12, part.y + def.h - 14, 'DC 1–15 V', { size: 8.5, color: C.muted, align: 'left' });
  pen.text(part.x + def.w - 12, part.y + def.h - 14, fmtAmp(current), { size: 8.5, color: current > 0.001 ? C.green : C.muted, align: 'right' });
  pen.text(part.x + 9, part.y + 58, '−', { size: 10, weight: 700, color: C.steel });
  pen.text(part.x + def.w - 9, part.y + 58, '+', { size: 10, weight: 700, color: C.steel, align: 'right' });
  pen.text(part.x + def.w / 2, part.y - 12, part.label || 'VCC', { size: 11, weight: 600 });
}

function paintResistor(pen, part, state) {
  const def = PART_DEFS.resistor;
  const ctx = pen.ctx;
  const y = part.y + def.h / 2;
  const x1 = part.x + 16;
  const x2 = part.x + def.w - 16;
  paintBody(pen, part, def.w, def.h, 6, C.edge);
  pen.line(part.x, y, x1, y, C.steel, 1.6);
  pen.line(x2, y, part.x + def.w, y, C.steel, 1.6);
  ctx.beginPath();
  const steps = 8;
  for (let i = 0; i <= steps; i++) {
    const px = x1 + (x2 - x1) * i / steps;
    const py = y + (i === 0 || i === steps ? 0 : (i % 2 ? -7 : 7));
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = state && state.current > 0.0005 ? C.amber : C.steel;
  ctx.lineWidth = pen.lw(1.8);
  ctx.stroke();
  pen.text(part.x + def.w / 2, part.y - 10, part.label || 'R1', { size: 10.5, weight: 600 });
  pen.text(part.x + def.w / 2, part.y + def.h + 10, fmtOhm(part.resistance), { size: 8.5, color: C.muted });
}

function paintDiode(pen, part, state) {
  const def = PART_DEFS[part.type];
  const led = part.type === 'led';
  const zener = part.type === 'zener';
  const ledColor = (led && part.color) || '#ef4444';
  const on = !!(state && (state.forward || (zener && state.breakdown)));
  const breakdown = !!(zener && state && state.breakdown);
  const lit = !!(state && state.lit);
  const ctx = pen.ctx;
  const cx = part.x + def.w / 2;
  const cy = part.y + def.h / 2;
  if (led && lit) {
    ctx.save();
    ctx.shadowColor = ledColor;
    ctx.shadowBlur = 20;
    ctx.fillStyle = ledColor;
    ctx.globalAlpha = 0.2;
    roundRect(ctx, part.x, part.y, def.w, def.h, 8);
    ctx.fill();
    ctx.restore();
  }
  paintBody(pen, part, def.w, def.h, 7, on ? (breakdown ? C.amber : C.cyan) : C.edge);
  pen.line(part.x, cy, part.x + 20, cy, C.steel, 1.5);
  pen.line(part.x + def.w - 20, cy, part.x + def.w, cy, C.steel, 1.5);
  ctx.beginPath();
  ctx.moveTo(cx - 10, cy - 11);
  ctx.lineTo(cx + 10, cy);
  ctx.lineTo(cx - 10, cy + 11);
  ctx.closePath();
  ctx.fillStyle = lit ? ledColor : breakdown ? 'rgba(245,165,36,0.5)' : on ? 'rgba(56,189,248,0.45)' : 'rgba(148,163,184,0.18)';
  ctx.fill();
  ctx.strokeStyle = on ? (lit ? ledColor : breakdown ? C.amber : C.cyan) : C.steel;
  ctx.lineWidth = pen.lw(1.6);
  ctx.stroke();
  pen.line(cx + 10, cy - 13, cx + 10, cy + 13, on ? (lit ? ledColor : breakdown ? C.amber : C.cyan) : C.steel, 2);
  if (zener) {
    pen.line(cx + 10, cy - 13, cx + 16, cy - 17, on ? C.amber : C.steel, 1.6);
    pen.line(cx + 10, cy + 13, cx + 4, cy + 17, on ? C.amber : C.steel, 1.6);
  }
  if (led) {
    pen.line(cx - 2, cy - 18, cx + 5, cy - 25, lit ? ledColor : C.muted, 1.4);
    pen.line(cx + 5, cy - 18, cx + 12, cy - 25, lit ? ledColor : C.muted, 1.4);
    pen.text(cx + 18, cy - 22, 'LED', { size: 7.5, color: lit ? ledColor : C.muted });
  }
  pen.text(part.x + def.w / 2, part.y - 10, part.label || (zener ? 'DZ' : led ? 'LED' : 'D1'), { size: 10.5, weight: 600 });
  pen.text(part.x + def.w / 2, part.y + def.h + 9,
    zener ? `Vz ${Number(part.zener || 5.1).toFixed(1)} V` : `${Number(part.vf || (led ? 1.8 : 0.7)).toFixed(1)} V`,
    { size: 8, color: C.muted });
}

function paintTransistor(pen, part, state) {
  const def = PART_DEFS[part.type];
  const npn = part.type === 'npn';
  const on = !!(state && state.on);
  const sat = !!(state && state.saturated);
  const beta = Math.max(10, Math.min(1000, Number(part.beta) || 100));
  const ctx = pen.ctx;
  paintBody(pen, part, def.w, def.h, 8, on ? (sat ? C.amber : C.cyan) : C.edge);
  const bx = part.x + 30;
  const by = part.y + 50;
  const barTop = by - 20;
  const barBot = by + 20;
  const topX = part.x + 44;
  const botX = part.x + 44;
  // Base lead and the vertical base bar.
  pen.line(part.x, by, bx, by, C.steel, 1.6);
  pen.line(bx, barTop, bx, barBot, on ? C.cyan : C.steel, 2.6);
  // Collector: top terminal down to the base bar.
  pen.line(topX, part.y, topX, part.y + 24, on ? C.cyan : C.steel, 1.8);
  pen.line(topX, part.y + 24, bx, barTop + 8, on ? C.cyan : C.steel, 2);
  // Emitter: bottom terminal up to the base bar, with the arrow.
  pen.line(botX, part.y + def.h, botX, part.y + def.h - 24, on ? C.cyan : C.steel, 1.8);
  pen.line(botX, part.y + def.h - 24, bx, barBot - 8, on ? C.cyan : C.steel, 2);
  const ex1 = botX, ey1 = part.y + def.h - 24;
  const ex2 = bx, ey2 = barBot - 8;
  const t = npn ? 0.62 : 0.38;
  const ax = ex2 + (ex1 - ex2) * t;
  const ay = ey2 + (ey1 - ey2) * t;
  const vx = npn ? (ex1 - ex2) : (ex2 - ex1);
  const vy = npn ? (ey1 - ey2) : (ey2 - ey1);
  const len = Math.hypot(vx, vy) || 1;
  const ux = vx / len, uy = vy / len;
  const px = -uy, py = ux;
  const size = 7;
  ctx.beginPath();
  ctx.moveTo(ax + ux * size, ay + uy * size);
  ctx.lineTo(ax - ux * size * 0.4 + px * size, ay - uy * size * 0.4 + py * size);
  ctx.lineTo(ax - ux * size * 0.4 - px * size, ay - uy * size * 0.4 - py * size);
  ctx.closePath();
  ctx.fillStyle = on ? C.cyan : C.muted;
  ctx.fill();
  const labelY = part.y + 13;
  pen.text(part.x + def.w / 2, labelY, `${part.label || (npn ? 'NPN' : 'PNP')}  β=${beta}`, { size: 9.5, weight: 600, color: on ? C.text : C.muted });
  if (state) {
    pen.text(part.x + def.w - 9, part.y + 50,
      on ? (sat ? 'SAT' : 'ON') : 'OFF',
      { size: 9, weight: 600, color: on ? C.green : C.muted, align: 'right' });
  }
}

function paintGate(pen, part, state) {
  const def = PART_DEFS[part.type];
  const kind = part.type.replace('gate', '').toLowerCase();
  const high = !!(state && state.y);
  const ctx = pen.ctx;
  paintBody(pen, part, def.w, def.h, 8, high ? C.cyan : C.edge);
  const left = part.x + 20;
  const top = part.y + 12;
  const bottom = part.y + def.h - 12;
  const right = part.x + def.w - 24;
  ctx.beginPath();
  if (kind === 'and' || kind === 'nand') {
    ctx.moveTo(left, top);
    ctx.lineTo(part.x + 58, top);
    ctx.arc(part.x + 58, part.y + def.h / 2, (bottom - top) / 2, -Math.PI / 2, Math.PI / 2);
    ctx.lineTo(left, bottom);
    ctx.closePath();
  } else if (kind === 'or' || kind === 'nor' || kind === 'xor' || kind === 'xnor') {
    ctx.moveTo(left, top);
    ctx.quadraticCurveTo(part.x + 72, top + 6, right - 8, part.y + def.h / 2);
    ctx.quadraticCurveTo(part.x + 72, bottom - 6, left, bottom);
    ctx.quadraticCurveTo(part.x + 44, part.y + def.h / 2, left, top);
    ctx.closePath();
  } else {
    ctx.moveTo(left, top);
    ctx.lineTo(left, bottom);
    ctx.lineTo(right, part.y + def.h / 2);
    ctx.closePath();
  }
  ctx.fillStyle = high ? 'rgba(56,189,248,0.16)' : 'rgba(148,163,184,0.08)';
  ctx.fill();
  ctx.strokeStyle = high ? C.cyan : C.steel;
  ctx.lineWidth = pen.lw(1.8);
  ctx.stroke();
  if (kind === 'nand' || kind === 'nor' || kind === 'not' || kind === 'xnor') {
    const bx = kind === 'not' ? right + 3 : right + 3;
    ctx.beginPath();
    ctx.arc(bx, part.y + def.h / 2, 5, 0, Math.PI * 2);
    ctx.fillStyle = high ? C.cyan : C.bg;
    ctx.fill();
    ctx.strokeStyle = high ? C.cyan : C.steel;
    ctx.lineWidth = pen.lw(1.4);
    ctx.stroke();
  }
  const a = state ? state.a : false;
  const b = state ? state.b : false;
  ctx.beginPath();
  ctx.arc(left + 2, kind === 'not' ? part.y + 25 : part.y + 20, 3, 0, Math.PI * 2);
  ctx.fillStyle = a ? C.green : C.muted;
  ctx.fill();
  if (kind !== 'not') {
    ctx.beginPath();
    ctx.arc(left + 2, part.y + 44, 3, 0, Math.PI * 2);
    ctx.fillStyle = b ? C.green : C.muted;
    ctx.fill();
  }
  if (kind === 'xor' || kind === 'xnor') {
    ctx.beginPath();
    ctx.moveTo(left - 7, top);
    ctx.quadraticCurveTo(left + 8, part.y + def.h / 2, left - 7, bottom);
    ctx.strokeStyle = high ? C.cyan : C.steel;
    ctx.lineWidth = pen.lw(1.5);
    ctx.stroke();
  }
  pen.text(part.x + def.w / 2, part.y - 10, part.label || kind.toUpperCase(), { size: 10.5, weight: 600 });
}

function paintCapacitor(pen, part, state) {
  const def = PART_DEFS.capacitor;
  const ctx = pen.ctx;
  const y = part.y + def.h / 2;
  const c = Math.max(1e-9, Number(part.capacitance) || 10e-6);
  paintBody(pen, part, def.w, def.h, 6, C.edge);
  pen.line(part.x, y, part.x + 24, y, C.steel, 1.5);
  pen.line(part.x + def.w - 24, y, part.x + def.w, y, C.steel, 1.5);
  pen.line(part.x + 27, part.y + 11, part.x + 27, part.y + def.h - 11, state && Math.abs(state.current || 0) > 1e-6 ? C.amber : C.steel, 2.6);
  pen.line(part.x + 37, part.y + 11, part.x + 37, part.y + def.h - 11, state && Math.abs(state.current || 0) > 1e-6 ? C.amber : C.steel, 2.6);
  pen.text(part.x + def.w / 2, part.y - 10, part.label || 'C1', { size: 10.5, weight: 600 });
  pen.text(part.x + def.w / 2, part.y + def.h + 10, fmtCapacitance(c), { size: 8, color: C.muted });
}

function fmtCapacitance(value) {
  const f = Number(value) || 0;
  if (f >= 1e-3) return `${(f * 1000).toFixed(f >= 1e-2 ? 0 : 1)} mF`;
  if (f >= 1e-6) return `${(f * 1e6).toFixed(f >= 1e-5 ? 0 : 1)} µF`;
  if (f >= 1e-9) return `${(f * 1e9).toFixed(0)} nF`;
  return `${f.toExponential(1)} F`;
}

function paintNe555(pen, part, state) {
  const def = PART_DEFS.ne555;
  const ctx = pen.ctx;
  const on = !!(state && state.out);
  paintBody(pen, part, def.w, def.h, 10, on ? C.cyan : C.edge);
  // DIP notch.
  ctx.beginPath();
  ctx.arc(part.x + def.w / 2, part.y, 12, 0, Math.PI);
  ctx.strokeStyle = C.steel;
  ctx.lineWidth = pen.lw(1.4);
  ctx.stroke();
  pen.text(part.x + def.w / 2, part.y + def.h / 2 - 4, 'NE555', { size: 17, weight: 700, color: on ? C.cyan : C.text });
  pen.text(part.x + def.w / 2, part.y + def.h / 2 + 15, 'TIMER', { size: 8, color: C.muted });
  const left = [['1', 'GND', 24], ['2', 'TRIG', 58], ['3', 'OUT', 92], ['4', 'RESET', 126]];
  const right = [['8', 'VCC', 24], ['7', 'DIS', 58], ['6', 'THR', 92], ['5', 'CTRL', 126]];
  const compact = normalizeRotation(part.rot) % 180 !== 0;
  for (const [num, name, y] of left) {
    pen.text(part.x + 12, part.y + y, compact ? num : `${num} ${name}`, { size: 8, color: name === 'OUT' && on ? C.cyan : C.steel, align: 'left' });
  }
  for (const [num, name, y] of right) {
    pen.text(part.x + def.w - 12, part.y + y, compact ? num : `${name} ${num}`, { size: 8, color: C.steel, align: 'right' });
  }
  if (state) {
    pen.text(part.x + def.w / 2, part.y + def.h - 11,
      `${state.out ? 'OUT H' : 'OUT L'} · DIS ${state.discharge ? 'ON' : 'OFF'}`,
      { size: 8.5, weight: 600, color: state.out ? C.green : C.muted });
  }
  pen.text(part.x + def.w / 2, part.y - 12, part.label || 'NE555', { size: 11, weight: 600 });
}

function paintOpamp(pen, part, state) {
  const def = PART_DEFS.opamp;
  const ctx = pen.ctx;
  const op = state && state.kind === 'opamp' ? state : null;
  const mode = op ? op.mode : 'linear';
  const high = mode === 'high';
  const low = mode === 'low';
  const color = high ? C.amber : low ? C.steel : C.cyan;
  const x = part.x;
  const y = part.y;
  const w = def.w;
  const h = def.h;
  // Triangle body.
  ctx.beginPath();
  ctx.moveTo(x + 16, y + 10);
  ctx.lineTo(x + 16, y + h - 10);
  ctx.lineTo(x + w - 18, y + h / 2);
  ctx.closePath();
  ctx.fillStyle = 'rgba(10,20,36,0.96)';
  ctx.fill();
  ctx.strokeStyle = op ? color : C.edge;
  ctx.lineWidth = pen.lw(1.8);
  ctx.stroke();
  // Leads.
  pen.line(x, y + 30, x + 16, y + 30, C.steel, 1.5);
  pen.line(x, y + 74, x + 16, y + 74, C.steel, 1.5);
  pen.line(x + w - 18, y + h / 2, x + w, y + h / 2, op ? color : C.steel, 1.8);
  pen.line(x + 59, y, x + 59, y + 10, C.steel, 1.4);
  pen.line(x + 59, y + h - 10, x + 59, y + h, C.steel, 1.4);
  pen.text(x + 25, y + 30, '+', { size: 14, weight: 700, color: C.green });
  pen.text(x + 25, y + 74, '−', { size: 14, weight: 700, color: C.red });
  pen.text(x + 59, y + 22, 'V+', { size: 8, color: C.steel });
  pen.text(x + 59, y + h - 14, 'V−', { size: 8, color: C.steel });
  pen.text(x + w - 12, y + h / 2 - 9, 'OUT', { size: 7.5, color: C.steel, align: 'right' });
  pen.text(x + w / 2, y - 11, part.label || 'OA1', { size: 10.5, weight: 600 });
  if (op) {
    pen.text(x + w / 2, y + h + 10,
      `${high ? 'SAT+' : low ? 'SAT−' : 'LIN'} · ${Number.isFinite(op.out) ? op.out.toFixed(2) : '0.00'} V`,
      { size: 8, color: high || low ? C.amber : C.green });
  }
}

function paintCt(pen, part, state) {
  const def = PART_DEFS.ct100;
  const ctx = pen.ctx;
  const ct = state && state.ct ? state.ct : { primary: 0, secondary: 0, ratio: 20, max: 100, over: false };
  const over = !!ct.over;
  paintBody(pen, part, def.w, def.h, 9, over ? C.red : ct.primary > 0.1 ? C.cyan : C.edge);
  // Primary conductor and split-core toroid.
  pen.line(part.x, part.y + 45, part.x + def.w, part.y + 45, C.amber, 2);
  const cx = part.x + 38;
  const cy = part.y + 45;
  ctx.beginPath();
  ctx.arc(cx, cy, 22, 0, Math.PI * 2);
  ctx.fillStyle = '#0b1626';
  ctx.fill();
  ctx.strokeStyle = over ? C.red : C.cyan;
  ctx.lineWidth = pen.lw(2.6);
  ctx.stroke();
  for (let i = 0; i < 4; i++) {
    const a = -Math.PI / 2 + i * (Math.PI / 2);
    ctx.beginPath();
    ctx.arc(cx, cy, 15, a, a + Math.PI / 2.4);
    ctx.strokeStyle = over ? C.red : C.steel;
    ctx.lineWidth = pen.lw(1.2);
    ctx.stroke();
  }
  // Meter window.
  const mx = part.x + 76;
  roundRect(ctx, mx, part.y + 12, 62, 34, 5);
  ctx.fillStyle = '#050e1a';
  ctx.fill();
  ctx.strokeStyle = over ? C.red : 'rgba(56,189,248,0.55)';
  ctx.lineWidth = pen.lw(1.2);
  ctx.stroke();
  const shown = ct.primary > ct.max ? `>${ct.max}` : ct.primary.toFixed(1);
  pen.text(mx + 6, part.y + 29, shown, { size: 18, weight: 700, color: over ? C.red : C.cyan, align: 'left' });
  pen.text(mx + 56, part.y + 27, 'A', { size: 10, weight: 600, color: over ? C.red : C.cyan, align: 'right' });
  pen.text(mx + 31, part.y + 40, `MAX ${ct.max} A`, { size: 7.5, color: C.muted });
  pen.text(part.x + 10, part.y + def.h - 11, `${ct.ratio}:1`, { size: 8, color: C.muted, align: 'left' });
  pen.text(part.x + def.w - 10, part.y + def.h - 11, `S ${ct.secondary.toFixed(3)} A`, { size: 8, color: C.muted, align: 'right' });
  pen.text(part.x + def.w / 2, part.y - 12, part.label || 'CT', { size: 11, weight: 600 });
}

function paintMeter(pen, part, state) {
  const def = PART_DEFS.meter1;
  const w = def.w;
  const h = def.h;
  const meter = state && state.meter ? state.meter : { voltage: 0, current: 0, power: 0 };
  const energy = Number.isFinite(part.energy) ? part.energy : 0;
  const power = meter.power || 0;
  const running = power > 0.1;
  paintBody(pen, part, w, h, 10, running ? C.cyan : C.edge);
  const ctx = pen.ctx;
  // Top register window, like the mechanical kWh counter in the reference.
  const dx = part.x + 14;
  const dy = part.y + 16;
  const dw = w - 28;
  const dh = 54;
  roundRect(ctx, dx, dy, dw, dh, 6);
  ctx.fillStyle = '#050e1a';
  ctx.fill();
  ctx.strokeStyle = running ? 'rgba(56,189,248,0.75)' : '#1e3a5f';
  ctx.lineWidth = pen.lw(1.4);
  ctx.stroke();
  pen.text(dx + 8, dy + 27, energy.toFixed(6), { size: 21, weight: 700, color: C.cyan, align: 'left' });
  pen.text(dx + dw - 8, dy + dh - 10, 'kWh', { size: 9, color: C.muted, align: 'right' });
  // Nameplate.
  pen.text(part.x + 14, part.y + 92, '220 V · 50 Hz', { size: 9.5, color: C.muted, align: 'left' });
  pen.text(part.x + 14, part.y + 108, `${part.rating || 5} A`, { size: 9.5, color: C.muted, align: 'left' });
  // Rotating aluminium disc.
  const cx = part.x + 38;
  const cy = part.y + 145;
  const r = 18;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = '#0b1626';
  ctx.fill();
  ctx.strokeStyle = running ? C.cyan : C.steel;
  ctx.lineWidth = pen.lw(1.8);
  ctx.stroke();
  const angle = (pen.visuals[part.id] && pen.visuals[part.id].meterAngle) || 0;
  ctx.beginPath();
  ctx.arc(cx, cy, r - 5, angle, angle + Math.PI * 1.35);
  ctx.strokeStyle = running ? C.amber : C.muted;
  ctx.lineWidth = pen.lw(2);
  ctx.stroke();
  const ex = cx + Math.cos(angle + Math.PI * 1.35) * (r - 5);
  const ey = cy + Math.sin(angle + Math.PI * 1.35) * (r - 5);
  pen.line(cx, cy, ex, ey, running ? C.amber : C.muted, 1.6);
  pen.text(part.x + 66, part.y + 138, `${fmtVolt(meter.voltage)} · ${fmtAmp(meter.current)}`, { size: 9, color: running ? C.green : C.muted, align: 'left' });
  pen.text(part.x + 66, part.y + 153, `P ${power >= 100 ? power.toFixed(0) : power.toFixed(1)} W`, { size: 9, color: running ? C.amber : C.muted, align: 'left' });
  // Bottom terminal block with 1/3/4/5.
  const stripY = part.y + h - 30;
  roundRect(ctx, part.x + 8, stripY, w - 16, 22, 5);
  ctx.fillStyle = '#0a1422';
  ctx.fill();
  ctx.strokeStyle = C.edge;
  ctx.lineWidth = pen.lw(1.2);
  ctx.stroke();
  for (const term of def.terminals) {
    pen.text(part.x + term.x, stripY + 11, term.label, { size: 9, weight: 600, color: C.steel });
  }
  pen.text(part.x + w / 2, part.y - 12, part.label || 'kWh', { size: 11, weight: 600 });
}

function paintMotor(pen, part, state) {  const def = PART_DEFS.motor3;
  const ctx = pen.ctx;
  const cx = part.x + def.w / 2;
  const cy = part.y + def.h / 2;
  const r = 60;
  const running = !!(state && state.direction);
  const direction = state ? state.direction : 0;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = running ? 'rgba(52,211,153,0.10)' : C.body;
  ctx.fill();
  ctx.strokeStyle = running ? C.green : C.edge;
  ctx.lineWidth = pen.lw(2.2);
  ctx.stroke();
  pen.text(cx, cy - 12, 'M', { size: 30, weight: 700, color: running ? C.green : C.text });
  pen.text(cx, cy + 16, '3~', { size: 13, color: running ? C.green : C.muted });
  const visual = pen.visuals[part.id];
  const angle = visual && visual.motorAngle ? visual.motorAngle : 0;
  if (running) {
    ctx.beginPath();
    ctx.arc(cx, cy, r - 12, angle, angle + Math.PI * 1.2);
    ctx.strokeStyle = 'rgba(52,211,153,0.75)';
    ctx.lineWidth = pen.lw(2.4);
    ctx.stroke();
    const ax = cx + Math.cos(angle + Math.PI * 1.2) * (r - 12);
    const ay = cy + Math.sin(angle + Math.PI * 1.2) * (r - 12);
    const dir = direction >= 0 ? 1 : -1;
    pen.line(ax, ay, ax - 8 * dir, ay - 5, C.green, 2.4);
    pen.line(ax, ay, ax - 4 * dir, ay + 8, C.green, 2.4);
  }
  const u = part.x;
  [43, 78, 113].forEach((ty, i) => {
    pen.line(u, part.y + ty, cx - r + 4, part.y + ty, C.faint, 1.4);
    pen.text(cx - r + 16, part.y + ty - 11, ['U', 'V', 'W'][i], { size: 9.5, color: C.muted });
  });
  pen.text(cx, part.y + def.h + 16, running ? (direction > 0 ? 'CW' : 'CCW') : 'M 3~', { size: 9.5, color: running ? C.green : C.muted });
}

function paintLamp(pen, part, state) {
  const def = PART_DEFS.lamp;
  const ctx = pen.ctx;
  const cx = part.x + def.w / 2;
  const cy = part.y + def.h / 2;
  const lit = !!(state && state.current > 0.01);
  if (lit) {
    const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, 46);
    g.addColorStop(0, 'rgba(247,201,72,0.55)');
    g.addColorStop(1, 'rgba(247,201,72,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, 46, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.beginPath();
  ctx.arc(cx, cy, 30, 0, Math.PI * 2);
  ctx.fillStyle = lit ? 'rgba(247,201,72,0.25)' : C.body;
  ctx.fill();
  ctx.strokeStyle = lit ? C.yellow : C.edge;
  ctx.lineWidth = pen.lw(2);
  ctx.stroke();
  pen.line(cx - 15, cy - 15, cx + 15, cy + 15, lit ? C.yellow : C.steel, 2);
  pen.line(cx + 15, cy - 15, cx - 15, cy + 15, lit ? C.yellow : C.steel, 2);
  pen.line(part.x, cy, cx - 30, cy, C.steel, 1.6);
  pen.line(cx + 30, cy, part.x + def.w, cy, C.steel, 1.6);
  pen.text(cx, part.y - 11, part.label || 'HL', { size: 11, weight: 600, color: lit ? C.yellow : C.text });
}

function paintFuse(pen, part, state) {
  const def = PART_DEFS.fuse;
  const ctx = pen.ctx;
  const cy = part.y + 23;
  const blown = !!part.blown;
  paintBody(pen, part, def.w, def.h, 8, blown ? C.red : C.edge);
  pen.line(part.x, cy, part.x + 16, cy, C.steel, 1.6);
  pen.line(part.x + def.w - 16, cy, part.x + def.w, cy, C.steel, 1.6);
  if (!blown) {
    ctx.beginPath();
    const start = part.x + 16;
    const end = part.x + def.w - 16;
    for (let k = 0; k <= 12; k++) {
      const t = k / 12;
      const px = start + (end - start) * t;
      const py = cy + (k % 2 === 0 ? -5 : 5);
      if (k === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = C.amber;
    ctx.lineWidth = pen.lw(1.8);
    ctx.stroke();
  } else {
    pen.line(part.x + 22, cy - 8, part.x + 30, cy + 8, C.red, 2);
    pen.line(part.x + 30, cy - 8, part.x + 22, cy + 8, C.red, 2);
  }
  pen.text(part.x + def.w / 2, part.y - 10, part.label || 'FU', { size: 10.5, weight: 600, color: blown ? C.red : C.text });
}

function partBounds(part) {
  const def = PART_DEFS[part.type];
  if (!def) return null;
  const rot = normalizeRotation(part.rot);
  const swap = rot === 90 || rot === 270;
  const w = swap ? def.h : def.w;
  const h = swap ? def.w : def.h;
  const cx = part.x + def.w / 2;
  const cy = part.y + def.h / 2;
  return { left: cx - w / 2, top: cy - h / 2, right: cx + w / 2, bottom: cy + h / 2, w, h, cx, cy };
}

function paintPart(pen, part, state) {
  if (!part || !PART_DEFS[part.type]) return;
  const def = PART_DEFS[part.type];
  const painters = {
    source3: paintSource3,
    breaker3: paintBreaker,
    fuse: paintFuse,
    contact3: paintContact3,
    contactNO: paintSingleContact,
    contactNC: paintSingleContact,
    buttonNO: paintButton,
    buttonNC: paintButton,
    coil: paintCoil,
    thermal3: paintThermal3,
    thermalNC: paintSingleContact,
    switch1: paintSwitch1,
    meter1: paintMeter,
    ct100: paintCt,
    dcSupply: paintDcSupply,
    resistor: paintResistor,
    capacitor: paintCapacitor,
    ne555: paintNe555,
    diode: paintDiode,
    zener: paintDiode,
    led: paintDiode,
    npn: paintTransistor,
    pnp: paintTransistor,
    opamp: paintOpamp,
    gateAND: paintGate,
    gateOR: paintGate,
    gateNAND: paintGate,
    gateNOR: paintGate,
    gateNOT: paintGate,
    gateXOR: paintGate,
    gateXNOR: paintGate,
    motor3: paintMotor,
    lamp: paintLamp,
  };
  const flipX = part.flipX === true;
  const flipY = part.flipY === true;
  const rotation = normalizeRotation(part.rot);
  const mirrored = flipX || flipY;
  const ctx = pen.ctx;
  if (mirrored || rotation) {
    const cx = part.x + def.w / 2;
    const cy = part.y + def.h / 2;
    ctx.save();
    ctx.translate(cx, cy);
    if (rotation) ctx.rotate((rotation * Math.PI) / 180);
    if (mirrored) ctx.scale(flipX ? -1 : 1, flipY ? -1 : 1);
    ctx.translate(-cx, -cy);
  }
  pen.mirrorX = flipX ? -1 : 1;
  pen.mirrorY = flipY ? -1 : 1;
  pen.rot = rotation;
  paintPins(pen, part, def);
  (painters[part.type] || paintBody)(pen, part, state);
  paintTerminals(pen, part, def, state);
  if (!pen.preview && pen.selected === part.id) {
    roundRect(ctx, part.x - 4, part.y - 4, def.w + 8, def.h + 8, 11);
    ctx.strokeStyle = 'rgba(56,189,248,0.8)';
    ctx.lineWidth = pen.lw(1.6);
    ctx.setLineDash([pen.lw(4), pen.lw(3)]);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  pen.mirrorX = 1;
  pen.mirrorY = 1;
  pen.rot = 0;
  if (mirrored || rotation) ctx.restore();
}

/* ------------------------------- editor ------------------------------ */

class LabEditor {
  constructor(canvas, host, options) {
    this.canvas = canvas;
    this.host = host;
    this.ctx = canvas.getContext('2d');
    this.sessionId = options.sessionId;
    this.tr = options.tr;
    this.lang = options.lang;
    this.onStatus = options.onStatus || (() => {});
    this.onSelection = options.onSelection || (() => {});
    this.onToast = options.onToast || (() => {});
    this.onView = options.onView || (() => {});
    this.board = emptyBoard();
    this.hardware = emptyHardware();
    this.sim = null;
    this.dcSim = { ok: false, parts: {} };
    this.capV = {};
    this.timers = {};
    this.transientAcc = 0;
    this.report = null;
    this.visual = {};
    this.view = { x: 0, y: 0, scale: 1 };
    this.selection = null;
    this.hover = { part: null, term: null, wire: null };
    this.tool = 'select';
    this.drag = null;
    this.pan = null;
    this.wireDraft = null;
    this.undoStack = [];
    this.redoStack = [];
    this.acc = { short: 0, overload: new Map(), fuse: new Map(), breaker: new Map() };
    this.shortHandled = false;
    this.time = 0;
    this.lastFrame = performance.now();
    this.dirty = true;
    this.statusTimer = 0;
    this.saveTimer = 0;
    this.disposed = false;
    this.counter = { part: 0, wire: 0 };
    this.unconnectedSet = new Set();
    this.mount();
  }

  mount() {
    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(this.host);
    this.inView = true;
    if (typeof IntersectionObserver !== 'undefined') {
      this.visibilityObserver = new IntersectionObserver((entries) => {
        this.inView = !!(entries[0] && entries[0].isIntersecting);
      }, { threshold: 0.01 });
      this.visibilityObserver.observe(this.host);
    }
    this.canvas.addEventListener('pointerdown', this.onPointerDown);
    this.canvas.addEventListener('pointermove', this.onPointerMove);
    this.canvas.addEventListener('pointerup', this.onPointerUp);
    this.canvas.addEventListener('pointercancel', this.onPointerUp);
    this.canvas.addEventListener('pointerleave', this.onPointerLeave);
    this.canvas.addEventListener('wheel', this.onWheel, { passive: false });
    this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    this.canvas.addEventListener('dblclick', this.onDoubleClick);
    this.keyHandler = (e) => this.onKeyDown(e);
    window.addEventListener('keydown', this.keyHandler);
    this.load();
    this.resize();
    this.viewReady = false;
    this.focusInitial();
    this.viewReady = true;
    this.recompute();
    this.frame = requestAnimationFrame((t) => this.tick(t));
  }

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.frame);
    if (this.resizeObserver) this.resizeObserver.disconnect();
    if (this.visibilityObserver) this.visibilityObserver.disconnect();
    window.removeEventListener('keydown', this.keyHandler);
    if (this.saveTimer) { clearTimeout(this.saveTimer); this.saveNow(); }
    if (this.statusTimer) clearTimeout(this.statusTimer);
    this.canvas.removeEventListener('pointerdown', this.onPointerDown);
    this.canvas.removeEventListener('pointermove', this.onPointerMove);
    this.canvas.removeEventListener('pointerup', this.onPointerUp);
    this.canvas.removeEventListener('pointercancel', this.onPointerUp);
    this.canvas.removeEventListener('pointerleave', this.onPointerLeave);
    this.canvas.removeEventListener('wheel', this.onWheel);
    this.canvas.removeEventListener('dblclick', this.onDoubleClick);
  }

  setLang(lang) {
    this.lang = lang;
    this.tr = trOf(lang);
    this.emitStatus(true);
    this.emitSelection(true);
  }

  load() {
    let board = null;
    try {
      const raw = localStorage.getItem(boardKey(this.sessionId));
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.parts) && Array.isArray(parsed.wires)) board = parsed;
      }
    } catch { /* ignore corrupt storage */ }
    if (!board) board = cloneBoard(TEMPLATES.forwardReverse);
    this.setBoard(board, { resetView: false, silent: true });
  }

  sanitize(board) {
    const coordinate = (value, axis) => {
      if (Number.isFinite(value)) return value;
      // Repair boards saved by the early drag bug, where a {x,y} snap result
      // was assigned to the coordinate itself.
      if (value && typeof value === 'object' && Number.isFinite(value[axis])) return value[axis];
      return 0;
    };
    const parts = [];
    const wires = [];
    const ids = new Set();
    const legacyMeters = new Set();
    for (const raw of board.parts || []) {
      if (raw && raw.type === 'meter1' && raw.meterLayout !== 2) legacyMeters.add(String(raw.id || ''));
    }
    const remapMeterTerm = (partId, termId) => {
      if (!legacyMeters.has(partId)) return termId;
      return ({ 2: '3', 3: '4', 4: '5' })[termId] || termId;
    };
    for (const raw of board.parts || []) {
      if (!raw || !PART_DEFS[raw.type]) continue;
      const id = String(raw.id || '');
      if (!id || ids.has(id)) continue;
      ids.add(id);
      parts.push({
        ...partDefaults(raw.type),
        ...raw,
        id,
        x: coordinate(raw.x, 'x'),
        y: coordinate(raw.y, 'y'),
        flipX: raw.flipX === true,
        flipY: raw.flipY === true,
        rot: normalizeRotation(raw.rot),
        energy: Number.isFinite(raw.energy) ? raw.energy : 0,
        ...(raw.type === 'meter1' ? { meterLayout: 2 } : {}),
        ...(raw.type === 'buttonNO' || raw.type === 'buttonNC' ? { pressed: false } : {}),
      });
    }
    const valid = new Set(parts.map(p => p.id));
    for (const raw of board.wires || []) {
      if (!raw || !raw.from || !raw.to) continue;
      if (!valid.has(raw.from.partId) || !valid.has(raw.to.partId)) continue;
      const fromPart = parts.find(p => p.id === raw.from.partId);
      const toPart = parts.find(p => p.id === raw.to.partId);
      const fromDef = PART_DEFS[fromPart.type];
      const toDef = PART_DEFS[toPart.type];
      const fromTerm = remapMeterTerm(raw.from.partId, raw.from.termId);
      const toTerm = remapMeterTerm(raw.to.partId, raw.to.termId);
      if (!fromDef.terminals.some(t => t.id === fromTerm)) continue;
      if (!toDef.terminals.some(t => t.id === toTerm)) continue;
      wires.push({
        id: String(raw.id || `w${wires.length + 1}`),
        from: { partId: raw.from.partId, termId: fromTerm },
        to: { partId: raw.to.partId, termId: toTerm },
        ...(Array.isArray(raw.via) && raw.via.length ? { via: raw.via.map(p => ({ x: coordinate(p.x, 'x'), y: coordinate(p.y, 'y') })) } : {}),
      });
    }
    return { parts, wires };
  }

  setBoard(board, options = {}) {
    this.board = this.sanitize(board);
    this.counter = nextCounter(this.board.parts, this.board.wires);
    this.hardware = emptyHardware();
    this.selection = null;
    this.wireDraft = null;
    if (!options.keepHistory) {
      this.undoStack = [];
      this.redoStack = [];
    }
    this.acc = { short: 0, overload: new Map(), fuse: new Map(), breaker: new Map() };
    this.shortHandled = false;
    this.visual = {};
    this.capV = {};
    this.timers = {};
    this.transientAcc = 0;
    this.recompute();
    if (options.resetView !== false) this.fit();
    if (!options.silent) {
      this.saveSoon();
      this.emitSelection(true);
    }
  }

  loadTemplate(name) {
    const source = TEMPLATES[name] || TEMPLATES.blank;
    this.pushUndo();
    this.setBoard(cloneBoard(source), { resetView: false, silent: true, keepHistory: true });
    this.focusInitial();
    this.saveSoon();
    this.emitSelection(true);
    this.toast(this.tr('templateLoaded'));
  }

  uid(kind) {
    const prefix = kind === 'wire' ? 'w' : 'p';
    this.counter[kind] += 1;
    let id = `${prefix}${this.counter[kind]}`;
    const used = kind === 'wire' ? this.board.wires : this.board.parts;
    while (used.some(item => item.id === id)) id = `${prefix}${++this.counter[kind]}`;
    return id;
  }

  toast(message) {
    this.onToast(message);
  }

  /* ------------------------------ view ------------------------------ */

  resize() {
    const rect = this.host.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    const width = Math.max(1, Math.round(rect.width));
    const height = Math.max(1, Math.round(rect.height));
    this.canvas.width = Math.round(width * dpr);
    this.canvas.height = Math.round(height * dpr);
    this.canvas.style.width = `${width}px`;
    this.canvas.style.height = `${height}px`;
    this.dpr = dpr;
    this.width = width;
    this.height = height;
    this.dirty = true;
    if (this.fitPending && width > 30 && height > 30) {
      this.fitPending = false;
      this.focusInitial();
    }
    this.emitStatus();
  }

  screenToWorld(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: (clientX - rect.left - this.view.x) / this.view.scale,
      y: (clientY - rect.top - this.view.y) / this.view.scale,
    };
  }

  fit() {
    const parts = this.board.parts;
    if (!parts.length) {
      this.view = { x: 0, y: 0, scale: 1 };
      this.onView(this.view.scale);
      return;
    }
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (const part of parts) {
      const def = PART_DEFS[part.type];
      if (!def) continue;
      minX = Math.min(minX, part.x - 20);
      minY = Math.min(minY, part.y - 30);
      maxX = Math.max(maxX, part.x + def.w + 20);
      maxY = Math.max(maxY, part.y + def.h + 30);
    }
    if (!Number.isFinite(minX)) return;
    const bw = Math.max(1, maxX - minX);
    const bh = Math.max(1, maxY - minY);
    const scale = clamp(Math.min((this.width - 56) / bw, (this.height - 56) / bh), 0.14, 1.15);
    this.view.scale = scale;
    this.view.x = (this.width - bw * scale) / 2 - minX * scale;
    this.view.y = (this.height - bh * scale) / 2 - minY * scale;
    this.onView(scale);
    this.emitStatus();
    this.dirty = true;
  }

  /** A fit that refuses to make a large board an unreadable thumbnail. */
  focusInitial() {
    if (this.width < 30 || this.height < 30) {
      this.fitPending = true;
      return;
    }
    this.fit();
    if (this.view.scale >= 0.5 || !this.board.parts.length) return;
    if (this.width < 700) {
      const ys = this.board.parts.map(p => p.y + (PART_DEFS[p.type] ? PART_DEFS[p.type].h / 2 : 0));
      const minY = Math.min(...ys);
      const maxY = Math.max(...ys);
      const split = minY + (maxY - minY) * 0.42;
      const hasControl = this.board.parts.some((part) => {
        const def = PART_DEFS[part.type];
        return def && part.y + def.h / 2 >= split;
      });
      if (hasControl) {
        this.focusSection('control');
        return;
      }
    }
    const scale = 0.58;
    const bounds = this.boardBounds() || { minX: 0, minY: 0, w: 1, h: 1 };
    const cy = bounds.minY + bounds.h / 2;
    this.view.scale = scale;
    // Start at the supply end rather than the middle of a long schematic.
    this.view.x = 24 - bounds.minX * scale;
    this.view.y = this.height / 2 - cy * scale;
    this.onView(scale);
    this.emitStatus(true);
    this.dirty = true;
  }

  focusSection(kind) {
    const parts = this.board.parts;
    if (!parts.length) return;
    if (kind === 'all') { this.fit(); return; }
    const ys = parts.map(p => p.y + (PART_DEFS[p.type] ? PART_DEFS[p.type].h / 2 : 0));
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);
    const split = minY + (maxY - minY) * 0.42;
    let subset = parts.filter(part => {
      const def = PART_DEFS[part.type];
      const centerY = part.y + (def ? def.h / 2 : 0);
      return kind === 'control' ? centerY >= split : centerY < split;
    });
    if (!subset.length) subset = parts;
    let minX = Infinity;
    let minYBox = Infinity;
    let maxX = -Infinity;
    let maxYBox = -Infinity;
    for (const part of subset) {
      const def = PART_DEFS[part.type];
      if (!def) continue;
      minX = Math.min(minX, part.x - 24);
      minYBox = Math.min(minYBox, part.y - 34);
      maxX = Math.max(maxX, part.x + def.w + 24);
      maxYBox = Math.max(maxYBox, part.y + def.h + 34);
    }
    if (!Number.isFinite(minX)) return;
    const bw = Math.max(1, maxX - minX);
    const bh = Math.max(1, maxYBox - minYBox);
    const scale = clamp(Math.min((this.width - 56) / bw, (this.height - 90) / bh), 0.22, 0.95);
    this.view.scale = scale;
    this.view.x = this.width / 2 - ((minX + maxX) / 2) * scale;
    this.view.y = this.height / 2 - ((minYBox + maxYBox) / 2) * scale;
    this.onView(scale);
    this.emitStatus(true);
    this.dirty = true;
  }

  zoomAt(clientX, clientY, factor) {
    const rect = this.canvas.getBoundingClientRect();
    const mx = clientX - rect.left;
    const my = clientY - rect.top;
    const next = clamp(this.view.scale * factor, 0.16, 3.2);
    const k = next / this.view.scale;
    this.view.x = mx - (mx - this.view.x) * k;
    this.view.y = my - (my - this.view.y) * k;
    this.view.scale = next;
    this.onView(next);
    this.emitStatus();
    this.dirty = true;
  }

  zoomBy(factor) {
    this.zoomAt(this.canvas.getBoundingClientRect().left + this.width / 2, this.canvas.getBoundingClientRect().top + this.height / 2, factor);
  }

  /* --------------------------- simulation --------------------------- */

  recompute() {
    if (this.board.parts.length === 0) {
      this.sim = zeroBoardResult(this.board.parts);
      this.report = analyze(this.board.parts, this.board.wires, this.sim);
    } else {
      this.sim = simulate(this.board.parts, this.board.wires, this.hardware);
      this.hardware.coils = { ...this.sim.coils };
      this.report = analyze(this.board.parts, this.board.wires, this.sim);
    }
    this.dcSim = this.board.parts.length
      ? simulateDc(this.board.parts, this.board.wires, { capacitorVoltage: this.capV, timers: this.timers })
      : { ok: false, parts: {} };
    if (this.dcSim.ok && this.dcSim.timers) this.timers = { ...this.dcSim.timers };
    this.unconnectedSet = new Set(this.report.unconnected.map(item => `${item.partId}:${item.termId}`));
    this.emitStatus();
    this.dirty = true;
  }

  partState(part) {
    const dc = this.dcSim && this.dcSim.parts ? this.dcSim.parts[part.id] : null;
    if (dc) return dc;
    // Low-voltage parts must never receive the generic AC zero-result, which
    // has voltages/currents but no transistor/gate/op-amp fields.
    if (['dcSupply', 'capacitor', 'diode', 'zener', 'led', 'npn', 'pnp', 'ne555', 'opamp', 'gateAND', 'gateOR', 'gateNOT', 'gateNAND', 'gateNOR', 'gateXOR', 'gateXNOR'].includes(part.type)) {
      return null;
    }
    return this.sim && this.sim.parts ? this.sim.parts[part.id] : null;
  }

  emitStatus(force = false) {
    if (!force) {
      if (this.statusTimer) return;
      this.statusTimer = window.setTimeout(() => {
        this.statusTimer = 0;
        this.emitStatus(true);
      }, 90);
      return;
    }
    if (this.statusTimer) { clearTimeout(this.statusTimer); this.statusTimer = 0; }
    const sim = this.sim || zeroBoardResult(this.board.parts);
    const report = this.report || analyze(this.board.parts, this.board.wires, sim);
    this.onStatus({
      parts: this.board.parts.length,
      wires: this.board.wires.length,
      lineVoltage: sim.source ? sim.source.lineVoltage : 0,
      sourceCurrent: sim.source ? sim.source.maxCurrent : 0,
      short: !!(sim && sim.shortCircuit),
      fault: sim ? sim.fault : null,
      unstable: !!(sim && sim.fault === 'unstable'),
      coils: report.coils,
      energizedTags: report.energizedTags,
      motor: sim.motor || { running: false, direction: 0, current: 0 },
      dc: this.dcSim && this.dcSim.ok ? {
        voltage: this.dcSim.vdd,
        current: Object.values(this.dcSim.parts).filter(p => p.kind === 'dcSupply').reduce((sum, p) => sum + (p.current || 0), 0),
      } : null,
      mainCircuit: report.mainCircuit,
      controlOpen: report.controlOpen,
      interlock: report.interlock,
      selfHold: report.selfHold,
      unconnected: report.unconnected,
      isolated: report.isolated,
      overload: report.overload,
      protection: this.board.parts
        .filter(p => (p.type === 'breaker3' && p.tripped) || p.blown || p.tripped)
        .map(p => ({ partId: p.id, type: p.type, label: p.label || p.tag || p.type })),
      startsPressed: report.startsPressed,
      scale: this.view.scale,
      width: this.width,
      tool: this.tool,
      canUndo: this.undoStack.length > 0,
      canRedo: this.redoStack.length > 0,
    });
  }

  emitSelection(force = false) {
    if (!force && this.selection === this.lastEmittedSelection) return;
    this.lastEmittedSelection = this.selection;
    if (!this.selection) {
      this.onSelection(null);
      return;
    }
    if (this.selection.type === 'part') {
      const part = this.partById(this.selection.id);
      this.onSelection(part ? { kind: 'part', part: clonePart(part) } : null);
    } else {
      const wire = this.board.wires.find(w => w.id === this.selection.id);
      this.onSelection(wire ? { kind: 'wire', wire: JSON.parse(JSON.stringify(wire)) } : null);
    }
  }

  /* ---------------------------- geometry ---------------------------- */

  partById(id) {
    return this.board.parts.find(p => p.id === id) || null;
  }

  partAt(point) {
    for (let i = this.board.parts.length - 1; i >= 0; i--) {
      const part = this.board.parts[i];
      const bounds = partBounds(part);
      if (!bounds) continue;
      if (point.x >= bounds.left - 6 && point.x <= bounds.right + 6 && point.y >= bounds.top - 12 && point.y <= bounds.bottom + 6) return part;
    }
    return null;
  }

  terminalAt(point) {
    const tolerance = 11 / this.view.scale;
    let best = null;
    let bestDist = tolerance;
    for (const part of this.board.parts) {
      const def = PART_DEFS[part.type];
      if (!def) continue;
      for (const term of def.terminals) {
        const geo = terminalGeometry(part, term.id);
        const dx = point.x - (part.x + geo.x);
        const dy = point.y - (part.y + geo.y);
        const dist = Math.hypot(dx, dy);
        if (dist <= bestDist) {
          bestDist = dist;
          best = { partId: part.id, termId: term.id, point: { x: part.x + geo.x, y: part.y + geo.y } };
        }
      }
    }
    return best;
  }

  wireGeometry(wire) {
    return wireGeometry(this.board.parts, wire);
  }

  wireAt(point) {
    const tolerance = 8 / this.view.scale;
    for (let i = this.board.wires.length - 1; i >= 0; i--) {
      const wire = this.board.wires[i];
      const geo = this.wireGeometry(wire);
      if (!geo) continue;
      const pts = geo.points;
      for (let k = 1; k < pts.length; k++) {
        if (distanceToSegment(point, pts[k - 1], pts[k]) <= tolerance) return wire;
      }
    }
    return null;
  }

  partsCount() {
    return this.board.parts.length;
  }

  boardBounds() {
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (const part of this.board.parts) {
      const def = PART_DEFS[part.type];
      if (!def) continue;
      const bounds = partBounds(part);
      minX = Math.min(minX, bounds.left - 24);
      minY = Math.min(minY, bounds.top - 32);
      maxX = Math.max(maxX, bounds.right + 24);
      maxY = Math.max(maxY, bounds.bottom + 28);
      for (const term of def.terminals) {
        const geo = terminalGeometry(part, term.id);
        const tx = part.x + geo.x;
        const ty = part.y + geo.y;
        minX = Math.min(minX, tx - 8);
        maxX = Math.max(maxX, tx + 8);
        minY = Math.min(minY, ty - 8);
        maxY = Math.max(maxY, ty + 8);
      }
    }
    for (const wire of this.board.wires) {
      const geo = this.wireGeometry(wire);
      if (!geo) continue;
      for (const p of geo.points) {
        minX = Math.min(minX, p.x);
        maxX = Math.max(maxX, p.x);
        minY = Math.min(minY, p.y);
        maxY = Math.max(maxY, p.y);
      }
    }
    if (!Number.isFinite(minX)) return null;
    return { minX, minY, maxX, maxY, w: Math.max(1, maxX - minX), h: Math.max(1, maxY - minY) };
  }

  minimapBox() {
    const w = 116;
    const h = 88;
    return { x: this.width - w - 12, y: this.height - h - 12, w, h };
  }

  minimapMap() {
    const bounds = this.boardBounds();
    const box = this.minimapBox();
    if (!bounds) return null;
    const pad = 8;
    const scale = Math.min((box.w - pad * 2) / bounds.w, (box.h - pad * 2) / bounds.h);
    const ox = box.x + (box.w - bounds.w * scale) / 2;
    const oy = box.y + (box.h - bounds.h * scale) / 2;
    return { bounds, box, scale, ox, oy };
  }

  insideMinimap(screen) {
    const box = this.minimapBox();
    return screen.x >= box.x && screen.x <= box.x + box.w && screen.y >= box.y && screen.y <= box.y + box.h;
  }

  minimapPanTo(screen) {
    const map = this.minimapMap();
    if (!map) return;
    const wx = map.bounds.minX + (screen.x - map.ox) / map.scale;
    const wy = map.bounds.minY + (screen.y - map.oy) / map.scale;
    this.view.x = this.width / 2 - wx * this.view.scale;
    this.view.y = this.height / 2 - wy * this.view.scale;
    this.dirty = true;
  }

  /* --------------------------- interactions -------------------------- */

  onPointerDown = (event) => {
    if (event.button === 2) {
      if (this.wireDraft) {
        if (this.wireDraft.via.length) this.wireDraft.via.pop();
        else this.wireDraft = null;
        this.dirty = true;
      }
      return;
    }
    this.canvas.focus();
    this.canvas.setPointerCapture(event.pointerId);
    const rect = this.canvas.getBoundingClientRect();
    const screen = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    if (this.partsCount() > 1 && this.insideMinimap(screen)) {
      this.minimapDrag = true;
      this.minimapPanTo(screen);
      return;
    }
    const point = this.screenToWorld(event.clientX, event.clientY);
    if (event.button === 1) {
      this.pan = { startX: event.clientX, startY: event.clientY, viewX: this.view.x, viewY: this.view.y };
      event.preventDefault();
      return;
    }
    this.dragMoved = false;
    this.dragStart = null;
    const terminal = this.terminalAt(point);
    if (terminal) {
      if (this.wireDraft) {
        this.finishWire(terminal);
      } else {
        this.startWire(terminal);
      }
      return;
    }
    if (this.wireDraft) {
      const snapped = snapToGrid(point);
      this.wireDraft.via.push(snapped);
      this.wireDraft.cursor = point;
      this.dirty = true;
      return;
    }
    const part = this.partAt(point);
    if (part) {
      this.beginPart(part, point, event);
      return;
    }
    const wire = this.wireAt(point);
    if (wire) {
      this.select({ type: 'wire', id: wire.id });
      return;
    }
    this.pan = { startX: event.clientX, startY: event.clientY, viewX: this.view.x, viewY: this.view.y };
    this.panMoved = false;
    this.select(null);
  };

  beginPart(part, point, event) {
    // Select silently: the properties card must not appear under the pointer
    // during this very click, or its buttons could steal the gesture.
    this.select({ type: 'part', id: part.id }, { emit: false });
    const interactive = part.type === 'buttonNO' || part.type === 'buttonNC';
    this.drag = {
      part,
      startX: point.x,
      startY: point.y,
      origX: part.x,
      origY: part.y,
      moved: false,
      undoPushed: false,
      interactive,
      pressStarted: false,
    };
    if (interactive) {
      part.pressed = true;
      this.drag.pressStarted = true;
      this.recompute();
    }
  }

  onPointerMove = (event) => {
    const point = this.screenToWorld(event.clientX, event.clientY);
    this.mouse = { clientX: event.clientX, clientY: event.clientY, point };
    const rect = this.canvas.getBoundingClientRect();
    if (this.minimapDrag) {
      this.minimapPanTo({ x: event.clientX - rect.left, y: event.clientY - rect.top });
      return;
    }
    if (this.pan) {
      const dx = event.clientX - this.pan.startX;
      const dy = event.clientY - this.pan.startY;
      if (Math.abs(dx) + Math.abs(dy) > 3) { this.panMoved = true; this.canvas.style.cursor = 'grabbing'; }
      this.view.x = this.pan.viewX + dx;
      this.view.y = this.pan.viewY + dy;
      this.dirty = true;
      return;
    }
    if (this.drag) {
      const dx = point.x - this.drag.startX;
      const dy = point.y - this.drag.startY;
      if (!this.drag.moved && Math.hypot(dx, dy) * this.view.scale > 4) {
        this.drag.moved = true;
        this.dragMoved = true;
        if (this.drag.pressStarted) {
          this.drag.part.pressed = false;
          this.drag.pressStarted = false;
          this.recompute();
        }
        if (!this.drag.undoPushed) {
          this.pushUndo();
          this.drag.undoPushed = true;
        }
      }
      if (this.drag.moved) {
        this.drag.part.x = snap(this.drag.origX + dx, 5);
        this.drag.part.y = snap(this.drag.origY + dy, 5);
        this.recompute();
      }
      return;
    }
    const terminal = this.terminalAt(point);
    const part = this.partAt(point);
    const wire = !part && !terminal ? this.wireAt(point) : null;
    this.hover = { term: terminal, part, wire };
    if (this.wireDraft) {
      this.wireDraft.cursor = point;
      this.wireDraft.target = terminal;
    }
    this.canvas.style.cursor = terminal || this.wireDraft
      ? 'crosshair'
      : part
        ? (part.type.startsWith('button') || part.type === 'switch1' || part.type === 'breaker3' || part.type === 'fuse' || part.type === 'thermal3' ? 'pointer' : 'move')
        : wire ? 'pointer' : 'grab';
    this.dirty = true;
  };

  onPointerUp = (event) => {
    if (this.canvas.hasPointerCapture && this.canvas.hasPointerCapture(event.pointerId)) {
      try { this.canvas.releasePointerCapture(event.pointerId); } catch { /* ignore */ }
    }
    if (this.minimapDrag) {
      this.minimapDrag = false;
      return;
    }
    if (this.pan) {
      this.pan = null;
      this.canvas.style.cursor = 'grab';
      this.onView(this.view.scale);
      return;
    }
    if (!this.drag) return;
    const drag = this.drag;
    this.drag = null;
    const part = drag.part;
    if (drag.interactive && part.pressed) {
      part.pressed = false;
      this.recompute();
    }
    if (drag.moved) {
      this.saveSoon();
      this.emitSelection(true);
      return;
    }
    if (!drag.interactive) {
      if (part.type === 'breaker3') {
        part.closed = part.closed === false;
        part.tripped = false;
        this.toast(part.closed ? this.tr('breakerClosed') : this.tr('breakerOpened'));
        this.recompute();
        this.saveSoon();
      } else if (part.type === 'switch1') {
        part.closed = part.closed === false;
        this.toast(part.closed ? this.tr('switchClosed') : this.tr('switchOpened'));
        this.recompute();
        this.saveSoon();
      } else if (part.type === 'fuse' && part.blown) {
        part.blown = false;
        this.toast(this.tr('fuseReplaced'));
        this.recompute();
        this.saveSoon();
      } else if (part.type === 'thermal3') {
        part.tripped = !part.tripped;
        this.toast(part.tripped ? this.tr('thermalManualTrip') : this.tr('thermalReset'));
        this.recompute();
        this.saveSoon();
      }
    }
    this.emitSelection(true);
  };

  onPointerLeave = () => {
    this.hover = { part: null, term: null, wire: null };
    this.dirty = true;
  };

  onWheel = (event) => {
    event.preventDefault();
    const factor = Math.exp(-event.deltaY * 0.0016);
    this.zoomAt(event.clientX, event.clientY, factor);
  };

  onDoubleClick = (event) => {
    const point = this.screenToWorld(event.clientX, event.clientY);
    const part = this.partAt(point);
    if (part) {
      this.select({ type: 'part', id: part.id });
      if (this.onEditRequest) this.onEditRequest(part.id);
    }
  };

  onKeyDown = (event) => {
    if (this.disposed) return;
    const target = event.target;
    const typing = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable);
    if (typing) return;
    if (!this.host.contains(document.activeElement)) return;
    if (!this.canvas.isConnected) return;
    const meta = event.ctrlKey || event.metaKey;
    if (meta && event.key.toLowerCase() === 's') {
      event.preventDefault();
      if (this.saveNow()) this.toast(this.tr('savedTip'));
      return;
    }
    if (meta && event.key.toLowerCase() === 'z') {
      event.preventDefault();
      if (event.shiftKey) this.redo();
      else this.undo();
      return;
    }
    if (meta && event.key.toLowerCase() === 'y') {
      event.preventDefault();
      this.redo();
      return;
    }
    if (event.key === 'Delete' || event.key === 'Backspace') {
      if (this.selection) {
        event.preventDefault();
        this.deleteSelection();
      }
      return;
    }
    if (event.key === 'Escape') {
      this.cancelWire();
      this.select(null);
      return;
    }
    if (event.key.toLowerCase() === 'v') { this.setTool('select'); return; }
    if (event.key.toLowerCase() === 'w') { this.setTool('wire'); return; }
    if (event.key.toLowerCase() === 'f') { this.fit(); event.preventDefault(); }
  };

  cancelWire() {
    this.wireDraft = null;
    this.dirty = true;
  }

  setTool(tool) {
    this.tool = tool;
    this.cancelWire();
    this.canvas.style.cursor = tool === 'wire' ? 'crosshair' : 'grab';
    this.emitStatus(true);
  }

  startWire(terminal) {
    this.wireDraft = {
      from: { partId: terminal.partId, termId: terminal.termId },
      start: terminal.point,
      via: [],
      cursor: terminal.point,
      target: null,
    };
    this.tool = 'wire';
    this.emitStatus(true);
    this.dirty = true;
  }

  finishWire(terminal) {
    const draft = this.wireDraft;
    if (!draft) return;
    const same = draft.from.partId === terminal.partId && draft.from.termId === terminal.termId;
    if (same) {
      this.cancelWire();
      return;
    }
    const duplicate = this.board.wires.some(w => (
      (w.from.partId === draft.from.partId && w.from.termId === draft.from.termId && w.to.partId === terminal.partId && w.to.termId === terminal.termId)
      || (w.to.partId === draft.from.partId && w.to.termId === draft.from.termId && w.from.partId === terminal.partId && w.from.termId === terminal.termId)
    ));
    if (!duplicate) {
      this.pushUndo();
      const wire = {
        id: this.uid('wire'),
        from: { ...draft.from },
        to: { partId: terminal.partId, termId: terminal.termId },
      };
      if (draft.via.length) wire.via = draft.via.map(p => snapToGrid(p));
      this.board.wires.push(wire);
      this.recompute();
      this.saveSoon();
      this.select({ type: 'wire', id: wire.id });
    }
    this.wireDraft = null;
    this.tool = 'select';
    this.emitStatus(true);
    this.dirty = true;
  }

  select(selection, options = {}) {
    this.selection = selection;
    this.dirty = true;
    if (options.emit !== false) this.emitSelection(true);
  }

  deleteSelection() {
    if (!this.selection) return;
    this.pushUndo();
    if (this.selection.type === 'part') {
      const id = this.selection.id;
      this.board.parts = this.board.parts.filter(p => p.id !== id);
      this.board.wires = this.board.wires.filter(w => w.from.partId !== id && w.to.partId !== id);
    } else {
      this.board.wires = this.board.wires.filter(w => w.id !== this.selection.id);
    }
    this.select(null);
    this.recompute();
    this.saveSoon();
    this.toast(this.tr('delete'));
  }

  updatePart(id, patch, options = {}) {
    const part = this.partById(id);
    if (!part) return;
    Object.assign(part, patch);
    if (patch.y !== undefined || patch.x !== undefined) {
      part.x = snap(part.x, 5);
      part.y = snap(part.y, 5);
    }
    this.recompute();
    this.saveSoon();
    this.emitSelection(true);
  }

  deletePart(id) {
    this.select({ type: 'part', id });
    this.deleteSelection();
  }

  resetProtection() {
    for (const part of this.board.parts) {
      if (part.type === 'breaker3') { part.closed = true; part.tripped = false; }
      if (part.type === 'fuse') part.blown = false;
      if (part.type === 'thermal3' || part.type === 'thermalNC') part.tripped = false;
    }
    this.acc = { short: 0, overload: new Map(), fuse: new Map(), breaker: new Map() };
    this.shortHandled = false;
    this.hardware = emptyHardware();
    this.recompute();
    this.saveSoon();
    this.toast(this.tr('resetDone'));
  }

  clearBoard() {
    this.pushUndo();
    this.setBoard(emptyBoard(), { resetView: true, silent: true, keepHistory: true });
    this.saveSoon();
    this.toast(this.tr('boardCleared'));
  }

  /* ----------------------------- undo ------------------------------- */

  pushUndo() {
    this.undoStack.push(JSON.stringify({ parts: this.board.parts, wires: this.board.wires }));
    if (this.undoStack.length > 80) this.undoStack.shift();
    this.redoStack = [];
  }

  undo() {
    if (!this.undoStack.length) return;
    this.redoStack.push(JSON.stringify({ parts: this.board.parts, wires: this.board.wires }));
    const raw = this.undoStack.pop();
    this.restore(raw);
    this.toast(this.tr('undo'));
  }

  redo() {
    if (!this.redoStack.length) return;
    this.undoStack.push(JSON.stringify({ parts: this.board.parts, wires: this.board.wires }));
    const raw = this.redoStack.pop();
    this.restore(raw);
    this.toast(this.tr('redo'));
  }

  restore(raw) {
    this.board = this.sanitize(JSON.parse(raw));
    this.counter = nextCounter(this.board.parts, this.board.wires);
    this.hardware = emptyHardware();
    this.selection = null;
    this.wireDraft = null;
    this.recompute();
    this.emitSelection(true);
    this.saveSoon();
    this.focusInitial();
    this.dirty = true;
  }

  /* ----------------------------- saving ------------------------------ */

  saveSoon() {
    if (this.saveTimer) clearTimeout(this.saveTimer);
    this.saveTimer = window.setTimeout(() => { this.saveTimer = 0; this.saveNow(); }, 450);
  }

  saveNow() {
    try {
      const parts = this.board.parts.map(part => (part.pressed ? { ...part, pressed: false } : part));
      localStorage.setItem(boardKey(this.sessionId), JSON.stringify({ v: 1, parts, wires: this.board.wires }));
      return true;
    } catch {
      this.toast(this.tr('saveFailed'));
      return false;
    }
  }

  /* ---------------------------- animation ---------------------------- */

  tick(now) {
    if (this.disposed) return;
    const dt = Math.min(0.06, Math.max(0, (now - this.lastFrame) / 1000));
    this.lastFrame = now;
    if (!this.inView) {
      this.frame = requestAnimationFrame((t) => this.tick(t));
      return;
    }
    this.time += dt;
    this.animateVisuals(dt);
    this.advanceTransient(dt);
    this.accumulateEnergy(dt);
    this.runProtection(dt);
    this.draw();
    this.frame = requestAnimationFrame((t) => this.tick(t));
  }

  animateVisuals(dt) {
    const sim = this.sim;
    for (const part of this.board.parts) {
      const state = this.partState(part);
      let vis = this.visual[part.id];
      if (!vis) {
        vis = this.visual[part.id] = { closed: state && state.closed ? 1 : 0, press: part.pressed ? 1 : 0, motorAngle: 0, meterAngle: 0 };
      }
      const targetClosed = state && state.closed ? 1 : 0;
      vis.closed += (targetClosed - vis.closed) * Math.min(1, dt * 16);
      const targetPress = part.pressed ? 1 : 0;
      vis.press += (targetPress - vis.press) * Math.min(1, dt * 18);
      if (part.type === 'motor3' && sim && sim.motor && sim.motor.running) {
        vis.motorAngle = (vis.motorAngle || 0) + (sim.motor.direction > 0 ? 1 : -1) * (1.4 + Math.min(3, sim.motor.current / 6)) * dt;
      }
      if (part.type === 'meter1') {
        const power = state && state.meter ? state.meter.power : 0;
        vis.meterAngle = (vis.meterAngle || 0) + (power > 0.1 ? 1.2 + Math.min(6, power / 80) : 0) * dt;
      }
    }
  }

  hasTransient() {
    return this.board.parts.some(part => part.type === 'capacitor' || part.type === 'ne555');
  }

  advanceTransient(dt) {
    if (!this.hasTransient()) return;
    this.transientAcc += dt;
    let steps = 0;
    // 2 ms substeps keep RC circuits stable while staying well inside a frame.
    while (this.transientAcc >= 0.002 && steps < 8) {
      this.transientAcc -= 0.002;
      this.transientStep(0.002);
      steps++;
    }
    if (steps === 8) this.transientAcc = 0;
  }

  transientStep(dt) {
    const sim = simulateDc(this.board.parts, this.board.wires, {
      capacitorVoltage: this.capV,
      timers: this.timers,
    });
    if (!sim.ok) return;
    this.dcSim = sim;
    for (const part of this.board.parts) {
      if (part.type !== 'capacitor') continue;
      const state = sim.parts[part.id];
      if (!state) continue;
      const c = Math.max(1e-9, Number(part.capacitance) || 10e-6);
      this.capV[part.id] = Math.max(-100, Math.min(100, (this.capV[part.id] || 0) + ((Number(state.current) || 0) / c) * dt));
    }
    if (sim.timers) this.timers = { ...sim.timers };
    this.dirty = true;
  }

  accumulateEnergy(dt) {
    if (!this.sim || !this.sim.parts) return;
    let changed = false;
    for (const part of this.board.parts) {
      if (part.type !== 'meter1') continue;
      const state = this.sim.parts[part.id];
      const power = state && state.meter ? state.meter.power : 0;
      if (!(power > 0.05)) continue;
      part.energy = (Number.isFinite(part.energy) ? part.energy : 0) + (power * dt) / 3600000;
      changed = true;
    }
    if (changed) {
      const now = performance.now();
      if (!this.lastEnergySave || now - this.lastEnergySave > 4000) {
        this.lastEnergySave = now;
        this.saveSoon();
      }
    }
  }

  runProtection(dt) {
    const sim = this.sim;
    if (!sim || !sim.parts) return;
    let changed = false;

    if (sim.shortCircuit) {
      this.acc.short += dt;
      if (!this.shortHandled && this.acc.short > 1.2) {
        const stateOf = id => (sim.parts ? sim.parts[id] : null);
        const breaker = this.board.parts.find((part) => {
          if (part.type !== 'breaker3' || part.closed === false) return false;
          const state = stateOf(part.id);
          const poles = state && state.poles ? state.poles : [];
          return poles.some(value => value > (part.rating || 32) * 2);
        });
        const fuse = this.board.parts.find((part) => {
          if (part.type !== 'fuse' || part.blown) return false;
          const state = stateOf(part.id);
          return state && (state.current || 0) > (part.rating || 16) * 6;
        });
        if (breaker) {
          breaker.closed = false;
          breaker.tripped = true;
          this.shortHandled = true;
          this.toast(this.tr('breakerTripped'));
          changed = true;
        } else if (fuse) {
          fuse.blown = true;
          this.shortHandled = true;
          this.toast(this.tr('fuseBlown'));
          changed = true;
        }
      }
    } else {
      this.acc.short = 0;
      this.shortHandled = false;
    }

    for (const part of this.board.parts) {
      const state = sim.parts[part.id];
      if (!state) continue;
      if (part.type === 'fuse' && !part.blown) {
        const current = state.current || 0;
        const threshold = (part.rating || 16) * 6;
        if (current > threshold) {
          const value = (this.acc.fuse.get(part.id) || 0) + dt;
          this.acc.fuse.set(part.id, value);
          if (value > 0.45) {
            part.blown = true;
            this.toast(this.tr('fuseBlown'));
            changed = true;
          }
        } else {
          this.acc.fuse.delete(part.id);
        }
      }
      if (part.type === 'breaker3' && part.closed !== false) {
        const max = Math.max(...(state.poles && state.poles.length ? state.poles : [state.current || 0]));
        if (max > (part.rating || 32) * 1.6) {
          const value = (this.acc.breaker.get(part.id) || 0) + dt;
          this.acc.breaker.set(part.id, value);
          if (value > 1.8) {
            part.closed = false;
            part.tripped = true;
            this.toast(this.tr('breakerTripped'));
            changed = true;
          }
        } else {
          this.acc.breaker.delete(part.id);
        }
      }
      if (part.type === 'thermal3' && !part.tripped) {
        const current = state.current || 0;
        if (current > (part.setting || 12) * 1.15) {
          const value = (this.acc.overload.get(part.id) || 0) + dt;
          this.acc.overload.set(part.id, value);
          if (value > 3.5) {
            part.tripped = true;
            this.toast(this.tr('thermalTripped'));
            changed = true;
          }
        } else {
          this.acc.overload.delete(part.id);
        }
      }
    }
    if (changed) this.recompute();
  }

  /* ------------------------------ draw ------------------------------- */

  draw() {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const dpr = this.dpr || 1;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = C.bg;
    ctx.fillRect(0, 0, this.width, this.height);
    this.paintBackground(ctx);
    ctx.save();
    ctx.translate(this.view.x, this.view.y);
    ctx.scale(this.view.scale, this.view.scale);
    const pen = makePen(ctx, this.view.scale, {
      time: this.time,
      visuals: this.visual,
      hoverTerm: this.hover.term ? `${this.hover.term.partId}:${this.hover.term.termId}` : null,
      draftFrom: this.wireDraft ? `${this.wireDraft.from.partId}:${this.wireDraft.from.termId}` : null,
      draftTarget: this.wireDraft && this.wireDraft.target ? `${this.wireDraft.target.partId}:${this.wireDraft.target.termId}` : null,
      unconnected: this.unconnectedSet,
      selected: this.selection && this.selection.type === 'part' ? this.selection.id : null,
    });
    for (const wire of this.board.wires) this.drawWire(ctx, pen, wire);
    if (this.wireDraft) this.drawDraft(ctx, pen);
    for (const part of this.board.parts) {
      const state = this.partState(part);
      paintPart(pen, part, state);
    }
    ctx.restore();
    this.drawMinimap(ctx);
    this.drawOverlay(ctx);
    this.dirty = false;
  }

  paintBackground(ctx) {
    const stepWorld = this.view.scale * 20;
    const major = stepWorld < 7 ? 100 : stepWorld < 14 ? 60 : 20;
    const startX = Math.floor(-this.view.x / this.view.scale / major) * major;
    const startY = Math.floor(-this.view.y / this.view.scale / major) * major;
    const endX = startX + this.width / this.view.scale + major;
    const endY = startY + this.height / this.view.scale + major;
    ctx.save();
    ctx.translate(this.view.x, this.view.y);
    ctx.scale(this.view.scale, this.view.scale);
    for (let x = startX; x <= endX; x += major) {
      for (let y = startY; y <= endY; y += major) {
        ctx.beginPath();
        ctx.arc(x, y, Math.max(0.7, 1 / this.view.scale), 0, Math.PI * 2);
        ctx.fillStyle = (Math.round(x / major) % 5 === 0 && Math.round(y / major) % 5 === 0) ? C.gridMajor : C.grid;
        ctx.fill();
      }
    }
    ctx.restore();
  }

  drawWire(ctx, pen, wire) {
    const geo = this.wireGeometry(wire);
    if (!geo) return;
    const fromState = this.sim && this.sim.parts ? this.sim.parts[wire.from.partId] : null;
    const toState = this.sim && this.sim.parts ? this.sim.parts[wire.to.partId] : null;
    const ts = terminalState(pen, fromState, wire.from.termId);
    const current = Math.max(fromState ? fromState.current || 0 : 0, toState ? toState.current || 0 : 0);
    const live = ts.mag > 25;
    const flowing = live && current > 0.004;
    const selected = this.selection && this.selection.type === 'wire' && this.selection.id === wire.id;
    const path = new Path2D(polylinePath(geo.points));
    const scale = this.view.scale;
    ctx.save();
    if (selected) {
      ctx.strokeStyle = 'rgba(56,189,248,0.35)';
      ctx.lineWidth = Math.max(7, 7 / scale);
      ctx.lineCap = 'round';
      ctx.stroke(path);
    }
    if (flowing) {
      ctx.strokeStyle = ts.mag > 120 ? 'rgba(56,189,248,0.13)' : 'rgba(148,163,184,0.10)';
      ctx.lineWidth = Math.max(6, 6 / scale);
      ctx.lineCap = 'round';
      ctx.stroke(path);
    }
    ctx.strokeStyle = live ? phaseColor(ts.angle, ts.mag) : C.dead;
    ctx.lineWidth = Math.max(2, 2 / scale);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke(path);
    if (flowing) {
      const spacing = Math.max(18, 26 / scale);
      const speed = clamp(current, 1, 20) * 22;
      const offset = (this.time * speed) % spacing;
      const dots = polylineDots(geo.points, offset, spacing);
      for (const dot of dots) {
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, Math.max(1.8, 2.4 / scale), 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,0.85)';
        ctx.fill();
      }
    }
    ctx.restore();
  }

  drawDraft(ctx, pen) {
    const draft = this.wireDraft;
    const part = this.partById(draft.from.partId);
    if (!part) { this.wireDraft = null; return; }
    const term = terminalGeometry(part, draft.from.termId);
    if (!term) { this.wireDraft = null; return; }
    const start = { x: part.x + term.x, y: part.y + term.y };
    const cursor = draft.target ? draft.target.point : draft.cursor;
    const points = wirePolyline(start, term.side, { x: cursor.x, y: cursor.y }, term.side === 'left' ? 'right' : term.side === 'right' ? 'left' : 'bottom', draft.via);
    const path = new Path2D(polylinePath(points));
    ctx.save();
    ctx.strokeStyle = 'rgba(56,189,248,0.9)';
    ctx.lineWidth = Math.max(2, 2 / this.view.scale);
    ctx.setLineDash([Math.max(6, 8 / this.view.scale), Math.max(4, 5 / this.view.scale)]);
    ctx.stroke(path);
    ctx.restore();
    for (const via of draft.via) {
      ctx.beginPath();
      ctx.arc(via.x, via.y, Math.max(2.6, 4 / this.view.scale), 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(56,189,248,0.9)';
      ctx.fill();
    }
    const end = draft.target ? draft.target.point : draft.cursor;
    ctx.beginPath();
    ctx.arc(end.x, end.y, Math.max(3, 5 / this.view.scale), 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(56,189,248,0.9)';
    ctx.lineWidth = Math.max(1.4, 1.6 / this.view.scale);
    ctx.stroke();
  }

  drawMinimap(ctx) {
    if (this.board.parts.length < 2) return;
    const map = this.minimapMap();
    if (!map) return;
    const { box, bounds, scale: mScale, ox, oy } = map;
    ctx.save();
    roundRect(ctx, box.x, box.y, box.w, box.h, 7);
    ctx.fillStyle = 'rgba(8,15,28,0.9)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(56,189,248,0.28)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.save();
    roundRect(ctx, box.x, box.y, box.w, box.h, 7);
    ctx.clip();
    const sim = this.sim;
    for (const wire of this.board.wires) {
      const geo = this.wireGeometry(wire);
      if (!geo) continue;
      const fromState = sim && sim.parts ? sim.parts[wire.from.partId] : null;
      const ts = terminalState({ scale: this.view.scale }, fromState, wire.from.termId);
      ctx.beginPath();
      const points = geo.points;
      for (let i = 0; i < points.length; i++) {
        const px = ox + (points[i].x - bounds.minX) * mScale;
        const py = oy + (points[i].y - bounds.minY) * mScale;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = ts.mag > 25 ? phaseColor(ts.angle, ts.mag) : 'rgba(100,116,139,0.75)';
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }
    for (const part of this.board.parts) {
      const def = PART_DEFS[part.type];
      if (!def) continue;
      const state = sim && sim.parts ? sim.parts[part.id] : null;
      const pb = partBounds(part);
      const px = ox + (pb.left - bounds.minX) * mScale;
      const py = oy + (pb.top - bounds.minY) * mScale;
      let color = '#475569';
      if (part.type === 'coil' && state && state.energized) color = C.amber;
      else if (part.type === 'motor3' && state && state.direction) color = C.green;
      else if (part.type === 'source3') color = C.cyan;
      else if (state && state.closed) color = '#7dd3fc';
      ctx.fillStyle = color;
      const pw = Math.max(2, pb.w * mScale);
      const ph = Math.max(2, pb.h * mScale);
      ctx.fillRect(px, py, pw, ph);
    }
    const viewWorld = {
      x: -this.view.x / this.view.scale,
      y: -this.view.y / this.view.scale,
      w: this.width / this.view.scale,
      h: this.height / this.view.scale,
    };
    const vx = ox + (viewWorld.x - bounds.minX) * mScale;
    const vy = oy + (viewWorld.y - bounds.minY) * mScale;
    ctx.fillStyle = 'rgba(56,189,248,0.10)';
    ctx.fillRect(vx, vy, viewWorld.w * mScale, viewWorld.h * mScale);
    ctx.strokeStyle = 'rgba(56,189,248,0.85)';
    ctx.lineWidth = 1;
    ctx.strokeRect(vx, vy, viewWorld.w * mScale, viewWorld.h * mScale);
    ctx.restore();
    ctx.restore();
  }

  drawOverlay(ctx) {
    if (this.sim && this.sim.shortCircuit) {
      const alpha = 0.35 + 0.25 * (0.5 + 0.5 * Math.sin(this.time * 7));
      ctx.save();
      ctx.strokeStyle = `rgba(239,68,68,${alpha})`;
      ctx.lineWidth = 3;
      ctx.strokeRect(1.5, 1.5, this.width - 3, this.height - 3);
      ctx.restore();
    } else if (this.sim && this.sim.fault === 'unstable') {
      const alpha = 0.25 + 0.2 * (0.5 + 0.5 * Math.sin(this.time * 5));
      ctx.save();
      ctx.strokeStyle = `rgba(245,165,36,${alpha})`;
      ctx.lineWidth = 2;
      ctx.strokeRect(1, 1, this.width - 2, this.height - 2);
      ctx.restore();
    }
    const hover = this.hover.term;
    if (!hover) return;
    const part = this.partById(hover.partId);
    const state = this.sim && this.sim.parts ? this.sim.parts[hover.partId] : null;
    if (!part) return;
    const ts = terminalState(makePen(ctx, this.view.scale), state, hover.termId);
    const text = `${hover.termId} · ${fmtVolt(ts.mag)}`;
    ctx.save();
    ctx.font = '11px ui-sans-serif, system-ui, "Segoe UI", "Microsoft YaHei", sans-serif';
    const width = ctx.measureText(text).width + 14;
    const x = (hover.point.x * this.view.scale + this.view.x) + 14;
    const y = (hover.point.y * this.view.scale + this.view.y) - 14;
    roundRect(ctx, x, y - 10, width, 20, 6);
    ctx.fillStyle = 'rgba(9,16,30,0.92)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(56,189,248,0.5)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#dbeafe';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x + 7, y + 0.5);
    ctx.restore();
  }
}

/* ----------------------------- helpers ------------------------------- */

function snapToGrid(point) {
  return { x: snap(point.x, 5), y: snap(point.y, 5) };
}

function clonePart(part) {
  return JSON.parse(JSON.stringify(part));
}

function zeroBoardResult(parts) {
  return {
    parts: Object.fromEntries(parts.map(p => [p.id, { voltage: 0, current: 0, terminalVoltage: {}, terminalPhasor: {}, closed: false, energized: false, direction: 0 }])),
    coils: {},
    motor: { running: false, direction: 0, current: 0, windings: { U: 0, V: 0, W: 0 } },
    source: { lineVoltage: 0, voltage: 0, maxCurrent: 0, phases: [] },
    fault: null,
    shortCircuit: false,
    iteration: 0,
  };
}

function distanceToSegment(p, a, b) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = dx * dx + dy * dy;
  if (len === 0) return Math.hypot(p.x - a.x, p.y - a.y);
  let t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / len;
  t = clamp(t, 0, 1);
  return Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy));
}

function polylineDots(points, offset, spacing) {
  const dots = [];
  let carry = offset;
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    const length = Math.hypot(b.x - a.x, b.y - a.y);
    if (length < 0.01) continue;
    let d = carry;
    while (d < length) {
      const t = d / length;
      dots.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
      d += spacing;
    }
    carry = d - length;
  }
  return dots;
}

/* ------------------------------ icons -------------------------------- */

function Icon({ name, size = 16 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  switch (name) {
    case 'select':
      return React.createElement('svg', common, React.createElement('path', { d: 'M5 3l6 18 2.2-7.2L20 11.6z' }));
    case 'wire':
      return React.createElement('svg', common,
        React.createElement('circle', { cx: 5, cy: 6, r: 2 }),
        React.createElement('circle', { cx: 19, cy: 18, r: 2 }),
        React.createElement('path', { d: 'M7 6h6a4 4 0 0 1 4 4v0a4 4 0 0 1-4 4H7' }));
    case 'undo':
      return React.createElement('svg', common, React.createElement('path', { d: 'M4 10h9a5 5 0 1 1 0 10H8', }), React.createElement('path', { d: 'M4 10l4-4M4 10l4 4' }));
    case 'redo':
      return React.createElement('svg', common, React.createElement('path', { d: 'M20 10h-9a5 5 0 1 0 0 10h5' }), React.createElement('path', { d: 'M20 10l-4-4M20 10l-4 4' }));
    case 'fit':
      return React.createElement('svg', common, React.createElement('path', { d: 'M4 9V5a1 1 0 0 1 1-1h4M20 9V5a1 1 0 0 0-1-1h-4M4 15v4a1 1 0 0 0 1 1h4M20 15v4a1 1 0 0 1-1 1h-4' }));
    case 'plus':
      return React.createElement('svg', common, React.createElement('path', { d: 'M12 5v14M5 12h14' }));
    case 'minus':
      return React.createElement('svg', common, React.createElement('path', { d: 'M5 12h14' }));
    case 'help':
      return React.createElement('svg', common, React.createElement('circle', { cx: 12, cy: 12, r: 9 }), React.createElement('path', { d: 'M9.6 9a2.5 2.5 0 1 1 3.4 2.3c-.7.3-1 1-1 1.7v.5' }), React.createElement('path', { d: 'M12 17h.01' }));
    case 'trash':
      return React.createElement('svg', common, React.createElement('path', { d: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13' }));
    case 'save':
      return React.createElement('svg', common, React.createElement('path', { d: 'M5 3h11l3 3v15H5z' }), React.createElement('path', { d: 'M8 3v6h8V3M8 21v-7h8v7' }));
    case 'reset':
      return React.createElement('svg', common, React.createElement('path', { d: 'M4 12a8 8 0 1 0 2.3-5.7' }), React.createElement('path', { d: 'M4 5v5h5' }));
    case 'close':
      return React.createElement('svg', common, React.createElement('path', { d: 'M6 6l12 12M18 6L6 18' }));
    case 'panel':
      return React.createElement('svg', common, React.createElement('rect', { x: 3, y: 4, width: 18, height: 16, rx: 2 }), React.createElement('path', { d: 'M15 4v16' }));
    case 'lab':
      return React.createElement('svg', { ...common, strokeWidth: 1.7 },
        React.createElement('path', { d: 'M6 3v5a5 5 0 0 0 5 5h2a5 5 0 0 1 5 5v3' }),
        React.createElement('circle', { cx: 6, cy: 4.5, r: 1.5 }),
        React.createElement('circle', { cx: 18, cy: 20, r: 1.5 }),
        React.createElement('path', { d: 'M12 13v4M9.5 15h5' }),
        React.createElement('path', { d: 'M18 3l2 6-4-2' }));
    default:
      return React.createElement('svg', common, React.createElement('circle', { cx: 12, cy: 12, r: 6 }));
  }
}

/* -------------------------- palette icons ---------------------------- */

function PartIcon({ type, size = 38 }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = 70;
    const height = size;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    const def = PART_DEFS[type];
    if (!def) return;
    const scale = Math.min((width - 10) / def.w, (height - 6) / def.h, 0.62);
    ctx.translate((width - def.w * scale) / 2, (height - def.h * scale) / 2);
    ctx.scale(scale, scale);
    const part = { id: 'preview', type, x: 0, y: 0, ...partDefaults(type), label: '', tag: '' };
    const pen = makePen(ctx, scale, { preview: true });
    paintPart(pen, part, { closed: true, terminalPhasor: {} });
  }, [type, size]);
  return React.createElement('canvas', { ref, className: 'elab-iconCanvas', 'aria-hidden': true });
}

/* ------------------------------- CSS --------------------------------- */

const CSS = `
.elab-root { position:relative; display:flex; flex-direction:column; height:100%; min-height:480px; min-width:0; overflow:hidden;
  background:var(--dsw-alias-bg-base,#0b1220); color:var(--dsw-alias-label-primary,#e6edf7);
  font:13px/1.45 ui-sans-serif,system-ui,-apple-system,"Segoe UI","Microsoft YaHei",sans-serif; }
.elab-root * { box-sizing:border-box; }
.elab-toolbar { display:flex; align-items:center; gap:6px; padding:8px 10px; flex-wrap:wrap;
  border-bottom:1px solid var(--dsw-alias-border-l1,#1f2a3c); background:var(--dsw-alias-bg-layer-1,#0d1728); }
.elab-title { display:flex; flex-direction:column; margin-right:4px; min-width:0; }
.elab-title b { font-size:13px; font-weight:650; letter-spacing:.2px; white-space:nowrap; }
.elab-title span { font-size:10.5px; color:var(--dsw-alias-label-secondary,#93a4bd); white-space:nowrap; }
.elab-spacer { flex:1; }
.elab-btn { display:inline-flex; align-items:center; justify-content:center; gap:4px; height:28px; min-width:28px; padding:0 7px;
  border:1px solid var(--dsw-alias-border-l1,#26344a); border-radius:7px; background:transparent; color:var(--dsw-alias-label-secondary,#b9c6da);
  cursor:pointer; font:inherit; font-size:12px; transition:background .12s,border-color .12s,color .12s; }
.elab-btn:hover { background:var(--dsw-alias-bg-layer-2,#16233a); color:var(--dsw-alias-label-primary,#e6edf7); border-color:var(--dsw-alias-border-l2,#3b4d67); }
.elab-btn[aria-pressed="true"] { color:var(--dsw-alias-brand-primary,#38bdf8); border-color:var(--dsw-alias-brand-primary,#38bdf8); background:rgba(56,189,248,.1); }
.elab-btn:disabled { opacity:.4; cursor:default; }
.elab-select { height:28px; max-width:150px; border:1px solid var(--dsw-alias-border-l1,#26344a); border-radius:7px;
  background:var(--dsw-alias-bg-layer-2,#101c2e); color:var(--dsw-alias-label-primary,#e6edf7); font:inherit; font-size:12px; padding:0 6px; }
.elab-main { position:relative; flex:1; min-height:0; display:flex; }
.elab-palette { width:104px; flex:0 0 auto; overflow-y:auto; overscroll-behavior:contain; padding:8px 6px 14px;
  border-right:1px solid var(--dsw-alias-border-l1,#1f2a3c); background:var(--dsw-alias-bg-layer-1,#0c1626); }
.elab-palette::-webkit-scrollbar { width:6px; }
.elab-palette::-webkit-scrollbar-thumb { background:#2b3b52; border-radius:4px; }
.elab-group { margin-bottom:10px; }
.elab-group h4 { margin:2px 4px 5px; font-size:10px; letter-spacing:.6px; text-transform:uppercase; color:var(--dsw-alias-label-secondary,#7f92ad); font-weight:600; }
.elab-part { display:flex; flex-direction:column; align-items:center; gap:0; padding:3px 2px 4px; margin-bottom:2px; border-radius:8px;
  border:1px solid transparent; cursor:grab; user-select:none; background:transparent; color:var(--dsw-alias-label-secondary,#9fb0c7); font-size:10px; text-align:center; width:100%; line-height:1.25; }
.elab-part:hover { background:var(--dsw-alias-bg-layer-2,#152338); border-color:var(--dsw-alias-border-l1,#2b3b52); color:var(--dsw-alias-label-primary,#e6edf7); }
.elab-part:active { cursor:grabbing; }
.elab-iconCanvas { display:block; pointer-events:none; }
.elab-canvasWrap { position:relative; flex:1; min-width:0; min-height:0; overflow:hidden; background:#0a1120; }
.elab-canvasWrap canvas { display:block; outline:none; touch-action:none; }
.elab-fatal { position:absolute; inset:0; overflow:auto; padding:14px; z-index:8; background:#fff; color:#b91c1c;
  font:12px/1.5 ui-monospace,SFMono-Regular,Consolas,monospace; white-space:pre-wrap; word-break:break-word; }
.elab-zoom { position:absolute; right:9px; bottom:104px; display:flex; flex-direction:column; gap:4px; }
.elab-zoom .elab-btn { background:rgba(12,22,38,.86); backdrop-filter:blur(4px); }
.elab-empty { position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:10px;
  color:var(--dsw-alias-label-secondary,#93a4bd); text-align:center; padding:24px; pointer-events:none; }
.elab-empty b { color:var(--dsw-alias-label-primary,#e6edf7); font-size:14px; }
.elab-status { flex:0 0 auto; display:flex; align-items:center; gap:6px; flex-wrap:wrap; padding:7px 10px; min-height:38px;
  border-top:1px solid var(--dsw-alias-border-l1,#1f2a3c); background:var(--dsw-alias-bg-layer-1,#0c1626); }
.elab-chip { display:inline-flex; align-items:center; gap:5px; height:23px; padding:0 8px; border-radius:999px; font-size:11px;
  border:1px solid var(--dsw-alias-border-l1,#26344a); color:var(--dsw-alias-label-secondary,#a9b9cf); background:rgba(255,255,255,.02); white-space:nowrap; }
.elab-chip i { width:6px; height:6px; border-radius:50%; background:#64748b; display:inline-block; }
.elab-chip.ok { color:#6ee7b7; border-color:rgba(52,211,153,.4); } .elab-chip.ok i { background:#34d399; box-shadow:0 0 6px #34d399; }
.elab-chip.warn { color:#fbbf24; border-color:rgba(245,158,11,.45); background:rgba(245,158,11,.08); } .elab-chip.warn i { background:#f59e0b; }
.elab-chip.bad { color:#fca5a5; border-color:rgba(239,68,68,.55); background:rgba(239,68,68,.1); } .elab-chip.bad i { background:#ef4444; box-shadow:0 0 8px #ef4444; }
.elab-chip.muted { color:#7f92ad; }
.elab-detailBtn { margin-left:auto; }
.elab-props { position:absolute; left:8px; bottom:8px; width:224px; padding:10px; border-radius:9px; z-index:6;
  background:rgba(10,18,32,.97); border:1px solid var(--dsw-alias-border-l2,#31435c); box-shadow:0 8px 24px rgba(0,0,0,.4); backdrop-filter:blur(6px); }
.elab-props h5 { margin:0 0 6px; font-size:11px; color:var(--dsw-alias-label-secondary,#93a4bd); font-weight:600; letter-spacing:.4px; text-transform:uppercase; }
.elab-field { display:flex; align-items:center; gap:6px; margin-bottom:5px; font-size:11px; color:var(--dsw-alias-label-secondary,#93a4bd); }
.elab-field label { flex:0 0 62px; }
.elab-field input { flex:1; min-width:0; height:26px; padding:0 7px; border-radius:5px; font:inherit; font-size:12px;
  border:1px solid var(--dsw-alias-border-l1,#2b3b52); background:#050b16 !important; color:#e6edf7 !important;
  -webkit-text-fill-color:#e6edf7; caret-color:#38bdf8; color-scheme:dark; opacity:1; pointer-events:auto; }
.elab-field input::selection { background:#38bdf8; color:#04101f; }
.elab-field input:focus { outline:none; border-color:#38bdf8 !important; box-shadow:0 0 0 2px rgba(56,189,248,.18); }
.elab-props .elab-btn { height:24px; font-size:11px; margin-top:3px; color:#fca5a5; border-color:rgba(239,68,68,.35); }
.elab-hintSmall { margin:5px 0 0; font-size:10px; line-height:1.45; color:var(--dsw-alias-label-secondary,#93a4bd); }
.elab-readout { flex:1; min-width:0; font-size:11.5px; font-variant-numeric:tabular-nums; color:#7dd3fc; letter-spacing:.3px; }
.elab-ledPalette { display:flex; gap:5px; margin:2px 0 4px; }
.elab-swatch { width:26px; height:24px; padding:0; border-radius:5px; border:2px solid transparent; cursor:pointer; opacity:.85; }
.elab-swatch:hover { opacity:1; }
.elab-swatch[aria-pressed="true"] { border-color:#e6edf7; opacity:1; box-shadow:0 0 0 1px rgba(56,189,248,.5); }
.elab-flipRow { display:flex; gap:4px; margin:6px 0 2px; }
.elab-flipRow .elab-btn { flex:1; height:24px; padding:0 3px; font-size:10px; color:var(--dsw-alias-label-secondary,#9fb0c7); border-color:var(--dsw-alias-border-l1,#2b3b52); overflow:hidden; white-space:nowrap; text-overflow:ellipsis; }
.elab-flipRow .elab-btn[aria-pressed="true"] { color:var(--dsw-alias-brand-primary,#38bdf8); border-color:var(--dsw-alias-brand-primary,#38bdf8); background:rgba(56,189,248,.1); }
.elab-detail { position:absolute; right:8px; top:8px; width:240px; max-height:calc(100% - 16px); overflow:auto; z-index:5; padding:10px 11px;
  border-radius:10px; border:1px solid var(--dsw-alias-border-l2,#31435c); background:rgba(9,16,30,.96); box-shadow:0 14px 40px rgba(0,0,0,.5); backdrop-filter:blur(8px); }
.elab-detail h4 { margin:0 0 7px; font-size:12px; font-weight:650; }
.elab-detail section { margin-bottom:9px; padding-bottom:8px; border-bottom:1px solid rgba(148,163,184,.13); }
.elab-detail section:last-child { border-bottom:0; margin-bottom:0; padding-bottom:0; }
.elab-detail .row { display:flex; justify-content:space-between; gap:8px; font-size:11px; color:var(--dsw-alias-label-secondary,#9fb0c7); padding:1.5px 0; }
.elab-detail .row b { color:var(--dsw-alias-label-primary,#e6edf7); font-weight:600; }
.elab-detail p { margin:3px 0; font-size:11px; color:var(--dsw-alias-label-secondary,#9fb0c7); }
.elab-modal { position:absolute; inset:0; z-index:20; display:flex; align-items:center; justify-content:center; padding:18px; background:rgba(4,8,16,.62); backdrop-filter:blur(2px); }
.elab-modalCard { width:min(460px,100%); max-height:100%; overflow:auto; padding:16px 18px; border-radius:12px;
  background:var(--dsw-alias-bg-overlay,#101c2e); border:1px solid var(--dsw-alias-border-l2,#36485f); box-shadow:0 20px 60px rgba(0,0,0,.55); }
.elab-modalCard h3 { margin:0 0 4px; font-size:15px; }
.elab-modalCard .sub { margin:0 0 12px; font-size:11.5px; color:var(--dsw-alias-label-secondary,#93a4bd); }
.elab-modalCard ol { margin:0 0 12px; padding-left:18px; }
.elab-modalCard li { margin-bottom:7px; font-size:12px; line-height:1.55; color:var(--dsw-alias-label-primary,#dbe5f3); }
.elab-toast { position:absolute; left:50%; top:10px; transform:translateX(-50%); z-index:15; padding:6px 12px; border-radius:999px;
  font-size:11.5px; color:#dbeafe; background:rgba(10,18,32,.94); border:1px solid rgba(56,189,248,.4); box-shadow:0 8px 24px rgba(0,0,0,.35); animation:elabIn .16s ease-out; }
@keyframes elabIn { from { opacity:0; transform:translate(-50%,-4px); } to { opacity:1; transform:translate(-50%,0); } }
.elab-footerHint { font-size:10.5px; color:var(--dsw-alias-label-secondary,#7f92ad); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
@media (max-width: 560px) {
  .elab-palette { width:88px; }
  .elab-part { font-size:9.5px; }
}
.elab-root.compact .elab-title { display:none; }
.elab-root.compact .elab-palette { width:92px; }
.elab-root.compact .elab-part { font-size:9.5px; }
`;

/* --------------------------- React shell ----------------------------- */

let hostCtx = null;

function LabView(props) {
  const canvasRef = React.useRef(null);
  const wrapRef = React.useRef(null);
  const editorRef = React.useRef(null);
  const [lang, setLang] = React.useState(() => resolveLang(ctxService(hostCtx, 'locale')));
  const [status, setStatus] = React.useState(null);
  const [selection, setSelection] = React.useState(null);
  const [help, setHelp] = React.useState(false);
  const [detail, setDetail] = React.useState(false);
  const [paletteOpen, setPaletteOpen] = React.useState(true);
  const [toast, setToast] = React.useState(null);
  const [focusLabel, setFocusLabel] = React.useState(0);
  const [fatal, setFatal] = React.useState(null);
  const tr = React.useMemo(() => trOf(lang), [lang]);

  React.useEffect(() => {
    const locale = ctxService(hostCtx, 'locale');
    if (!locale || !locale.subscribe) return undefined;
    return locale.subscribe(() => setLang(resolveLang(locale)));
  }, []);

  React.useEffect(() => {
    if (!canvasRef.current || !wrapRef.current) return undefined;
    let editor;
    try {
      editor = new LabEditor(canvasRef.current, wrapRef.current, {
        sessionId: props && props.sessionId,
        tr,
        lang,
        onStatus: setStatus,
        onSelection: setSelection,
        onToast: (message) => setToast({ message, at: Date.now() }),
        onView: () => {},
      });
    } catch (error) {
      diag(`editor-error:${error && error.message ? error.message : error}`);
      setFatal(error && error.stack ? error.stack : String(error));
      return undefined;
    }
    editor.onEditRequest = () => setFocusLabel((n) => n + 1);
    editorRef.current = editor;
    diag('body-mounted');
    bodyDiag('mounted');
    try {
      if (hostCtx && hostCtx.__test) hostCtx.editor = editor;
    } catch { /* plain contexts only */ }
    if (editor.board.parts.length === 0) setPaletteOpen(true);
    return () => {
      editorRef.current = null;
      editor.dispose();
    };
    // The editor owns its session for life; language changes are pushed below.
  }, []);

  React.useEffect(() => {
    if (editorRef.current) editorRef.current.setLang(lang);
  }, [lang]);

  React.useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(timer);
  }, [toast]);

  const editor = editorRef.current;
  const onDrop = (event) => {
    event.preventDefault();
    const type = event.dataTransfer.getData('application/x-electric-part') || event.dataTransfer.getData('text/plain');
    if (!type || !PART_DEFS[type] || !editorRef.current) return;
    const ed = editorRef.current;
    const point = ed.screenToWorld(event.clientX, event.clientY);
    const def = PART_DEFS[type];
    const part = {
      id: ed.uid('part'),
      type,
      x: snap(point.x - def.w / 2),
      y: snap(point.y - def.h / 2),
      ...partDefaults(type),
    };
    ed.pushUndo();
    ed.board.parts.push(part);
    ed.select({ type: 'part', id: part.id });
    ed.recompute();
    ed.saveSoon();
    ed.toast(type ? (PART_NAMES[type] ? PART_NAMES[type][lang] : type) : '');
  };

  const addPart = (type) => {
    const ed = editorRef.current;
    if (!ed) return;
    const def = PART_DEFS[type];
    let x = (-ed.view.x + ed.width / 2) / ed.view.scale - def.w / 2;
    let y = (-ed.view.y + ed.height / 2) / ed.view.scale - def.h / 2;
    let attempts = 0;
    while (ed.board.parts.some(p => Math.abs(p.x - x) < 30 && Math.abs(p.y - y) < 30) && attempts < 20) {
      x += 28;
      y += 24;
      attempts++;
    }
    const part = { id: ed.uid('part'), type, x: snap(x), y: snap(y), ...partDefaults(type) };
    ed.pushUndo();
    ed.board.parts.push(part);
    ed.select({ type: 'part', id: part.id });
    ed.recompute();
    ed.saveSoon();
  };

  const primaryStatus = React.useMemo(() => {
    if (!status) return { key: 'idle', cls: 'muted', text: tr('idle') };
    if (status.dc && status.lineVoltage < 1) return { key: 'dc', cls: 'ok', text: `DC ${fmtVolt(status.dc.voltage)} · ${fmtAmp(status.dc.current)}` };
    if (status.fault === 'no-source' && status.parts > 0) return { key: 'noSource', cls: 'warn', text: tr('noSource') };
    if (status.short) return { key: 'short', cls: 'bad', text: tr('shortCircuit') };
    if (status.unstable) return { key: 'unstable', cls: 'warn', text: tr('unstable') };
    if (status.protection.length) return { key: 'protection', cls: 'warn', text: `${tr('protection')} · ${status.protection.map(p => p.label).join(' / ')}` };
    if (status.mainCircuit === 'open') return { key: 'mainOpen', cls: 'warn', text: tr('mainOpen') };
    if (status.mainCircuit === 'phase-loss') return { key: 'phaseLoss', cls: 'warn', text: tr('phaseLoss') };
    if (status.controlOpen) return { key: 'open', cls: 'warn', text: tr('controlOpen') };
    if (status.startsPressed.length && status.energizedTags.length === 0 && status.interlock.length) return { key: 'interlock', cls: 'warn', text: tr('interlockBlocked') };
    if (status.overload.length) return { key: 'overload', cls: 'warn', text: tr('overload') };
    if (status.energizedTags.length && !status.startsPressed.length && status.selfHold.length) return { key: 'hold', cls: 'ok', text: tr('selfHolding') };
    if (status.motor.running) return { key: 'run', cls: 'ok', text: `${tr('running')} · ${status.motor.direction > 0 ? tr('forward') : tr('reverse')}` };
    if (status.energizedTags.length) return { key: 'on', cls: 'ok', text: `${status.energizedTags.join(' / ')} ${tr('energized')}` };
    return { key: 'idle', cls: 'muted', text: tr('idle') };
  }, [status, tr]);

  const hint = !status || status.parts === 0
    ? tr('hintEmpty')
    : status.dc && status.lineVoltage < 1
      ? tr('dcHint')
      : status.short
      ? tr('shortHint')
      : status.unstable
        ? tr('unstableHint')
        : status.controlOpen
          ? tr('controlOpenHint')
          : status.mainCircuit === 'open' || status.mainCircuit === 'phase-loss'
            ? tr('mainOpenHint')
            : status.interlock.length && status.startsPressed.length && status.energizedTags.length === 0
            ? tr('interlockHint')
            : status.selfHold.length && !status.startsPressed.length
              ? tr('selfHoldHint')
              : status.tool === 'wire'
                ? tr('hintWire')
                : status.scale < 0.42
                  ? tr('hintZoom')
                  : (status.parts === 0 ? tr('hintEmpty') : tr('hintIdle'));

  const part = selection && selection.kind === 'part' ? selection.part : null;
  const selectedDef = part ? PART_DEFS[part.type] : null;

  const toolbar = React.createElement('div', { className: 'elab-toolbar' },
    React.createElement('div', { className: 'elab-title' }, React.createElement('b', null, tr('view')), React.createElement('span', null, tr('subtitle'))),
    React.createElement('select', {
      className: 'elab-select',
      'aria-label': tr('template'),
      value: '',
      onChange: (event) => {
        const value = event.target.value;
        if (value) editorRef.current && editorRef.current.loadTemplate(value);
      },
    },
      React.createElement('option', { value: '' }, `${tr('template')}…`),
      TEMPLATE_ORDER.map(key => React.createElement('option', { key, value: key }, tr({
        forwardReverse: 'tplForwardReverse', selfHold: 'tplSelfHold', jog: 'tplJog', metering: 'tplMetering', electronics: 'tplElectronics', timer555: 'tplTimer555', blank: 'tplBlank',
      }[key]))),
    ),
    React.createElement('select', {
      className: 'elab-select',
      'aria-label': tr('viewMode'),
      value: '',
      onChange: (event) => {
        const value = event.target.value;
        if (value && editorRef.current) editorRef.current.focusSection(value);
      },
      style: { maxWidth: 108 },
    },
      React.createElement('option', { value: '' }, `${tr('viewMode')}…`),
      React.createElement('option', { value: 'all' }, tr('viewAll')),
      React.createElement('option', { value: 'main' }, tr('viewMain')),
      React.createElement('option', { value: 'control' }, tr('viewControl')),
    ),
    React.createElement('button', {
      className: 'elab-btn', title: `${tr('select')} (V)`, 'aria-label': tr('select'),
      'aria-pressed': status && status.tool === 'select' ? 'true' : 'false',
      onClick: () => editorRef.current && editorRef.current.setTool('select'),
    }, React.createElement(Icon, { name: 'select' })),
    React.createElement('button', {
      className: 'elab-btn', title: `${tr('wire')} (W)`, 'aria-label': tr('wire'),
      'aria-pressed': status && status.tool === 'wire' ? 'true' : 'false',
      onClick: () => editorRef.current && editorRef.current.setTool('wire'),
    }, React.createElement(Icon, { name: 'wire' })),
    React.createElement('button', {
      className: 'elab-btn', title: `${tr('undo')} (Ctrl+Z)`, 'aria-label': tr('undo'), disabled: !(status && status.canUndo),
      onClick: () => editorRef.current && editorRef.current.undo(),
    }, React.createElement(Icon, { name: 'undo' })),
    React.createElement('button', {
      className: 'elab-btn', title: `${tr('redo')} (Ctrl+Y)`, 'aria-label': tr('redo'), disabled: !(status && status.canRedo),
      onClick: () => editorRef.current && editorRef.current.redo(),
    }, React.createElement(Icon, { name: 'redo' })),
    React.createElement('div', { className: 'elab-spacer' }),
    React.createElement('button', {
      className: 'elab-btn', title: tr('components'), 'aria-label': tr('components'),
      'aria-pressed': paletteOpen ? 'true' : 'false',
      onClick: () => setPaletteOpen(value => !value),
    }, React.createElement(Icon, { name: 'panel' })),
    React.createElement('button', {
      className: 'elab-btn', title: tr('reset'), 'aria-label': tr('reset'),
      onClick: () => editorRef.current && editorRef.current.resetProtection(),
    }, React.createElement(Icon, { name: 'reset' })),
    React.createElement('button', {
      className: 'elab-btn', title: tr('fit'), 'aria-label': tr('fit'),
      onClick: () => editorRef.current && editorRef.current.fit(),
    }, React.createElement(Icon, { name: 'fit' })),
    React.createElement('button', {
      className: 'elab-btn', title: tr('delete'), 'aria-label': tr('delete'), disabled: !selection,
      onClick: () => editorRef.current && editorRef.current.deleteSelection(),
    }, React.createElement(Icon, { name: 'trash' })),
    React.createElement('button', {
      className: 'elab-btn', title: tr('help'), 'aria-label': tr('help'),
      onClick: () => setHelp(true),
    }, React.createElement(Icon, { name: 'help' })),
  );

  const palette = paletteOpen ? React.createElement('aside', { className: 'elab-palette' },
    PALETTE_GROUPS.map(group => React.createElement('div', { className: 'elab-group', key: group.key },
      React.createElement('h4', null, tr(group.key)),
      group.items.map(type => React.createElement('button', {
        key: type,
        className: 'elab-part',
        draggable: true,
        type: 'button',
        title: PART_NAMES[type] ? PART_NAMES[type][lang] : type,
        onClick: () => addPart(type),
        onDragStart: (event) => {
          event.dataTransfer.setData('application/x-electric-part', type);
          event.dataTransfer.setData('text/plain', type);
          event.dataTransfer.effectAllowed = 'copy';
        },
      },
        React.createElement(PartIcon, { type }),
        React.createElement('span', null, PART_NAMES[type] ? PART_NAMES[type][lang] : type),
      )),
    )),
  ) : null;

  const parameterField = (label, value, min, max, step, prop) => {
    if (!part) return null;
    const commit = (raw) => {
      const n = Number(raw);
      if (!Number.isFinite(n)) return;
      editorRef.current && editorRef.current.updatePart(part.id, { [prop]: clamp(n, min, max) });
    };
    return React.createElement('div', { className: 'elab-field' },
      React.createElement('label', null, label),
      React.createElement('input', {
        key: `${prop}-${part.id}-${focusLabel}`,
        type: 'number', min, max, step, defaultValue: value,
        style: { color: '#e6edf7', WebkitTextFillColor: '#e6edf7', background: '#050b16', colorScheme: 'dark' },
        onFocus: (event) => event.target.select(),
        onInput: (event) => {
          const n = Number(event.target.value);
          if (Number.isFinite(n) && n >= min) commit(n);
        },
        onBlur: (event) => commit(event.target.value),
        onKeyDown: (event) => { if (event.key === 'Enter') event.target.blur(); },
      }),
    );
  };

  const canvas = React.createElement('div', {
    className: 'elab-canvasWrap',
    ref: wrapRef,
    onDragOver: (event) => { event.preventDefault(); event.dataTransfer.dropEffect = 'copy'; },
    onDrop,
  },
    fatal
      ? React.createElement('div', { className: 'elab-fatal' }, `Electric lab init error:\n${fatal}`)
      : React.createElement('canvas', { ref: canvasRef, tabIndex: 0, 'aria-label': tr('view') }),
    React.createElement('div', { className: 'elab-zoom' },
      React.createElement('button', { className: 'elab-btn', title: tr('zoomIn'), 'aria-label': tr('zoomIn'), onClick: () => editorRef.current && editorRef.current.zoomBy(1.2) }, React.createElement(Icon, { name: 'plus' })),
      React.createElement('button', { className: 'elab-btn', title: tr('zoomOut'), 'aria-label': tr('zoomOut'), onClick: () => editorRef.current && editorRef.current.zoomBy(1 / 1.2) }, React.createElement(Icon, { name: 'minus' })),
    ),
    status && status.parts === 0
      ? React.createElement('div', { className: 'elab-empty' }, React.createElement('b', null, tr('emptyTitle')), React.createElement('span', null, tr('hintEmpty')))
      : null,
    part ? React.createElement('div', { className: 'elab-props', onPointerDown: (event) => event.stopPropagation() },
      React.createElement('h5', null, `${PART_NAMES[part.type] ? PART_NAMES[part.type][lang] : part.type}`),
      React.createElement('div', { className: 'elab-field' },
        React.createElement('label', null, tr('propLabel')),
        React.createElement('input', {
          key: `label-${part.id}-${focusLabel}`,
          value: part.label || '',
          style: { color: '#e6edf7', WebkitTextFillColor: '#e6edf7', background: '#050b16', colorScheme: 'dark' },
          onFocus: (event) => event.target.select(),
          onChange: (event) => editorRef.current && editorRef.current.updatePart(part.id, { label: event.target.value }),
          onKeyDown: (event) => { if (event.key === 'Enter') event.target.blur(); },
        }),
      ),
      ['coil', 'contactNO', 'contactNC', 'contact3', 'thermal3', 'thermalNC'].includes(part.type)
        ? React.createElement('div', { className: 'elab-field' },
          React.createElement('label', null, tr('propTag')),
          React.createElement('input', {
            key: `tag-${part.id}-${focusLabel}`,
            value: part.tag || '',
            style: { color: '#e6edf7', WebkitTextFillColor: '#e6edf7', background: '#050b16', colorScheme: 'dark' },
            onFocus: (event) => event.target.select(),
            onChange: (event) => editorRef.current && editorRef.current.updatePart(part.id, { tag: event.target.value }),
            onBlur: (event) => editorRef.current && editorRef.current.updatePart(part.id, { tag: event.target.value.trim() }),
            onKeyDown: (event) => { if (event.key === 'Enter') event.target.blur(); },
          }),
        ) : null,
      ['breaker3', 'fuse', 'meter1'].includes(part.type)
        ? React.createElement('div', { className: 'elab-field' },
          React.createElement('label', null, tr('propRating')),
          React.createElement('input', {
            key: `rating-${part.id}-${focusLabel}`,
            type: 'number', min: 1, max: 630, defaultValue: Number(part.rating) || 16,
            style: { color: '#e6edf7', WebkitTextFillColor: '#e6edf7', background: '#050b16', colorScheme: 'dark' },
            onFocus: (event) => event.target.select(),
            onInput: (event) => {
              const value = Number(event.target.value);
              if (Number.isFinite(value) && value >= 1) editorRef.current && editorRef.current.updatePart(part.id, { rating: clamp(value, 1, 630) });
            },
            onBlur: (event) => editorRef.current && editorRef.current.updatePart(part.id, { rating: clamp(Number(event.target.value) || 16, 1, 630) }),
            onKeyDown: (event) => { if (event.key === 'Enter') event.target.blur(); },
          }),
        ) : null,
      part.type === 'thermal3'
        ? React.createElement('div', { className: 'elab-field' },
          React.createElement('label', null, tr('propSetting')),
          React.createElement('input', {
            key: `setting-${part.id}-${focusLabel}`,
            type: 'number', min: 0.5, max: 100, step: 0.5, defaultValue: Number(part.setting) || 12,
            style: { color: '#e6edf7', WebkitTextFillColor: '#e6edf7', background: '#050b16', colorScheme: 'dark' },
            onFocus: (event) => event.target.select(),
            onInput: (event) => {
              const value = Number(event.target.value);
              if (Number.isFinite(value) && value >= 0.5) editorRef.current && editorRef.current.updatePart(part.id, { setting: clamp(value, 0.5, 100) });
            },
            onBlur: (event) => editorRef.current && editorRef.current.updatePart(part.id, { setting: clamp(Number(event.target.value) || 12, 0.5, 100) }),
            onKeyDown: (event) => { if (event.key === 'Enter') event.target.blur(); },
          }),
        ) : null,
      part.type === 'dcSupply'
        ? parameterField(tr('propVoltage'), Number(part.voltage) || 9, 1, 15, 0.1, 'voltage') : null,
      part.type === 'resistor'
        ? parameterField(tr('propResistance'), Number(part.resistance) || 1000, 0.1, 1e7, 10, 'resistance') : null,
      part.type === 'capacitor'
        ? React.createElement('div', { className: 'elab-field' },
          React.createElement('label', null, tr('propCapacitance')),
          React.createElement('input', {
            key: `capacitance-${part.id}-${focusLabel}`,
            type: 'number', min: 0.001, max: 1000, step: 0.1, defaultValue: Math.round((Number(part.capacitance) || 10e-6) * 1e6 * 1000) / 1000,
            style: { color: '#e6edf7', WebkitTextFillColor: '#e6edf7', background: '#050b16', colorScheme: 'dark' },
            onFocus: (event) => event.target.select(),
            onInput: (event) => {
              const value = Number(event.target.value);
              if (Number.isFinite(value) && value >= 0.001) editorRef.current && editorRef.current.updatePart(part.id, { capacitance: clamp(value, 0.001, 1000) * 1e-6 });
            },
            onBlur: (event) => editorRef.current && editorRef.current.updatePart(part.id, { capacitance: clamp(Number(event.target.value) || 10, 0.001, 1000) * 1e-6 }),
            onKeyDown: (event) => { if (event.key === 'Enter') event.target.blur(); },
          }),
        ) : null,
      part.type === 'opamp'
        ? parameterField(tr('propGain'), Number(part.gain) || 100000, 1000, 1e6, 10000, 'gain') : null,
      part.type === 'led'
        ? React.createElement(React.Fragment, null,
          React.createElement('div', { className: 'elab-field' },
            React.createElement('label', null, tr('ledColor')),
            React.createElement('span', { className: 'elab-readout' }, `${Number(part.vf || 1.8).toFixed(1)} V`),
          ),
          React.createElement('div', { className: 'elab-ledPalette' },
            LED_COLORS.map(entry => React.createElement('button', {
              key: entry.color,
              type: 'button',
              className: 'elab-swatch',
              title: `${lang === 'zh' ? entry.zh : entry.en} · ${entry.vf} V`,
              'aria-label': `${lang === 'zh' ? entry.zh : entry.en} ${entry.vf} V`,
              'aria-pressed': (part.color || '#ef4444').toLowerCase() === entry.color ? 'true' : 'false',
              style: { background: entry.color },
              onClick: () => editorRef.current && editorRef.current.updatePart(part.id, { color: entry.color, vf: entry.vf }),
            })),
          ),
        ) : null,
      part.type === 'zener'
        ? parameterField(tr('propZener'), Number(part.zener) || 5.1, 1, 40, 0.1, 'zener') : null,
      part.type === 'npn' || part.type === 'pnp'
        ? parameterField(tr('propBeta'), Number(part.beta) || 100, 10, 1000, 10, 'beta') : null,
      part.type === 'meter1'
        ? React.createElement('div', { className: 'elab-field' },
          React.createElement('label', null, 'kWh'),
          React.createElement('span', { className: 'elab-readout' }, (Number.isFinite(part.energy) ? part.energy : 0).toFixed(6)),
          React.createElement('button', {
            type: 'button', className: 'elab-btn', title: tr('resetEnergy'),
            onClick: () => editorRef.current && editorRef.current.updatePart(part.id, { energy: 0 }),
          }, tr('resetEnergy')),
        ) : null,
      React.createElement('div', { className: 'elab-flipRow' },
        React.createElement('button', {
          type: 'button', className: 'elab-btn', title: tr('rotateLeft'),
          onClick: () => editorRef.current && editorRef.current.updatePart(part.id, { rot: (normalizeRotation(part.rot) + 270) % 360 }),
        }, '↺', ' ', tr('rotateLeft')),
        React.createElement('button', {
          type: 'button', className: 'elab-btn', title: tr('rotateRight'),
          onClick: () => editorRef.current && editorRef.current.updatePart(part.id, { rot: (normalizeRotation(part.rot) + 90) % 360 }),
        }, '↻', ' ', tr('rotateRight')),
        React.createElement('button', {
          type: 'button', className: 'elab-btn', title: tr('resetRotation'),
          onClick: () => editorRef.current && editorRef.current.updatePart(part.id, { rot: 0, flipX: false, flipY: false }),
        }, '⟲', ' ', tr('resetRotation')),
      ),
      React.createElement('p', { className: 'elab-hintSmall' }, tr('deleteHint')),
      part.type === 'meter1' ? React.createElement('p', { className: 'elab-hintSmall' }, tr('meterWiringHint')) : null,
      part.type === 'ct100' ? React.createElement('p', { className: 'elab-hintSmall' }, tr('ctHint')) : null,
      ['dcSupply', 'resistor', 'capacitor', 'diode', 'zener', 'led', 'npn', 'pnp', 'ne555', 'gateAND', 'gateOR', 'gateNOT', 'gateNAND', 'gateNOR', 'gateXOR', 'gateXNOR'].includes(part.type)
        ? React.createElement('p', { className: 'elab-hintSmall' }, tr('dcGroundHint')) : null,
    ) : null,
    selection && selection.kind === 'wire'
      ? React.createElement('div', { className: 'elab-props' },
        React.createElement('h5', null, tr('selectedWire')),
        React.createElement('p', { className: 'elab-footerHint' }, `${selection.wire.from.termId} → ${selection.wire.to.termId}`),
        React.createElement('p', { className: 'elab-hintSmall' }, tr('deleteHint')),
      ) : null,
    detail && status ? React.createElement('div', { className: 'elab-detail' },
      React.createElement('h4', null, tr('details')),
      React.createElement('section', null,
        React.createElement('div', { className: 'row' }, React.createElement('span', null, tr('lineVoltage')), React.createElement('b', null, fmtVolt(status.lineVoltage))),
        React.createElement('div', { className: 'row' }, React.createElement('span', null, tr('sourceCurrent')), React.createElement('b', null, fmtAmp(status.sourceCurrent))),
        React.createElement('div', { className: 'row' }, React.createElement('span', null, tr('partsCount')), React.createElement('b', null, `${status.parts} / ${status.wires}`)),
      ),
      React.createElement('section', null,
        React.createElement('h4', null, tr('coil')),
        status.coils.length === 0 ? React.createElement('p', null, '—') : status.coils.map(coil =>
          React.createElement('div', { className: 'row', key: coil.partId },
            React.createElement('span', null, `${coil.tag}`),
            React.createElement('b', { style: { color: coil.energized ? '#fbbf24' : undefined } }, `${coil.energized ? tr('energized') : tr('released')} · ${fmtVolt(coil.voltage)}`),
          )),
      ),
      React.createElement('section', null,
        React.createElement('h4', null, tr('motor')),
        React.createElement('p', null, `${status.motor.running ? (status.motor.direction > 0 ? tr('forward') : tr('reverse')) : tr('stopped')} · ${fmtAmp(status.motor.current)}`),
      ),
      status.unconnected.length ? React.createElement('section', null,
        React.createElement('h4', null, tr('unconnected')),
        React.createElement('p', null, status.unconnected.map(item => `${item.partLabel}.${item.label}`).join('、')),
      ) : null,
      status.overload.length ? React.createElement('section', null,
        React.createElement('h4', null, tr('overload')),
        status.overload.map(item => React.createElement('p', { key: item.partId }, `${item.tag} · ${fmtAmp(item.current)}`)),
      ) : null,
      React.createElement('section', null,
        React.createElement('p', null, tr('resetHint')),
      ),
    ) : null,
    toast ? React.createElement('div', { className: 'elab-toast' }, toast.message) : null,
    help ? React.createElement('div', { className: 'elab-modal', onClick: (event) => { if (event.target === event.currentTarget) setHelp(false); } },
      React.createElement('div', { className: 'elab-modalCard' },
        React.createElement('h3', null, tr('helpTitle')),
        React.createElement('p', { className: 'sub' }, tr('subtitle')),
        React.createElement('ol', null, tr('helpLines').map((line, i) => React.createElement('li', { key: i }, line.replace(/^\d+\.\s*/, '')))),
        React.createElement('button', { className: 'elab-btn', onClick: () => setHelp(false) }, tr('close')),
      ),
    ) : null,
  );

  const countText = lang === 'zh'
    ? `${status ? status.parts : 0} 个元件 · ${status ? status.wires : 0} 根导线`
    : `${status ? status.parts : 0} parts · ${status ? status.wires : 0} wires`;
  const statusBar = React.createElement('div', { className: 'elab-status' },
    status ? React.createElement('span', { className: `elab-chip ${primaryStatus.cls}` }, React.createElement('i'), primaryStatus.text) : null,
    status && status.lineVoltage > 1 ? React.createElement('span', { className: 'elab-chip' }, React.createElement('i', { style: { background: '#f5a524' } }), `${fmtVolt(status.lineVoltage)} · 50Hz`) : null,
    status && status.dc ? React.createElement('span', { className: 'elab-chip' }, React.createElement('i', { style: { background: '#38bdf8' } }), `DC ${fmtVolt(status.dc.voltage)} · ${fmtAmp(status.dc.current)}`) : null,
    status ? React.createElement('span', { className: 'elab-chip muted' }, countText) : null,
    status && status.interlock.length ? React.createElement('span', { className: 'elab-chip warn', title: tr('interlockHint') }, React.createElement('i'), `${tr('interlock')}: ${status.interlock.map(item => item.tag).join(', ')}`) : null,
    status && status.unconnected.length ? React.createElement('span', { className: 'elab-chip warn', title: tr('unconnectedHint') }, React.createElement('i'), `${status.unconnected.length} ${tr('unconnectedCount')}`) : null,
    status && status.isolated ? React.createElement('span', { className: 'elab-chip muted' }, `${status.isolated} ${tr('isolated')}`) : null,
    React.createElement('span', { className: 'elab-footerHint', title: hint, style: { flex: '1 1 90px', minWidth: 0 } }, hint),
    React.createElement('button', { className: 'elab-btn elab-detailBtn', 'aria-pressed': detail ? 'true' : 'false', onClick: () => setDetail(v => !v) }, tr('details')),
  );

  const compact = !!(status && status.width > 0 && status.width < 620);
  return React.createElement('div', { className: `elab-root${compact ? ' compact' : ''}` },
    React.createElement('style', null, CSS),
    toolbar,
    React.createElement('div', { className: 'elab-main' }, palette, canvas),
    statusBar,
  );
}

/* --------------------------- diagnostics ----------------------------- */

/** A tiny durable breadcrumb: the page writes it while the plugin boots. */
function diag(stage) {
  try {
    localStorage.setItem('dsh-electric-lab.diag', `${stage}|${Date.now()}`);
  } catch { /* storage may be unavailable */ }
}

/** A second breadcrumb for the tab body, so apply cannot overwrite a mount marker. */
function bodyDiag(stage) {
  try {
    localStorage.setItem('dsh-electric-lab.body', `${stage}|${Date.now()}`);
  } catch { /* storage may be unavailable */ }
}

/** Read a Cordis service without a compile-time inject requirement. */
function ctxService(ctx, name) {  if (!ctx) return undefined;
  try {
    const direct = ctx[name];
    if (direct) return direct;
  } catch { /* not injected: the proxy throws */ }
  try {
    return ctx.get ? ctx.get(name) : undefined;
  } catch {
    return undefined;
  }
}

/* -------------------------- error boundary --------------------------- */

class LabBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    diag(`render-error:${error && error.message ? error.message : error}`);
    bodyDiag(`render-error:${error && error.message ? error.message : error}`);
    console.error('[electric-lab] render failed', error, info);
  }

  render() {
    if (this.state.error) {
      return React.createElement('div', {
        style: {
          padding: 14, minHeight: '100%', background: '#fff', color: '#b91c1c',
          font: '12px/1.5 ui-monospace, SFMono-Regular, Consolas, monospace',
          whiteSpace: 'pre-wrap', wordBreak: 'break-word',
        },
      }, `Electric lab render error:\n${this.state.error && this.state.error.stack ? this.state.error.stack : this.state.error}`);
    }
    return this.props.children;
  }
}

function LabTabBody(props) {
  return React.createElement(LabBoundary, null, React.createElement(LabView, props));
}

/* --------------------------- open button ----------------------------- */

function makeOpenButton(ctx, translate) {
  const open = () => {
    try {
      const right = ctxService(ctx, 'sidebarRight');
      if (right && typeof right.openTab === 'function') right.openTab(TAB_KIND);
    } catch (error) {
      console.error('[electric-lab] could not open the view', error);
    }
  };
  return function OpenElectricLab() {
    const [hover, setHover] = React.useState(false);
    const title = translate('view');
    return React.createElement('button', {
      type: 'button',
      title,
      'aria-label': title,
      onClick: open,
      onMouseEnter: () => setHover(true),
      onMouseLeave: () => setHover(false),
      style: {
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 28, height: 28,
        margin: '0 2px', padding: 0, borderRadius: 7, cursor: 'pointer',
        border: `1px solid ${hover ? 'var(--dsw-alias-border-l2,#3b4d67)' : 'var(--dsw-alias-border-l1,#26344a)'}`,
        background: hover ? 'var(--dsw-alias-bg-layer-2,#16233a)' : 'transparent',
        color: hover ? 'var(--dsw-alias-label-primary,#e6edf7)' : 'var(--dsw-alias-label-secondary,#b9c6da)',
      },
    }, React.createElement(Icon, { name: 'lab', size: 17 }));
  };
}

/* ------------------------------ plugin ------------------------------- */

function apply(ctx) {
  diag('apply');
  hostCtx = ctx;
  const disposers = [];
  const service = (name) => ctxService(ctx, name);
  const slots = service('slots');
  const tabs = service('sidebarRightTabs');
  const right = service('sidebarRight');
  let locale = null;
  try {
    locale = ctx.get ? ctx.get('locale') : null;
  } catch (error) {
    console.warn('[electric-lab] locale service unavailable', error);
  }
  const translate = (key) => trOf(resolveLang(locale))(key);
  diag(`services|tabs=${!!tabs}|slots=${!!slots}|right=${!!right}`);

  if (tabs && slots) {
    try {
      disposers.push(tabs.register({
        id: TAB_ID,
        kind: TAB_KIND,
        title: () => translate('view'),
        guide: [{
          id: 'lab',
          order: 76,
          title: () => translate('view'),
          description: () => translate('subtitle'),
          icon: (iconProps) => React.createElement(Icon, { name: 'lab', size: iconProps && iconProps.size ? iconProps.size : 24 }),
        }],
      }));
      diag('tab-type');
      disposers.push(slots.inject('sidebar.right.pane.tab', () => slots.register({
        name: 'sidebar.right.pane.tab',
        key: TAB_ID,
      }, LabTabBody)));
      diag('tab-body');
    } catch (error) {
      diag(`tab-error:${error && error.message ? error.message : error}`);
      console.error('[electric-lab] tab registration failed', error);
    }
  }

  if (slots && right) {
    try {
      disposers.push(slots.inject('conversation.input.left', () => slots.register({
        name: 'conversation.input.left',
        id: PACKAGE_NAME,
        order: 62,
        label: translate('tapToOpen'),
      }, makeOpenButton(ctx, translate))));
      diag('composer');
    } catch (error) {
      diag(`composer-error:${error && error.message ? error.message : error}`);
      console.error('[electric-lab] composer button registration failed', error);
    }
  }

  diag(`ready|tabs=${!!tabs}|slots=${!!slots}|right=${!!right}`);

  return () => {
    for (const dispose of disposers) {
      try { dispose(); } catch (error) { console.error('[electric-lab] dispose failed', error); }
    }
  };
}

/* Export the factory expected by the client module loader. */
const electricLabPlugin = {
  inject: ['slots', 'sidebarRight', 'sidebarRightTabs'],
  apply,
};
Object.defineProperty(electricLabPlugin, '__test', {
  enumerable: false,
  value: { LabEditor, LabView, paintPart, makePen, TEMPLATES, STRINGS, partDefaults, PART_DEFS },
});
