/* Conservative post-draft upgrades; never rewrite existing contract rows. */
const Recruit3424=(()=>{
 function upgrade(p,q){return !p.undrafted311&&p.age<=33&&p.ovr>=75&&p.pos===q.pos&&p.ovr>=q.ovr+5;}
 function extension(p,y,market){let rows=p.contract?.years||[],r=rows.find(r=>r.year===y);return !!r&&rows.at(-1).year===y&&p.age<=29&&p.ovr>=84&&r.base+r.bonus<market*.85&&!p.fifthYearOption?.status?.includes('available');}
 function affordable(pay,cap,base,oldHit,dead,newHit){return pay-oldHit+dead+newHit<=Math.min(cap,base*.95);}
 return {upgrade,extension,affordable};
})();
if(typeof module!=='undefined')module.exports=Recruit3424;
else {
 const prior3424=postAuto311;
 postAuto311=function(t,cut=false){let result=prior3424(t,cut);if(!result||!cut||s.offseason?.stage!==4||t===s.teams[s.user])return result;let y=contractYear305(),base=Offseason3410.base(s,y),log=s.offseason.recruit3424??={};if(log[t.id])return result;let report=log[t.id]={upgrades:[],extensions:[]};
 for(let p of [...(s.freeAgents303||[])].sort((a,b)=>b.ovr-a.ovr)){if(report.upgrades.length>=3||ContractEngine.payroll(t,y)>=base*.88)break;let q=t.roster.filter(q=>Recruit3424.upgrade(p,q)).sort((a,b)=>a.ovr-b.ovr)[0];if(!q)continue;let old=ContractEngine.legacy(q,y),dead=releaseCharge305(old,y),a=Math.max(market303(p),Finance340.min(base,p.experience)/1e6),g=.35,c=contract303(y,a,1,g,0);let score=raw346(p,t,a,g,1,0);if(score.blocked||score.score<78||!Recruit3424.affordable(ContractEngine.payroll(t,y),cap305(t,y),base,ContractEngine.hit(old,y),dead,ContractEngine.hit(c,y)))continue;
 if(!postCut311(t,q))continue; p.contract=c;p.salary=ContractEngine.hit(c,y)/1e6;t.roster.push(p);s.freeAgents303.splice(s.freeAgents303.indexOf(p),1);equipRoster(t.roster);report.upgrades.push({signed:p.id,released:q.id,dead});}
 for(let p of [...t.roster].sort((a,b)=>b.ovr-a.ovr)){if(report.extensions.length>=2)break;let m=Math.round(market303(p)*1e6);if(!Recruit3424.extension(p,y,m))continue;let a=Math.max(m,Finance340.min(Offseason3410.base(s,y+1),p.experience+1)),c=extend305(p.contract,y,2,a,.6),score=raw346(p,t,a/1e6,.6,2,0);if(score.blocked||score.score<92||!legal305(t,p,c,y)||c.years.filter(r=>r.year>y).some(r=>ContractEngine.payroll(t,r.year)+ContractEngine.hit(c,r.year)>Offseason3410.base(s,r.year)*.8))continue;p.contract=c;report.extensions.push({id:p.id,annual:a});}
 return postValid311(t);};
}
