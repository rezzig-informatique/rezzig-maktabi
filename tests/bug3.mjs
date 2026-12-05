import puppeteer from 'puppeteer-core'; import fs from 'fs';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
const p=await b.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file://'+process.cwd()+'/maktabi.html'); await new Promise(r=>setTimeout(r,600));
const data=await p.evaluate(async()=>{ const ed=document.getElementById('editor'); ed.innerHTML='<table><tr><td><ul><li>عنصر في خلية</li><li>ثان</li></ul></td><td>نص<br>سطر ثان</td></tr></table><p></p>'; const bl=await window.__word.save(); return Array.from(new Uint8Array(await bl.arrayBuffer())); }); fs.writeFileSync('/tmp/o6.docx',Buffer.from(data));
const e2=await p.evaluate(async()=>{ document.getElementById('editor').innerHTML=''; const bl=await window.__word.save(); return bl.size; }); console.log('empty size',e2,errs); await b.close();
