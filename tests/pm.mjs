import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
const p=await b.newPage(); await p.setViewport({width:1280,height:800}); const errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,200)));
await p.goto('file://'+process.cwd()+'/maktabi.html'); const w=ms=>new Promise(r=>setTimeout(r,ms)); await w(700);
await p.evaluate(()=>document.querySelector('.apptab[data-a=ppt]').click()); await w(400);
await p.evaluate(async()=>{ const P=window.__ppt; await P.newDeck(); await P.newSlideX('Title and Content'); await P.fillSlide(0,['عنوان','نص']); });
await p.evaluate(()=>{window.__ppt.masterText()}); await w(300); await p.evaluate(()=>{ document.querySelector('#f0').value='مكتبي · REZZIG'; document.querySelector('#f1').value='br'; document.querySelector('#ok').click(); }); await w(1200);
const d=await p.evaluate(async()=>{ const bl=await window.__ppt.save(); return (bl.size||bl.byteLength); }); console.log(d,errs); await p.screenshot({path:'/tmp/ppt-mtext.png'}); await b.close();
