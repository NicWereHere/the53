/* Interface-only controls; delegate franchise actions to existing handlers. */
(()=>{
 const immersive=document.getElementById('immersive464'),quick=document.getElementById('quick464');
 if(!immersive||!quick)return;
 function setImmersive(on){document.body.classList.toggle('immersive464',on);immersive.setAttribute('aria-pressed',String(on));immersive.textContent=on?'SHOW UI':'FOCUS';}
 immersive.addEventListener('click',()=>setImmersive(!document.body.classList.contains('immersive464')));
 quick.addEventListener('click',()=>{
  if(!document.querySelector('#app>.team-heading')||document.body.classList.contains('playing433')||document.querySelector('#quick-dialog464'))return;
  const d=document.createElement('dialog');d.id='quick-dialog464';d.setAttribute('aria-label','Franchise quick actions');
  const stage=!!s.offseason,post=!stage&&s.week>=s.schedule.length;
  d.innerHTML='<h2>QUICK ACTIONS</h2><div class="quick-grid464"></div><button type="button" data-close>BACK</button>';
  const actions=[[stage?'ADVANCE STAGE':post?'ADVANCE ROUND':'ADVANCE WEEK',()=>stage?advanceOffseason315():post?advancePost301():advance()],['DEPTH CHART',()=>{view('manage');centralDepth322()}],['INJURY REPORT',()=>{view('home');weeklyDetail323('injuries')}],['GAME DAY / PLAY',()=>view('gameday')]];
  for(const [label,action] of actions){const b=document.createElement('button');b.type='button';b.textContent=label;b.addEventListener('click',()=>{d.close();action()});d.querySelector('.quick-grid464').append(b);}
  d.querySelector('[data-close]').onclick=()=>d.close();d.addEventListener('close',()=>d.remove(),{once:true});document.body.append(d);d.showModal();
 });
 const original=view;view=function(...args){const result=original.apply(this,args);const c=document.querySelector('#app>.team-heading~#content');if(c)c.classList.add('franchise-transition464');else setImmersive(false);return result;};
 new MutationObserver(()=>{if(!document.querySelector('#app>.team-heading')||document.body.classList.contains('playing433'))setImmersive(false);}).observe(document.getElementById('app'),{childList:true});
})();
