(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'), layer=document.createElement('div'), v=document.createElement('video');
 layer.id='crimson-background333';layer.setAttribute('aria-hidden','true');v.muted=true;v.defaultMuted=true;v.loop=true;v.playsInline=true;v.preload='none';layer.append(v);document.body.prepend(layer);
 let startupReady=false;setTimeout(()=>{startupReady=true;sync()},2500);let generation=0, pending=false, frame=null, timer=null, suspended=false, ready=false;
 function allowed(){return startupReady&&!window.the53OfflineMode&&navigator.onLine&&!(navigator.standalone===true||matchMedia("(display-mode: standalone)").matches)&&!suspended&&!document.hidden&&!reduced.matches&&!document.body.classList.contains('perf435-performance')&&!document.body.classList.contains('quality-low')&&!document.body.classList.contains('no-menu-motion')&&!document.body.classList.contains('intro-active')&&!document.querySelector('#app .ix-arena,#app .live-panel')}
 function hide(){generation++;ready=false;layer.classList.remove('playing');if(frame!==null&&v.cancelVideoFrameCallback)v.cancelVideoFrameCallback(frame);frame=null;clearTimeout(timer);timer=null;}
 function reveal(){if(ready||frame!==null||timer!==null||!allowed()||v.paused||v.readyState<2)return;const token=generation;
 const finish=()=>{frame=null;timer=null;if(token!==generation||!allowed()||v.paused||v.readyState<2)return;ready=true;layer.classList.add('playing')};
 if(v.requestVideoFrameCallback){frame=v.requestVideoFrameCallback(()=>{frame=null;if(token!==generation)return;frame=v.requestVideoFrameCallback(finish)})}else{timer=setTimeout(finish,220)}
 }
 function sync(){const active=!document.body.classList.contains('intro-active')&&!document.querySelector('#app .ix-arena,#app .live-panel');if(document.body.classList.contains('crimson-bg333')!==active)document.body.classList.toggle('crimson-bg333',active);if(!allowed()){hide();v.pause();return}if(!v.getAttribute('src'))v.src='assets/menu-loop.mp4?v=362';if(!v.paused){reveal();return}if(pending)return;pending=true;v.play().then(()=>{if(!allowed()){hide();v.pause()}else reveal()}).catch(hide).finally(()=>{pending=false})}
 for(const event of ['pause','waiting','seeking','error','emptied'])v.addEventListener(event,hide);
 for(const event of ['playing','canplay','seeked','timeupdate'])v.addEventListener(event,reveal);
 document.addEventListener('visibilitychange',()=>{hide();sync()});window.addEventListener('pagehide',()=>{suspended=true;hide();v.pause()});window.addEventListener('pageshow',()=>{suspended=false;hide();sync()});
 new MutationObserver(sync).observe(document.querySelector('#app'),{childList:true});new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});reduced.addEventListener('change',sync);document.addEventListener('pointerdown',sync);sync();
})();
