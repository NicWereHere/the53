/* Target recruitment by player willingness, role and available budget. */
const Recruit3422=(()=>{
 function rank(value,score,competition,pressure){return value+score*(.25+.45*pressure)-competition*6;}
 function eligible(score,blocked,round){return !blocked&&score>=(round===3?60:75);}
 function summarize(before,after,team){let a=before.filter(o=>o.team===team),wins=a.filter(o=>after.some(p=>p.id===o.player));return {considered:a.length,won:wins.length};}
 return {rank,eligible,summarize};
})();
if(typeof module!=='undefined')module.exports=Recruit3422;
else {
 const oldAdvance3422=advanceFA306;
 advanceFA306=function(){let f=fa306();if(s.offseason.stage!==2||f.round>3)return oldAdvance3422();let round=f.round,prior=new Map(s.teams.map(t=>[t.id,new Set(t.roster.map(p=>p.id))]));let r=oldAdvance3422();for(let t of s.teams){let log=(s.offseason.recruit3422??=[]);log.push({round,team:t.id,signed:t.roster.filter(p=>!prior.get(t.id).has(p.id)).map(p=>({id:p.id,ovr:p.ovr,salary:p.salary})),remainingOffers:f.offers.filter(o=>o.team===t.id).length});}save();return r;};
 cpuFA306=function(){let f=fa306(),pool=s.freeAgents303||[],y=contractYear305(),base=Offseason3410.base(s,y);for(let t of s.teams){if(t===s.teams[s.user]&&!delegation326(s).freeAgency)continue;let w=plan344(t).window,offers=f.offers.filter(o=>o.team===t.id),picks=ManualTrade.picks(s).filter(p=>p.year===y&&p.owner===t.id).length,pressure=pressure3417(t),count=Math.min(14,Spending3417.slots(t.roster.length,offers.length,picks));if(!count)continue;let offered=new Set(offers.map(o=>o.player));let candidates=[];for(let p of pool){if(offered.has(p.id))continue;let terms=Spending3417.terms(p,demand306(p),pressure,f.round).map(o=>({o,r:raw346(p,t,o.a,o.g,o.y,o.b,demand306(p))})).filter(x=>Recruit3422.eligible(x.r.score,x.r.blocked,f.round)).sort((a,b)=>b.r.score-a.r.score);if(!terms.length){report3417(t,'preferenceRejected');continue;}let value=frontOfficeValue319(p,t)+CPUFinance344.priority(p,t,y,base,w);candidates.push({p,terms,value:Recruit3422.rank(value,terms[0].r.score,f.offers.filter(o=>o.player===p.id).length,pressure)});}candidates.sort((a,b)=>b.value-a.value);for(let {p,terms} of candidates){if(!count)break;for(let {o} of terms){if(offer306(t,p,o.a,o.y,o.g,o.b)){report3417(t,'offers');count--;break;}report3417(t,'capRejected');}}}};
}
