import puppeteer from 'puppeteer-core'; import fs from 'fs';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
const p=await b.newPage(); await p.setViewport({width:1280,height:760}); p.on('pageerror',e=>console.log('pageerr',String(e).slice(0,300))); p.on('console',m=>{if(m.type()==='error')console.log('c:',m.text().slice(0,200))});
await p.goto('file://'+process.cwd()+'/maktabi.html'); await new Promise(r=>setTimeout(r,600));
await p.evaluate(()=>document.querySelector('.apptab[data-a=ppt]').click());
const w=ms=>new Promise(r=>setTimeout(r,ms));
await p.evaluate(async()=>{ await window.__ppt.newDeck(); }); await w(600);
// enter edit mode on title
await p.evaluate(()=>{ const tx=document.querySelector('#stage .tx'); tx.contentEditable='true'; tx.focus(); });
await p.keyboard.type('Hello brave world مرحبا'); await w(200);
// select "brave"
await p.evaluate(()=>{ const tx=document.querySelector('#stage .tx[contenteditable=true]'); const tn=[...tx.querySelectorAll('span')].map(s=>s.firstChild).find(n=>n&&n.textContent.includes('brave')); const i=tn.textContent.indexOf('brave'); const r=document.createRange(); r.setStart(tn,i); r.setEnd(tn,i+5); const s=getSelection(); s.removeAllRanges(); s.addRange(r); });
const btns=await p.$$('#ribbon-ppt .rbtn'); let done=false; for(const bt of btns){ const h=await bt.evaluate(e=>e.innerHTML); if(h.includes('<b>B</b>')){ await bt.click(); done=true; break; } } console.log('bold clicked',done); await w(500);
const xml=await p.evaluate(async()=>{ const bl=await window.__ppt.save(); const JS=null; return Array.from(new Uint8Array(await bl.arrayBuffer())); }); fs.writeFileSync('/tmp/o4.pptx',Buffer.from(xml));
await p.screenshot({path:'/downloads/m5-ppt-word.png'}); await b.close();
