import puppeteer from 'puppeteer-core'; import fs from 'fs';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
const p=await b.newPage(); await p.goto('file://'+process.cwd()+'/maktabi.html'); await new Promise(r=>setTimeout(r,600));
const b64=fs.readFileSync('/tmp/o3.docx').toString('base64');
console.log(await p.evaluate(async B=>{ await window.__word.load(Uint8Array.from(atob(B),c=>c.charCodeAt(0)).buffer); return document.getElementById('editor').innerHTML.replace(/\s+/g,' ').slice(0,500); },b64)); await b.close();
