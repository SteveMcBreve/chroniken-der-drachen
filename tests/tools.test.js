const assert=require('node:assert/strict'),T=require('../js/tools-core.js');
assert.equal(T.formula('2W6+1d4+3',false,()=>0).total,6);
assert.equal(T.formula('2W6+1d4+3',true,()=>0).total,9);
assert.equal(T.formula('d20-2',false,()=>0).total,-1);
for(const x of ['1d0','201d6','2d6*2','2d6+',''])assert.throws(()=>T.formula(x));
assert.equal(T.d20(2,'adv',(()=>{let a=[0,.95];return()=>a.shift()})()).total,22);
assert.equal(T.damage(15,true,false,false),7);assert.equal(T.damage(15,true,true,false),14);assert.equal(T.damage(15,true,true,true),0);
assert.equal(T.concentration(0),null);assert.equal(T.concentration(27),13);assert.equal(T.concentration(90),30);
assert.deepEqual(T.capacity(10,'Tiny'),{carry:75,push:150});assert.equal(T.capacity(10,'Large').carry,300);
assert.equal(T.copper(10,'GP'),1000);assert.deepEqual(T.split(10000,3),{each:3333,rest:1});assert.equal(T.change(3333).CP,3);
const enc={round:1,active:null,rows:[{id:'a',init:3,order:1,conditions:[]},{id:'b',init:10,order:0,conditions:[{rounds:1},{rounds:null}]}]};T.sort(enc);T.advance(enc);assert.equal(enc.active,'b');T.advance(enc);assert.equal(enc.active,'a');T.advance(enc);assert.equal(enc.round,2);assert.equal(enc.rows[0].conditions[0].rounds,0);assert.equal(enc.rows[0].conditions[1].rounds,null);T.remove(enc,'b');assert.equal(enc.active,'a');
assert.deepEqual(T.levelPlan(4,30,10,2,3,6,0),{next:5,retro:4,gain:9,max:43,oldPB:2,pb:3});assert.throws(()=>T.levelPlan(20,30,10,2,3,6,0));
console.log('Tools tests passed');
const backup={version:1,enc:{round:1,active:null,rows:[],seq:0},wallet:{CP:1,SP:2,EP:3,GP:4,PP:5},loot:[],journal:[],rolls:['W20: 2']};assert.equal(T.restore(backup).wallet.GP,4);assert.throws(()=>T.restore({...backup,wallet:{GP:-1}}));assert.throws(()=>T.restore({...backup,enc:{...backup.enc,active:'missing'}}));
const migrated=T.restore(backup);assert.deepEqual(migrated.rolls,[{text:'W20: 2',at:null,kind:'legacy'}]);const stamp='2026-12-02T09:10:11.000Z';let history=T.addRoll(migrated.rolls,'W6: 4',stamp);assert.deepEqual(history[0],{text:'W6: 4',at:stamp,kind:'legacy'});assert.equal(history[1].at,null);for(let i=0;i<350;i++)history=T.addRoll(history,'W20: '+i,stamp);assert.equal(history.length,300);assert.equal(history[0].text,'W20: 349');assert.throws(()=>T.restore({...backup,rolls:[{text:'bad',at:'invalid'}]}));assert.deepEqual(T.restore({...backup,rolls:history}).rolls,history);

const mixed=[{text:'22 · Würfe 5, 20 · gewählt 20',at:stamp},{text:'SG 10 · W20 12 · Ergebnis 12',at:stamp},{text:'5 · +1W6 [5]',at:null}];let both=T.addRoll(mixed,'18 · Vorteil · Würfe 2, 15 · gewählt 15 · Bonus +3',stamp,'d20');both=T.addRoll(both,'6 · +1W6 [6]',stamp,'formula');assert.equal(T.historyFor(both,'d20').length,2);assert.equal(T.historyFor(both,'formula').length,3);assert.equal(T.historyFor(both,'d20')[1].at,stamp);assert.equal(T.historyFor(both,'d20')[0].kind,'d20');assert.deepEqual(T.restore({...backup,rolls:both}).rolls,both);assert.throws(()=>T.rollRecord({text:'x',at:stamp,kind:'wrong'}));console.log('Separate W20-Historie, Migration und Backup OK');
