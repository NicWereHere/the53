/* Reserve every rookie contract year before committing new veteran money. */
const Stability3414=(()=>{
 function reserve(picks,n,year,cap,rookie){const totals={};for(const p of picks){const slot=Math.max(1,Math.min(n*7,((p.round||1)-1)*n+1));for(const r of rookie(cap,year,slot,n).years)totals[r.year]=(totals[r.year]||0)+r.base+r.bonus;}return totals;}
 function affordable(rows,existing,cap,reserve){return rows.every(r=>existing(r.year)+r.base+r.bonus+(reserve[r.year]||0)<=cap(r.year));}
 return {reserve,affordable};
})();
if(typeof module!=='undefined')module.exports=Stability3414;
else {
 const reserveCache3414=new WeakMap();
 function reserve3414(t){let y=contractYear305(),picks=ManualTrade.picks(s).filter(p=>p.year===y&&p.owner===t.id),key=y+':'+picks.map(p=>p.id+':'+p.round).sort().join(',');let cached=reserveCache3414.get(t);if(cached?.key===key)return cached.value;let value=Stability3414.reserve(picks,s.teams.length,y,Offseason3410.base(s,y),Integration3411.rookie);reserveCache3414.set(t,{key,value});return value;}
 const oldCommit3414=commit303;commit303=function(t,p,x,a,y,g,b=0){let year=contractYear305(),c=contract303(year,a,y,g,b);if(s.cap&&!Stability3414.affordable(c.years,k=>ContractEngine.payroll(t,k)-ContractEngine.hit(ContractEngine.legacy(p,year),k),k=>cap305(t,k),reserve3414(t)))return false;return oldCommit3414(t,p,x,a,y,g,b);};
 const oldLegal3414=faLegal306;faLegal306=function(t,p,c){if(!oldLegal3414(t,p,c))return false;if(!s.cap)return true;let ok=Stability3414.affordable(c.years,k=>ContractEngine.payroll(t,k)+fa306().offers.filter(o=>o.team===t.id&&o.player!==p.id).reduce((a,o)=>a+ContractEngine.hit(o.contract,k),0),k=>cap305(t,k),reserve3414(t));if(!ok)report3417(t,"projectedRookieReserve");return ok;};
 // Make competitive offers for actual roster needs, including short-term veteran deals when future space is limited.
 cpuFA306=function(){let f=fa306(),pool=s.freeAgents303||[],y=contractYear305();for(const t of s.teams){if(t===s.teams[s.user]&&!delegation326(s).freeAgency)continue;let w=plan344(t).window,offers=f.offers.filter(o=>o.team===t.id),count=Math.min(14,Math.max(0,53-t.roster.length-offers.length));let candidates=pool.filter(p=>!offers.some(o=>o.player===p.id)).map(p=>({p,value:frontOfficeValue319(p,t)+CPUFinance344.priority(p,t,y,cap305(t,y),w)})).sort((a,b)=>b.value-a.value);for(const {p} of candidates){if(count<=0)break;let a=demand306(p)*(1.12+.09*f.round),term=p.age>=31?1:w==='Rebuild'&&p.age>=28?2:3,g=p.ovr>=90?.6:p.ovr>=80?.35:.1;for(const length of [...new Set([term,1])]){if(offer306(t,p,a,length,g,a*length*g*.5)){count--;break;}}}}};
}
