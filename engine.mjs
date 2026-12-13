/**
 * Electric Lab circuit engine.
 *
 * A deliberately small three-phase/control-circuit simulator for teaching:
 * ideal wires become nets, every part pole is a resistor (contactors and
 * buttons switch between a milliohm and a megohm), coils pick up at 65% of
 * their rated voltage, and a complex MNA solve gives phasor voltages and
 * currents. Contact states are iterated to a fixed point so self-holding and
 * interlocking behave like the real ladder.
 */

export const PHASE_V = 220;
export const LINE_V = 380;
export const FREQ_HZ = 50;

const CONTACT_R = 0.005;
const OPEN_R = 1e7;
const WIRE_LEAK = 1e-9;

const SOURCE_R = 0.05;
const COIL_R = 19000;
const MOTOR_WINDING_R = 22;
const LAMP_R = 2200;
const CT_PRIMARY_R = 0.005;
const METER_CURRENT_R = 0.02;
const METER_VOLTAGE_R = 22000;

const PICKUP_RATIO = 0.65;
const DROPOUT_RATIO = 0.42;

/** Terminal definitions are local to a part's top-left corner. */
export const PART_DEFS = {
  source3: {
    w: 124, h: 172, name: '三相电源',
    terminals: [
      { id: 'L1', label: 'L1', x: 124, y: 36, side: 'right' },
      { id: 'L2', label: 'L2', x: 124, y: 71, side: 'right' },
      { id: 'L3', label: 'L3', x: 124, y: 106, side: 'right' },
      { id: 'N', label: 'N', x: 124, y: 146, side: 'right' },
    ],
  },
  breaker3: {
    w: 104, h: 154, name: '断路器',
    terminals: [
      { id: '1', label: '1', x: 0, y: 36, side: 'left' },
      { id: '3', label: '3', x: 0, y: 71, side: 'left' },
      { id: '5', label: '5', x: 0, y: 106, side: 'left' },
      { id: '2', label: '2', x: 104, y: 36, side: 'right' },
      { id: '4', label: '4', x: 104, y: 71, side: 'right' },
      { id: '6', label: '6', x: 104, y: 106, side: 'right' },
    ],
  },
  fuse: {
    w: 76, h: 46, name: '熔断器',
    terminals: [
      { id: '1', label: '1', x: 0, y: 23, side: 'left' },
      { id: '2', label: '2', x: 76, y: 23, side: 'right' },
    ],
  },
  switch1: {
    w: 96, h: 46, name: '单极开关',
    terminals: [
      { id: '1', label: '1', x: 0, y: 23, side: 'left' },
      { id: '2', label: '2', x: 96, y: 23, side: 'right' },
    ],
  },
  contact3: {
    w: 104, h: 154, name: '接触器主触点',
    terminals: [
      { id: '1', label: '1', x: 0, y: 36, side: 'left' },
      { id: '3', label: '3', x: 0, y: 71, side: 'left' },
      { id: '5', label: '5', x: 0, y: 106, side: 'left' },
      { id: '2', label: '2', x: 104, y: 36, side: 'right' },
      { id: '4', label: '4', x: 104, y: 71, side: 'right' },
      { id: '6', label: '6', x: 104, y: 106, side: 'right' },
    ],
  },
  contactNO: {
    w: 100, h: 46, name: '辅助常开触点',
    terminals: [
      { id: '1', label: '1', x: 0, y: 23, side: 'left' },
      { id: '2', label: '2', x: 100, y: 23, side: 'right' },
    ],
  },
  contactNC: {
    w: 100, h: 46, name: '辅助常闭触点',
    terminals: [
      { id: '1', label: '1', x: 0, y: 23, side: 'left' },
      { id: '2', label: '2', x: 100, y: 23, side: 'right' },
    ],
  },
  buttonNO: {
    w: 100, h: 46, name: '常开按钮',
    terminals: [
      { id: '1', label: '1', x: 0, y: 23, side: 'left' },
      { id: '2', label: '2', x: 100, y: 23, side: 'right' },
    ],
  },
  buttonNC: {
    w: 100, h: 46, name: '常闭按钮',
    terminals: [
      { id: '1', label: '1', x: 0, y: 23, side: 'left' },
      { id: '2', label: '2', x: 100, y: 23, side: 'right' },
    ],
  },
  coil: {
    w: 100, h: 46, name: '接触器线圈',
    terminals: [
      { id: 'A1', label: 'A1', x: 0, y: 23, side: 'left' },
      { id: 'A2', label: 'A2', x: 100, y: 23, side: 'right' },
    ],
  },
  thermal3: {
    w: 124, h: 154, name: '热继电器',
    terminals: [
      { id: '1', label: '1', x: 0, y: 36, side: 'left' },
      { id: '3', label: '3', x: 0, y: 71, side: 'left' },
      { id: '5', label: '5', x: 0, y: 106, side: 'left' },
      { id: '2', label: '2', x: 124, y: 36, side: 'right' },
      { id: '4', label: '4', x: 124, y: 71, side: 'right' },
      { id: '6', label: '6', x: 124, y: 106, side: 'right' },
    ],
  },
  thermalNC: {
    w: 100, h: 46, name: '热继电器常闭触点',
    terminals: [
      { id: '1', label: '1', x: 0, y: 23, side: 'left' },
      { id: '2', label: '2', x: 100, y: 23, side: 'right' },
    ],
  },
  motor3: {
    w: 150, h: 150, name: '三相异步电动机',
    terminals: [
      { id: 'U', label: 'U', x: 0, y: 43, side: 'left' },
      { id: 'V', label: 'V', x: 0, y: 78, side: 'left' },
      { id: 'W', label: 'W', x: 0, y: 113, side: 'left' },
    ],
  },
  meter1: {
    w: 150, h: 200, name: '单相电能表',
    terminals: [
      { id: '1', label: '1', x: 20, y: 200, side: 'bottom' },
      { id: '3', label: '3', x: 58, y: 200, side: 'bottom' },
      { id: '4', label: '4', x: 96, y: 200, side: 'bottom' },
      { id: '5', label: '5', x: 134, y: 200, side: 'bottom' },
    ],
  },
  ct100: {
    w: 150, h: 90, name: '互感电流表 100A',
    terminals: [
      { id: '1', label: '1', x: 0, y: 45, side: 'left' },
      { id: '2', label: '2', x: 150, y: 45, side: 'right' },
    ],
  },
  dcSupply: {
    w: 112, h: 84, name: '可调低压电源',
    terminals: [
      { id: '-', label: '−', x: 0, y: 42, side: 'left' },
      { id: '+', label: '+', x: 112, y: 42, side: 'right' },
    ],
  },
  resistor: {
    w: 76, h: 34, name: '电阻',
    terminals: [
      { id: '1', label: '1', x: 0, y: 17, side: 'left' },
      { id: '2', label: '2', x: 76, y: 17, side: 'right' },
    ],
  },
  diode: {
    w: 76, h: 34, name: '二极管',
    terminals: [
      { id: 'A', label: 'A', x: 0, y: 17, side: 'left' },
      { id: 'K', label: 'K', x: 76, y: 17, side: 'right' },
    ],
  },
  zener: {
    w: 76, h: 34, name: '稳压二极管',
    terminals: [
      { id: 'A', label: 'A', x: 0, y: 17, side: 'left' },
      { id: 'K', label: 'K', x: 76, y: 17, side: 'right' },
    ],
  },
  led: {
    w: 64, h: 50, name: '发光二极管',
    terminals: [
      { id: 'A', label: 'A', x: 0, y: 25, side: 'left' },
      { id: 'K', label: 'K', x: 64, y: 25, side: 'right' },
    ],
  },
  npn: {
    w: 84, h: 100, name: 'NPN 三极管',
    terminals: [
      { id: 'B', label: 'B', x: 0, y: 50, side: 'left' },
      { id: 'C', label: 'C', x: 42, y: 0, side: 'top' },
      { id: 'E', label: 'E', x: 42, y: 100, side: 'bottom' },
    ],
  },
  pnp: {
    w: 84, h: 100, name: 'PNP 三极管',
    terminals: [
      { id: 'B', label: 'B', x: 0, y: 50, side: 'left' },
      { id: 'C', label: 'C', x: 42, y: 0, side: 'top' },
      { id: 'E', label: 'E', x: 42, y: 100, side: 'bottom' },
    ],
  },
  gateAND: {
    w: 92, h: 64, name: '与门',
    terminals: [
      { id: 'A', label: 'A', x: 0, y: 20, side: 'left' },
      { id: 'B', label: 'B', x: 0, y: 44, side: 'left' },
      { id: 'Y', label: 'Y', x: 92, y: 32, side: 'right' },
    ],
  },
  gateOR: {
    w: 92, h: 64, name: '或门',
    terminals: [
      { id: 'A', label: 'A', x: 0, y: 20, side: 'left' },
      { id: 'B', label: 'B', x: 0, y: 44, side: 'left' },
      { id: 'Y', label: 'Y', x: 92, y: 32, side: 'right' },
    ],
  },
  gateNAND: {
    w: 92, h: 64, name: '与非门',
    terminals: [
      { id: 'A', label: 'A', x: 0, y: 20, side: 'left' },
      { id: 'B', label: 'B', x: 0, y: 44, side: 'left' },
      { id: 'Y', label: 'Y', x: 92, y: 32, side: 'right' },
    ],
  },
  gateNOR: {
    w: 92, h: 64, name: '或非门',
    terminals: [
      { id: 'A', label: 'A', x: 0, y: 20, side: 'left' },
      { id: 'B', label: 'B', x: 0, y: 44, side: 'left' },
      { id: 'Y', label: 'Y', x: 92, y: 32, side: 'right' },
    ],
  },
  gateNOT: {
    w: 72, h: 50, name: '非门',
    terminals: [
      { id: 'A', label: 'A', x: 0, y: 25, side: 'left' },
      { id: 'Y', label: 'Y', x: 72, y: 25, side: 'right' },
    ],
  },
  gateXOR: {
    w: 92, h: 64, name: '异或门',
    terminals: [
      { id: 'A', label: 'A', x: 0, y: 20, side: 'left' },
      { id: 'B', label: 'B', x: 0, y: 44, side: 'left' },
      { id: 'Y', label: 'Y', x: 92, y: 32, side: 'right' },
    ],
  },
  gateXNOR: {
    w: 92, h: 64, name: '同或门',
    terminals: [
      { id: 'A', label: 'A', x: 0, y: 20, side: 'left' },
      { id: 'B', label: 'B', x: 0, y: 44, side: 'left' },
      { id: 'Y', label: 'Y', x: 92, y: 32, side: 'right' },
    ],
  },
  capacitor: {
    w: 64, h: 40, name: '电容',
    terminals: [
      { id: '1', label: '1', x: 0, y: 20, side: 'left' },
      { id: '2', label: '2', x: 64, y: 20, side: 'right' },
    ],
  },
  ne555: {
    w: 154, h: 150, name: 'NE555 定时器',
    terminals: [
      { id: '1', label: '1', x: 0, y: 24, side: 'left' },
      { id: '2', label: '2', x: 0, y: 58, side: 'left' },
      { id: '3', label: '3', x: 0, y: 92, side: 'left' },
      { id: '4', label: '4', x: 0, y: 126, side: 'left' },
      { id: '8', label: '8', x: 154, y: 24, side: 'right' },
      { id: '7', label: '7', x: 154, y: 58, side: 'right' },
      { id: '6', label: '6', x: 154, y: 92, side: 'right' },
      { id: '5', label: '5', x: 154, y: 126, side: 'right' },
    ],
  },
  opamp: {
    w: 118, h: 104, name: '集成运放',
    terminals: [
      { id: '+', label: '+', x: 0, y: 30, side: 'left' },
      { id: '-', label: '−', x: 0, y: 74, side: 'left' },
      { id: 'OUT', label: 'OUT', x: 118, y: 52, side: 'right' },
      { id: 'V+', label: 'V+', x: 59, y: 0, side: 'top' },
      { id: 'V-', label: 'V−', x: 59, y: 104, side: 'bottom' },
    ],
  },
  lamp: {
    w: 84, h: 84, name: '指示灯',
    terminals: [
      { id: '1', label: '1', x: 0, y: 42, side: 'left' },
      { id: '2', label: '2', x: 84, y: 42, side: 'right' },
    ],
  },
};

