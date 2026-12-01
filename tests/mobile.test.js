const assert=require('node:assert/strict'),Q=require('../js/mobile-core.js');
const a={name:'Sword',hit:'+4',damage:'1d8+2'},b={name:'Fire Bolt',source:'Wizard',grade:0};
const k=Q.key('spell',b);assert.notEqual(k,Q.key('spell',{...b,source:'Elf'}));assert.deepEqual(Q.favorite([],k),[k]);assert.deepEqual(Q.favorite([k],k),[]);assert.equal(Q.ordered([a,{name:'Bow'}],[Q.key('attack',{name:'Bow'})],'attack')[0].index,1);
assert.equal(Q.quantity('2',-1),'1');assert.equal(Q.quantity('0',1),'1');assert.throws(()=>Q.quantity('0',-1));assert.throws(()=>Q.quantity('',1));assert.equal(Q.coin('5',-3),'2');assert.throws(()=>Q.coin('1',-2));assert.throws(()=>Q.coin('',1));assert.throws(()=>Q.coin('2',1.5));console.log('Mobile: alle Assertions bestanden');
