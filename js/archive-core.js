/* Local character management, no network requests. */
'use strict';
(function(root){
const clone=x=>JSON.parse(JSON.stringify(x));
const uid=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
const coins=['CP','SP','EP','GP','PP'];
const txt=(x,n=200)=>typeof x==='string'?x.slice(0,n):'';
const portrait=x=>typeof x==='string'&&x.length<=400000&&/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(x)?x:'';
function meta(entry){const old=entry.management||{},m=root.DDPdf.model(entry.fields),f=n=>entry.fields.find(x=>x.name===n)?.value??'';
const item=x=>({name:txt(x.name),qty:txt(String(x.qty??''),30),weight:txt(x.weight,80),notes:txt(x.notes,1000)});
return {archived:old.archived===true,portrait:portrait(old.portrait),inventory:(Array.isArray(old.inventory)?old.inventory:m.equipment).filter(x=>x&&typeof x.name==='string').slice(0,200).map(item),coins:Object.fromEntries(coins.map(k=>[k,txt(String(old.coins?.[k]??f(k)),30)])),abilities:Array.isArray(old.abilities)?old.abilities.filter(x=>x&&typeof x.name==='string').slice(0,50).map(x=>({name:txt(x.name),description:txt(x.description,4000)})):[],history:Array.isArray(old.history)?old.history.filter(x=>x&&typeof x.message==='string').slice(0,60).map(x=>({at:txt(x.at,40),message:txt(x.message,300)})):[]};}
function snapshot(e,reason){const s=clone(e);delete s.backups;return {id:uid(),at:new Date().toISOString(),reason,state:s};}
function record(e,message){e.management=meta(e);e.management.history.unshift({at:new Date().toISOString(),message});e.management.history=e.management.history.slice(0,60);}
function backup(e,reason){e.backups=[snapshot(e,reason),...(Array.isArray(e.backups)?e.backups:[])].slice(0,5);}
function validFields(f){return Array.isArray(f)&&f.length<=10000&&f.every(x=>x&&typeof x.name==='string'&&typeof x.value==='string'&&Number.isFinite(x.page)&&(x.y===null||Number.isFinite(x.y)))&&f.some(x=>x.name==='CharacterName'&&x.value.trim());}
function cleanEntry(x,includeBackups=true){if(!x||!validFields(x.fields))throw Error('Ungültige Charakterdaten.');const e={schemaVersion:1,source:txt(x.source,100),fields:x.fields.map(f=>({name:f.name,value:f.value,page:f.page,y:f.y}))};if(typeof x.id==='string')e.id=x.id;if(x.play)e.play=root.DDSheet.normalize(e.fields,x.play);if(x.management)e.management=meta({...e,management:x.management});if(includeBackups&&Array.isArray(x.backups))e.backups=x.backups.slice(0,5).flatMap(b=>{try{return [{id:uid(),at:txt(b.at,40),reason:txt(b.reason,200),state:cleanEntry(b.state,false)}];}catch{return [];}});return e;}
function merge(e,fields,keepInventory=true){if(!validFields(fields))throw Error('Ungültiger PDF-Stand.');const old=root.DDSheet.normalize(e.fields,e.play),fresh=root.DDSheet.initial(fields),s=clone(old);s.max=fresh.max??old.max;if(s.hp!==null&&s.max!==null)s.hp=Math.min(s.hp,s.max);
// Keep current remaining uses (never grant free uses). New pools unknown. Match unique keys only.
for(const [kind,key] of [['slots','grade'],['resources','name'],['dice','sides']]){const a=old[kind],b=fresh[kind];const matches=new Set();s[kind]=b.map(r=>{const found=a.map((v,i)=>({v,i})).filter(({v})=>v[key]===r[key]);if(!found.length)return {...r,remaining:null};if(found.length!==1||b.filter(v=>v[key]===r[key]).length!==1)return null;const {v,i}=found[0];matches.add(i);return {...r,remaining:v.remaining===null?null:Math.min(v.remaining,r.max),...(kind!=='dice'?{reset:v.reset}:{})};}).filter(Boolean);a.forEach((v,i)=>{if(!matches.has(i))s[kind].push(clone(v));});}
const management=meta(e);if(!keepInventory){const n=meta({fields});management.inventory=n.inventory;management.coins=n.coins;}return {...e,fields:clone(fields),source:'D&D Beyond PDF · Update',management,play:root.DDSheet.normalize(fields,s)};}
root.DDArchive={clone,uid,coins,meta,portrait,snapshot,backup,record,validFields,cleanEntry,merge};if(typeof module!=='undefined')module.exports=root.DDArchive;
})(typeof window==='undefined'?globalThis:window);