/** Palette grouping order. */
export const PALETTE = [
  { category: 'power', items: ['source3', 'dcSupply', 'breaker3', 'fuse'] },
  { category: 'command', items: ['switch1', 'buttonNO', 'buttonNC', 'thermalNC'] },
  { category: 'contactor', items: ['contact3', 'contactNO', 'contactNC', 'coil'] },
  { category: 'metering', items: ['meter1', 'ct100'] },
  { category: 'electronics', items: ['resistor', 'capacitor', 'diode', 'zener', 'led'] },
  { category: 'semiconductor', items: ['npn', 'pnp', 'ne555', 'opamp'] },
  { category: 'logic', items: ['gateAND', 'gateOR', 'gateNOT', 'gateNAND', 'gateNOR', 'gateXOR', 'gateXNOR'] },
  { category: 'load', items: ['thermal3', 'motor3', 'lamp'] },
];

const DEFAULTS = {
  source3: { label: 'L1/L2/L3', tag: '' },
  breaker3: { label: 'QF', tag: '', closed: true, rating: 32 },
  fuse: { label: 'FU1', tag: '', rating: 16, blown: false },
  switch1: { label: 'QS', tag: '', closed: true },
  contact3: { label: 'KM1', tag: 'KM1' },
  contactNO: { label: 'KM1', tag: 'KM1' },
  contactNC: { label: 'KM1', tag: 'KM1' },
  buttonNO: { label: 'SB2', tag: '', pressed: false, color: 'green' },
  buttonNC: { label: 'SB1', tag: '', pressed: false, color: 'red' },
  coil: { label: 'KM1', tag: 'KM1', rated: LINE_V },
  thermal3: { label: 'FR', tag: 'FR', setting: 12, tripped: false },
  thermalNC: { label: 'FR', tag: 'FR' },
  motor3: { label: 'M 3~', tag: '', rated: LINE_V },
  meter1: { label: 'kWh', tag: '', rating: 5, energy: 0, meterLayout: 2 },
  ct100: { label: 'CT', tag: '', ratio: 20, rating: 100 },
  dcSupply: { label: 'VCC', tag: '', voltage: 9 },
  resistor: { label: 'R1', tag: '', resistance: 1000 },
  capacitor: { label: 'C1', tag: '', capacitance: 10e-6 },
  ne555: { label: 'NE555', tag: '' },
  opamp: { label: 'OA1', tag: '', gain: 100000 },
  diode: { label: 'D1', tag: '', vf: 0.7 },
  zener: { label: 'DZ1', tag: '', vf: 0.7, zener: 5.1 },
  led: { label: 'LED', tag: '', vf: 1.8, color: '#ef4444' },
  npn: { label: 'VT1', tag: '', beta: 100 },
  pnp: { label: 'VT2', tag: '', beta: 100 },
  gateAND: { label: '&', tag: '' },
  gateOR: { label: '≥1', tag: '' },
  gateNAND: { label: '&', tag: '' },
  gateNOR: { label: '≥1', tag: '' },
  gateNOT: { label: '1', tag: '' },
  gateXOR: { label: '=1', tag: '' },
  gateXNOR: { label: '=', tag: '' },
  lamp: { label: 'HL', tag: '', rating: 220 },
};

/** Default props for a new part of `type`. */
export function partDefaults(type) {
  return { ...(DEFAULTS[type] || {}) };
}

/** Normalize a part rotation to 0/90/180/270. */
export function normalizeRotation(value) {
  const n = Math.round((Number(value) || 0) / 90) * 90;
  return ((n % 360) + 360) % 360;
}

function rotateSide(side, rotation) {
  const order = ['left', 'top', 'right', 'bottom'];
  const index = order.indexOf(side);
  if (index < 0) return side;
  return order[(index + rotation / 90) % 4];
}

/** All absolute terminal points of a part. */
export function terminalGeometry(part, termId) {
  const def = PART_DEFS[part.type];
  if (!def) return null;
  const term = def.terminals.find(item => item.id === termId);
  if (!term) return null;
  const flipX = part.flipX === true;
  const flipY = part.flipY === true;
  let side = term.side;
  if (flipX) side = side === 'left' ? 'right' : side === 'right' ? 'left' : side;
  if (flipY) side = side === 'top' ? 'bottom' : side === 'bottom' ? 'top' : side;
  let lx = flipX ? def.w - term.x : term.x;
  let ly = flipY ? def.h - term.y : term.y;
  const rotation = normalizeRotation(part.rot);
  if (rotation) {
    const cx = def.w / 2;
    const cy = def.h / 2;
    const dx = lx - cx;
    const dy = ly - cy;
    if (rotation === 90) {
      lx = cx - dy;
      ly = cy + dx;
    } else if (rotation === 180) {
      lx = cx - dx;
      ly = cy - dy;
    } else {
      lx = cx + dy;
      ly = cy - dx;
    }
    side = rotateSide(side, rotation);
  }
  return {
    ...term,
    x: lx,
    y: ly,
    side,
  };
}

/** All absolute terminal points of a part. */
export function terminalPoints(part) {
  const def = PART_DEFS[part.type];
  if (!def) return [];
  return def.terminals.map(t => {
    const geo = terminalGeometry(part, t.id);
    return { ...geo, x: part.x + geo.x, y: part.y + geo.y };
  });
}

/** Absolute point of one terminal. */
export function terminalPoint(part, termId) {
  const geo = terminalGeometry(part, termId);
  return geo ? { x: part.x + geo.x, y: part.y + geo.y } : null;
}

/** Centre of a part in canvas coordinates. */
export function partCenter(part) {
  const def = PART_DEFS[part.type];
  return { x: part.x + (def ? def.w / 2 : 0), y: part.y + (def ? def.h / 2 : 0) };
}

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

/** Snap helper shared by dragging and templates. */
export function snap(value, grid = 5) {
  return Math.round(value / grid) * grid;
}

/* ------------------------------------------------------------------ */
/* Template layout                                                    */
/* ------------------------------------------------------------------ */

/** Build all bundled layouts. Called once at module load. */
export function buildTemplates() {
  return {
    forwardReverse: buildForwardReverse(),
    selfHold: buildSelfHold(),
    jog: buildJog(),
    metering: buildMetering(),
    electronics: buildElectronics(),
    timer555: buildTimer555(),
    blank: buildBlank(),
  };
}

function makeBuilder() {
  let p = 0;
  let w = 0;
  return {
    part(type, x, y, extra = {}) {
      return {
        id: `p${++p}`,
        type,
        x,
        y,
        ...partDefaults(type),
        ...extra,
      };
    },
    wire(from, fromTerm, to, toTerm, via) {
      return {
        id: `w${++w}`,
        from: { partId: from.id, termId: fromTerm },
        to: { partId: to.id, termId: toTerm },
        ...(via && via.length ? { via } : {}),
      };
    },
    done(parts, wires) {
      return { parts, wires };
    },
  };
}

function buildForwardReverse() {
  const b = makeBuilder();
  const source = b.part('source3', 60, 260);
  const qf = b.part('breaker3', 280, 260, { label: 'QF', rating: 32 });
  const fu1a = b.part('fuse', 440, 273, { label: 'FU1' });
  const fu1b = b.part('fuse', 440, 308, { label: 'FU1' });
  const fu1c = b.part('fuse', 440, 343, { label: 'FU1' });
  const km1 = b.part('contact3', 580, 260, { label: 'KM1', tag: 'KM1' });
  const km2 = b.part('contact3', 740, 260, { label: 'KM2', tag: 'KM2' });
  const fr = b.part('thermal3', 900, 260, { label: 'FR', tag: 'FR' });
  const motor = b.part('motor3', 1180, 290);

  const fu2a = b.part('fuse', 1020, 538, { label: 'FU2' });
  const fu2b = b.part('fuse', 1020, 618, { label: 'FU2' });
  const frnc = b.part('thermalNC', 1140, 538, { label: 'FR', tag: 'FR' });
  const sb1 = b.part('buttonNC', 1260, 538, { label: 'SB1', color: 'red' });
  const sb2 = b.part('buttonNO', 1400, 670, { label: 'SB2', color: 'green' });
  const km1no = b.part('contactNO', 1400, 750, { label: 'KM1', tag: 'KM1' });
  const km2nc = b.part('contactNC', 1540, 670, { label: 'KM2', tag: 'KM2' });
  const km1coil = b.part('coil', 1680, 670, { label: 'KM1', tag: 'KM1' });
  const sb3 = b.part('buttonNO', 1400, 850, { label: 'SB3', color: 'green' });
  const km2no = b.part('contactNO', 1400, 930, { label: 'KM2', tag: 'KM2' });
  const km1nc = b.part('contactNC', 1540, 850, { label: 'KM1', tag: 'KM1' });
  const km2coil = b.part('coil', 1680, 850, { label: 'KM2', tag: 'KM2' });

  const wires = [
    // main circuit
    b.wire(source, 'L1', qf, '1'),
    b.wire(source, 'L2', qf, '3'),
    b.wire(source, 'L3', qf, '5'),
    b.wire(qf, '2', fu1a, '1'),
    b.wire(qf, '4', fu1b, '1'),
    b.wire(qf, '6', fu1c, '1'),
    // Two parallel contactor paths. KM2 swaps L2/L3 so the motor reverses.
    b.wire(fu1a, '2', km1, '1'),
    b.wire(fu1a, '2', km2, '1'),
    b.wire(fu1b, '2', km1, '3'),
    b.wire(fu1b, '2', km2, '3'),
    b.wire(fu1c, '2', km1, '5'),
    b.wire(fu1c, '2', km2, '5'),
    b.wire(km1, '2', fr, '1'),
    b.wire(km2, '2', fr, '1'),
    b.wire(km1, '4', fr, '3'),
    b.wire(km2, '6', fr, '3'),
    b.wire(km1, '6', fr, '5'),
    b.wire(km2, '4', fr, '5'),
    b.wire(fr, '2', motor, 'U'),
    b.wire(fr, '4', motor, 'V'),
    b.wire(fr, '6', motor, 'W'),
    // control supply: L1 and L2 are tapped above the main circuit
    b.wire(source, 'L1', fu2a, '1', [{ x: 220, y: 150 }, { x: 980, y: 150 }, { x: 980, y: 561 }]),
    b.wire(source, 'L2', fu2b, '1', [{ x: 240, y: 120 }, { x: 950, y: 120 }, { x: 950, y: 641 }]),
    // stop chain
    b.wire(fu2a, '2', frnc, '1'),
    b.wire(frnc, '2', sb1, '1'),
    // start branches
    b.wire(sb1, '2', sb2, '1', [{ x: 1380, y: 561 }, { x: 1380, y: 693 }]),
    b.wire(sb1, '2', km1no, '1', [{ x: 1380, y: 561 }, { x: 1380, y: 773 }]),
    b.wire(sb1, '2', sb3, '1', [{ x: 1380, y: 561 }, { x: 1380, y: 873 }]),
    b.wire(sb1, '2', km2no, '1', [{ x: 1380, y: 561 }, { x: 1380, y: 953 }]),
    b.wire(sb2, '2', km2nc, '1'),
    b.wire(km1no, '2', km2nc, '1', [{ x: 1520, y: 773 }, { x: 1520, y: 693 }]),
    b.wire(km2nc, '2', km1coil, 'A1'),
    b.wire(km1coil, 'A2', fu2b, '2', [{ x: 1820, y: 693 }, { x: 1820, y: 1020 }, { x: 1092, y: 1020 }]),
    b.wire(sb3, '2', km1nc, '1'),
    b.wire(km2no, '2', km1nc, '1', [{ x: 1520, y: 953 }, { x: 1520, y: 873 }]),
    b.wire(km1nc, '2', km2coil, 'A1'),
    b.wire(km2coil, 'A2', fu2b, '2', [{ x: 1820, y: 873 }, { x: 1820, y: 1020 }, { x: 1092, y: 1020 }]),
  ];
  return b.done([
    source, qf, fu1a, fu1b, fu1c, km1, km2, fr, motor,
    fu2a, fu2b, frnc, sb1, sb2, km1no, km2nc, km1coil, sb3, km2no, km1nc, km2coil,
  ], wires);
}

