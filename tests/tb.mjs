import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
const p=await b.newPage(); await p.setViewport({width:1280,height:800}); const errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,200)));
await p.goto('file://'+process.cwd()+'/maktabi.html'); const w=ms=>new Promise(r=>setTimeout(r,ms)); await w(700);
await p.evaluate(()=>[...document.querySelectorAll('#ribbon-word *')].find(x=>x.children.length==0&&x.textContent.trim()==='إدراج')?.click()); await w(300);
await p.evaluate(()=>[...document.querySelectorAll('#ribbon-word .rbtn')].find(x=>x.textContent.trim().endsWith('مربع نص'))?.click()); await w(300);
await p.click('#ok'); await w(500);
const n=await p.evaluate(async()=>{ const bl=await window.__word.save(); return (bl.byteLength||bl.size)+' tables:'+document.querySelectorAll('#editor table').length; }); console.log(n,errs);
await p.screenshot({path:'/tmp/tb.png'}); await b.close();
