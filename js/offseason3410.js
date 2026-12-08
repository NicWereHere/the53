/* Persisted league cap growth and team carryover; forecasts never mutate saves. */
const Offseason3410=(()=>{
 function base(l,y){let k=2026,v=300e6;for(const [a,b] of Object.entries(l.salaryCapByYear||{}))if(+a>=k&&+a<=y&&Number.isFinite(b)){k=+a;v=b;}return Math.round(v*1.05**Math.max(0,y-k));}
 function cap(l,t,y){return t.salaryCapByYear?.[y]??(base(l,y)+(t.rollover3410?.[y]||0));}
 function prepare(l,payroll,random=Math.random){const o=l.offseason;if(!o||o.stage!==0)return false;const y=o.year+1;if(o.finance3410?.year===y)return false;const previous=base(l,y-1),rate=.04+.03*Math.max(0,Math.min(1,random()));l.salaryCapByYear??={};l.salaryCapByYear[y]??=Math.round(previous*(1+rate));for(const t of l.teams){t.rollover3410??={};t.rollover3410[y]=l.cap?Math.max(0,cap(l,t,y-1)-payroll(t,y-1)):0;}o.finance3410={year:y,rate:l.salaryCapByYear[y]/previous-1,checkpoints:{recap:true}};return true;}
 function audit(l,payroll){const y=l.offseason.year+1;return l.teams.flatMap(t=>{let errors=[];if(t.roster.length!==53)errors.push('roster size');if(l.cap&&payroll(t,y)>cap(l,t,y))errors.push('salary cap');if(t.roster.some(p=>!p.contract?.years?.some(r=>r.year===y)))errors.push('missing active contract');return errors.map(reason=>({team:t.id,reason}));});}
 return {base,cap,prepare,audit};})();
if(typeof module!=='undefined')module.exports=Offseason3410;
else {
 cap305=(t,y)=>Offseason3410.cap(s,t,y);
 cap351=(l,t,y)=>Offseason3410.cap(l,t,y);
 const advance3410=advanceRecap303;advanceRecap303=function(){Offseason3410.prepare(s,ContractEngine.payroll);return advance3410();};
 const rollover3410=rollover313;rollover313=function(l){let errors=Offseason3410.audit(l,ContractEngine.payroll);if(errors.length)throw Error('Financial audit failed: '+errors.map(e=>e.team+' '+e.reason).join(', '));return rollover3410(l);};
}
