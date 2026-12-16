export function dateParts(epoch,zone){return Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(epoch).filter(p=>p.type!=='literal').map(p=>[p.type,Number(p.value)]));}
export function nextMidnight(now,zone){
 const p=dateParts(now,zone); const current=`${p.year}-${p.month}-${p.day}`;
 // Search for the next calendar-day boundary, including DST and fractional offsets.
 let lo=Math.floor(now/1000)*1000,hi=lo+30*3600000;
 while(hi-lo>1000){const mid=Math.floor((lo+hi)/2000)*1000;const q=dateParts(mid,zone);if(`${q.year}-${q.month}-${q.day}`===current)lo=mid;else hi=mid;}
 return hi;
}
