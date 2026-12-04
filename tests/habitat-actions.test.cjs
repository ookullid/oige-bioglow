const assert = require('node:assert/strict');
const api = require('../habitat-actions.js');
const d = api.data;
assert.equal(d.actions.length,12);
assert.equal(new Set(d.actions.map(a=>a.id)).size,12);
for (const a of d.actions) {
 assert.ok(a.sourceIds.length && a.sourceIds.every(k=>d.sources[k]));
 assert.ok(a.indicatorIds.every(k=>d.indicatorIds.includes(k)));
 assert.ok(a.targetGroups.every(k=>d.groups.includes(k)));
 assert.ok(a.targetMonths.every(m=>Number.isInteger(m)&&m>=3&&m<=10));
 assert.equal(a.costEur,null);assert.equal(a.areaM2,null);assert.equal(a.effectSize,null);
 assert.equal(a.automaticCredit,false);assert.equal(a.requiresUserConfirmation,true);
 assert.ok(Object.isFrozen(a));
}
assert.equal(api.find('A12').manualOnly,true);
assert.equal(api.find('A04').requiresPlantEvidence,true);
assert.equal(api.forIndicator('F01').length,3);
assert.equal(api.find('invalid'),null);
console.log('Habitat action data checks passed');
