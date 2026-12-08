/* RC5.1: explicit feedback for user-initiated operations. */
(()=>{
 const active=new Set();let clicked=null;document.addEventListener('click',e=>{clicked=e.target.closest?.('button');queueMicrotask(()=>clicked=null)},true);
 const frame=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
 function notice(text,state='busy'){
  let host=[...document.querySelectorAll('dialog[open]')].pop()||document.body;
  let el=document.createElement('div');el.className='feedback351 '+state;el.setAttribute('role','status');el.textContent=text;host.append(el);return el;
 }
 async function run(key,label,fn,finish){
  if(active.has(key))return;active.add(key);
  const b=clicked||document.activeElement,button=b?.tagName==='BUTTON'?b:null;
  const wasDisabled=button?.disabled;if(button){button.disabled=true;button.setAttribute('aria-busy','true');}
  let el=notice(label),tick; if(key==='sync'){const start=Date.now(),msg=document.createElement('span'),cancel=document.createElement('button');cancel.textContent='Cancel';cancel.onclick=()=>{cancel.disabled=true;cancelCloudSync()};el.replaceChildren(msg,cancel);tick=setInterval(()=>{msg.textContent=(cloudCancel?'Stopping safely':cloudPhase==='Idle'?'Preparing sync':cloudPhase)+' · '+Math.floor((Date.now()-start)/1000)+'s'},250);msg.textContent=label;}try{await frame();const result=await fn();if(finish){const msg=finish(result);el.remove();el=notice(msg.text,msg.state);setTimeout(()=>el.remove(),3500)}else el.remove();return result;}
  catch(e){el.remove();el=notice(e.message||'Action failed. Try again.','error');setTimeout(()=>el.remove(),5000);console.error(e);}
  finally{clearInterval(tick);if(key==='sync'){cloudDeadline=0;cloudProgressCache=new WeakMap();cloudCancel=false;}active.delete(key);if(button?.isConnected){button.disabled=wasDisabled;button.removeAttribute('aria-busy');}}
 }
 const sync=syncCloud;syncCloud=function(manual=false,silent=false){if(!manual||silent)return sync(manual,silent);return run('sync','SYNCING FRANCHISES…',()=>sync(manual,silent),ok=>({text:ok?'SYNC COMPLETE':pendingCloud?'SYNC NEEDS REVIEW':cloudOutcome||'SYNC NOT CONFIRMED — RETRY',state:ok?'success':'error'}));};
 const load=loadSlot;loadSlot=function(...a){return run('load','LOADING FRANCHISE…',()=>load(...a));};
 const open=openSaved;openSaved=function(...a){return run('load','LOADING FRANCHISE…',()=>open(...a));};
 const trade=submitTrade97;submitTrade97=function(...a){return run('trade','EVALUATING TRADE…',()=>trade(...a));};
 const fa=submitFA306;submitFA306=function(...a){return run('offer','SUBMITTING OFFER…',()=>fa(...a));};
 const resign=submit303;submit303=function(...a){return run('offer','NEGOTIATING CONTRACT…',()=>resign(...a));};
 const ex=runEx;runEx=function(...a){return run('match','PREPARING MATCHUP…',()=>ex(...a));};
 const write=writeSlots;writeSlots=function(...a){const p=write(...a);let el=notice('SAVING PROGRESS…');p.then(()=>{el.remove();let n=notice('PROGRESS SAVED','success');setTimeout(()=>n.remove(),1500)},()=>el.remove());return p;};
})();
