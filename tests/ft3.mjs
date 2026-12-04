import puppeteer from 'puppeteer-core'; import fs from 'fs';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
const p=await b.newPage(); await p.setViewport({width:1280,height:760}); p.on('pageerror',e=>console.log('pageerr',String(e).slice(0,300))); p.on('console',m=>{if(m.type()==='error')console.log('c:',m.text().slice(0,200))});
await p.goto('file://'+process.cwd()+'/dist/maktabi.html'); await new Promise(r=>setTimeout(r,600));
await p.evaluate(()=>document.querySelector('.apptab[data-a=pdf]').click());
const w=ms=>new Promise(r=>setTimeout(r,ms));
const bytes=Array.from(fs.readFileSync('fx/enc.pdf'));
// encrypted: password dialog via UI
p.evaluate(async B=>{ await window.__pdf.setBytes(new Uint8Array(B)); },bytes); await w(1500);
await p.screenshot({path:'/downloads/m3-pdf-pass.png'});
await p.type('#f0','secret'); await p.keyboard.press('Enter'); await w(1500);
await p.screenshot({path:'/downloads/m3-pdf-open.png'});
console.log('pages',await p.evaluate(()=>window.__pdf.pages()));
// redact on plain pdf
const FX=JSON.parse(fs.readFileSync('fx/fx.json','utf8'));
await p.evaluate(async F=>{ await window.__pdf.setBytes(Uint8Array.from(atob(F.pdf),c=>c.charCodeAt(0))); },FX); await w(1200);
await p.evaluate(async()=>{ await window.__pdf.redactApply([{x:100,y:150,w:400,h:60}]); }); await w(1000);
const data=await p.evaluate(()=>Array.from(window.__pdf.getBytes())); fs.writeFileSync('/tmp/red.pdf',Buffer.from(data)); await b.close();
