import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {documentedCases} from '../js/documented.js';
assert.equal(documentedCases.length,24);
assert.equal(new Set(documentedCases.map(r=>r.id)).size,24);
for(const r of documentedCases){
 assert.equal(r.year,2022);assert.equal(r.state,null);assert.equal(r.municipality,null);
 assert.equal(r.sourceUrl,'https://froji.mx/feminicidios-recuento-infierno-dolor-2022');
 assert.ok(r.name&&r.verifiedOn);
}
const exported=JSON.parse(readFileSync(new URL('../nombres.json',import.meta.url),'utf8'));
assert.deepEqual(exported.records,documentedCases);
for(const path of ['../../main.js','../js/atlas.bundle.js','../js/demo-names.js']){
 const source=readFileSync(new URL(path,import.meta.url),'utf8');
 assert.ok(!/demoName|Nombre ficticio · prueba|Rosa María Morales Monroy/.test(source));
}
console.log('PASS: documented selection, provenance, no inferred location or fictitious aliases.');
