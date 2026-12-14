import {isOpen,indiaNow,money,salon} from './config.ts';
function assert(condition:boolean,message:string){if(!condition)throw new Error(message);}
assert(!isOpen(new Date('2026-12-14T04:29:00Z')),'Closed before 10 IST');
assert(isOpen(new Date('2026-12-14T04:30:00Z')),'Open at 10 IST');
assert(!isOpen(new Date('2026-12-14T14:30:00Z')),'Closed at 20 IST');
assert(!isOpen(new Date('2026-12-13T12:30:00Z')),'Sunday closes at 18 IST');
assert(indiaNow(new Date('2026-12-14T19:00:00Z')).date==='2026-12-15','Indian calendar rollover');
assert(money(5500).includes('5,500'),'Indian currency formatting');
assert(salon.categories.length===5,'Five configured categories');
console.log('Passed: opening boundaries, Sunday schedule, Indian date rollover, currency and categories.');
