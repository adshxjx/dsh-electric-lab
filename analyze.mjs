import assert from 'node:assert/strict';
import { buildTemplates, simulate, emptyHardware, analyze } from '../src/engine.mjs';

const template = name => JSON.parse(JSON.stringify(buildTemplates()[name]));

{
  const t = template('forwardReverse');
  const hw = emptyHardware();
  const idle = analyze(t.parts, t.wires, simulate(t.parts, t.wires, hw));
  assert.deepEqual(idle.energizedTags, []);
  assert.equal(idle.unconnected.length, 0);
  assert.equal(idle.isolated, 0);

  const sb2 = t.parts.find(p => p.label === 'SB2');
  sb2.pressed = true;
  let sim = simulate(t.parts, t.wires, hw);
  let report = analyze(t.parts, t.wires, sim);
  assert.deepEqual(report.energizedTags, ['KM1']);
  assert.ok(report.selfHold.includes('KM1'));
  assert.equal(report.mainCircuit, 'running');
  assert.ok(report.interlock.some(item => item.tag === 'KM1'), 'KM1 NC blocks the reverse coil');

  hw.coils = sim.coils;
  sb2.pressed = false;
  const sb3 = t.parts.find(p => p.label === 'SB3');
  sb3.pressed = true;
  sim = simulate(t.parts, t.wires, hw);
  report = analyze(t.parts, t.wires, sim);
  assert.equal(report.controlOpen, false, 'interlock is not an open circuit');
  assert.equal(report.energizedTags.length, 1);
  assert.equal(report.energizedTags[0], 'KM1');
}

{
  const t = template('selfHold');
  const coil = t.parts.find(p => p.type === 'coil');
  t.wires = t.wires.filter(w => !(
    (w.from.partId === coil.id && w.from.termId === 'A2')
    || (w.to.partId === coil.id && w.to.termId === 'A2')
  ));
  t.parts.find(p => p.type === 'buttonNO').pressed = true;
  const sim = simulate(t.parts, t.wires, emptyHardware());
  const report = analyze(t.parts, t.wires, sim);
  assert.equal(report.controlOpen, true, 'a pressed start with a dead coil is an open control circuit');
  assert.ok(report.unconnected.some(item => item.partId === coil.id && item.termId === 'A2'));
  assert.equal(report.energizedTags.length, 0);
}

{
  const t = template('blank');
  const report = analyze(t.parts, t.wires, simulate(t.parts, t.wires, emptyHardware()));
  assert.equal(report.isolated, 2, 'the unwired source and motor are isolated');
  assert.equal(report.unconnected.length, 0, 'an entirely unwired part is not a partially-wired warning');
}

console.log('analyze: all assertions passed');
