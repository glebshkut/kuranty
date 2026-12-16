import {test} from 'node:test';
import assert from 'node:assert/strict';
import {nextMidnight} from './public/time.js';
for(const [zone,start,end] of [['Europe/Moscow','2026-12-31T20:59:59Z','2026-12-31T21:00:00Z'],['Asia/Kathmandu','2026-12-31T12:00:00Z','2026-12-31T18:15:00Z'],['America/Los_Angeles','2026-03-08T08:00:00Z','2026-03-09T07:00:00Z'],['America/Los_Angeles','2026-11-01T07:00:00Z','2026-11-02T08:00:00Z']])test(zone+start,()=>assert.equal(nextMidnight(Date.parse(start),zone),Date.parse(end)));
