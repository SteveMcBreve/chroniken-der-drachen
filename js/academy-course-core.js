/* Eigenständiger Kurszustand; kein Zugriff auf echte Charakterbögen. */
(function(root){'use strict';
const KEY='chroniken-academy-course-v1', levels={easy:2,standard:3,hard:4};
function index(chapters){const lessons=chapters.flatMap(c=>c.lessons),questions=lessons.flatMap(l=>l.questions);return {lessons,questions,lmap:Object.fromEntries(lessons.map(l=>[l.id,l])),qmap:Object.fromEntries(questions.map(q=>[q.id,q]))};}
const obj=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
function fresh(){return {version:1,active:'c01-l1',level:'standard',completed:{},mistakes:{},attempt:null,best:{},examPassed:false};}
function shuffled(xs,rng=Math.random){const a=[...xs];for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function makeAttempt(chapters,kind,target,level,rng=Math.random,mistakes={}){const ix=index(chapters),n=levels[level];if(!n)throw Error('Stufe ungültig');let qs;
 if(kind==='lesson'){const l=ix.lmap[target];if(!l)throw Error('Lektion unbekannt');qs=[...shuffled(l.questions.filter(q=>!q.practice),rng).slice(0,n),...l.questions.filter(q=>q.practice)];}
 else if(kind==='exam'){qs=shuffled(chapters.slice(0,12).flatMap(c=>shuffled(c.lessons.flatMap(l=>l.questions.filter(q=>!q.practice)),rng).slice(0,n-1)),rng);}
 else if(kind==='review'){qs=shuffled(Object.keys(mistakes).filter(k=>mistakes[k]===true&&ix.qmap[k]).map(k=>ix.qmap[k]),rng).slice(0,12);}
 else throw Error('Modus ungültig');
 return {kind,target,level,ids:qs.map(q=>q.id),orders:Object.fromEntries(qs.map(q=>[q.id,shuffled([0,1,2],rng)])),answers:{},graded:false};}
function normalize(v){return String(v??'').trim().replace(/−/g,'-').replace(/^\+/,'');}
function correct(q,a){return q.numeric?normalize(a)!==''&&/^-?\d+$/.test(normalize(a))&&Number(normalize(a))===Number(normalize(q.options[0])):a===0;}
function results(chapters,a){const {qmap}=index(chapters);return a.ids.map(id=>({id,correct:correct(qmap[id],a.answers[id]),q:qmap[id]}));}
function evaluate(chapters,s){const a=s.attempt;if(!a||a.graded||!a.ids.length||!a.ids.every(id=>Object.hasOwn(a.answers,id)))return null;const rows=results(chapters,a),score=rows.filter(r=>r.correct).length,total=rows.length;for(const r of rows){if(r.correct)delete s.mistakes[r.id];else s.mistakes[r.id]=true;}a.graded=true;let passed=false;if(a.kind==='lesson'&&score===total){s.completed[a.target]=Math.max(s.completed[a.target]||0,levels[a.level]);passed=true;}if(a.kind==='exam'){passed=score/total>=.8;s.best[a.level]=Math.max(s.best[a.level]||0,score);if(passed)s.examPassed=true;}return {score,total,passed};}
function valid(chapters,s){const {lmap,qmap}=index(chapters);if(!obj(s)||s.version!==1||!lmap[s.active]||!Object.hasOwn(levels,s.level)||!obj(s.completed)||!obj(s.mistakes)||!obj(s.best)||typeof s.examPassed!=='boolean')return false;
 if(!Object.entries(s.completed).every(([k,v])=>Object.hasOwn(lmap,k)&&[2,3,4].includes(v))||!Object.entries(s.mistakes).every(([k,v])=>Object.hasOwn(qmap,k)&&v===true)||!Object.entries(s.best).every(([k,v])=>Object.hasOwn(levels,k)&&Number.isInteger(v)&&v>=0&&v<=12*(levels[k]-1)))return false;
 const a=s.attempt;if(a===null)return true;if(!obj(a)||!['lesson','exam','review'].includes(a.kind)||!Object.hasOwn(levels,a.level)||typeof a.graded!=='boolean'||!Array.isArray(a.ids)||new Set(a.ids).size!==a.ids.length||!a.ids.every(k=>Object.hasOwn(qmap,k))||!obj(a.orders)||!obj(a.answers))return false;
 if(a.kind==='lesson'&&(!Object.hasOwn(lmap,a.target)||a.target!==s.active||a.ids.length!==levels[a.level]+1||!a.ids.every(k=>lmap[a.target].questions.some(q=>q.id===k))||a.ids.filter(k=>qmap[k].practice).length!==1))return false;
 if(a.kind==='exam'&&(a.target!=='exam'||a.ids.length!==12*(levels[a.level]-1)||!chapters.slice(0,12).every(c=>a.ids.filter(k=>k.startsWith(c.id+'-')).length===levels[a.level]-1)||a.ids.some(k=>qmap[k].practice)))return false;
 if(a.kind==='review'&&(a.target!=='review'||a.ids.length>12))return false;
 if(Object.keys(a.orders).length!==a.ids.length||!a.ids.every(k=>Array.isArray(a.orders[k])&&a.orders[k].length===3&&a.orders[k].slice().sort().join(',')==='0,1,2'))return false;
 if(!Object.entries(a.answers).every(([k,v])=>a.ids.includes(k)&&(qmap[k].numeric?typeof v==='string'&&v.length<=32&&/^[+−-]?\d+$/.test(v):[0,1,2].includes(v))))return false;
 return !a.graded||a.ids.every(k=>Object.hasOwn(a.answers,k));}
const api={KEY,levels,index,fresh,shuffled,makeAttempt,correct,results,evaluate,valid};root.DDAcademyCourseCore=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
