"""Run actual browser-loaded offseason functions on synthetic completed seasons.
Usage: python tests/offseason3412.py (requires playwright and chromium).
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json
root=Path(__file__).resolve().parents[1]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 page=b.new_page(); page.goto('about:blank'); page.set_content('<main id=app></main><header></header><footer></footer><div id=intro></div><button id=header-logo></button><button id=fullscreen-button></button><span id=release-version></span>'); import re; [page.add_script_tag(path=str(root / x)) for x in re.findall(r'src="(js/[^?]+)\?', (root/'index.html').read_text())];
 for kind in ['ufl','original']:
  result=page.evaluate('''kind=>{let report={kind,years:[]}; try {view=()=>{};persistFranchise=()=>true;alert=()=>{};confirm=()=>true;s=createLeague(kind,0,true,false);for(let i=0;i<5;i++){let y=s.seasonYear||2026;let row={year:y};report.years.push(row);for(let t of s.teams){t.w=8;t.l=9;t.t=0;}s.seasonHistory??=[];s.seasonHistory.push({season:y,champion:0,runnerUp:1,score:[24,21]});s.offseason={stage:0,year:y};row.stage='retention';advanceRecap303();row.stage='free agency';startFA306(true);for(let j=0;j<3;j++)advanceFA306();row.stage='draft';startDraft308();let d=draft308();while(d.cursor<d.picks.length){let t=draftTeam308(d),p=chooseDraft308(d,t);if(!p||!pickDraft308(p.id,true,true))throw Error('Draft stalled at '+(d.cursor+1)+' '+t.name);}row.stage='roster';startPost311();for(let t of s.teams)postAuto311(t,true);row.invalid=s.teams.filter(t=>!postValid311(t)).map(t=>({team:t.name,size:t.roster.length,needs:postNeeds311(t),space:cap305(t,y+1)-ContractEngine.payroll(t,y+1)}));if(row.invalid.length)break;s.offseason.stage=5;row.stage='rollover';s=rollover313(structuredClone(s));row.stage='complete';}}catch(e){report.error=String(e);report.stack=e.stack;}return report;}''',kind)
  print(json.dumps(result),flush=True)
 b.close()
