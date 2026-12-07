/* Presentation only: no gameplay or save mutations. */
(()=>{
 const root=document.getElementById('app');
 const palette=[[/play game|^▶?\s*play$|snap|kick off|free agency|sign|continue|handoff/i,'green'],[/trade|punt|specialist|awards|history/i,'purple'],[/field goal|kick power|contract|salary|draft|playoff|head coach|advance/i,'gold'],[/injur|pause|timeout|release|exit|turnover|news/i,'red'],[/camera|dynamic|wide|fixed|schedule|stats|watch|scramble/i,'teal'],[/training|upgrade/i,'orange']];
 function tone(t){return palette.find(([r])=>r.test(t))?.[1]||'blue'}
 function paint(scope=root){
  scope.querySelectorAll('.central-card322:not(.hub327 .central-card322),.hq89 button,.gd78 button,.ix-arena button,.ix-arena select,.ix-kick-meter330 button,.central-work322 button:not(.central-card322)').forEach(b=>{let t=b.getAttribute('aria-label')||b.querySelector('strong')?.textContent||b.textContent;let k=tone(t);if(b.id==='ix-fair330')k='purple';if(b.id==='ix-expand')k='blue';if(b.id==='ix-camera')k='teal';if(b.matches('.ix-card'))k=/run|rush/i.test(b.textContent)?'green':'blue';if(b.matches('[data-pause=resume]'))k='green';if(b.matches('[data-pause=leave],[data-pause=confirm]'))k='red';if(b.dataset.uiTone!==k)b.dataset.uiTone=k;});
  scope.querySelectorAll('.central-grid322>.panel').forEach(p=>{let role=p.querySelector(':scope > small')?.textContent||'';let k=/^Head Coach$/i.test(role)?'gold':/Offensive Coordinator/i.test(role)?'blue':/Defensive Coordinator/i.test(role)?'red':/Special Teams/i.test(role)?'purple':null;if(k)p.dataset.uiTone=k;});
 }
 function shortcuts(){const a=root.querySelector('.ix-arena');if(!a)return;const pad=document.body.classList.contains('pad332'),labels=window.the53Controller?.labels||['×','○','□','△','R1'];const xbox=labels[0]==='A';const hints={'ix-kickoff331':pad?labels[0]:'','ix-fair330':pad?labels[3]:'F','ix-pause':pad?(xbox?'Menu':'Options'):'Esc','ix-scramble':pad?(xbox?'LT':'L2'):'','ix-continue':pad?labels[0]:'','ix-snap-prompt':pad?labels[0]:''};for(const [id,h] of Object.entries(hints)){const e=a.querySelector('#'+id);if(e&&e.dataset.shortcut!==h)e.dataset.shortcut=h;}}
 const inputObserver=new MutationObserver(shortcuts);inputObserver.observe(document.body,{attributes:true,attributeFilter:['class']});
 const pending=new Set();let queued=false;const observer=new MutationObserver(records=>{for(const r of records){if(r.target.closest?.('.player-picker339,svg,.ix-field,#ix-field'))continue;for(const n of r.addedNodes)if(n.nodeType===1&&!n.closest('.player-picker339,svg,#ix-field'))pending.add(n.parentElement||n)}if(!queued&&pending.size){queued=true;requestAnimationFrame(()=>{queued=false;const nodes=[...pending];pending.clear();for(const n of nodes)if(n.isConnected&&!nodes.some(p=>p!==n&&p.contains(n)))paint(n);shortcuts()})}});observer.observe(root,{childList:true,subtree:true});paint();shortcuts();
 const portrait=matchMedia('(orientation:portrait) and (max-width:850px)');let start=null,last=0;
 function nav(){return root.querySelector('.central-nav322')}
 function hide(on){let n=nav();if(!n)return;n.classList.toggle('nav-hidden338',on);if(on)n.setAttribute('inert','');else n.removeAttribute('inert')}
 root.addEventListener('touchstart',e=>{if(!portrait.matches||!e.target.closest('#content')||e.target.closest('.hub-rail327, input, select, textarea')){start=null;return}start={x:e.touches[0].clientX,y:e.touches[0].clientY};},{passive:true});
 root.addEventListener('touchcancel',()=>{start=null;},{passive:true});
 root.addEventListener('touchend',e=>{if(!start)return;let p=e.changedTouches[0],dy=p.clientY-start.y,dx=p.clientX-start.x;start=null;if(Math.abs(dy)>48&&Math.abs(dy)>Math.abs(dx)*1.4)hide(dy<0);},{passive:true});
 root.addEventListener('scroll',e=>{if(!portrait.matches||e.target.id!=='content')return;let y=e.target.scrollTop;if(y<=0){hide(false);last=0;}else if(Math.abs(y-last)>24){hide(y>last);last=y;}},{capture:true,passive:true});
 root.addEventListener('click',e=>{if(e.target.closest('.central-nav322 button')){hide(false);last=0;}});portrait.addEventListener('change',()=>{hide(false);last=0;});
})();
