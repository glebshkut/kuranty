import {test} from 'node:test';
import assert from 'node:assert/strict';
import {youtubeId} from './public/youtube.js';
test('YouTube link formats preserve video identity',()=>{for(const url of ['https://www.youtube.com/watch?v=nKrOYciHluE&t=15s','https://youtu.be/nKrOYciHluE?si=abc','https://youtube.com/shorts/nKrOYciHluE','https://www.youtube.com/embed/nKrOYciHluE','https://youtube.com/live/nKrOYciHluE'])assert.equal(youtubeId(url),'nKrOYciHluE');});
test('rejects unrelated hosts, malformed ids and unsupported URLs',()=>{for(const url of ['https://youtube.com.evil.test/watch?v=nKrOYciHluE','https://example.com/nKrOYciHluE','javascript:alert(1)','https://youtube.com/watch?v=abc','https://youtu.be/nKrOYciHluE/other','not a url','ftp://youtube.com/watch?v=nKrOYciHluE'])assert.equal(youtubeId(url),null);});
