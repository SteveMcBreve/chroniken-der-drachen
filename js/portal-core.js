/* Gesamtsicherung: nur bekannte Portal-Schlüssel; keine fremden Website-Daten. */
(function(root){'use strict';
const shapes={
 'chroniken-lexicon-v1':v=>{const C=root.DDLexicon||(typeof require==='function'?require('./lexicon-core'):null);return !!C&&C.valid(v);},
 'chroniken-imported-characters-v1':v=>Array.isArray(v)&&v.every(x=>x&&typeof x.id==='string'&&Array.isArray(x.fields)&&x.fields.every(f=>f&&typeof f.name==='string'&&typeof f.value==='string')),
 'chroniken-academy-course-v1':v=>{const C=root.DDAcademyCourseCore||(typeof require==='function'?require('./academy-course-core'):null),D=root.DDAcademyCourse||(typeof require==='function'?require('../data/academy-course'):null);return !!C&&!!D&&C.valid(D,v);},
 'chroniken-academy-v1':v=>obj(v)&&Object.values(v).every(x=>x===true),
 'chroniken-builder-v1':v=>v?.version===1&&obj(v.d)&&Number.isInteger(v.step),
 'chroniken-class-favorites-v1':strings,'chroniken-species-favorites-v1':strings,
 'chroniken-concepts-v1':v=>v?.version===1&&Array.isArray(v.slots)&&v.slots.length===3&&v.slots.every(obj),
 'chroniken-mobile-favorites-v1':obj,'chroniken-origins-v1':v=>Array.isArray(v)&&v.every(x=>obj(x)&&['background','feat'].includes(x.kind)&&typeof x.en==='string'&&typeof x.desc==='string'),
 'chroniken-path-v2':v=>root.DDPathSession&&root.DDPathQuestions?root.DDPathSession.valid(root.DDPathQuestions,v):obj(v)&&v.version===2&&Array.isArray(v.ids)&&[24,40,64,96,120].includes(v.ids.length)&&obj(v.answers)&&obj(v.orders),
 'chroniken-path-v1':v=>v?.version===1&&Array.isArray(v.answers)&&v.answers.length===24,
 'chroniken-session-tools-v1':v=>{const T=root.DDTools||(typeof require==='function'?require('./tools-core'):null);try{T.restore({version:1,...v});return true;}catch{return false;}},
 'chroniken-portal-settings-v1':v=>obj(v)&&['normal','large'].includes(v.text)&&typeof v.compact==='boolean'
};
function obj(v){return v!==null&&typeof v==='object'&&!Array.isArray(v)}function strings(v){return Array.isArray(v)&&v.every(x=>typeof x==='string')}
const keys=Object.keys(shapes);const limit=30*1024*1024;
function snapshot(storage){let data={};for(const k of keys){const v=storage.getItem(k);if(v!==null)data[k]=JSON.parse(v);}return {format:'chroniken-full-backup',version:1,created:new Date().toISOString(),data};}
function validate(b){if(!obj(b)||b.format!=='chroniken-full-backup'||b.version!==1||!obj(b.data))throw Error('Kein kompatibles Portal-Backup.');if(JSON.stringify(b).length>limit)throw Error('Sicherung zu groß.');const entries=Object.entries(b.data);for(const [k,v] of entries){if(!Object.hasOwn(shapes,k)||!shapes[k](v))throw Error('Unbekannter oder ungültiger Datenbereich: '+k);const s=JSON.stringify(v);if(/"(?:__proto__|constructor|prototype)"\s*:/.test(s))throw Error('Unzulässiger Objektschlüssel.');}return entries;}
// Nur enthaltene Bereiche ersetzen. Vorab prüfen, alte Werte bei einem Speicherfehler wiederherstellen.
function restore(storage,b){const entries=validate(b),before=new Map(entries.map(([k])=>[k,storage.getItem(k)]));try{for(const [k,v] of entries)storage.setItem(k,JSON.stringify(v));}catch(e){let failed=false;for(const [k,v] of before){try{if(v===null)storage.removeItem(k);else storage.setItem(k,v);}catch{failed=true;}}throw Error(failed?'Speicherfehler; Rücknahme nicht vollständig. Bitte externe Sicherung verwenden.':'Speicherfehler; bisherige Werte wiederhergestellt.');}return entries.length;}
function search(spells,q='',grade='',role='',con=''){const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘]/g,"'");return spells.filter(s=>(grade===''||String(s.grade)===grade)&&(!role||s.role===role)&&(!con||s.concentration===(con==='yes'))&&norm([s.en,s.de,s.desc].join(' ')).includes(norm(q.trim())));}
root.DDPortal={keys,limit,snapshot,validate,restore,search};if(typeof module!=='undefined')module.exports=root.DDPortal;
})(typeof window==='undefined'?globalThis:window);
