/* Collect the same index as the website; no hand-maintained totals. */
const fs=require('node:fs'),path=require('node:path');
global.window=global;const root=path.resolve(__dirname,'..');
for(const f of ['catalog','species-profiles','class-profiles','origins','spells','lexicon-extra','srd-reference'])require(path.join(root,'data',f));
const C=require(path.join(root,'js/lexicon-core'));
const rows=C.makeIndex({catalog:CATALOG,origins:DDOrigins,speciesProfiles:SPECIES_PROFILES,classProfiles:CLASS_PROFILES,subProfiles:SUBCLASS_PROFILES,spells:DDSpells,extra:DDLexExtra});
const sl=fs.existsSync(path.join(root,'js/review.js'));
const byCat=Object.entries(C.categories).map(([id,label])=>{const r=rows.filter(x=>x.cat===id);return {id,label,total:r.length,regular:r.filter(x=>!x.conditional).length,reference:r.filter(x=>x.reference).length};});
const academy=require(path.join(root,'data/academy-course'));const lessons=academy.flatMap(c=>c.lessons);
console.log(JSON.stringify({lessons:lessons.length,sl,total:rows.length,regular:rows.filter(r=>!r.conditional).length,reference:rows.filter(r=>r.reference).length,conditional:rows.filter(r=>r.conditional).length,byCat,review:sl?require(path.join(root,'js/review')).queue(rows).length:null}));
