import puppeteer from 'puppeteer-core'; import fs from 'fs';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
const p=await b.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,200))); p.on('dialog',d=>d.accept()); await p.setViewport({width:1280,height:760});
await p.goto('file://'+process.cwd()+'/maktabi.html'); await new Promise(r=>setTimeout(r,700)); const w=ms=>new Promise(r=>setTimeout(r,ms));
const clickLabel=async(txt)=>{ await p.evaluate(t=>{ const b=[...document.querySelectorAll('.app.on .rbtn')].find(x=>(x.title||x.textContent).includes(t)); b.click(); },txt); await w(300); };
const tab=async(n)=>{ await p.evaluate(n=>{ const t=[...document.querySelectorAll('.app.on .rtab')].find(x=>x.textContent.includes(n)); t.click(); },n); await w(200); };
// Word
await tab('إدراج'); await clickLabel('قوالب'); await p.screenshot({path:'/tmp/lib-word.png'});
await p.evaluate(()=>{ [...document.querySelectorAll('.dlg > div > div')].find(d=>d.textContent.startsWith('فاتورة')).click(); }); await w(400);
console.log('word',await p.evaluate(()=>document.getElementById('editor').innerText.slice(0,40)));
await clickLabel('رموز'); await p.evaluate(()=>[...document.querySelectorAll('.dlg button')].find(b=>b.textContent==='€').click()); await w(200);
await p.evaluate(()=>document.querySelectorAll('.dlgbg').forEach(x=>x.remove())); await clickLabel('أيقونات'); await p.evaluate(()=>[...document.querySelectorAll('.dlg [style*="cursor"]')].find(d=>d.textContent==='قلب').click()); await w(600);
console.log('icon img',await p.evaluate(()=>document.querySelectorAll('#editor img').length));
// Excel
await p.evaluate(()=>document.querySelector('.apptab[data-a=excel]').click()); await w(200); await tab('إدراج'); await clickLabel('قوالب');
await p.evaluate(()=>{ [...document.querySelectorAll('.dlg > div > div')].find(d=>d.textContent.startsWith('ميزانية')).click(); }); await w(400);
console.log('xl',await p.evaluate(()=>window.__xl.disp?window.__xl.disp(6,1):'?'));
await p.screenshot({path:'/tmp/lib-xl.png'});
// PPT
await p.evaluate(()=>document.querySelector('.apptab[data-a=ppt]').click()); await w(200); await tab('إدراج'); await clickLabel('قوالب');
await p.evaluate(()=>{ [...document.querySelectorAll('.dlg > div > div')].find(d=>d.textContent.startsWith('عرض أعمال')).click(); }); await w(1500);
console.log('ppt slides',await p.evaluate(()=>window.__ppt.count()));
await p.screenshot({path:'/tmp/lib-ppt.png'});
await clickLabel('أيقونات'); await p.evaluate(()=>[...document.querySelectorAll('.dlg [style*="cursor"]')].find(d=>d.textContent==='نجمة').click()); await w(800);
console.log('count before save',await p.evaluate(()=>window.__ppt.count()));
const blob=await p.evaluate(async()=>{ const bl=await window.__ppt.save(); const u=new Uint8Array(await bl.arrayBuffer()); return Array.from(u); }); fs.writeFileSync('/tmp/lib.pptx',Buffer.from(blob));
console.log(errs); await b.close();
