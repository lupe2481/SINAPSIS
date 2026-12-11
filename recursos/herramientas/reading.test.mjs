import assert from 'node:assert/strict';
import {advanceMotionClock} from '../js/demo-names.js';
assert.equal(advanceMotionClock(100,100,false,false),120);
assert.equal(advanceMotionClock(100,100,false,true),100);
assert.equal(advanceMotionClock(100,100,true,false),100);
console.log('PASS: 80% slower tissue, frozen selection and pause.');
