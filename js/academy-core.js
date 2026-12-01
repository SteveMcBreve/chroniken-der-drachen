'use strict';
(function(root){
const mod=n=>Math.floor((n-10)/2), dc=n=>Math.min(30,Math.max(10,Math.floor(n/2))), dice=(n,s,rng=Math.random)=>Array.from({length:n},()=>1+Math.floor(rng()*s));
function check(bonus,target,mode='normal',rng=Math.random){const rolls=dice(mode==='normal'?1:2,20,rng);const chosen=mode==='adv'?Math.max(...rolls):mode==='dis'?Math.min(...rolls):rolls[0];return {rolls,chosen,total:chosen+bonus,success:chosen+bonus>=target};}
function attack(bonus,ac,n,s,damageBonus,mode='normal',rng=Math.random){const a=check(bonus,ac,mode,rng);const hit=a.chosen===20||(a.chosen!==1&&a.success),critical=a.chosen===20;const damage=hit?dice(n*(critical?2:1),s,rng):[];return {...a,hit,critical,damage,amount:hit?Math.max(0,damage.reduce((x,y)=>x+y,0)+damageBonus):0};}
function hp(current,max,temp,amount,heal){if(heal)return {hp:Math.min(max,current+amount),temp};return {hp:Math.max(0,current-Math.max(0,amount-temp)),temp:Math.max(0,temp-amount)};}
function death(state,roll){if(state.done)return state;let a={...state};if(roll===20)return {...a,success:0,fail:0,done:'1 TP zurück'};if(roll>=10)a.success++;else a.fail+=roll===1?2:1;if(a.success>=3)a.done='Stabil bei 0 TP';if(a.fail>=3)a.done='Tot (Übung)';return a;}
function grade(answers,questions){return questions.reduce((n,q,i)=>n+(answers[i]===q[2]?1:0),0);}
const api={mod,dc,dice,check,attack,hp,death,grade};if(typeof module!=='undefined')module.exports=api;else root.ACADEMY_CORE=api;
})(typeof window!=='undefined'?window:globalThis);
