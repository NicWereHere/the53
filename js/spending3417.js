/* CPU bidding policy; signed contracts and rollover are never rewritten. */
const Spending3417=(()=>{
 function pressure(pay,base){return Math.max(0,Math.min(1,(.92-pay/base)/.42));}
 function terms(p,market,pressure,round,retain=false){let g=p.ovr>=90?.6:p.ovr>=80?.35:.1;let term=p.age>=31?1:p.age<=27&&p.ovr>=82?4:2;let a=market*(1.08+.22*pressure+.07*(round-1)+(retain?.06:0));return [...new Set([term,1])].map(y=>({a,y,g:Math.min(1,g+.15*pressure),b:a*y*Math.min(1,g+.15*pressure)*.5}));}
 function slots(roster,offers,picks){return Math.max(0,53-roster-offers-Math.min(picks,7));}
 return {pressure,terms,slots};
})();
if(typeof module!=='undefined')module.exports=Spending3417;
else {
 function pressure3417(t){let y=contractYear305();return Spending3417.pressure(ContractEngine.payroll(t,y),Offseason3410.base(s,y));}
 function report3417(t,key){let r=(s.offseason.spending3417??={})[t.id]??={};r[key]=(r[key]||0)+1;}
 cpuFA306=function(){let f=fa306(),pool=s.freeAgents303||[],y=contractYear305(),base=Offseason3410.base(s,y);for(let t of s.teams){if(t===s.teams[s.user]&&!delegation326(s).freeAgency)continue;let w=plan344(t).window,offers=f.offers.filter(o=>o.team===t.id),picks=ManualTrade.picks(s).filter(p=>p.year===y&&p.owner===t.id).length,pressure=pressure3417(t);let count=Math.min(14,Spending3417.slots(t.roster.length,offers.length,picks));if(!count)continue;let offered=new Set(offers.map(o=>o.player)),candidates=pool.filter(p=>!offered.has(p.id)).map(p=>({p,value:frontOfficeValue319(p,t)+CPUFinance344.priority(p,t,y,base,w)-f.offers.filter(o=>o.player===p.id).length*4})).sort((a,b)=>b.value-a.value);for(let {p} of candidates){if(!count)break;for(let o of Spending3417.terms(p,demand306(p),pressure,f.round)){if(offer306(t,p,o.a,o.y,o.g,o.b)){report3417(t,'offers');count--;break;}report3417(t,'capRejected');}}}};
}
