/* Phase 1: pure integer-dollar financial primitives. No save mutation. */
const Finance340=(()=>{
 const shares={QB:.23,DE:.14,EDGE:.14,WR:.13,LT:.12,CB:.11,DT:.10,RT:.09,LB:.08,FS:.075,SS:.075,S:.075,TE:.07,LG:.07,RG:.07,C:.07,RB:.05,K:.02,P:.02,FB:.015,LS:.015};
 const min=(cap,yos=0)=>Math.round(cap*(.0032+.0003*Math.min(10,Math.max(0,yos))));
 function market(p,cap,calibration=1){let floor=min(cap,p.experience||0),r=Math.max(0,Math.min(1,(p.ovr-65)/34));let age=p.age||27,mod=age>=33?.75:age>=30?.9:age>=24&&age<=27?1.05:1;if(age<=26&&['Superstar','Generational'].includes(p.dev))mod*=1.05;let premium={QB:.20,DE:.40,EDGE:.40,WR:.35,LT:.40,RT:.45,LG:.50,RG:.50,C:.50,DT:.40,CB:.35,LB:.40,FS:.40,SS:.40,S:.40,TE:.35,RB:.20,FB:.10,K:0,P:0,LS:0}[p.pos]||0;let curve=r**2.1*(1+premium*1.25*calibration*r*(1-r));return Math.max(floor,Math.round(cap*(shares[p.pos]||.07)*curve*mod));}
 function allocate(total,weights){let sum=weights.reduce((a,b)=>a+b,0),out=weights.map(w=>Math.floor(total*w/sum));out[out.length-1]+=total-out.reduce((a,b)=>a+b,0);return out;}
 function schedule({year,annual,term,guarantee=.35,bonusFraction=.5,floors}){if(!Number.isInteger(term)||term<1||term>7||!Number.isSafeInteger(annual)||annual<0||!Number.isInteger(year)||![guarantee,bonusFraction].every(x=>Number.isFinite(x)&&x>=0&&x<=1)||floors.length!==term||!floors.every(x=>Number.isSafeInteger(x)&&x>=0))throw Error('Invalid contract terms');let total=annual*term,floor=floors.reduce((a,b)=>a+b,0);if(total<floor)throw Error('Below minimum base salaries');let guaranteed=Math.round(total*guarantee),bonus=Math.min(total-floor,Math.round(guaranteed*bonusFraction)),weights=term===4?[15,22,28,35]:Array.from({length:term},(_,i)=>term+i),bases=allocate(total-bonus-floor,weights).map((x,i)=>x+floors[i]),left=guaranteed-bonus,n=Math.min(5,term),prorated=allocate(bonus,Array(n).fill(1));return {start:year,years:bases.map((base,i)=>{let g=Math.min(base,left);left-=g;return {year:year+i,base,bonus:prorated[i]||0,guaranteed:g}})};}
 function rookieTotal(cap,pick,teams=32){if(!Number.isInteger(pick)||pick<1||pick>teams*7)throw Error('Invalid draft slot');let floor=Array.from({length:4},(_,i)=>min(cap,i)).reduce((a,b)=>a+b,0);return Math.round(floor+(cap*.16-floor)*Math.exp(-.022*(pick-1)*32/teams));}
 function ledger(team,year,{top51=false}={}){let hits=team.roster.map(p=>p.contract?p.contract.years.find(r=>r.year===year):null).map((r,i)=>r?r.base+r.bonus:team.roster[i].contract?0:Math.round((team.roster[i].salary||0)*1e6)).sort((a,b)=>b-a);return {active:(top51?hits.slice(0,51):hits).reduce((a,b)=>a+b,0),dead:team.deadCap?.[year]||0,reserve:team.rookieReserve?.[year]||0};}
 function release(c,year){return c.years.filter(r=>r.year>=year).reduce((a,r)=>a+r.bonus+r.guaranteed,0);}
 return Object.freeze({min,market,schedule,rookieTotal,ledger,release});
})();
if(typeof module!=='undefined')module.exports=Finance340;
if(typeof module==='undefined'){
 market303=function(p){return Finance340.market(p,cap305({},contractYear305()))/1e6};
 releaseCharge305=Finance340.release;
}
