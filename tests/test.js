const assert=require('assert');const C=require('../core.js');
assert.strictEqual(C.balances(['Mama Ngozi goods 18000','Mama Ngozi paid 5000'])['Mama Ngozi'],13000);assert.ok(C.reminder('Ada',5000).includes('5,000'));assert.strictEqual(C.confirmCode('Ada',5000).length,4);
console.log('ALL TESTS PASS');
