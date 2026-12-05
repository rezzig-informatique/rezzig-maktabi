import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
const p=await b.newPage(); await p.setViewport({width:1280,height:760}); const errs=[]; p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file://'+process.cwd()+'/maktabi.html'); await new Promise(r=>setTimeout(r,600));
await p.evaluate(()=>{ document.getElementById('editor').innerHTML='<p><b style="color:red;font-size:30px">منسق</b></p><p id="t">نص عادي هنا</p>'; });
await p.evaluate(()=>{ const b=document.querySelector('#editor b'); const r=document.createRange(); r.setStart(b.firstChild,1); r.collapse(true); const s=getSelection(); s.removeAllRanges(); s.addRange(r); [...document.querySelectorAll('.app.on .rbtn')].find(x=>(x.title||'').includes('نسخ التنسيق')).click(); });
await p.evaluate(()=>{ const t=document.getElementById('t').firstChild; const r=document.createRange(); r.setStart(t,0); r.setEnd(t,3); const s=getSelection(); s.removeAllRanges(); s.addRange(r); document.getElementById('editor').dispatchEvent(new MouseEvent('mouseup',{bubbles:true})); });
console.log(await p.evaluate(()=>document.getElementById('t').innerHTML),errs); await b.close();