function buildMetering() {
  const b = makeBuilder();
  const source = b.part('source3', 50, 80);
  const meter = b.part('meter1', 300, 60);
  const qs = b.part('switch1', 520, 260, { label: 'QS' });
  const lamp = b.part('lamp', 700, 120, { label: 'HL' });
  const wires = [
    b.wire(source, 'L1', meter, '1', [{ x: 200, y: 116 }, { x: 200, y: 300 }, { x: 320, y: 300 }]),
    b.wire(source, 'N', meter, '4', [{ x: 230, y: 226 }, { x: 230, y: 340 }, { x: 396, y: 340 }]),
    b.wire(meter, '3', qs, '1', [{ x: 358, y: 330 }, { x: 500, y: 330 }, { x: 500, y: 283 }]),
    b.wire(qs, '2', lamp, '1', [{ x: 650, y: 283 }, { x: 650, y: 162 }]),
    b.wire(lamp, '2', meter, '5', [{ x: 820, y: 162 }, { x: 820, y: 330 }, { x: 434, y: 330 }]),
  ];
  return b.done([source, meter, qs, lamp], wires);
}

function buildElectronics() {
  const b = makeBuilder();
  const v = b.part('dcSupply', 80, 100, { voltage: 9 });
  const r = b.part('resistor', 280, 110, { resistance: 330 });
  const led = b.part('led', 430, 96);
  const wires = [
    b.wire(v, '+', r, '1'),
    b.wire(r, '2', led, 'A'),
    b.wire(led, 'K', v, '-', [{ x: 520, y: 200 }, { x: 136, y: 200 }]),
  ];
  return b.done([v, r, led], wires);
}

function buildTimer555() {
  const b = makeBuilder();
  const v = b.part('dcSupply', 40, 50, { voltage: 5 });
  const q = b.part('ne555', 300, 50);
  const r1 = b.part('resistor', 560, 40, { resistance: 10000, label: 'R1' });
  const r2 = b.part('resistor', 560, 120, { resistance: 10000, label: 'R2' });
  const c = b.part('capacitor', 540, 300, { capacitance: 10e-6, label: 'C1' });
  const r3 = b.part('resistor', 560, 200, { resistance: 330, label: 'R3' });
  const led = b.part('led', 720, 190, { label: 'LED' });
  const wires = [
    b.wire(v, '+', r1, '1'),
    b.wire(r1, '2', q, '7', [{ x: 680, y: 57 }, { x: 680, y: 108 }]),
    b.wire(q, '7', r2, '1', [{ x: 490, y: 108 }, { x: 490, y: 137 }]),
    b.wire(r2, '2', q, '6', [{ x: 680, y: 137 }, { x: 680, y: 142 }]),
    b.wire(q, '6', q, '2', [{ x: 220, y: 142 }, { x: 220, y: 108 }]),
    b.wire(q, '6', c, '1', [{ x: 480, y: 142 }, { x: 480, y: 320 }]),
    b.wire(c, '2', v, '-', [{ x: 640, y: 340 }, { x: 200, y: 340 }]),
    b.wire(q, '8', v, '+', [{ x: 480, y: 20 }, { x: 200, y: 20 }]),
    b.wire(q, '1', v, '-', [{ x: 260, y: 30 }, { x: 100, y: 30 }]),
    b.wire(q, '4', v, '+', [{ x: 260, y: 230 }, { x: 100, y: 230 }]),
    b.wire(q, '3', r3, '1', [{ x: 260, y: 260 }, { x: 500, y: 260 }, { x: 500, y: 217 }]),
    b.wire(r3, '2', led, 'A'),
    b.wire(led, 'K', v, '-', [{ x: 820, y: 215 }, { x: 820, y: 380 }, { x: 200, y: 380 }]),
  ];
  return b.done([v, q, r1, r2, c, r3, led], wires);
}

function buildSelfHold() {  const b = makeBuilder();
  const source = b.part('source3', 60, 220);
  const qf = b.part('breaker3', 280, 220, { label: 'QF' });
  const fu1a = b.part('fuse', 440, 233, { label: 'FU1' });
  const fu1b = b.part('fuse', 440, 268, { label: 'FU1' });
  const fu1c = b.part('fuse', 440, 303, { label: 'FU1' });
  const km1 = b.part('contact3', 580, 220, { label: 'KM1' });
  const fr = b.part('thermal3', 740, 220, { label: 'FR' });
  const motor = b.part('motor3', 980, 250);

  const fu2a = b.part('fuse', 1000, 500, { label: 'FU2' });
  const fu2b = b.part('fuse', 1000, 590, { label: 'FU2' });
  const frnc = b.part('thermalNC', 1120, 500, { label: 'FR', tag: 'FR' });
  const sb1 = b.part('buttonNC', 1240, 500, { label: 'SB1', color: 'red' });
  const sb2 = b.part('buttonNO', 1380, 620, { label: 'SB2', color: 'green' });
  const km1no = b.part('contactNO', 1380, 700, { label: 'KM1', tag: 'KM1' });
  const coil = b.part('coil', 1540, 620, { label: 'KM1', tag: 'KM1' });

  const wires = [
    b.wire(source, 'L1', qf, '1'),
    b.wire(source, 'L2', qf, '3'),
    b.wire(source, 'L3', qf, '5'),
    b.wire(qf, '2', fu1a, '1'),
    b.wire(qf, '4', fu1b, '1'),
    b.wire(qf, '6', fu1c, '1'),
    b.wire(fu1a, '2', km1, '1'),
    b.wire(fu1b, '2', km1, '3'),
    b.wire(fu1c, '2', km1, '5'),
    b.wire(km1, '2', fr, '1'),
    b.wire(km1, '4', fr, '3'),
    b.wire(km1, '6', fr, '5'),
    b.wire(fr, '2', motor, 'U'),
    b.wire(fr, '4', motor, 'V'),
    b.wire(fr, '6', motor, 'W'),
    b.wire(source, 'L1', fu2a, '1', [{ x: 220, y: 140 }, { x: 960, y: 140 }, { x: 960, y: 523 }]),
    b.wire(source, 'L2', fu2b, '1', [{ x: 240, y: 110 }, { x: 930, y: 110 }, { x: 930, y: 613 }]),
    b.wire(fu2a, '2', frnc, '1'),
    b.wire(frnc, '2', sb1, '1'),
    b.wire(sb1, '2', sb2, '1', [{ x: 1360, y: 523 }, { x: 1360, y: 643 }]),
    b.wire(sb1, '2', km1no, '1', [{ x: 1360, y: 523 }, { x: 1360, y: 723 }]),
    b.wire(sb2, '2', coil, 'A1'),
    b.wire(km1no, '2', coil, 'A1', [{ x: 1500, y: 723 }, { x: 1500, y: 643 }]),
    b.wire(coil, 'A2', fu2b, '2', [{ x: 1700, y: 643 }, { x: 1700, y: 960 }, { x: 1072, y: 960 }]),
  ];
  return b.done([
    source, qf, fu1a, fu1b, fu1c, km1, fr, motor,
    fu2a, fu2b, frnc, sb1, sb2, km1no, coil,
  ], wires);
}

function buildJog() {
  const b = makeBuilder();
  const source = b.part('source3', 60, 220);
  const qf = b.part('breaker3', 280, 220, { label: 'QF' });
  const fu1a = b.part('fuse', 440, 233, { label: 'FU1' });
  const fu1b = b.part('fuse', 440, 268, { label: 'FU1' });
  const fu1c = b.part('fuse', 440, 303, { label: 'FU1' });
  const km1 = b.part('contact3', 580, 220, { label: 'KM1' });
  const fr = b.part('thermal3', 740, 220, { label: 'FR' });
  const motor = b.part('motor3', 980, 250);

  const fu2a = b.part('fuse', 1000, 480, { label: 'FU2' });
  const fu2b = b.part('fuse', 1000, 570, { label: 'FU2' });
  const frnc = b.part('thermalNC', 1120, 480, { label: 'FR', tag: 'FR' });
  const sb2 = b.part('buttonNO', 1260, 480, { label: 'SB2', color: 'green' });
  const coil = b.part('coil', 1400, 480, { label: 'KM1', tag: 'KM1' });

  const wires = [
    b.wire(source, 'L1', qf, '1'),
    b.wire(source, 'L2', qf, '3'),
    b.wire(source, 'L3', qf, '5'),
    b.wire(qf, '2', fu1a, '1'),
    b.wire(qf, '4', fu1b, '1'),
    b.wire(qf, '6', fu1c, '1'),
    b.wire(fu1a, '2', km1, '1'),
    b.wire(fu1b, '2', km1, '3'),
    b.wire(fu1c, '2', km1, '5'),
    b.wire(km1, '2', fr, '1'),
    b.wire(km1, '4', fr, '3'),
    b.wire(km1, '6', fr, '5'),
    b.wire(fr, '2', motor, 'U'),
    b.wire(fr, '4', motor, 'V'),
    b.wire(fr, '6', motor, 'W'),
    b.wire(source, 'L1', fu2a, '1', [{ x: 220, y: 140 }, { x: 960, y: 140 }, { x: 960, y: 503 }]),
    b.wire(source, 'L2', fu2b, '1', [{ x: 240, y: 110 }, { x: 930, y: 110 }, { x: 930, y: 593 }]),
    b.wire(fu2a, '2', frnc, '1'),
    b.wire(frnc, '2', sb2, '1'),
    b.wire(sb2, '2', coil, 'A1'),
    b.wire(coil, 'A2', fu2b, '2', [{ x: 1560, y: 503 }, { x: 1560, y: 940 }, { x: 1072, y: 940 }]),
  ];
  return b.done([
    source, qf, fu1a, fu1b, fu1c, km1, fr, motor,
    fu2a, fu2b, frnc, sb2, coil,
  ], wires);
}

