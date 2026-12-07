/* Shared isolated benchmark, browser worker and Node CLI. */
function benchmark(count,engine,progress=()=>{},seed=53){
 const old=Math.random; let state=seed>>>0; Math.random=()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296};
 const samples={},pairs={},flags={equalDrives:0,blowouts:0,shutouts:0,ties:0,overtime:0,close:0,invalid:0},hist={};let league,playDiff=0;
 const add=(k,v)=>{(samples[k]??=[]).push(v)};
 try{for(let i=0;i<count;i++){if(i%25===0)league=engine.createLeague('ufl',0,false,false);let n=league.teams.length,a=i%n,b=(a+1+Math.floor(i/n)%(n-1))%n;const r=engine.simulate(league.teams[a],league.teams[b],false,15),[x,y]=r.stats,d=Math.abs(r.score[0]-r.score[1]);flags.equalDrives+=+(x.drives===y.drives);flags.blowouts+=+(d>=21);flags.shutouts+=+(Math.min(...r.score)===0);flags.ties+=+(d===0);flags.overtime+=+!!r.overtime;flags.close+=+(d<=8);playDiff+=Math.abs(x.plays-y.plays);let invalid=x.possessionSeconds+y.possessionSeconds!==(r.elapsedSeconds||3600);for(let j=0;j<2;j++){let s=r.stats[j];invalid ||= s.yards!==s.pass+s.rush||s.plays!==s.attempts+s.carries+s.sacks||s.turnovers!==s.interceptions+s.fumbles||s.completions>s.attempts;add('points',r.score[j]);for(let k of ['yards','pass','rush','plays','attempts','carries','completions','firstDowns','sacks','turnovers','drives','penalties','penaltyYards','possessionSeconds','passTD','rushTD','interceptions','fumbles','thirdAttempts','thirdConversions','fourthAttempts','fourthConversions','redZoneTrips','redZoneTD','fgAttempts','fgMade','punts','otDrives'])add(k,s[k]||0);let bucket=Math.floor(r.score[j]/7)*7;hist[bucket]=(hist[bucket]||0)+1;}flags.invalid+=+invalid;for(let k of ['plays','yards','drives','attempts','rush','possessionSeconds','points']){let u=k==='points'?r.score[0]:x[k],v=k==='points'?r.score[1]:y[k];(pairs[k]??=[]).push([u,v]);}if((i+1)%100===0||i+1===count)progress(i+1);}
 const metrics={};for(let [k,v] of Object.entries(samples)){v.sort((a,b)=>a-b);let mean=v.reduce((a,b)=>a+b,0)/v.length;metrics[k]={mean,sd:Math.sqrt(v.reduce((a,b)=>a+(b-mean)**2,0)/v.length),min:v[0],p05:v[Math.floor(v.length*.05)],p95:v[Math.floor(v.length*.95)],max:v.at(-1)};}const correlation={};for(let [k,p] of Object.entries(pairs)){let a=p.reduce((s,v)=>s+v[0],0)/count,b=p.reduce((s,v)=>s+v[1],0)/count,xx=0,yy=0,xy=0;for(let [u,v] of p){xx+=(u-a)**2;yy+=(v-b)**2;xy+=(u-a)*(v-b)}correlation[k]=xx&&yy?xy/Math.sqrt(xx*yy):null;}return {count,seed,metrics,flags,correlation,meanPlayDifference:playDiff/count,scoreHistogram:hist,completionPct:100*metrics.completions.mean/metrics.attempts.mean,sackPct:100*metrics.sacks.mean/(metrics.attempts.mean+metrics.sacks.mean)};
 }finally{Math.random=old;}}
if(typeof module!=='undefined'){module.exports=benchmark;if(require.main===module)console.log(JSON.stringify(benchmark(Number(process.argv[2]||10000),require('./engine')),null,2));}
else if(typeof importScripts==='function'){
 const build=301,version='2.9.3',expected='04372ce97ba0ee74459eb3036a7cc5c8869ffac81ec42f8860ba47b13876ef65';
 onmessage=async e=>{try{
 const startedAt=new Date().toISOString(),benchmarkId=e.data.id;
 const urls=['names.js','attributes.js','engine.js'].map(n=>new URL(n+'?v='+build+'&run='+encodeURIComponent(benchmarkId),self.location.href));
 const sources=await Promise.all(urls.map(async u=>{const r=await fetch(u,{cache:'no-store'});if(!r.ok)throw Error('Dependency load failed: '+u.pathname);return r.arrayBuffer()}));
 const engineFingerprint=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',sources[2])),b=>b.toString(16).padStart(2,'0')).join('');
 if(engineFingerprint!==expected)throw Error('Engine fingerprint mismatch; update deployment and retry.');
 const blobs=sources.map(b=>URL.createObjectURL(new Blob([b],{type:'text/javascript'})));
 try{importScripts(...blobs)}finally{blobs.forEach(u=>URL.revokeObjectURL(u))}
 const result=benchmark(e.data.count,{createLeague,simulate},n=>postMessage({progress:n}),e.data.seed);
 postMessage({result:{...result,version,build,engineFingerprint,benchmarkId,startedAt,completedAt:new Date().toISOString()}});
 }catch(err){postMessage({error:String(err)})}};
}
