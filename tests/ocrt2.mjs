import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
const p=await b.newPage(); await p.setViewport({width:1280,height:800}); p.on('pageerror',e=>console.log('pageerr',String(e).slice(0,300))); p.on('console',m=>{ if(m.type()==='error') console.log('c:',m.text().slice(0,300)); });
await p.goto('file://'+process.cwd()+'/maktabi.html'); await new Promise(r=>setTimeout(r,800));
await p.evaluate(()=>document.querySelector('.apptab[data-a=pdf]').click());
const B64=(await import('fs')).readFileSync('/tmp/scan.pdf').toString('base64'); await p.evaluate(async b=>{ await window.__pdf.setBytes(Uint8Array.from(atob(b),c=>c.charCodeAt(0))); },B64); await new Promise(r=>setTimeout(r,1500));
p.evaluate(()=>window.__pdf.ocrDlg()); await new Promise(r=>setTimeout(r,500));
await p.keyboard.press('Enter');
for(let i=0;i<70;i++){ await new Promise(r=>setTimeout(r,1000)); if(await p.$('#ocrt')) break; }
console.log(await p.evaluate(()=>window.__lastOcr||'none'));
await p.screenshot({path:'/downloads/m5-ocr-layer.png'}); const bb=await p.evaluate(()=>Array.from(window.__pdf.getBytes())); (await import('fs')).writeFileSync('/tmp/ocr-layer.pdf',Buffer.from(bb)); await b.close();
