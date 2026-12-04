import puppeteer from 'puppeteer-core'; import fs from 'fs';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
const p=await b.newPage(); await p.setViewport({width:1280,height:760}); p.on('pageerror',e=>console.log('pageerr',String(e).slice(0,300))); p.on('console',m=>{if(m.type()==='error'||m.type()==='warning')console.log('c:',m.text().slice(0,200))});
await p.goto('file://'+process.cwd()+'/dist/maktabi.html'); await new Promise(r=>setTimeout(r,600));
await p.evaluate(()=>document.querySelector('.apptab[data-a=ppt]').click()); await new Promise(r=>setTimeout(r,300));
await p.evaluate(async()=>{ const P=window.__ppt; await P.newDeck(); await P.addShape('ellipse'); await P.newSlide('Title Only'); await P.addText(); await P.newSlide('Title and Content'); });
await new Promise(r=>setTimeout(r,500));
await p.screenshot({path:'/downloads/m2-ppt.png'});
const data=await p.evaluate(async()=>{ const bl=await window.__ppt.save(); return Array.from(new Uint8Array(await bl.arrayBuffer())); }); fs.writeFileSync('/tmp/o.pptx',Buffer.from(data));
// also load fixture
const FX=JSON.parse(fs.readFileSync('fx/fx.json','utf8'));
await p.evaluate(async F=>{ const u=Uint8Array.from(atob(F.pptx),c=>c.charCodeAt(0)); await window.__ppt.load(u.buffer,'t'); },FX); await new Promise(r=>setTimeout(r,500));
await p.screenshot({path:'/downloads/m2-ppt2.png'}); await b.close();
