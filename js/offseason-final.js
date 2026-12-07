// Final offseason controls. Cap growth is deterministic and preserves explicit overrides.
cap305=function(t,y){let explicit=t.salaryCapByYear?.[y]??s.salaryCapByYear?.[y];if(explicit!=null)return explicit;let base=2026,amount=300e6;for(let [k,v] of Object.entries({...s.salaryCapByYear,...t.salaryCapByYear})){if(+k<=y&&+k>=base){base=+k;amount=v}}return Math.round(amount*Math.pow(1.05,Math.max(0,y-base)))};
const marketBase314=market303;market303=function(p){return marketBase314(p)*cap305({},contractYear305())/300e6};
// Reserve room for draft picks when bidding in free agency.
const faLegalBase314=faLegal306;faLegal306=function(t,p,c){if(!faLegalBase314(t,p,c))return false;if(!s.cap)return true;let y=contractYear305(),n=ManualTrade.picks(s).filter(x=>x.year===y&&x.owner===t.id).length;return c.years.every(r=>ContractEngine.payroll(t,r.year)+fa306().offers.filter(o=>o.team===t.id&&o.player!==p.id).reduce((a,o)=>a+ContractEngine.hit(o.contract,r.year),0)+ContractEngine.hit(c,r.year)+(r.year<y+4?n*2500000:0)<=cap305(t,r.year))};
function simRegular314(){if(!confirm('Simulate the remaining offseason? Automatic roster cuts may occur.'))return;try{for(let step=0;step<12&&s.offseason;step++){let stage=s.offseason.stage;if(stage===0)advanceRecap303();else if(stage===1){for(let x of [...s.offseason.expiring303]){let t=s.teams.find(t=>t.id===x.team),p=t?.roster.find(p=>p.id===x.id);if(p){let a=market303(p),y=p.age>=32?1:3;if(score303(p,t,a,.65,y,0).score>=1.05)commit303(t,p,x,a,y,.65,0)}}startFA306(true)}else if(stage===2){while(fa306().round<=3)advanceFA306();startDraft308()}else if(stage===3){simDraft308(true);if(draft308().cursor===draft308().picks.length)startPost311()}else if(stage===4){postAuto311(s.teams[s.user],true);postFinalize311()}else if(stage===5){if(!s.teams.every(postValid311))throw Error('Roster validation failed');s=rollover313(structuredClone(s));save();view('home');return}if(s.offseason?.stage===stage)throw Error('Simulation stopped at stage '+(stage+1)+'. Review roster or cap constraints before continuing.')}}catch(e){save();view('home');alert(e.message)}}
// One visible advancement control for every offseason stage.
function advanceOffseason315(){
 if(!s.offseason)return;
 const stage=s.offseason.stage;
 if(stage===0){const snapshot=structuredClone(s);try{advanceRecap303()}catch(e){s=snapshot;save();alert('Unable to advance Season Recap: '+e.message);view('home')}return}
 try{
 if(stage===1)startFA306();
 else if(stage===2){if(fa306().round<=3)advanceFA306();else startDraft308()}
 else if(stage===3){if(draft308().cursor<draft308().picks.length){if(!confirm('Simulate remaining draft picks?'))return;simDraft308(true)}if(draft308().cursor===draft308().picks.length)startPost311()}
 else if(stage===4)postFinalize311();
 else if(stage===5)beginSeason313();
 }catch(e){alert('Unable to advance offseason: '+e.message)}
}
const finalHome314=offseasonHome302;
offseasonHome302=function(c,t){
 let stage=s.offseason.stage;
 const controls=`<div class="panel"><small>OFFSEASON · ${stage+1}/6</small><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px">${btn('ADVANCE WEEK ›','advanceOffseason315()',true)} ${btn('SIM TO REGULAR SEASON','simRegular314()')}</div></div>`;
 try{finalHome314(c,t)}catch(e){console.error(e);c.innerHTML=`<div class="panel"><h2>OFFSEASON</h2><p>${esc(e.message)}</p></div>`}
 c.insertAdjacentHTML('afterbegin',controls);
};