function buildBlank() {
  const b = makeBuilder();
  const source = b.part('source3', 120, 240);
  const motor = b.part('motor3', 760, 270);
  return b.done([source, motor], []);
}

/* ------------------------------------------------------------------ */
/* Geometry: orthogonal wire routes                                   */
/* ------------------------------------------------------------------ */

const DIR = {
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
  top: { x: 0, y: -1 },
  bottom: { x: 0, y: 1 },
};

function extend(point, side, distance = 16) {
  const d = DIR[side] || DIR.right;
  return { x: point.x + d.x * distance, y: point.y + d.y * distance };
}

function simplify(points) {
  const out = [];
  for (const p of points) {
    const last = out[out.length - 1];
    if (last && Math.abs(last.x - p.x) < 0.01 && Math.abs(last.y - p.y) < 0.01) continue;
    out.push({ x: p.x, y: p.y });
  }
  let changed = true;
  while (changed && out.length > 2) {
    changed = false;
    for (let i = 1; i < out.length - 1; i++) {
      const a = out[i - 1];
      const b = out[i];
      const c = out[i + 1];
      const collinear = (Math.abs(a.x - b.x) < 0.01 && Math.abs(b.x - c.x) < 0.01)
        || (Math.abs(a.y - b.y) < 0.01 && Math.abs(b.y - c.y) < 0.01);
      if (collinear) {
        out.splice(i, 1);
        changed = true;
        break;
      }
    }
  }
  return out;
}

/** Orthogonal polyline between two oriented terminals, optionally through manual vias. */
export function wirePolyline(fromPoint, fromSide, toPoint, toSide, via) {
  const start = extend(fromPoint, fromSide);
  const end = extend(toPoint, toSide);
  const points = [{ x: fromPoint.x, y: fromPoint.y }, start];
  if (via && via.length) {
    for (const p of via) points.push({ x: p.x, y: p.y });
  } else {
    const fromHorizontal = fromSide === 'left' || fromSide === 'right';
    const toHorizontal = toSide === 'left' || toSide === 'right';
    if (fromHorizontal && toHorizontal) {
      const sameRow = Math.abs(toPoint.y - fromPoint.y) < 1;
      if (sameRow && toPoint.x > fromPoint.x) {
        // A straight link between opposing terminals is the cleanest route.
        points.push(end);
      } else if (toPoint.x >= fromPoint.x) {
        const laneX = Math.max(start.x, end.x);
        points.push({ x: laneX, y: start.y }, { x: laneX, y: end.y });
      } else if (Math.abs(end.x - start.x) >= 28) {
        const midX = (start.x + end.x) / 2;
        points.push({ x: midX, y: start.y }, { x: midX, y: end.y });
      } else {
        const laneY = Math.max(start.y, end.y) + 24;
        points.push({ x: start.x, y: laneY }, { x: end.x, y: laneY });
      }
    } else if (!fromHorizontal && !toHorizontal) {
      const sameColumn = Math.abs(toPoint.x - fromPoint.x) < 1;
      if (sameColumn && toPoint.y > fromPoint.y) {
        points.push(end);
      } else if (toPoint.y >= fromPoint.y) {
        const laneY = Math.max(start.y, end.y);
        points.push({ x: start.x, y: laneY }, { x: end.x, y: laneY });
      } else if (Math.abs(end.y - start.y) >= 28) {
        const midY = (start.y + end.y) / 2;
        points.push({ x: start.x, y: midY }, { x: end.x, y: midY });
      } else {
        const laneX = Math.max(start.x, end.x) + 24;
        points.push({ x: laneX, y: start.y }, { x: laneX, y: end.y });
      }
    } else if (fromHorizontal) {
      points.push({ x: end.x, y: start.y });
    } else {
      points.push({ x: start.x, y: end.y });
    }
  }
  points.push(end, { x: toPoint.x, y: toPoint.y });
  return simplify(points);
}

/** Rounded SVG path for a polyline. */
export function polylinePath(points, radius = 9) {
  if (!points.length) return '';
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length - 1; i++) {
    const prev = points[i - 1];
    const cur = points[i];
    const next = points[i + 1];
    const d1 = Math.hypot(cur.x - prev.x, cur.y - prev.y);
    const d2 = Math.hypot(next.x - cur.x, next.y - cur.y);
    const r = Math.min(radius, d1 / 2, d2 / 2);
    if (r < 0.5) {
      d += ` L ${cur.x} ${cur.y}`;
      continue;
    }
    const p1 = { x: cur.x + (prev.x - cur.x) * (r / d1), y: cur.y + (prev.y - cur.y) * (r / d1) };
    const p2 = { x: cur.x + (next.x - cur.x) * (r / d2), y: cur.y + (next.y - cur.y) * (r / d2) };
    d += ` L ${p1.x} ${p1.y} Q ${cur.x} ${cur.y} ${p2.x} ${p2.y}`;
  }
  const last = points[points.length - 1];
  d += ` L ${last.x} ${last.y}`;
  return d;
}

/** Resolve a wire's endpoints from the model. */
export function wireGeometry(parts, wire) {
  const fromPart = parts.find(p => p.id === wire.from.partId);
  const toPart = parts.find(p => p.id === wire.to.partId);
  if (!fromPart || !toPart) return null;
  const fromDef = PART_DEFS[fromPart.type];
  const toDef = PART_DEFS[toPart.type];
  if (!fromDef || !toDef) return null;
  const a = terminalGeometry(fromPart, wire.from.termId);
  const c = terminalGeometry(toPart, wire.to.termId);
  if (!a || !c) return null;
  const fromPoint = { x: fromPart.x + a.x, y: fromPart.y + a.y };
  const toPoint = { x: toPart.x + c.x, y: toPart.y + c.y };
  return {
    fromPoint,
    toPoint,
    points: wirePolyline(fromPoint, a.side, toPoint, c.side, wire.via),
  };
}

/* ------------------------------------------------------------------ */
/* Complex arithmetic and linear solve                                */
/* ------------------------------------------------------------------ */

