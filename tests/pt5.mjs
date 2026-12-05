import puppeteer from 'puppeteer-core'; import fs from 'fs';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
const p=await b.newPage(); await p.setViewport({width:1280,height:760}); p.on('pageerror',e=>console.log('pageerr',String(e).slice(0,300))); p.on('console',m=>{if(m.type()==='error')console.log('c:',m.text().slice(0,200))});
await p.goto('file://'+process.cwd()+'/maktabi.html'); await new Promise(r=>setTimeout(r,600));
await p.evaluate(()=>document.querySelector('.apptab[data-a=ppt]').click());
const w=ms=>new Promise(r=>setTimeout(r,ms));
await p.evaluate(async()=>{ await window.__ppt.newDeck(); });
for(const t of ['bar','pie']){ p.evaluate(()=>window.__ppt.addChart()); await w(500); if(t==='pie') await p.evaluate(()=>{ const s=document.querySelector('.dlg select'); s.value='pie'; s.dispatchEvent(new Event('change')); }); await p.keyboard.press('Enter'); await w(800); }
await p.screenshot({path:'/downloads/maktabi-v0.19-native-chart.png'});
const data=await p.evaluate(async()=>{ const bl=await window.__ppt.save(); return Array.from(new Uint8Array(await bl.arrayBuffer())); }); fs.writeFileSync('/tmp/o5.pptx',Buffer.from(data)); await b.close();
