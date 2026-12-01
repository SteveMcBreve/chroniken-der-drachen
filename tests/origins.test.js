const assert=require('node:assert/strict'), fs=require('node:fs');
const D=require('../data/origins.js'),P=require('../js/pdf-import.js');
assert.equal(D.backgrounds.length,22);assert.equal(D.feats.length,102);assert.equal(D.feats.filter(x=>x.source==='PHB').length,75);
assert.equal(D.filter(D.feats,{category:'Origin'}).length,10);assert.equal(D.filter(D.feats,{level:'1'}).length,10);assert.equal(D.filter(D.feats,{extra:false}).length,75);assert.equal(D.filter(D.backgrounds,{source:'HCS'}).length,3);assert.equal(D.filter(D.backgrounds,{attr:'INT',source:'PHB'}).length,8);assert.equal(D.matchBackground('Guard').en,'Guard');assert.equal(D.matchFeats('* Skilled • PHB\n* Magic Initiate (Cleric) • PHB').length,2);assert.equal(D.matchFeats('Some text mentions Skilled').length,0);
for(const file of process.argv.slice(2)){const m=P.model(P.extract(new Uint8Array(fs.readFileSync(file))));console.log(m.background,D.matchBackground(m.background)?.en,D.matchFeats(m.features).map(x=>x.en));assert.ok(D.matchBackground(m.background));assert.ok(D.matchFeats(m.features).length>0);}
console.log('Origins: alle Assertions bestanden');
