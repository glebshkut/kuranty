import {test} from 'node:test';
import assert from 'node:assert/strict';
import {scheduleFor,testMidnight,VIDEO_ID,MIDNIGHT_SECOND} from './public/schedule.js';
test('90-second test starts video after 30 seconds and reaches marker at target',()=>{const now=Date.parse('2026-12-15T18:00:00Z');const target=testMidnight(now),p=scheduleFor(target,now);assert.equal(p.start-now,30000);assert.equal(p.target-now,90000);assert.equal((p.target-p.start)/1000,MIDNIGHT_SECOND);assert.equal(VIDEO_ID,'nfN9muBmSIk');});
test('rejects past, empty and insufficient preparation windows',()=>{const now=Date.now();for(const target of [NaN,now-1000,now+60000])assert.throws(()=>scheduleFor(target,now));});
test('rounds test target to a whole second without shortening preparation',()=>{const now=1770000000123;const p=scheduleFor(testMidnight(now),now);assert.ok(p.start-now>=30000);assert.ok(p.start-now<31000);assert.equal(p.target%1000,0);});
