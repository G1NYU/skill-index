"""Generate the standalone Pages document and browsable Markdown index."""
import json,base64
from pathlib import Path
from collections import Counter
from urllib.parse import urlparse
root=Path(__file__).parent
rows=json.loads((root/'catalog.json').read_text())
migration=json.loads((root/'migration.json').read_text())
assert migration['schema_version']==1
assert len({x['name'] for x in migration['entries']})==len(migration['entries'])
for x in migration['entries']:
 assert all(x[k].strip() for k in ('name','kind','status','source','restore'))
 u=urlparse(x['source'])
 assert u.scheme=='https' and u.hostname and not u.username
def mdcell(v):return str(v).replace('|','&#124;').replace('\n','<br>')
workflow=migration['workflow']
keys={(x['source'],x['group'],x['name']) for x in rows}
byname={x['name']:x for x in migration['entries']}
assert len({tuple(x['record']) for x in workflow['entries']})==len(workflow['entries'])
assert all(tuple(x['record']) in keys and x['name'] in byname and x['stage'] and x['task'] for x in workflow['entries'])
assert {x['name'] for x in migration['entries'] if x['status'] in {'Restored','Connected','In use'}} <= {x['name'] for x in workflow['entries']}
mlines=['# Restore your tool stack','',f"Snapshot: **{migration['snapshot_date']}**",'',migration['purpose'],'','[Download the structured migration manifest](migration.json) · [Browse the full catalog](INDEX.md)','','## Restore in this order','']
mlines += [f"{i}. {rule}" for i,rule in enumerate(migration['restore_order'],1)]
for status in dict.fromkeys(x['status'] for x in migration['entries']):
 mlines+=['','## '+status,'','Resource | Kind | Restore method | Notes','---|---|---|---']
 for x in migration['entries']:
  if x['status']!=status:continue
  name=f"[{x['name']}]({x['source']})"
  if x.get('revision'):name+=f" · `{x['revision'][:12]}`"
  mlines.append(' | '.join(map(mdcell,(name,x['kind'],x['restore'],x.get('notes','')))))
mlines+=['','## Ginyu’s Workflow','',workflow['description'],'','[Open the one-click collection](https://g1nyu.github.io/skill-index/#ginyus-workflow)','']
for stage in dict.fromkeys(x['stage'] for x in workflow['entries']):
 mlines+=['','### '+stage,'','Tool | Status | What to use it for','---|---|---']
 for x in workflow['entries']:
  if x['stage']!=stage:continue
  e=byname[x['name']]
  mlines.append(' | '.join(map(mdcell,(f"[{x['name']}]({e['source']})",e['status'],x['task']))))
(root/'MIGRATION.md').write_text('\n'.join(mlines)+'\n')

assert len({(x['source'],x['group'],x['name']) for x in rows})==len(rows)
repos={}
lines=['# Resource index','','Generated from [catalog.json](catalog.json). See [scope and verification](README.md).','']
for s in dict.fromkeys(x['source'] for x in rows):
 lines+=['## '+s,'','Name | Group | Details','---|---|---']
 for x in rows:
  if x['source']!=s:continue
  assert x['summary'].strip()
  for link in [x.get('url'),x.get('repo'),*x.get('links',{}).values()]:
   if not link:continue
   u=urlparse(link)
   assert u.scheme=='https' and u.hostname and not u.username
   if u.hostname=='github.com':
    repo='/'.join(u.path.split('/')[1:3])
    repos.setdefault(repo,[])
    if x['name'] not in repos[repo]:repos[repo].append(x['name'])
  title=x['name']
  if x.get('url'):title=f"[{title}]({x['url']})"
  summary=x['summary'].replace('|','&#124;').replace('\n',' ')
  if x.get('repo'):summary+=f" · [GitHub]({x['repo']})"
  if x.get('install'):summary+=' · '+' '.join('`'+v+'`' for v in x['install'].splitlines())
  lines.append(' | '.join((title,x['group'],summary)))
 lines.append('')
lines+=['## Repositories','']
for k,v in sorted(repos.items(),key=lambda i:i[0].lower()):
 lines.append(f'- [{k}](https://github.com/{k}) — '+', '.join(v))
(root/'INDEX.md').write_text('\n'.join(lines)+'\n')
page=(root/'template.html').read_text()
assets=root/'assets'
for name in ['manrope.woff2','inter.woff2']:
 mime='font/woff2'
 assert page.count('assets/'+name)==1
 page=page.replace('assets/'+name,'data:'+mime+';base64,'+base64.b64encode((assets/name).read_bytes()).decode())
fontdir=root/'fonts'
for name in ['hanken-grotesk-latin-wght-normal.woff2','ibm-plex-mono-latin-400-normal.woff2']:
 assert page.count('fonts/'+name)==1
 page=page.replace('fonts/'+name,'data:font/woff2;base64,'+base64.b64encode((fontdir/name).read_bytes()).decode())
assert page.count('/*SPECIMEN*/')==1
page=page.replace('/*SPECIMEN*/',(assets/'specimen.js').read_text())
licenses='\n'.join(f.read_text() for f in sorted(assets.glob('*LICENSE.txt'))+sorted(fontdir.glob('*LICENSE.txt')))
page=page.replace('</head>','<!--\n'+licenses.replace('--','- -')+'\n-->\n</head>')
page=page.replace('/*ICONS*/',(assets/'icons.json').read_text())
assert page.count('/*DATA*/')==1 and page.count('/*MIGRATION*/')==1
page=page.replace('/*MIGRATION*/',json.dumps(migration,ensure_ascii=False).replace('<',r'\u003c'))
(root/'docs/index.html').write_text(page.replace('/*DATA*/',json.dumps(rows,ensure_ascii=False).replace('<',r'\u003c')))
print(len(rows),len(repos),Counter(x['source'] for x in rows))