const cx = (re, im = 0) => ({ re, im });
const cadd = (a, b) => cx(a.re + b.re, a.im + b.im);
const csub = (a, b) => cx(a.re - b.re, a.im - b.im);
const cmul = (a, b) => cx(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
const cdiv = (a, b) => {
  const d = b.re * b.re + b.im * b.im || 1e-30;
  return cx((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d);
};
const cabs = a => Math.hypot(a.re, a.im);
const ZERO = cx(0);

function polar(rms, degrees) {
  const rad = (degrees * Math.PI) / 180;
  return cx(rms * Math.cos(rad), rms * Math.sin(rad));
}

function solveLinear(A, b) {
  const n = b.length;
  if (n === 0) return [];
  for (let col = 0; col < n; col++) {
    let pivot = col;
    let best = cabs(A[col][col]);
    for (let row = col + 1; row < n; row++) {
      const value = cabs(A[row][col]);
      if (value > best) { best = value; pivot = row; }
    }
    if (best < 1e-13) continue;
    if (pivot !== col) {
      const tmp = A[pivot]; A[pivot] = A[col]; A[col] = tmp;
      const tb = b[pivot]; b[pivot] = b[col]; b[col] = tb;
    }
    const diag = A[col][col];
    for (let row = col + 1; row < n; row++) {
      const factor = cdiv(A[row][col], diag);
      if (cabs(factor) < 1e-18) continue;
      for (let k = col; k < n; k++) {
        A[row][k] = csub(A[row][k], cmul(factor, A[col][k]));
      }
      b[row] = csub(b[row], cmul(factor, b[col]));
    }
  }
  const x = new Array(n).fill(ZERO);
  for (let row = n - 1; row >= 0; row--) {
    let sum = b[row];
    for (let col = row + 1; col < n; col++) sum = csub(sum, cmul(A[row][col], x[col]));
    const diag = A[row][row];
    x[row] = cabs(diag) < 1e-13 ? ZERO : cdiv(sum, diag);
  }
  return x;
}

/* ------------------------------------------------------------------ */
/* Netlist                                                            */
/* ------------------------------------------------------------------ */

function terminalKey(partId, termId) {
  return `${partId}:${termId}`;
}

function buildNets(parts, wires) {
  const parent = new Map();
  const find = key => {
    let root = key;
    while (parent.get(root) !== root) root = parent.get(root);
    let cursor = key;
    while (parent.get(cursor) !== root) {
      const next = parent.get(cursor);
      parent.set(cursor, root);
      cursor = next;
    }
    return root;
  };
  const union = (a, b) => {
    const ra = find(a);
    const rb = find(b);
    if (ra !== rb) parent.set(ra, rb);
  };
  for (const part of parts) {
    const def = PART_DEFS[part.type];
    if (!def) continue;
    for (const t of def.terminals) parent.set(terminalKey(part.id, t.id), terminalKey(part.id, t.id));
  }
  for (const wire of wires) {
    const a = terminalKey(wire.from.partId, wire.from.termId);
    const b = terminalKey(wire.to.partId, wire.to.termId);
    if (!parent.has(a) || !parent.has(b)) continue;
    union(a, b);
  }
  const rootToId = new Map();
  const netOf = new Map();
  for (const key of parent.keys()) {
    const root = find(key);
    if (!rootToId.has(root)) rootToId.set(root, rootToId.size);
    netOf.set(key, rootToId.get(root));
  }
  return { netOf, count: rootToId.size };
}

/** Diagnostic helper: terminal-to-net map for a board. */
export function inspectNets(parts, wires) {
  const { netOf, count } = buildNets(parts, wires);
  return { netOf: Object.fromEntries(netOf), count };
}
/* ------------------------------------------------------------------ */
/* One electrical solve                                               */
/* ------------------------------------------------------------------ */

function contactClosed(part, coilStates, hardware) {
  const coil = () => !!coilStates[part.tag];
  if (part.type === 'buttonNO') return !!part.pressed;
  if (part.type === 'buttonNC') return !part.pressed;
  if (part.type === 'contactNO') return coil();
  if (part.type === 'contactNC') return !coil();
  if (part.type === 'contact3') return coil();
  if (part.type === 'breaker3') return part.closed !== false;
  if (part.type === 'switch1') return part.closed !== false;
  if (part.type === 'fuse') return !part.blown;
  if (part.type === 'thermalNC') {
    const trips = hardware && hardware.trips;
    return !part.tripped && !(trips && part.tag && trips.has(part.tag));
  }
  return true;
}

function addResistor(elements, partId, key, a, b, resistance, meta) {
  elements.push({ kind: 'resistor', partId, key, a, b, g: 1 / Math.max(resistance, 1e-6), meta });
}

function addVoltageSource(elements, partId, key, p, n, value, meta) {
  elements.push({ kind: 'vs', partId, key, p, n, value, meta });
}

function solveOnce(parts, wires, coilStates, hardware) {
  const { netOf, count } = buildNets(parts, wires);
  const trips = new Set();
  for (const part of parts) {
    if (part.type === 'thermal3' && part.tripped && part.tag) trips.add(part.tag);
  }
  const hw = trips.size ? { ...hardware, trips } : hardware;
  const sources = parts.filter(p => p.type === 'source3');
  const source = sources[0];
  if (!source) return zeroResult(parts, 'no-source');

  const ground = netOf.get(terminalKey(source.id, 'N'));
  const nodeIndex = new Map();
  let nodeCount = 0;
  const ensureNode = net => {
    if (net === undefined || net === ground) return -1;
    if (!nodeIndex.has(net)) nodeIndex.set(net, nodeCount++);
    return nodeIndex.get(net);
  };
  // Reserve every non-ground net so isolated branches stay well posed.
  for (let net = 0; net < count; net++) ensureNode(net);

  const elements = [];
  const extraNodes = [];
  const addInternal = () => {
    const index = nodeCount++;
    extraNodes.push(index);
    return index;
  };

  // Source phases: ideal source behind a small series resistance.
  const phaseAngles = [0, -120, 120];
  const phaseTerms = ['L1', 'L2', 'L3'];
  const sourceModels = [];
  phaseTerms.forEach((term, i) => {
    const net = netOf.get(terminalKey(source.id, term));
    if (net === undefined) return;
    const internal = addInternal();
    addVoltageSource(elements, source.id, `vs-${term}`, internal, -1, polar(PHASE_V, phaseAngles[i]), { term });
    addResistor(elements, source.id, `src-${term}`, internal, ensureNode(net), SOURCE_R, { term });
    sourceModels.push({ term, net, internal });
  });

  // Ordinary two-terminal poles.
  for (const part of parts) {
    const def = PART_DEFS[part.type];
    if (!def) continue;
    const net = term => netOf.get(terminalKey(part.id, term));
    if (part.type === 'source3') continue;
    if (part.type === 'breaker3' || part.type === 'contact3' || part.type === 'thermal3') {
      const pairs = [['1', '2'], ['3', '4'], ['5', '6']];
      const closed = part.type === 'thermal3' ? true : contactClosed(part, coilStates, hw);
      const r = closed ? CONTACT_R : OPEN_R;
      pairs.forEach(([a, b], i) => {
        addResistor(elements, part.id, `pole${i + 1}`, ensureNode(net(a)), ensureNode(net(b)), r, { pole: i + 1, a, b });
      });
      continue;
    }
    if (part.type === 'fuse') {
      const closed = !part.blown;
      addResistor(elements, part.id, 'pole1', ensureNode(net('1')), ensureNode(net('2')), closed ? CONTACT_R : OPEN_R, { pole: 1, a: '1', b: '2' });
      continue;
    }
    if (part.type === 'switch1') {
      const closed = part.closed !== false;
      addResistor(elements, part.id, 'pole1', ensureNode(net('1')), ensureNode(net('2')), closed ? CONTACT_R : OPEN_R, { pole: 1, a: '1', b: '2' });
      continue;
    }
    if (part.type === 'contactNO' || part.type === 'contactNC' || part.type === 'buttonNO' || part.type === 'buttonNC' || part.type === 'thermalNC') {
      const closed = contactClosed(part, coilStates, hw);
      addResistor(elements, part.id, 'pole1', ensureNode(net('1')), ensureNode(net('2')), closed ? CONTACT_R : OPEN_R, { pole: 1, a: '1', b: '2' });
      continue;
    }
    if (part.type === 'coil') {
      addResistor(elements, part.id, 'coil', ensureNode(net('A1')), ensureNode(net('A2')), COIL_R, { a: 'A1', b: 'A2' });
      continue;
    }
    if (part.type === 'lamp') {
      addResistor(elements, part.id, 'lamp', ensureNode(net('1')), ensureNode(net('2')), LAMP_R, { a: '1', b: '2' });
      continue;
    }
    if (part.type === 'resistor') {
      addResistor(elements, part.id, 'resistor', ensureNode(net('1')), ensureNode(net('2')), clamp(Number(part.resistance) || 1000, 0.1, 1e9), { a: '1', b: '2' });
      continue;
    }
    if (part.type === 'ct100') {
      addResistor(elements, part.id, 'primary', ensureNode(net('1')), ensureNode(net('2')), CT_PRIMARY_R, { a: '1', b: '2' });
      continue;
    }
    if (part.type === 'meter1') {
      // Bottom terminals: 1/3 are the phase current coil, 4/5 the neutral
      // link, and the voltage coil sits across 1 (L) and 4 (N).
      addResistor(elements, part.id, 'meter-current', ensureNode(net('1')), ensureNode(net('3')), METER_CURRENT_R, { a: '1', b: '3' });
      addResistor(elements, part.id, 'meter-neutral', ensureNode(net('4')), ensureNode(net('5')), METER_CURRENT_R, { a: '4', b: '5' });
      addResistor(elements, part.id, 'meter-voltage', ensureNode(net('1')), ensureNode(net('4')), METER_VOLTAGE_R, { a: '1', b: '4' });
      continue;
    }
    if (part.type === 'motor3') {
      const star = addInternal();
      for (const [term, r] of [['U', MOTOR_WINDING_R], ['V', MOTOR_WINDING_R], ['W', MOTOR_WINDING_R]]) {
        addResistor(elements, part.id, `wind-${term}`, ensureNode(net(term)), star, r, { winding: term });
      }
    }
  }

  const vs = elements.filter(e => e.kind === 'vs');
  const size = nodeCount + vs.length;
  const A = Array.from({ length: size }, () => Array.from({ length: size }, () => ZERO));
  const rhs = new Array(size).fill(ZERO);

  const stamp = (row, col, value) => {
    if (row < 0 || col < 0) return;
    A[row][col] = cadd(A[row][col], value);
  };
  const addToRhs = (row, value) => {
    if (row < 0) return;
    rhs[row] = cadd(rhs[row], value);
  };

  for (let i = 0; i < nodeCount; i++) stamp(i, i, cx(WIRE_LEAK));

  for (const el of elements) {
    if (el.kind === 'resistor') {
      const a = el.a;
      const b = el.b;
      stamp(a, a, cx(el.g));
      stamp(b, b, cx(el.g));
      stamp(a, b, cx(-el.g));
      stamp(b, a, cx(-el.g));
    } else if (el.kind === 'vs') {
      el.branch = nodeCount + vs.indexOf(el);
      stamp(el.p, el.branch, cx(1));
      stamp(el.branch, el.p, cx(1));
      if (el.n >= 0) {
        stamp(el.n, el.branch, cx(-1));
        stamp(el.branch, el.n, cx(-1));
      }
      addToRhs(el.branch, el.value);
    }
  }

  const x = solveLinear(A, rhs);
  const voltageOfNode = index => (index < 0 ? ZERO : (x[index] || ZERO));
  const netVoltage = net => {
    if (net === undefined) return ZERO;
    if (net === ground) return ZERO;
    const index = nodeIndex.get(net);
    return index === undefined ? ZERO : voltageOfNode(index);
  };

  const currents = new Map();
  for (const el of elements) {
    if (el.kind === 'resistor') {
      const v = csub(voltageOfNode(el.a), voltageOfNode(el.b));
      currents.set(`${el.partId}:${el.key}`, cdiv(v, cx(1 / el.g)));
    } else {
      currents.set(`${el.partId}:${el.key}`, x[el.branch] || ZERO);
    }
  }

  return decorateResult(parts, netOf, netVoltage, currents, coilStates, sourceModels, hw);
}

function zeroResult(parts, fault) {
  const partsOut = {};
  for (const part of parts) {
    partsOut[part.id] = {
      voltage: 0, current: 0, terminalVoltage: {}, terminalCurrent: {},
      terminalPhasor: {}, terminalNet: {},
      closed: false, energized: false, poles: [], direction: 0,
    };
  }
  return {
    parts: partsOut, coils: {},
    motor: { running: false, direction: 0, current: 0, windings: { U: 0, V: 0, W: 0 } },
    source: { lineVoltage: 0, voltage: 0, maxCurrent: 0, phases: [] },
    fault, shortCircuit: false, iteration: 0,
  };
}

function decorateResult(parts, netOf, netVoltage, currents, coilStates, sourceModels, hardware) {
  const partsOut = {};
  const getCurrent = (partId, key) => currents.get(`${partId}:${key}`) || ZERO;

  // Source currents first, so a short can be reported even if a part is absent.
  let sourceMax = 0;
  const phases = [];
  const sourceOwner = parts.find(p => p.type === 'source3');
  for (const model of sourceModels) {
    const amp = sourceOwner ? cabs(getCurrent(sourceOwner.id, `src-${model.term}`)) : 0;
    sourceMax = Math.max(sourceMax, amp);
    phases.push({ term: model.term, voltage: cabs(netVoltage(model.net)), current: amp });
  }
  const l1 = sourceOwner ? netOf.get(terminalKey(sourceOwner.id, 'L1')) : undefined;
  const l2 = sourceOwner ? netOf.get(terminalKey(sourceOwner.id, 'L2')) : undefined;
  const lineVoltage = l1 !== undefined && l2 !== undefined
    ? cabs(csub(netVoltage(l1), netVoltage(l2)))
    : 0;

  const coils = { ...(hardware && hardware.coils ? hardware.coils : {}) };
  const coilParts = parts.filter(p => p.type === 'coil');
  const coilVoltage = {};
  for (const part of coilParts) {
    const a = netOf.get(terminalKey(part.id, 'A1'));
    const b = netOf.get(terminalKey(part.id, 'A2'));
    const differential = (a === undefined || b === undefined)
      ? ZERO
      : csub(netVoltage(a), netVoltage(b));
    const voltage = cabs(differential);
    const key = part.tag || part.id;
    coils[key] = voltage > (coilStates[key] ? LINE_V * DROPOUT_RATIO : LINE_V * PICKUP_RATIO);
    coilVoltage[part.id] = voltage;
  }

  for (const part of parts) {
    const def = PART_DEFS[part.type];
    if (!def) continue;
    const terminalVoltage = {};
    const terminalCurrent = {};
    const terminalPhasor = {};
    const terminalNet = {};
    for (const t of def.terminals) {
      const net = netOf.get(terminalKey(part.id, t.id));
      terminalPhasor[t.id] = net === undefined ? { re: 0, im: 0 } : { re: netVoltage(net).re, im: netVoltage(net).im };
      terminalNet[t.id] = net === undefined ? -1 : net;
      terminalVoltage[t.id] = net === undefined ? 0 : cabs(netVoltage(net));
      if (part.type === 'source3') {
        terminalCurrent[t.id] = cabs(getCurrent(part.id, `src-${t.id}`));
      } else if (part.type === 'coil') {
        terminalCurrent[t.id] = cabs(getCurrent(part.id, 'coil'));
      } else if (part.type === 'lamp') {
        terminalCurrent[t.id] = cabs(getCurrent(part.id, 'lamp'));
      } else if (part.type === 'motor3') {
        terminalCurrent[t.id] = cabs(getCurrent(part.id, `wind-${t.id}`));
      } else if (part.type === 'thermalNC') {
        terminalCurrent[t.id] = cabs(getCurrent(part.id, 'pole1'));
      } else if (part.type === 'breaker3' || part.type === 'contact3' || part.type === 'thermal3') {
        const pole = ['1', '3', '5'].indexOf(t.id);
        const term = pole >= 0 ? pole : ['2', '4', '6'].indexOf(t.id);
        terminalCurrent[t.id] = cabs(getCurrent(part.id, `pole${term + 1}`));
      } else if (part.type === 'fuse' || part.type === 'contactNO' || part.type === 'contactNC' || part.type === 'buttonNO' || part.type === 'buttonNC') {
        terminalCurrent[t.id] = cabs(getCurrent(part.id, 'pole1'));
      }
    }
    let current = 0;
    for (const value of Object.values(terminalCurrent)) current = Math.max(current, value);
    let voltage = 0;
    for (const value of Object.values(terminalVoltage)) voltage = Math.max(voltage, value);

    const poles = [];
    if (part.type === 'breaker3' || part.type === 'contact3' || part.type === 'thermal3') {
      for (let i = 1; i <= 3; i++) poles.push(cabs(getCurrent(part.id, `pole${i}`)));
    } else if (part.type === 'fuse' || part.type === 'contactNO' || part.type === 'contactNC' || part.type === 'buttonNO' || part.type === 'buttonNC' || part.type === 'thermalNC') {
      poles.push(cabs(getCurrent(part.id, 'pole1')));
    }

    let energized = false;
    if (part.type === 'coil') {
      energized = !!coils[part.tag || part.id];
      voltage = coilVoltage[part.id] || 0;
    }

    partsOut[part.id] = {
      voltage,
      current,
      terminalVoltage,
      terminalCurrent,
      terminalPhasor,
      terminalNet,
      poles,
      energized,
      closed: contactClosed(part, coilStates, hardware),
      blown: !!part.blown,
      tripped: !!part.tripped,
    };

    if (part.type === 'meter1') {
      const lNet = netOf.get(terminalKey(part.id, '1'));
      const nNet = netOf.get(terminalKey(part.id, '4'));
      const voltageAcross = lNet !== undefined && nNet !== undefined
        ? cabs(csub(netVoltage(lNet), netVoltage(nNet)))
        : 0;
      const seriesCurrent = cabs(getCurrent(part.id, 'meter-current'));
      partsOut[part.id].meter = {
        voltage: voltageAcross,
        current: seriesCurrent,
        power: voltageAcross * seriesCurrent,
      };
    }
    if (part.type === 'ct100') {
      const primary = cabs(getCurrent(part.id, 'primary'));
      const ratio = Math.max(1, Math.min(100, Number(part.ratio) || 20));
      partsOut[part.id].ct = {
        primary,
        secondary: primary / ratio,
        ratio,
        max: Math.max(1, Math.min(1000, Number(part.rating) || 100)),
        over: primary > Math.max(1, Math.min(1000, Number(part.rating) || 100)),
      };
    }
  }

  // Motor direction from the phase sequence of its three winding voltages.
  let direction = 0;
  let motorCurrent = 0;
  const motor = parts.find(p => p.type === 'motor3');
  if (motor) {
    const u = netOf.get(terminalKey(motor.id, 'U'));
    const v = netOf.get(terminalKey(motor.id, 'V'));
    const w = netOf.get(terminalKey(motor.id, 'W'));
    if (u !== undefined && v !== undefined && w !== undefined) {
      const vuv = csub(netVoltage(u), netVoltage(v));
      const vvw = csub(netVoltage(v), netVoltage(w));
      const diff = normalizeDeg((Math.atan2(vvw.im, vvw.re) - Math.atan2(vuv.im, vuv.re)) * 180 / Math.PI);
      if (diff < -60 && diff > -180) direction = 1;
      else if (diff > 60 && diff < 180) direction = -1;
    }
    const windings = ['U', 'V', 'W'].map(term => cabs(getCurrent(motor.id, `wind-${term}`)));
    motorCurrent = Math.max(...windings);
    const running = windings.every(value => value > 0.4);
    partsOut[motor.id].direction = running ? direction : 0;
    partsOut[motor.id].motorCurrent = motorCurrent;
    partsOut[motor.id].windings = { U: windings[0], V: windings[1], W: windings[2] };
  }

  return {
    parts: partsOut,
    coils,
    motor: {
      running: direction !== 0 && motorCurrent > 0.4,
      direction,
      current: motorCurrent,
      windings: motor && partsOut[motor.id].windings ? { ...partsOut[motor.id].windings } : { U: 0, V: 0, W: 0 },
    },
    source: {
      lineVoltage,
      voltage: phases.length >= 2 ? Math.max(...phases.map(p => p.voltage)) : 0,
      maxCurrent: sourceMax,
      phases,
    },
    fault: null,
    shortCircuit: sourceMax > 150,
    iteration: 0,
  };
}

function normalizeDeg(value) {
  let angle = value % 360;
  if (angle > 180) angle -= 360;
  if (angle < -180) angle += 360;
  return angle;
}

/* ------------------------------------------------------------------ */
/* Fixed-point simulation                                             */
/* ------------------------------------------------------------------ */

function sameCoils(a, b) {
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  for (const key of keys) if (!!a[key] !== !!b[key]) return false;
  return true;
}

/**
 * Solve until contactor contacts and coil voltages agree.
 * `hardware.coils` carries the previous settled state for hysteresis and
 * self-holding; the returned `coils` is the next settled state.
 */
export function simulate(parts, wires, hardware = {}) {
  const tags = [];
  for (const part of parts) if (part.type === 'coil') tags.push(part.tag || part.id);
  let coils = {};
  for (const tag of tags) coils[tag] = !!(hardware.coils && hardware.coils[tag]);  const seen = new Set();
  let last = null;
  let lastCoils = null;
  for (let iteration = 1; iteration <= 24; iteration++) {
    const signature = JSON.stringify({
      coils,
      parts: parts.map(p => [p.id, p.closed, p.blown, p.tripped, p.pressed]),
    });
    if (seen.has(signature)) {
      return {
        ...(last || zeroResult(parts, 'unstable')),
        coils: lastCoils || {},
        fault: 'unstable',
        shortCircuit: false,
        iteration,
      };
    }
    seen.add(signature);
    const raw = solveOnce(parts, wires, coils, hardware);
    const nextCoils = { ...coils };
    for (const [tag, on] of Object.entries(raw.coils)) nextCoils[tag] = !!on;
    if (sameCoils(nextCoils, coils)) {
      const stable = { ...raw, coils: nextCoils, iteration };
      return raw.shortCircuit ? { ...stable, fault: 'short' } : stable;
    }
    coils = nextCoils;
    last = raw;
    lastCoils = { ...nextCoils };
  }
  return {
    ...(last || zeroResult(parts, 'unstable')),
    coils: lastCoils || {},
    fault: 'unstable',
    shortCircuit: false,
    iteration: 24,
  };
}

/** Empty hardware state for a fresh board. */
export function emptyHardware() {
  return { coils: {}, overloadAcc: {}, breakerAcc: {} };
}

/* ------------------------------------------------------------------ */
/* Wiring diagnostics for the live HUD                                */
/* ------------------------------------------------------------------ */

const maxTerminalVoltage = (state) => {
  if (!state || !state.terminalVoltage) return 0;
  let max = 0;
  for (const value of Object.values(state.terminalVoltage)) max = Math.max(max, value);
  return max;
};

/**
 * Turn one solved board into the facts the HUD shows. Pure and cheap: the HUD
 * calls it on every simulation step.
 */
/* ------------------------------------------------------------------ */
/* Low-voltage DC solver                                              */
/* ------------------------------------------------------------------ */

const dcClamp = (value, min, max) => Math.max(min, Math.min(max, Number(value) || 0));

function solveReal(A, rhs) {  const n = A.length;
  const M = A.map((row, i) => [...row, rhs[i]]);
  for (let col = 0; col < n; col++) {
    let pivot = col;
    for (let row = col + 1; row < n; row++) {
      if (Math.abs(M[row][col]) > Math.abs(M[pivot][col])) pivot = row;
    }
    if (Math.abs(M[pivot][col]) < 1e-12) continue;
    if (pivot !== col) { const tmp = M[pivot]; M[pivot] = M[col]; M[col] = tmp; }
    const div = M[col][col];
    for (let j = col; j <= n; j++) M[col][j] /= div;
    for (let row = 0; row < n; row++) {
      if (row === col) continue;
      const factor = M[row][col];
      if (Math.abs(factor) < 1e-15) continue;
      for (let j = col; j <= n; j++) M[row][j] -= factor * M[col][j];
    }
  }
  return M.map((row, i) => (Number.isFinite(row[n]) ? row[n] : 0));
}

const DC_GATE_KIND = {
  gateAND: 'and', gateOR: 'or', gateNAND: 'nand', gateNOR: 'nor', gateNOT: 'not',
  gateXOR: 'xor', gateXNOR: 'xnor',
};

export function simulateDc(parts, wires, options = {}) {
  const supplies = parts.filter(p => p.type === 'dcSupply');
  if (!supplies.length) return { ok: false, reason: 'no-dc-source', parts: {}, nodes: [] };
  const { netOf, count } = buildNets(parts, wires);
  const wired = new Set();
  for (const wire of wires) {
    wired.add(`${wire.from.partId}:${wire.from.termId}`);
    wired.add(`${wire.to.partId}:${wire.to.termId}`);
  }
  const groundNet = netOf.get(terminalKey(supplies[0].id, '-'));
  if (groundNet === undefined) return { ok: false, reason: 'dc-open', parts: {}, nodes: [] };

  const nodeIndex = new Map();
  let nodeCount = 0;
  const ensureNode = net => {
    if (net === undefined || net === groundNet) return -1;
    if (!nodeIndex.has(net)) nodeIndex.set(net, nodeCount++);
    return nodeIndex.get(net);
  };
  for (let net = 0; net < count; net++) ensureNode(net);

  const internals = new Map();
  const alloc = (id, n) => {
    const list = internals.get(id) || [];
    while (list.length < n) list.push(nodeCount++);
    internals.set(id, list);
    return list;
  };
  for (const part of parts) {
    if (part.type === 'dcSupply') alloc(part.id, 1);
    if (part.type === 'capacitor') alloc(part.id, 1);
    if (part.type === 'diode' || part.type === 'zener' || part.type === 'led') alloc(part.id, 1);
    if (part.type === 'npn' || part.type === 'pnp') alloc(part.id, 3);
    if (DC_GATE_KIND[part.type]) alloc(part.id, 1);
  }

  const vdd = Math.max(1, Math.min(15, Number(supplies[0].voltage) || 9));
  const capVoltage = options.capacitorVoltage || {};
  const timersIn = options.timers || {};
  const timers = new Map();
  for (const part of parts) {
    if (part.type === 'ne555') {
      const prev = timersIn[part.id];
      timers.set(part.id, { out: !!(prev && prev.out), discharge: prev ? !!prev.discharge : true });
    }
  }
  const dState = new Map();
  const tState = new Map();
  const gState = new Map();
  const opState = new Map();
  for (const part of parts) {
    if (part.type === 'diode' || part.type === 'zener' || part.type === 'led') dState.set(part.id, { mode: 'off' });
    if (part.type === 'npn' || part.type === 'pnp') tState.set(part.id, { be: false, sat: false });
    if (DC_GATE_KIND[part.type]) gState.set(part.id, { out: 0 });
    if (part.type === 'opamp') opState.set(part.id, { mode: 'linear' });
  }

  let solution = null;
  let lastSignature = '';
  let stable = 0;

  for (let iter = 0; iter < 60; iter++) {
    const elements = [];
    const addR = (partId, key, p, n, resistance) => {
      if (p === undefined) return;
      elements.push({ kind: 'r', partId, key, p, n, g: 1 / Math.max(0.001, resistance) });
    };
    const addV = (partId, key, p, n, value) => {
      const el = { kind: 'vs', partId, key, p, n, value, branch: 0 };
      elements.push(el);
      return el;
    };
    const addCCCS = (partId, key, p, n, gain, control) => elements.push({ kind: 'cccs', partId, key, p, n, gain, control });
    const addVCVS = (partId, key, p, n, a, b, gain) => elements.push({ kind: 'vcvs', partId, key, p, n, a, b, gain });

    // Tiny leak to ground keeps floating nets well posed without loading gates.
    for (let i = 0; i < nodeCount; i++) addR('__leak', `n${i}`, i, -1, 1e9);

    const node = (part, term) => ensureNode(netOf.get(terminalKey(part.id, term)));
    const vddNode = node(supplies[0], '+');

    for (const part of parts) {
      if (part.type === 'dcSupply') {
        const plus = node(part, '+');
        const minus = node(part, '-');
        const mid = alloc(part.id, 1)[0];
        // Ideal source from the internal node to the negative rail, then a
        // small series resistance to the positive terminal. An open + lead
        // therefore draws no current.
        addV(part.id, 'src', mid, minus, Math.max(1, Math.min(15, Number(part.voltage) || 9)));
        addR(part.id, 'src-r', mid, plus, 0.05);
        if (minus >= 0) addR(part.id, 'src-gnd', minus, -1, 1e6);
        continue;
      }
      if (part.type === 'resistor') {
        addR(part.id, 'r', node(part, '1'), node(part, '2'), Math.max(0.1, Math.min(1e9, Number(part.resistance) || 1000)));
        continue;
      }
      if (part.type === 'capacitor') {
        const A = node(part, '1');
        const B = node(part, '2');
        const mid = alloc(part.id, 1)[0];
        const vc = dcClamp(Number(capVoltage[part.id]) || 0, -100, 100);
        addV(part.id, 'cap', A, mid, vc);
        addR(part.id, 'cap-r', mid, B, 0.1);
        continue;
      }
      if (part.type === 'ne555') {
        const gnd = node(part, '1');
        const trig = node(part, '2');
        const out = node(part, '3');
        const reset = node(part, '4');
        const ctrl = node(part, '5');
        const thr = node(part, '6');
        const dis = node(part, '7');
        const vcc = node(part, '8');
        const t = timers.get(part.id);
        addR(part.id, 'trig-pull', trig, gnd, 1e6);
        addR(part.id, 'thr-pull', thr, gnd, 1e6);
        addR(part.id, 'reset-pull', reset, vcc, 1e6);
        addR(part.id, 'ctrl-pull', ctrl, gnd, 1e6);
        if (t.out) addR(part.id, 'out-pull', vcc, out, 10);
        else addR(part.id, 'out-sink', out, gnd, 10);
        addR(part.id, 'dis', dis, gnd, t.discharge ? 10 : 1e6);
        continue;
      }
      if (part.type === 'opamp') {
        const plus = node(part, '+');
        const minus = node(part, '-');
        const out = node(part, 'OUT');
        const vp = wired.has(`${part.id}:V+`) ? node(part, 'V+') : vddNode;
        const vn = wired.has(`${part.id}:V-`) ? node(part, 'V-') : -1;
        const gain = Math.max(1000, Math.min(1e6, Number(part.gain) || 100000));
        const op = opState.get(part.id);
        addR(part.id, 'inp', plus, -1, 10e6);
        addR(part.id, 'inn', minus, -1, 10e6);
        if (op.mode === 'high') addVCVS(part.id, 'out', out, -1, vp, -1, 1);
        else if (op.mode === 'low') addVCVS(part.id, 'out', out, -1, vn, -1, 1);
        else addVCVS(part.id, 'out', out, -1, plus, minus, gain);
        continue;
      }
      if (part.type === 'switch1') {
        addR(part.id, 'sw', node(part, '1'), node(part, '2'), part.closed === false ? 1e6 : 0.01);
        continue;
      }
      if (part.type === 'buttonNO' || part.type === 'buttonNC') {
        const closed = part.type === 'buttonNO' ? !!part.pressed : !part.pressed;
        addR(part.id, 'sw', node(part, '1'), node(part, '2'), closed ? 0.01 : 1e6);
        continue;
      }
      if (part.type === 'fuse') {
        addR(part.id, 'sw', node(part, '1'), node(part, '2'), part.blown ? 1e6 : 0.01);
        continue;
      }
      if (part.type === 'diode' || part.type === 'zener' || part.type === 'led') {
        const state = dState.get(part.id);
        const A = node(part, 'A');
        const K = node(part, 'K');
        const mid = alloc(part.id, 1)[0];
        const vf = part.type === 'led' ? Math.max(1.2, Math.min(4, Number(part.vf) || 2)) : Math.max(0.4, Math.min(1.2, Number(part.vf) || 0.7));
        if (state.mode === 'forward') {
          addV(part.id, 'd', A, mid, vf);
          addR(part.id, 'dr', mid, K, 10);
        } else if (state.mode === 'reverse') {
          const vz = Math.max(1, Math.min(40, Number(part.zener) || 5.1));
          addV(part.id, 'd', A, mid, -vz);
          addR(part.id, 'dr', mid, K, 12);
        } else {
          addR(part.id, 'doff', A, K, 1e6);
        }
        continue;
      }
      if (part.type === 'npn' || part.type === 'pnp') {
        const state = tState.get(part.id);
        const B = node(part, 'B');
        const C = node(part, 'C');
        const E = node(part, 'E');
        const [bInt, beMid, satMid] = alloc(part.id, 3);
        const beta = Math.max(10, Math.min(1000, Number(part.beta) || 100));
        if (part.type === 'npn') {
          addV(part.id, 'sense', B, bInt, 0);
          if (state.be) {
            addV(part.id, 'be', bInt, beMid, 0.7);
            addR(part.id, 'ber', beMid, E, 10);
          } else {
            addR(part.id, 'beoff', bInt, E, 1e6);
          }
          if (state.sat) {
            addV(part.id, 'sat', C, satMid, 0.2);
            addR(part.id, 'satr', satMid, E, 5);
          } else {
            addR(part.id, 'cleak', C, E, 1e6);
            addCCCS(part.id, 'ic', C, E, beta, { partId: part.id, key: 'sense' });
          }
        } else {
          addV(part.id, 'sense', bInt, B, 0);
          if (state.be) {
            addV(part.id, 'be', E, beMid, 0.7);
            addR(part.id, 'ber', beMid, bInt, 10);
          } else {
            addR(part.id, 'beoff', E, bInt, 1e6);
          }
          if (state.sat) {
            addV(part.id, 'sat', C, satMid, -0.2);
            addR(part.id, 'satr', satMid, E, 5);
          } else {
            addR(part.id, 'cleak', E, C, 1e6);
            addCCCS(part.id, 'ic', E, C, beta, { partId: part.id, key: 'sense' });
          }
        }
        continue;
      }
      const gateKind = DC_GATE_KIND[part.type];
      if (gateKind) {
        const state = gState.get(part.id);
        const a = node(part, 'A');
        const b = gateKind === 'not' ? -1 : node(part, 'B');
        const y = node(part, 'Y');
        addR(part.id, 'inA', a, -1, 1e6);
        if (b >= 0) addR(part.id, 'inB', b, -1, 1e6);
        // A real CMOS/TTL output pulls its load from the supply rail.
        if (state.out) addR(part.id, 'out', vddNode, y, 220);
        else addR(part.id, 'out', y, -1, 220);
      }
    }

    const branchOf = new Map();
    let size = nodeCount;
    for (const el of elements) {
      if (el.kind === 'vs' || el.kind === 'vcvs') {
        el.branch = size++;
        branchOf.set(`${el.partId}:${el.key}`, el.branch);
      }
    }
    const A = Array.from({ length: size }, () => new Array(size).fill(0));
    const rhs = new Array(size).fill(0);
    const stamp = (r, c, v) => { if (r >= 0 && c >= 0) A[r][c] += v; };
    for (const el of elements) {
      if (el.kind === 'r') {
        stamp(el.p, el.p, el.g);
        stamp(el.n, el.n, el.g);
        stamp(el.p, el.n, -el.g);
        stamp(el.n, el.p, -el.g);
      } else if (el.kind === 'vs') {
        stamp(el.p, el.branch, 1);
        stamp(el.branch, el.p, 1);
        if (el.n >= 0) {
          stamp(el.n, el.branch, -1);
          stamp(el.branch, el.n, -1);
        }
        rhs[el.branch] += el.value;
      } else if (el.kind === 'vcvs') {
        stamp(el.p, el.branch, 1);
        stamp(el.branch, el.p, 1);
        if (el.n >= 0) {
          stamp(el.n, el.branch, -1);
          stamp(el.branch, el.n, -1);
        }
        if (el.a >= 0) stamp(el.branch, el.a, -el.gain);
        if (el.b >= 0) stamp(el.branch, el.b, el.gain);
      } else if (el.kind === 'cccs') {
        const ctrl = branchOf.get(`${el.control.partId}:${el.control.key}`);
        if (ctrl !== undefined) {
          stamp(el.p, ctrl, el.gain);
          stamp(el.n, ctrl, -el.gain);
        }
      }
    }
    const x = solveReal(A, rhs);
    const V = index => (index < 0 || index === undefined ? 0 : x[index] || 0);
    const I = (partId, key) => {
      const branch = branchOf.get(`${partId}:${key}`);
      return branch === undefined ? 0 : x[branch] || 0;
    };
    solution = { x, V, I, branchOf };

    const signature = [];
    for (const part of parts) {
      if (part.type === 'diode' || part.type === 'zener' || part.type === 'led') {
        const state = dState.get(part.id);
        const v = V(node(part, 'A')) - V(node(part, 'K'));
        const vf = part.type === 'led' ? Math.max(1.2, Math.min(4, Number(part.vf) || 2)) : Math.max(0.4, Math.min(1.2, Number(part.vf) || 0.7));
        const zenerV = Math.max(1, Math.min(40, Number(part.zener) || 5.1));
        let mode = 'off';
        const onF = state.mode === 'forward' ? v > vf - 0.08 : v > vf + 0.02;
        const onR = part.type === 'zener' && (state.mode === 'reverse' ? v < -zenerV + 0.08 : v < -zenerV - 0.02);
        if (onF) mode = 'forward';
        else if (onR) mode = 'reverse';
        if (mode !== state.mode) state.mode = mode;
        signature.push(`${part.id}:${mode}`);
      } else if (part.type === 'npn' || part.type === 'pnp') {
        const state = tState.get(part.id);
        const B = V(node(part, 'B'));
        const C = V(node(part, 'C'));
        const E = V(node(part, 'E'));
        const ib = Math.abs(I(part.id, 'sense'));
        const vbe = part.type === 'npn' ? B - E : E - B;
        const vce = C - E;
        const wasBe = state.be;
        state.be = wasBe ? vbe > 0.45 : vbe > 0.6;
        if (!state.be) state.sat = false;
        if (state.be && !state.sat && ib > 1e-7) {
          if (part.type === 'npn' ? vce < 0.12 : vce > -0.12) state.sat = true;
        }
        if (state.sat && (part.type === 'npn' ? vce > 0.38 : vce < -0.38)) state.sat = false;
        signature.push(`${part.id}:${state.be ? 1 : 0}${state.sat ? 1 : 0}`);
      } else if (DC_GATE_KIND[part.type]) {
        const state = gState.get(part.id);
        const a = V(node(part, 'A')) > vdd * 0.5;
        const b = DC_GATE_KIND[part.type] === 'not' ? false : V(node(part, 'B')) > vdd * 0.5;
        let out = false;
        switch (DC_GATE_KIND[part.type]) {
          case 'and': out = a && b; break;
          case 'or': out = a || b; break;
          case 'nand': out = !(a && b); break;
          case 'nor': out = !(a || b); break;
          case 'not': out = !a; break;
          case 'xor': out = a !== b; break;
          case 'xnor': out = a === b; break;
        }
        const outV = out ? vdd : 0;
        if (state.out !== outV) state.out = outV;
        signature.push(`${part.id}:${out ? 1 : 0}`);
      } else if (part.type === 'ne555') {
        const t = timers.get(part.id);
        const gnd = V(node(part, '1'));
        const vcc = V(node(part, '8')) - gnd;
        const trig = V(node(part, '2')) - gnd;
        const thr = V(node(part, '6')) - gnd;
        const reset = V(node(part, '4')) - gnd;
        let out = t.out;
        let discharge = t.discharge;
        if (vcc < 0.5 || reset < 0.7) {
          out = false;
          discharge = true;
        } else if (trig < vcc / 3 - 0.02) {
          out = true;
          discharge = false;
        } else if (thr > (2 * vcc) / 3 + 0.02) {
          out = false;
          discharge = true;
        }
        t.out = out;
        t.discharge = discharge;
        signature.push(`${part.id}:${out ? 1 : 0}${discharge ? 1 : 0}`);
      } else if (part.type === 'opamp') {
        const op = opState.get(part.id);
        const plus = V(node(part, '+'));
        const minus = V(node(part, '-'));
        const out = V(node(part, 'OUT'));
        const high = wired.has(`${part.id}:V+`) ? V(node(part, 'V+')) : V(vddNode);
        const low = wired.has(`${part.id}:V-`) ? V(node(part, 'V-')) : 0;
        const vd = plus - minus;
        if (high > low + 0.2) {
          if (op.mode === 'linear') {
            if (out >= high - 0.05) op.mode = 'high';
            else if (out <= low + 0.05) op.mode = 'low';
          } else if (op.mode === 'high') {
            if (vd < -0.001) op.mode = 'linear';
          } else if (op.mode === 'low') {
            if (vd > 0.001) op.mode = 'linear';
          }
        } else {
          op.mode = 'linear';
        }
        signature.push(`${part.id}:${op.mode}`);
      }
    }
    const sig = signature.join('|');
    if (sig === lastSignature) {
      if (++stable >= 2) break;
    } else {
      stable = 0;
      lastSignature = sig;
    }
  }

  if (!solution) return { ok: false, reason: 'dc-solve', parts: {}, nodes: [] };
  const { V, I } = solution;
  const node = (part, term) => ensureNode(netOf.get(terminalKey(part.id, term)));
  const vddPos = ensureNode(netOf.get(terminalKey(supplies[0].id, '+')));
  const out = {};
  for (const part of parts) {
    if (part.type === 'switch1') {
      const closed = part.closed !== false;
      const v = V(node(part, '1')) - V(node(part, '2'));
      out[part.id] = { kind: 'switch1', closed, current: Math.abs(v) / (closed ? 0.01 : 1e6) };
    } else if (part.type === 'buttonNO' || part.type === 'buttonNC') {
      const closed = part.type === 'buttonNO' ? !!part.pressed : !part.pressed;
      const v = V(node(part, '1')) - V(node(part, '2'));
      out[part.id] = { kind: part.type, closed, current: Math.abs(v) / (closed ? 0.01 : 1e6) };
    } else if (part.type === 'fuse') {
      const v = V(node(part, '1')) - V(node(part, '2'));
      out[part.id] = { kind: 'fuse', blown: !!part.blown, closed: !part.blown, current: Math.abs(v) / (part.blown ? 1e6 : 0.01) };
    } else if (part.type === 'capacitor') {
      const v = V(node(part, '1')) - V(node(part, '2'));
      out[part.id] = { kind: 'capacitor', voltage: v, current: I(part.id, 'cap'), capacitance: Math.max(1e-9, Number(part.capacitance) || 10e-6) };
    } else if (part.type === 'ne555') {
      const t = timers.get(part.id);
      const gnd = V(node(part, '1'));
      out[part.id] = {
        kind: 'ne555',
        out: t.out,
        discharge: t.discharge,
        vcc: V(node(part, '8')) - gnd,
        trig: V(node(part, '2')) - gnd,
        thr: V(node(part, '6')) - gnd,
        reset: V(node(part, '4')) - gnd,
        output: V(node(part, '3')) - gnd,
      };
    } else if (part.type === 'opamp') {
      const op = opState.get(part.id);
      const plus = V(node(part, '+'));
      const minus = V(node(part, '-'));
      const high = wired.has(`${part.id}:V+`) ? V(node(part, 'V+')) : V(vddPos);
      const low = wired.has(`${part.id}:V-`) ? V(node(part, 'V-')) : 0;
      out[part.id] = {
        kind: 'opamp',
        out: V(node(part, 'OUT')),
        plus,
        minus,
        vd: plus - minus,
        high,
        low,
        saturated: op.mode !== 'linear',
        highSat: op.mode === 'high',
        lowSat: op.mode === 'low',
        mode: op.mode,
        gain: Math.max(1000, Math.min(1e6, Number(part.gain) || 100000)),
      };
    } else if (part.type === 'dcSupply') {
      const voltage = Math.max(1, Math.min(15, Number(part.voltage) || 9));
      const current = Math.abs(I(part.id, 'src'));
      out[part.id] = { kind: 'dcSupply', voltage, current, power: voltage * current };
    } else if (part.type === 'resistor') {
      const v = V(node(part, '1')) - V(node(part, '2'));
      const r = Math.max(0.1, Math.min(1e9, Number(part.resistance) || 1000));
      out[part.id] = { kind: 'resistor', voltage: Math.abs(v), current: Math.abs(v) / r, power: v * v / r, resistance: r };
    } else if (part.type === 'diode' || part.type === 'zener' || part.type === 'led') {
      const ds = dState.get(part.id);
      const v = V(node(part, 'A')) - V(node(part, 'K'));
      const vf = part.type === 'led' ? Math.max(1.2, Math.min(4, Number(part.vf) || 2)) : Math.max(0.4, Math.min(1.2, Number(part.vf) || 0.7));
      let current = 0;
      if (ds.mode === 'forward') current = Math.abs((V(alloc(part.id, 1)[0]) - V(node(part, 'K'))) / 10);
      if (ds.mode === 'reverse') current = Math.abs((V(alloc(part.id, 1)[0]) - V(node(part, 'K'))) / 12);
      out[part.id] = { kind: part.type, mode: ds.mode, voltage: v, current, forward: ds.mode === 'forward', breakdown: ds.mode === 'reverse', lit: part.type === 'led' && ds.mode === 'forward' && current > 0.001, brightness: Math.min(1, current / 0.02), vf };
    } else if (part.type === 'npn' || part.type === 'pnp') {
      const ts = tState.get(part.id);
      const B = V(node(part, 'B'));
      const C = V(node(part, 'C'));
      const E = V(node(part, 'E'));
      const ib = Math.abs(I(part.id, 'sense'));
      const beta = Math.max(10, Math.min(1000, Number(part.beta) || 100));
      let ic = ts.sat ? Math.abs(I(part.id, 'sat')) : beta * ib;
      out[part.id] = {
        kind: part.type, on: ts.be, saturated: ts.sat, ib, ic, beta,
        vbe: part.type === 'npn' ? B - E : E - B,
        vce: C - E,
      };
    } else if (DC_GATE_KIND[part.type]) {
      const gs = gState.get(part.id);
      const a = V(node(part, 'A')) > vdd * 0.5;
      const b = DC_GATE_KIND[part.type] === 'not' ? false : V(node(part, 'B')) > vdd * 0.5;
      out[part.id] = { kind: 'gate', a, b, y: gs.out > vdd * 0.5, outV: gs.out, vdd };
    }
  }
  return { ok: true, vdd, groundNet, parts: out, nodes: [...nodeIndex.entries()], timers: Object.fromEntries(timers) };
}

export function analyze(parts, wires, sim) {
  const wired = new Set();
  for (const wire of wires || []) {
    wired.add(terminalKey(wire.from.partId, wire.from.termId));
    wired.add(terminalKey(wire.to.partId, wire.to.termId));
  }
  const stateOf = id => (sim && sim.parts && sim.parts[id]) || null;

  const unconnected = [];
  let isolated = 0;
  for (const part of parts) {
    const def = PART_DEFS[part.type];
    if (!def) continue;
    let wiredCount = 0;
    for (const t of def.terminals) if (wired.has(terminalKey(part.id, t.id))) wiredCount++;
    if (wiredCount === 0) { isolated++; continue; }
    if (wiredCount === def.terminals.length) continue;
    if (part.type === 'source3') continue;
    for (const t of def.terminals) {
      if (!wired.has(terminalKey(part.id, t.id))) {
        unconnected.push({ partId: part.id, termId: t.id, label: t.label, partLabel: part.label || part.type });
      }
    }
  }

  const coils = parts.filter(p => p.type === 'coil').map((part) => {
    const tag = part.tag || part.id;
    return { partId: part.id, tag, energized: !!(sim && sim.coils && sim.coils[tag]), voltage: stateOf(part.id) ? stateOf(part.id).voltage : 0 };
  });

  const startsPressed = parts.filter(p => p.type === 'buttonNO' && p.pressed).map(p => p.id);
  const stopsHeld = parts.filter(p => p.type === 'buttonNC' && p.pressed).map(p => p.id);

  const selfHold = parts
    .filter(p => p.type === 'contactNO' && p.tag && sim && sim.coils && sim.coils[p.tag])
    .filter(p => (stateOf(p.id) ? stateOf(p.id).current : 0) > 0.005)
    .map(p => p.tag);

  const interlock = parts
    .filter(p => p.type === 'contactNC' && p.tag && sim && sim.coils && sim.coils[p.tag])
    .filter(p => (stateOf(p.id) ? stateOf(p.id).current : 0) < 0.001 && maxTerminalVoltage(stateOf(p.id)) > 30)
    .map(p => ({ partId: p.id, tag: p.tag }));

  const contactorClosed = parts
    .filter(p => p.type === 'contact3' && stateOf(p.id) && stateOf(p.id).closed)
    .map(p => ({ partId: p.id, tag: p.tag || p.label || p.id }));

  let mainCircuit = 'idle';
  const motor = parts.find(p => p.type === 'motor3');
  if (motor) {
    const windings = (stateOf(motor.id) && stateOf(motor.id).windings) || { U: 0, V: 0, W: 0 };
    const values = [windings.U || 0, windings.V || 0, windings.W || 0];
    const live = values.filter(v => v > 0.4).length;
    const switched = contactorClosed.length > 0;
    if (live === 3) mainCircuit = 'running';
    else if (live > 0) mainCircuit = switched ? 'phase-loss' : 'partly-live';
    else if (switched) mainCircuit = 'open';
    else mainCircuit = 'idle';
  }

  const overload = parts
    .filter(p => p.type === 'thermal3')
    .map(p => ({ partId: p.id, tag: p.tag || p.label, current: stateOf(p.id) ? stateOf(p.id).current : 0, setting: p.setting || 12 }))
    .filter(o => o.current > o.setting * 1.15);

  return {
    unconnected,
    isolated,
    coils,
    energizedTags: coils.filter(c => c.energized).map(c => c.tag),
    startsPressed,
    stopsHeld,
    selfHold,
    interlock,
    contactorClosed,
    mainCircuit,
    overload,
    fault: sim ? sim.fault : null,
    shortCircuit: !!(sim && sim.shortCircuit),
    controlOpen: startsPressed.length > 0
      && coils.every(c => !c.energized)
      && !(sim && sim.shortCircuit)
      && interlock.length === 0,
  };
}
