const assert=require('assert');const C=require('../core.js');
let n=0;const eq=(a,b)=>{assert.strictEqual(a,b);n++;};const ok=v=>{assert.ok(v);n++;};
// Original behaviour
eq(C.balances(['Mama Ngozi goods 18000','Mama Ngozi paid 5000'])['Mama Ngozi'],13000);
ok(C.reminder('Ada',5000).includes('5,000'));
eq(C.confirmCode('Ada',5000).length,4);
// Edge cases added 2026-12-24
eq(C.balances(['Paidman goods 5000'])['Paidman'],5000); // name containing "paid" must not flip sign
eq(C.balances(['Ada PAID 2000','Ada goods 5000'])['Ada'],3000); // keyword case-insensitive
eq(C.balances(['Bala debt 1,500.50'])['Bala'],1500.5); // commas + kobo decimals preserved
eq(C.balances(['Bala goods 100.25','Bala paid 0.25'])['Bala'],100); // exact 2dp arithmetic
eq(C.balances(['Ada goods 1000','Ada paid 1500'])['Ada'],-500); // overpayment goes negative (credit)
eq(Object.keys(C.balances(['no keyword here','Ada goods',''])).length,0); // unparseable entries skipped
eq(C.balances([]).Ada,undefined);
eq(C.balances(null).Ada,undefined); // null-safe
eq(C.confirmCode('Ada',5000),C.confirmCode('Ada',5000)); // deterministic
ok(/^\d{4}$/.test(C.confirmCode('Mama Ngozi',13000)));
ok(C.reminder('Bala',1500).includes('Bala'));
// Edge cases added 2026-12-25: malformed amounts are skipped, never silently misread.
eq(C.balances(['Ada goods 1,00']).Ada,undefined); // bad comma grouping, not 100
eq(C.balances(['Ada goods 12,34,567']).Ada,undefined);
eq(C.balances(['Ada goods 100.255']).Ada,undefined); // extra decimals, not truncated to 100.25
eq(C.balances(['Ada goods 1,000,000'])['Ada'],1000000); // proper grouping still works
// Edge cases added 2026-12-26: same customer, different capitalisation/spacing = one account.
eq(C.balances(['Ada goods 5000','ada paid 2000'])['Ada'],3000);
eq(Object.keys(C.balances(['Ada goods 5000','ADA paid 2000'])).length,1);
eq(C.balances(['Mama  Ngozi goods 18000','Mama Ngozi paid 5000'])['Mama Ngozi'],13000);
eq(C.balances(['Bala goods 1000','Bala Musa goods 500'])['Bala'],1000); // different customers stay separate
console.log('ALL TESTS PASS ('+n+' assertions)');
