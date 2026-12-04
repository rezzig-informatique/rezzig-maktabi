import puppeteer from 'puppeteer-core'; import fs from 'fs';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
const p=await b.newPage(); await p.setViewport({width:1280,height:760}); p.on('pageerror',e=>console.log('pageerr',String(e).slice(0,300))); p.on('console',m=>{if(m.type()==='error')console.log('c:',m.text().slice(0,200))});
await p.goto('file://'+process.cwd()+'/dist/maktabi.html'); await new Promise(r=>setTimeout(r,600));
await p.evaluate(()=>document.querySelector('.apptab[data-a=ppt]').click());
const w=ms=>new Promise(r=>setTimeout(r,ms));
await p.evaluate(async()=>{ const P=window.__ppt; await P.newDeck(); P.setTransition('fade',true); const o=document.querySelectorAll('#ribbon-ppt .rsel'); });
// table via dialog automation
p.evaluate(()=>window.__ppt.addTable()); await w(400); await p.keyboard.press('Enter'); await w(800);
await p.evaluate(async()=>{ await window.__ppt.applyTheme('أزرق داكن'); }); await w(800);
await p.screenshot({path:'/downloads/m3-ppt.png'});
const data=await p.evaluate(async()=>{ const bl=await window.__ppt.save(); return Array.from(new Uint8Array(await bl.arrayBuffer())); }); fs.writeFileSync('/tmp/o3.pptx',Buffer.from(data)); await b.close();
