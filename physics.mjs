import assert from 'node:assert/strict';
import { buildTemplates, simulate, emptyHardware, inspectNets, PHASE_V, terminalPoint, terminalGeometry, wireGeometry, simulateDc, partDefaults } from '../src/engine.mjs';

const templates = buildTemplates();
const clone = value => JSON.parse(JSON.stringify(value));
const near = (actual, expected, tolerance, label) => {
  assert.ok(Math.abs(actual - expected) <= tolerance, `${label}: ${actual} != ${expected}`);
};
const angleOf = (phasor) => (Math.atan2(phasor.im, phasor.re) * 180) / Math.PI;

// 1. Idle forward/reverse template: line voltage present, no coil picked up.
{
  const t = clone(templates.forwardReverse);
  const sim = simulate(t.parts, t.wires, emptyHardware());
  assert.equal(sim.coils.KM1, false);
  assert.equal(sim.coils.KM2, false);
  assert.equal(sim.motor.running, false);
  near(sim.source.lineVoltage, 380, 2, 'line voltage');
  const source = t.parts.find(p => p.type === 'source3');
  const phases = sim.parts[source.id].terminalPhasor;
  near(angleOf(phases.L1), 0, 1, 'L1 phase');
  near(angleOf(phases.L2), -120, 1, 'L2 phase');
  near(angleOf(phases.L3), 120, 1, 'L3 phase');
  near(sim.parts[source.id].terminalVoltage.L1, PHASE_V, 2, 'phase voltage');
}

// 2-6. Start, self-hold, stop, reverse, and interlock.
{
  const t = clone(templates.forwardReverse);
  const hw = emptyHardware();
  const byLabel = label => t.parts.filter(p => p.label === label);
  const sb1 = byLabel('SB1')[0];
  const sb2 = byLabel('SB2')[0];
  const sb3 = byLabel('SB3')[0];
  let sim;

  sb2.pressed = true;
  sim = simulate(t.parts, t.wires, hw);
  assert.equal(sim.coils.KM1, true, 'SB2 picks KM1');
  assert.equal(sim.motor.running, true, 'motor runs forward');
  assert.equal(sim.motor.direction, 1, 'forward direction');
  near(sim.motor.current, 10, 0.5, 'motor current');
  hw.coils = sim.coils;
  sb2.pressed = false;

  // Self-holding: the auxiliary KM1 contact keeps the coil energized.
  sim = simulate(t.parts, t.wires, hw);
  assert.equal(sim.coils.KM1, true, 'KM1 holds after release');
  assert.equal(sim.motor.running, true, 'motor keeps running');
  hw.coils = sim.coils;

  // Reverse attempt while forward runs: KM2 stays released through KM1 NC.
  sb3.pressed = true;
  sim = simulate(t.parts, t.wires, hw);
  assert.equal(sim.coils.KM2, false, 'interlock blocks KM2');
  assert.equal(sim.coils.KM1, true, 'KM1 unaffected');
  sb3.pressed = false;
  hw.coils = sim.coils;

  // Stop.
  sb1.pressed = true;
  sim = simulate(t.parts, t.wires, hw);
  assert.equal(sim.coils.KM1, false, 'SB1 drops KM1');
  assert.equal(sim.motor.running, false, 'motor stops');
  sb1.pressed = false;
  hw.coils = sim.coils;

  // Reverse after stopping.
  sb3.pressed = true;
  sim = simulate(t.parts, t.wires, hw);
  assert.equal(sim.coils.KM2, true, 'KM2 picks after stop');
  assert.equal(sim.motor.direction, -1, 'reverse direction');
  hw.coils = sim.coils;
  sb3.pressed = false;
  sim = simulate(t.parts, t.wires, hw);
  assert.equal(sim.coils.KM2, true, 'KM2 self-holds');
}

// 7. Jog point-and-hold.
{
  const t = clone(templates.jog);
  const hw = emptyHardware();
  const start = t.parts.find(p => p.type === 'buttonNO');
  start.pressed = true;
  let sim = simulate(t.parts, t.wires, hw);
  assert.equal(sim.coils.KM1, true);
  assert.equal(sim.motor.running, true);
  hw.coils = sim.coils;
  start.pressed = false;
  sim = simulate(t.parts, t.wires, hw);
  assert.equal(sim.coils.KM1, false, 'jog releases');
  assert.equal(sim.motor.running, false);
}

// 8. A direct phase-to-phase wire is a short.
{
  const t = clone(templates.blank);
  const source = t.parts.find(p => p.type === 'source3');
  t.wires.push({ id: 'short', from: { partId: source.id, termId: 'L1' }, to: { partId: source.id, termId: 'L2' } });
  const sim = simulate(t.parts, t.wires, emptyHardware());
  assert.equal(sim.shortCircuit, true, 'direct L1-L2 is a short');
  assert.ok(sim.source.maxCurrent > 1000, 'short current is huge');
  assert.equal(sim.fault, 'short');
}

