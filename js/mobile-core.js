/* Small mobile helpers. Character data is still owned by CharacterArchive. */
'use strict';
(function(root){
const key=(kind,item)=>JSON.stringify([kind,item.name,item.source||'',item.grade??'',item.damage||'',item.hit||'']);
function favorite(list,k){const a=Array.isArray(list)?list.filter(x=>typeof x==='string'):[];return a.includes(k)?a.filter(x=>x!==k):[...a,k].slice(-100);}
function ordered(items,list,kind){return items.map((item,index)=>({item,index,key:key(kind,item)})).sort((a,b)=>Number(list.includes(b.key))-Number(list.includes(a.key))||a.index-b.index);}
function quantity(value,delta){if(!/^\d+$/.test(String(value).trim())||![1,-1].includes(delta))throw Error('Menge zuerst im Archiv als ganze Zahl festlegen.');const n=Number(value)+delta;if(!Number.isSafeInteger(n)||n<0||n>999999999)throw Error('Menge außerhalb des gültigen Bereichs.');return String(n);}
function coin(value,delta){if(!/^\d+$/.test(String(value).trim())||!Number.isSafeInteger(delta))throw Error('Münzbestand zuerst im Archiv festlegen.');const n=Number(value)+delta;if(!Number.isSafeInteger(n)||n<0||n>999999999)throw Error('Nicht genügend Münzen oder ungültiger Betrag.');return String(n);}
root.DDMobile={key,favorite,ordered,quantity,coin};if(typeof module!=='undefined')module.exports=root.DDMobile;
})(typeof window==='undefined'?globalThis:window);
