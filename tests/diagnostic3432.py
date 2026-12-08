"""Resumable stage-level offseason audit; accepts completed audit3425 checkpoints."""
import argparse,json,re,time
from pathlib import Path
from playwright.sync_api import sync_playwright
p=argparse.ArgumentParser();p.add_argument('--checkpoint',type=Path,required=True);p.add_argument('--batch',type=int,default=32);p.add_argument('--steps',type=int,default=1);a=p.parse_args();root=Path(__file__).resolve().parents[1]
started=time.monotonic();c=json.loads(a.checkpoint.read_text());assert not c.get('error')
with sync_playwright() as pw:
 print("launch",flush=True);b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);page=b.new_page();page.set_content('<main id=app></main><header></header><footer></footer><div id=intro></div><button id=header-logo></button><button id=fullscreen-button></button><span id=release-version></span>')
 print("browser ready",round(time.monotonic()-started,3),flush=True)
 for x in re.findall(r'src="(js/[^?]+)\?',(root/'index.html').read_text()):page.add_script_tag(path=str(root/x))
 print("scripts loaded",round(time.monotonic()-started,3),flush=True)
 page.on("console",lambda msg: print(msg.text,flush=True) if msg.text.startswith("DIAG ") else None)
 page.evaluate("c=>{window.auditState3431=c}",c)
 for _ in range(a.steps):
  print("evaluate start",flush=True)
  c=page.evaluate('''batch=>{let c=window.auditState3431;let rng=c.rng;Math.random=()=>{rng=(Math.imul(1664525,rng)+1013904223)>>>0;return rng/4294967296};view=()=>{};persistFranchise=()=>true;alert=()=>{};confirm=()=>true;s=c.state;let w=c.work; if(!w){w=c.work={year:s.seasonYear||2026,user:s.user,next:'retention',round:0};}let y=w.year; s.user=-1;for(let step=0;step<batch;step++){let stage=w.next;switch(w.next){case 'retention':for(let t of s.teams){t.w=8;t.l=9;t.t=0;}s.seasonHistory??=[];s.seasonHistory.push({season:y,champion:0,runnerUp:1,score:[24,21]});s.offseason={stage:0,year:y};advanceRecap303();w.next='fa-start';break;case 'fa-start':startFA306(true);w.next='fa';break;case 'fa':advanceFA306();if(++w.round===3)w.next='draft-start';break;case 'draft-start':startDraft308();w.next='draft';break;case 'draft':{let d=draft308();if(d.cursor<d.picks.length){let t=draftTeam308(d),a=performance.now(),p=chooseDraft308(d,t);console.log("DIAG selection ms "+(performance.now()-a));a=performance.now();let ok=p&&pickDraft308(p.id,true,true);console.log("DIAG execution ms "+(performance.now()-a));if(!ok)throw Error('Draft stalled at '+(d.cursor+1)+' '+t.name);}w.pick=d.cursor;if(d.cursor>=d.picks.length)w.next='post-start';break;}case 'post-start':startPost311();w.team=0;w.next='post';break;case 'post':postAuto311(s.teams[w.team++],true);if(w.team===s.teams.length)w.next='audit';break;case 'audit':{let invalid=s.teams.filter(t=>!postValid311(t)).map(t=>t.name);if(invalid.length)throw Error('Invalid rosters '+invalid.join(','));w.baseUtilization=s.teams.map(t=>ContractEngine.payroll(t,y+1)/Offseason3410.base(s,y+1));w.capSpace=s.teams.map(t=>cap305(t,y+1)-ContractEngine.payroll(t,y+1));w.next='rollover';break;}case 'rollover':s.user=w.user;s.offseason.stage=5;s=rollover313(structuredClone(s));c.years.push({year:y,stage:'complete',invalid:[],baseUtilization:w.baseUtilization,capSpace:w.capSpace});delete c.work;break;default:throw Error('Unknown stage');}if(w.next!==stage||stage==='rollover')break;}c.rng=rng;c.state=s;return JSON.stringify(c);}''',a.batch)
  c=json.loads(c)
  print("evaluate returned",round(time.monotonic()-started,3),flush=True)
  tmp=a.checkpoint.with_suffix('.tmp');tmp.write_text(json.dumps(c));tmp.replace(a.checkpoint);print(json.dumps(c.get('work',{'complete':len(c['years'])})),flush=True)
 b.close()
