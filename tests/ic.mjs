import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
const p=await b.newPage(); p.on('pageerror',e=>console.log('PE',String(e).slice(0,200))); p.on('console',m=>console.log('C',m.text().slice(0,200)));
await p.goto('file://'+process.cwd()+'/maktabi.html'); await new Promise(r=>setTimeout(r,600)); const w=ms=>new Promise(r=>setTimeout(r,ms));
await p.evaluate(()=>{ const t=[...document.querySelectorAll('.app.on .rtab')].find(x=>x.textContent.includes('إدراج')); t.click(); }); await w(200);
await p.evaluate(()=>{ [...document.querySelectorAll('.app.on .rbtn')].find(x=>(x.title||x.textContent).includes('أيقونات')).click(); }); await w(300);
console.log(await p.evaluate(()=>document.querySelectorAll('.dlg div div div').length), await p.evaluate(()=>[...document.querySelectorAll('.dlg div div div')].slice(0,3).map(d=>d.textContent)));
p.on('console',()=>{}); await p.evaluate(()=>{ window.addEventListener('unhandledrejection',e=>console.log('UR',String(e.reason))); const c=[...document.querySelectorAll('.dlg [style*="cursor"]')].find(d=>d.textContent==='قلب'); c.click(); }); await w(800); console.log(await p.evaluate(()=>document.getElementById('toast').textContent));
console.log(await p.evaluate(()=>document.querySelectorAll('#editor img').length)); await b.close();
