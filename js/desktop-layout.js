/* Desktop pagination and viewport fitting; never touches save data. */
(()=>{
 const mq=matchMedia('(min-width: 800px) and (hover: hover) and (pointer: fine)');
 const app=document.getElementById('app'); let pending=false; const states=new WeakMap();
 function paginate(root){
  for(const table of root.querySelectorAll('table')){
   if(states.has(table)||table.closest('.compact-roster,.summary75'))continue;
   const rows=Array.from(table.rows).filter(r=>r.querySelector('td')); if(rows.length<=8)continue;
   let page=0;const bar=document.createElement('div');bar.className='desktop-pager';
   const prev=document.createElement('button'),next=document.createElement('button'),label=document.createElement('span');prev.textContent='‹ Previous';next.textContent='Next ›';prev.type=next.type='button';bar.append(prev,label,next);table.after(bar);
   function draw(){rows.forEach((r,i)=>r.classList.toggle('desktop-page-hidden',mq.matches&&Math.floor(i/8)!==page));label.textContent=`Page ${page+1} / ${Math.ceil(rows.length/8)}`;prev.disabled=page===0;next.disabled=page>=Math.ceil(rows.length/8)-1;bar.hidden=!mq.matches;}
   prev.onclick=()=>{page--;draw();schedule()};next.onclick=()=>{page++;draw();schedule()};states.set(table,draw);draw();
  }
  for(const t of root.querySelectorAll('table'))states.get(t)?.();
 }
 function fit(root,available){root.style.removeProperty('zoom');if(!mq.matches)return;const h=root.getBoundingClientRect().height;const w=root.scrollWidth;const width=root.clientWidth;if(h>available+2||w>width+2){root.style.zoom=String(Math.min(1,available/Math.max(1,h),width/Math.max(1,w)));}}
 function update(){pending=false;document.body.classList.toggle('desktop-layout',mq.matches);paginate(app);const d=document.querySelector('dialog[open]');if(d)paginate(d);if(!mq.matches){app.style.removeProperty('zoom');if(d)d.style.removeProperty('zoom');return;}if(!document.body.classList.contains('main-menu')&&!app.querySelector('#ix-field,#live-field,.team-heading,.franchise-schedule,.franchise-settings,.summary75,.profile75')){const header=document.querySelector('header'),footer=document.querySelector('footer');fit(app,Math.max(100,innerHeight-header.getBoundingClientRect().height-footer.getBoundingClientRect().height-4));}else app.style.removeProperty('zoom');if(d){const content=d.querySelector('#premium-content');if(content){content.style.removeProperty('zoom');const available=Math.max(80,innerHeight-content.getBoundingClientRect().top-55);fit(content,available);}}}
 function schedule(){if(!pending){pending=true;requestAnimationFrame(update)}}
 new MutationObserver(records=>{if(records.some(r=>r.type==='childList'&&Array.from(r.addedNodes).concat(Array.from(r.removedNodes)).some(n=>n.nodeType===1&&!n.closest?.('.desktop-pager'))))schedule()}).observe(app,{childList:true,subtree:true});
 addEventListener('resize',schedule);mq.addEventListener('change',schedule);document.addEventListener('click',schedule);document.addEventListener('change',schedule);document.addEventListener('toggle',schedule,true);schedule();
})();
