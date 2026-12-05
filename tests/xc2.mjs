import puppeteer from 'puppeteer-core'; import fs from 'fs';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
const p=await b.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,200)));
await p.goto('file://'+process.cwd()+'/maktabi.html'); const w=ms=>new Promise(r=>setTimeout(r,ms)); await w(700);
await p.evaluate(()=>document.querySelector('.apptab[data-a=excel]').click()); await w(300);
const b64=fs.readFileSync('/tmp/o.xlsx').toString('base64');
console.log(await p.evaluate(async b64=>{ const u=Uint8Array.from(atob(b64),c=>c.charCodeAt(0)); const f=new File([u],'o.xlsx'); await window.__xl.openX(f); document.querySelectorAll('#sheetbar button')[1].click(); await new Promise(r=>setTimeout(r,300)); return [...document.querySelectorAll('td.hascm')].map(t=>t.title); },b64),errs); await b.close();
