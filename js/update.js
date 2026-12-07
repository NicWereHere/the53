(()=>{
 const BUILD=RELEASE.build; let checking=false,pending=null,installing=false,seen=0;
 const active=()=>!!document.querySelector('#ix-field,#live-field');
 const blocker=()=>{
 if(active()||!document.querySelector('#app .game-menu'))return 'Return to the main menu.';
 if(storageBlocked())return 'Waiting for safe local storage. If a save failed, export a backup first.';
 if((typeof busy!=='undefined'&&busy)||(typeof dirty!=='undefined'&&dirty)||(typeof cloudConnecting!=='undefined'&&cloudConnecting>0))return 'Waiting for cloud synchronization.';
 if(document.querySelector('dialog[open]')||location.hash||document.querySelector('input:focus,textarea:focus,select:focus'))return 'Close open menus or forms first.';
 return '';
 };
 const safe=()=>!blocker();
 function install(){if(!pending||installing||!safe())return;const u=new URL(location.href);try{if(u.searchParams.get('build')===String(pending.build)&&sessionStorage.getItem('the53-update-attempt')===String(pending.build))return}catch(e){}installing=true;const overlay=document.createElement('div');overlay.className='auto-update-screen';overlay.innerHTML='<strong>INSTALLING UPDATE</strong><span></span><i></i>';overlay.querySelector('span').textContent='Version '+pending.version+(pending.name?' — '+pending.name:'');document.body.append(overlay);u.searchParams.set('build',pending.build);u.searchParams.set('_refresh',Date.now());u.searchParams.set('skipIntro','1');setTimeout(()=>{if(safe()){try{sessionStorage.setItem('the53-update-attempt',String(pending.build))}catch(e){}location.replace(u.href);}else{overlay.remove();installing=false}},350)}
 function render(){if(!pending||installing)return;if(safe()){install();if(installing)return}let el=document.querySelector('#release-notice');if(!el){if(seen===pending.build)return;seen=pending.build;el=document.createElement('aside');el.id='release-notice';el.className='release-notice';el.setAttribute('role','status');el.innerHTML='<strong>UPDATE AVAILABLE</strong><p></p><button data-install>Install Now</button> <button data-dismiss>Dismiss</button>';el.querySelector('[data-dismiss]').onclick=()=>el.remove();el.querySelector('[data-install]').onclick=()=>{try{sessionStorage.removeItem('the53-update-attempt')}catch(e){}install()};document.body.append(el)}el.querySelector('p').textContent='Version '+pending.version+(pending.name?' — '+pending.name:'')+' is ready. '+(pending.description?pending.description+' ':'')+(blocker()||'Ready to install.');el.querySelector('[data-install]').disabled=!safe()}
 window.showPendingUpdate=()=>{seen=0;if(pending)render();else check()};
 async function check(){if(checking||!navigator.onLine)return;checking=true;try{const u=new URL('version.json',document.baseURI);u.searchParams.set('_',Date.now());const r=await fetch(u,{cache:'no-store'});if(!r.ok)return;const v=await r.json();if(Number.isSafeInteger(v.build)&&v.build>BUILD){pending=v;render()}}catch(e){}finally{checking=false}}
 setInterval(()=>{if(!document.hidden)check()},10000);setInterval(()=>{if(pending&&!document.hidden)render()},500);window.addEventListener('pageshow',check);window.addEventListener('online',check);document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});check();
})();
