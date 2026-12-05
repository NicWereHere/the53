/* Check deployed release on launch and resume. Never clear storage. */
(() => {
 const BUILD=155; let checking=false, last=0, navigating=false;
 async function check(force=false){
  if(checking||navigating||(!force&&Date.now()-last<10000)||!navigator.onLine)return;
  checking=true;last=Date.now();
  try {
   const url=new URL('version.json',document.baseURI);url.searchParams.set('_',Date.now());
   const r=await fetch(url,{cache:'no-store'});if(!r.ok)return;
   const release=await r.json();if(!Number.isSafeInteger(release.build)||release.build<=BUILD)return;
   // Avoid interrupting account forms, active franchises or pending cloud writes.
   if(document.querySelector('dialog[open]')||!document.body.classList.contains('main-menu')||typeof busy!=='undefined'&&busy||typeof dirty!=='undefined'&&dirty)return;
   const next=new URL(location.href);if(next.searchParams.get('build')===String(release.build))return;
   if(next.hash)return; // preserve authentication callbacks
   next.searchParams.set('build',release.build);next.searchParams.set('_refresh',Date.now());
   navigating=true;location.replace(next.href);
  }catch(e){/* Offline or deployment in progress: retry later. */}finally{checking=false}
 }
 window.addEventListener('pageshow',()=>check(true));
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)check(true)});
 window.addEventListener('online',()=>check(true));
 setInterval(()=>{if(!document.hidden)check()},30000);
 check(true);
})();
