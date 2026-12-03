import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const root = process.argv[2];
const rd = d => fs.readdirSync(path.join(root,d)).filter(f=>f.endsWith('.json')).map(f=>({id:f.replace(/.json$/,''),data:JSON.parse(fs.readFileSync(path.join(root,d,f),'utf8'))}));
const maps = rd('maps'), notes = rd('notes');
const noteIds = new Set(notes.map(n=>n.id)), mapIds = new Set(maps.map(m=>m.id));
const assets = fs.readdirSync(path.join(root,'assets'));
const sha = {}; for (const f of assets){ const id=f.split('.')[0]; sha[id]=crypto.createHash('sha256').update(fs.readFileSync(path.join(root,'assets',f))).digest('hex'); }
const blobRe=/\/_blob\/([0-9a-f]{32})/g;
const refs = {}; const hrefs = {video:[],other:[],blob:0};
const add=(id,w)=>{(refs[id]??=[]).push(w)};
const broken=[];
function walk(n,where){ if(!n||typeof n!=='object') return;
  if(n.href){ const m=/\/_blob\/([0-9a-f]{32})/.exec(n.href); if(m){add(m[1],where);hrefs.blob++} else if(/youtu/.test(n.href)) hrefs.video.push([where,n.href]); else hrefs.other.push([where,n.href]); }
  if(n.link && !noteIds.has(n.link) && !mapIds.has(n.link)) broken.push([where,n.link,n.label]);
  (n.children||[]).forEach(c=>walk(c,where)); }
for(const m of maps){ if(m.data.tree) walk(m.data.tree,'map:'+m.id); (m.data.trees||[]).forEach(t=>walk(t.tree,'map:'+m.id)); }
const noteKeys = new Set(); 
for(const n of notes){ (n.data.images||[]).forEach(i=>add(i.id,'note:'+n.id)); Object.keys(n.data).forEach(k=>noteKeys.add(k)); const s=JSON.stringify(n.data); for(const m of s.matchAll(blobRe)) add(m[1],'note:'+n.id);
  for(const [k,v] of Object.entries(n.data)) if(typeof v==='string' && v.startsWith('data:')) console.log('inline data URI',n.id,k); }
const unref = Object.keys(sha).filter(id=>!refs[id]);
const bySha={}; for(const [id,h] of Object.entries(sha)) (bySha[h]??=[]).push(id);
console.log('note keys:',[...noteKeys].join(','));
console.log('map keys:',[...new Set(maps.flatMap(m=>Object.keys(m.data)))].join(','));
console.log('assets',assets.length,'referenced',Object.keys(refs).length,'orphans',unref.length);
console.log('orphans:',unref.map(i=>i+' '+assets.find(f=>f.startsWith(i))).join('\n  '));
console.log('dupes:',Object.values(bySha).filter(a=>a.length>1).map(a=>a.join(' = ')));
console.log('refs to missing assets:',Object.keys(refs).filter(i=>!sha[i]));
console.log('video hrefs:',JSON.stringify(hrefs.video)); console.log('other hrefs:',JSON.stringify(hrefs.other)); console.log('blob hrefs in maps:',hrefs.blob);
console.log('broken links:',JSON.stringify(broken));