// 9. Breaking the coil return wire is an open control circuit.
{
  const t = clone(templates.selfHold);
  const coil = t.parts.find(p => p.type === 'coil');
  t.wires = t.wires.filter(w => {
    const touches = (side) => side.partId === coil.id && side.termId === 'A2';
    return !touches(w.from) && !touches(w.to);
  });
  const start = t.parts.find(p => p.type === 'buttonNO');
  start.pressed = true;
  const sim = simulate(t.parts, t.wires, emptyHardware());
  assert.equal(sim.coils.KM1, false, 'open return keeps coil off');
  assert.equal(sim.motor.running, false);
  assert.notEqual(sim.fault, 'short');
  const coilState = sim.parts[coil.id];
  near(coilState.terminalVoltage.A1, 220, 5, 'A1 live');
  // A broken return leaves A2 floating at nearly the same potential: no
  // differential and therefore no coil current.
  near(coilState.terminalVoltage.A2, 220, 5, 'A2 floats');
  assert.ok(coilState.current < 0.001, 'no current through an open coil');
}

// 10. Thermal trip opens the FR NC contact and blocks the start.
{
  const t = clone(templates.selfHold);
  const fr = t.parts.find(p => p.type === 'thermal3');
  fr.tripped = true;
  t.parts.find(p => p.type === 'buttonNO').pressed = true;
  const sim = simulate(t.parts, t.wires, emptyHardware());
  assert.equal(sim.coils.KM1, false, 'thermal trip blocks start');
}

// 11. Pressing both directions at the same instant is a modeled interlock race,
// not a stable phase-to-phase short.
{
  const t = clone(templates.forwardReverse);
  const byLabel = label => t.parts.find(p => p.label === label);
  byLabel('SB2').pressed = true;
  byLabel('SB3').pressed = true;
  const sim = simulate(t.parts, t.wires, emptyHardware());
  assert.equal(sim.shortCircuit, false);
  assert.equal(sim.fault, 'unstable');
}

// 12. Net inspection and geometry basics.
{
  const t = clone(templates.blank);
  const nets = inspectNets(t.parts, t.wires);
  assert.ok(nets.count >= 2);
  assert.ok(Object.keys(nets.netOf).length > 0);
}

// 13. Mirroring a part swaps its terminal positions and outward sides.
{
  const part = { id: 'flipme', type: 'contact3', x: 100, y: 50, flipX: true };
  const left = terminalGeometry(part, '1');
  const right = terminalGeometry(part, '2');
  assert.equal(left.side, 'right');
  assert.equal(right.side, 'left');
  assert.equal(terminalPoint(part, '1').x, 204);
  assert.equal(terminalPoint(part, '2').x, 100);
  part.flipY = true;
  const mirroredY = terminalPoint(part, '1');
  assert.equal(mirroredY.y, 50 + 154 - 36);
  const other = { id: 'other', type: 'contact3', x: 400, y: 50 };
  const wire = { id: 'w', from: { partId: 'flipme', termId: '2' }, to: { partId: 'other', termId: '1' } };
  const geo = wireGeometry([part, other], wire);
  assert.deepEqual(geo.fromPoint, { x: 100, y: 50 + (154 - 36) });
  assert.deepEqual(geo.toPoint, { x: 400, y: 50 + 36 });

  const rotated = { id: 'rot', type: 'contact3', x: 100, y: 50, rot: 90 };
  const rotGeo = terminalGeometry(rotated, '1');
  assert.equal(rotGeo.side, 'top');
  assert.equal(terminalPoint(rotated, '1').x, 193);
  assert.equal(terminalPoint(rotated, '1').y, 75);
}

// 14. A single-phase kWh meter measures the load current and accumulates no
// effect on the circuit; opening its switch stops the load current.
{
  const t = clone(templates.metering);
  const meter = t.parts.find(p => p.type === 'meter1');
  const qs = t.parts.find(p => p.type === 'switch1');
  const lamp = t.parts.find(p => p.type === 'lamp');
  let sim = simulate(t.parts, t.wires, emptyHardware());
  assert.ok(sim.parts[meter.id].meter, 'meter state exists');
  near(sim.parts[meter.id].meter.voltage, PHASE_V, 2, 'meter voltage');
  near(sim.parts[meter.id].meter.current, 0.1, 0.01, 'meter series current');
  near(sim.parts[meter.id].meter.power, 22, 2, 'meter power');
  near(sim.parts[lamp.id].current, 0.1, 0.01, 'lamp current');

  qs.closed = false;
  sim = simulate(t.parts, t.wires, emptyHardware());
  near(sim.parts[meter.id].meter.current, 0, 0.001, 'meter current open');
  near(sim.parts[meter.id].meter.power, 0, 0.1, 'meter power open');
  near(sim.parts[lamp.id].current, 0, 0.001, 'lamp off');
}

