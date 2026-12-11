import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {documentedCases} from '../js/documented.js';
assert.deepEqual(documentedCases,[]);
for(const path of ['../../main.js','../js/atlas.bundle.js','../js/demo-names.js']){
 const source=readFileSync(new URL(path,import.meta.url),'utf8');
 assert.ok(!/demoName|Nombre ficticio · prueba|Rosa María Morales Monroy/.test(source));
}
console.log('PASS: no generated names or unverified individual records.');
