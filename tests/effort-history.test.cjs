const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
const types = html.slice(html.indexOf('const stepTypes='), html.indexOf('let prog='));
const stats = html.slice(html.indexOf('function effortStats('), html.indexOf('const formatDistance='));
const context = vm.createContext({structuredClone});
vm.runInContext(types + stats, context);

test('classifies known legacy step names without guessing ambiguous names', () => {
 for (const [name, expected] of [
  ['Échauffement', 'warmup'], ['Effort 2', 'effort'], ['Course rapide', 'effort'],
  ['Récup 1', 'recovery'], ['Récupération', 'recovery'], ['Retour au calme', 'cooldown'],
  ['Course rapide ou lente', null], ['Étape 1', null]
 ]) {
  context.name = name;
  assert.equal(vm.runInContext('inferStepType(name)', context), expected);
 }
});

test('summarizes only completed effort time, distance and unpaused heart rates', () => {
 context.session = {
  laps: [
   {type:'warmup', from:0, T:30, D:100},
   {type:'effort', from:1, T:40, D:200},
   {type:'recovery', from:4, T:20, D:50},
   {type:'effort', from:5, T:10, D:40},
   {type:'effort', from:6, T:0, D:0}
  ],
  pts: [{hr:90}, {hr:140}, {hr:220, paused:true}, {hr:160}, {hr:120}, {hr:170}]
 };
 const result = vm.runInContext('effortStats(session)', context);
 assert.equal(result.duration, 50);
 assert.equal(result.distance, 240);
 assert.equal(result.efforts.length, 2);
 assert.deepEqual(Array.from(result.rates), [140, 160, 170]);
});

test('does not fabricate effort breakdowns for old sessions without types', () => {
 context.session = {laps:[{from:0, T:10, D:30}], pts:[{hr:150}]};
 assert.equal(vm.runInContext('effortStats(session)', context), null);
});