// 15. Low-voltage DC: LED, NPN gain/saturation, PNP, Zener and logic gates.
{
  const p = (id, type, extra = {}) => ({ id, type, x: 0, y: 0, ...partDefaults(type), ...extra });
  const w = (a, at, b, bt) => ({ id: `${a}${at}${b}${bt}`, from: { partId: a, termId: at }, to: { partId: b, termId: bt } });

  const ledParts = [p('v', 'dcSupply', { voltage: 9 }), p('r', 'resistor', { resistance: 330 }), p('d', 'led')];
  const ledSim = simulateDc(ledParts, [w('v', '+', 'r', '1'), w('r', '2', 'd', 'A'), w('d', 'K', 'v', '-')]);
  assert.ok(ledSim.ok);
  assert.ok(ledSim.parts.d.lit, 'LED is lit');
  near(ledSim.parts.d.current, 0.0206, 0.002, 'LED current');

  const npnParts = [p('v', 'dcSupply', { voltage: 5 }), p('rb', 'resistor', { resistance: 100000 }), p('rc', 'resistor', { resistance: 1000 }), p('q', 'npn', { beta: 100 })];
  const npnSim = simulateDc(npnParts, [w('v', '+', 'rb', '1'), w('rb', '2', 'q', 'B'), w('v', '+', 'rc', '1'), w('rc', '2', 'q', 'C'), w('q', 'E', 'v', '-')]);
  assert.ok(npnSim.parts.q.on);
  near(npnSim.parts.q.ic / npnSim.parts.q.ib, 100, 1, 'NPN beta gain');

  const satParts = [p('v', 'dcSupply', { voltage: 5 }), p('rb', 'resistor', { resistance: 10000 }), p('rc', 'resistor', { resistance: 1000 }), p('q', 'npn', { beta: 100 })];
  const satSim = simulateDc(satParts, [w('v', '+', 'rb', '1'), w('rb', '2', 'q', 'B'), w('v', '+', 'rc', '1'), w('rc', '2', 'q', 'C'), w('q', 'E', 'v', '-')]);
  assert.ok(satSim.parts.q.saturated, 'NPN saturates');
  near(satSim.parts.q.vce, 0.2, 0.05, 'NPN Vce sat');

  const pnpParts = [p('v', 'dcSupply', { voltage: 5 }), p('rb', 'resistor', { resistance: 100000 }), p('rc', 'resistor', { resistance: 1000 }), p('q', 'pnp', { beta: 100 })];
  const pnpSim = simulateDc(pnpParts, [w('v', '+', 'q', 'E'), w('v', '-', 'rb', '1'), w('rb', '2', 'q', 'B'), w('q', 'C', 'rc', '1'), w('rc', '2', 'v', '-')]);
  assert.ok(pnpSim.parts.q.on);
  near(pnpSim.parts.q.ic / pnpSim.parts.q.ib, 100, 1, 'PNP beta gain');

  const zParts = [p('v', 'dcSupply', { voltage: 9 }), p('r', 'resistor', { resistance: 1000 }), p('z', 'zener', { zener: 5.1 })];
  const zSim = simulateDc(zParts, [w('v', '+', 'r', '1'), w('r', '2', 'z', 'K'), w('z', 'A', 'v', '-')]);
  assert.ok(zSim.parts.z.breakdown, 'Zener breaks down');
  near(Math.abs(zSim.parts.z.voltage), 5.1, 0.2, 'Zener voltage');

  for (const [type, expected] of [['gateAND', false], ['gateOR', true], ['gateNAND', true], ['gateNOR', false], ['gateNOT', false], ['gateXOR', true], ['gateXNOR', false]]) {
    const gParts = [p('v', 'dcSupply', { voltage: 5 }), p('g', type)];
    const gWires = [w('v', '+', 'g', 'A')];
    if (type !== 'gateNOT') gWires.push(w('v', '-', 'g', 'B'));
    const sim = simulateDc(gParts, gWires);
    assert.equal(sim.parts.g.y, expected, `${type} truth table`);
  }
  // NE555 astable: R1/R2 10k, C 10µF, output must toggle.
  const timerParts = [
    p('v', 'dcSupply', { voltage: 5 }),
    p('r1', 'resistor', { resistance: 10000 }),
    p('r2', 'resistor', { resistance: 10000 }),
    p('c', 'capacitor', { capacitance: 10e-6 }),
    p('q', 'ne555'),
  ];
  const timerWires = [
    w('v', '+', 'r1', '1'), w('r1', '2', 'q', '7'),
    w('q', '7', 'r2', '1'), w('r2', '2', 'q', '6'),
    w('q', '6', 'q', '2'), w('q', '6', 'c', '1'),
    w('c', '2', 'v', '-'), w('q', '8', 'v', '+'),
    w('q', '1', 'v', '-'), w('q', '4', 'v', '+'),
  ];
  let capV = {};
  let timers = {};
  let lastOut = null;
  let edges = 0;
  for (let i = 0; i < 500; i++) {
    const sim = simulateDc(timerParts, timerWires, { capacitorVoltage: capV, timers });
    const st = sim.parts;
    capV.c = (capV.c || 0) + (st.c.current / 10e-6) * 0.002;
    timers = sim.timers;
    if (lastOut !== null && st.q.out !== lastOut) edges++;
    lastOut = st.q.out;
  }
  assert.ok(edges >= 4, 'NE555 astable toggles');
  // Op-amp follower and comparator.
  const oaParts = [
    p('v', 'dcSupply', { voltage: 5 }),
    p('oa', 'opamp'),
    p('r1', 'resistor', { resistance: 10000 }),
    p('r2', 'resistor', { resistance: 10000 }),
  ];
  const oaWires = [
    w('v', '+', 'r1', '1'), w('r1', '2', 'r2', '1'), w('r2', '2', 'v', '-'),
    w('r1', '2', 'oa', '+'), w('oa', 'OUT', 'oa', '-'),
    w('oa', 'V+', 'v', '+'), w('oa', 'V-', 'v', '-'),
  ];
  const oaSim = simulateDc(oaParts, oaWires);
  near(oaSim.parts.oa.out, 2.5, 0.02, 'op-amp follower');

  const compParts = [
    p('v', 'dcSupply', { voltage: 5 }),
    p('oa', 'opamp'),
    p('r1', 'resistor', { resistance: 10000 }),
    p('r2', 'resistor', { resistance: 10000 }),
    p('r3', 'resistor', { resistance: 10000 }),
    p('r4', 'resistor', { resistance: 5000 }),
  ];
  const compWires = [
    w('v', '+', 'r1', '1'), w('r1', '2', 'r2', '1'), w('r2', '2', 'v', '-'),
    w('r1', '2', 'oa', '+'),
    w('v', '+', 'r3', '1'), w('r3', '2', 'r4', '1'), w('r4', '2', 'v', '-'),
    w('r3', '2', 'oa', '-'),
    w('oa', 'V+', 'v', '+'), w('oa', 'V-', 'v', '-'),
  ];
  const compSim = simulateDc(compParts, compWires);
  assert.ok(compSim.parts.oa.highSat, 'op-amp comparator saturates high');
  near(compSim.parts.oa.out, 5, 0.05, 'op-amp high rail');

  // LED palette: a larger forward drop reduces current at the same supply.
  const ledRed = simulateDc([p('v', 'dcSupply', { voltage: 5 }), p('r', 'resistor', { resistance: 330 }), p('d', 'led', { color: '#ef4444', vf: 1.8 })], [w('v', '+', 'r', '1'), w('r', '2', 'd', 'A'), w('d', 'K', 'v', '-')]);
  const ledBlue = simulateDc([p('v', 'dcSupply', { voltage: 5 }), p('r', 'resistor', { resistance: 330 }), p('d', 'led', { color: '#3b82f6', vf: 3.2 })], [w('v', '+', 'r', '1'), w('r', '2', 'd', 'A'), w('d', 'K', 'v', '-')]);
  assert.ok(ledRed.parts.d.current > ledBlue.parts.d.current, 'LED colour changes forward current');
}

// 16. Clamp-style CT ammeter: primary current appears scaled on the secondary.
{
  const parts = [
    { id: 's', type: 'source3', x: 0, y: 0, ...partDefaults('source3') },
    { id: 'ct', type: 'ct100', x: 0, y: 0, ...partDefaults('ct100') },
    { id: 'l', type: 'lamp', x: 0, y: 0, ...partDefaults('lamp') },
  ];
  const wires = [
    { id: 'a', from: { partId: 's', termId: 'L1' }, to: { partId: 'ct', termId: '1' } },
    { id: 'b', from: { partId: 'ct', termId: '2' }, to: { partId: 'l', termId: '1' } },
    { id: 'c', from: { partId: 'l', termId: '2' }, to: { partId: 's', termId: 'N' } },
  ];
  const sim = simulate(parts, wires, emptyHardware());
  assert.ok(sim.parts.ct && sim.parts.ct.ct, 'CT state exists');
  near(sim.parts.ct.ct.primary, 0.1, 0.01, 'CT primary current');
  near(sim.parts.ct.ct.secondary, 0.005, 0.0005, 'CT secondary current');
  assert.equal(sim.parts.ct.ct.max, 100);
}

console.log('physics: all assertions passed');
