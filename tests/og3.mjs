import puppeteer from 'puppeteer-core'; import fs from 'fs';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
const p=await b.newPage(); await p.setViewport({width:1280,height:760}); const w=ms=>new Promise(r=>setTimeout(r,ms));
await p.goto('file://'+process.cwd()+'/maktabi.html'); await w(700);
await p.evaluate(async b=>{ await window.__openAny(new File([Uint8Array.from(atob(b),c=>c.charCodeAt(0))],'t.pdf')); },fs.readFileSync('fx/t.pdf').toString('base64')); await w(1200);
await p.screenshot({path:'/tmp/maktabi/docs/screenshots/extra-open-any-pdf.png'});
await p.evaluate(()=>window.__pdf.toWord()); await w(800); await p.screenshot({path:'/tmp/maktabi/docs/screenshots/extra-pdf-to-word.png'}); await b.close();
