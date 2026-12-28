// When every line of narration starts. Shared by the pictures (page) and the sound (node bio/plan.js prints it).
(function(){const pre={rosario:3.1,home:.55,rise:.7,pain:.9,copa:1,qatar:.9,champion:1.3,miami:5.6,last:1,end:1.5},line={'last-2':1,'last-3':.35,'pain-5':.7,'grandma-3':.5,'napkin-3':.25,'mute-2':.35,'end-1':.4};
function plan(vo){let t=.45,p='mute';const L=vo.map(([c,i,s,d])=>{const id=c+'-'+i;t+=c!==p?(pre[c]??.7):i?(line[id]??.2):0;p=c;const r={id,s,a:t,d};t+=d;return r});return {L,at:Object.fromEntries(L.map(l=>[l.id,l.a])),out:t+1.3,end:t+7}}
if(typeof module!=='undefined'){module.exports=plan;if(require.main===module)console.log(JSON.stringify(plan(JSON.parse(require('fs').readFileSync(__dirname+'/../out/bio/vo.json')))))}else window.plan=plan})();
