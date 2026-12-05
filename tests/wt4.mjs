import puppeteer from 'puppeteer-core'; import fs from 'fs';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
const p=await b.newPage(); p.on('pageerror',e=>console.log('pageerr',String(e).slice(0,300)));
await p.goto('file://'+process.cwd()+'/maktabi.html'); await new Promise(r=>setTimeout(r,600));
const data=await p.evaluate(async()=>{ const ed=document.getElementById('editor'); ed.innerHTML='<h1>مقدمة</h1><p>نص أول</p><h2>فرع</h2><p>نص ثان</p>';
 const btn=[...document.querySelectorAll('button')].find(x=>x.textContent.includes('فهرس المحتويات')); btn.click(); await new Promise(r=>setTimeout(r,300));
 ed.insertAdjacentHTML('beforeend','<p>جملة بحاشية<sup data-fn="1">1</sup> وأخرى<sup data-fn="2">2</sup></p><hr data-fnhr="1"><p><b>الحواشي</b></p><p style="font-size:10pt"><sup>1</sup> الحاشية الأولى</p><p style="font-size:10pt"><sup>2</sup> الحاشية الثانية</p>');
 const bl=await window.__word.save(); return Array.from(new Uint8Array(await bl.arrayBuffer())); }); fs.writeFileSync('/tmp/o4.docx',Buffer.from(data)); await b.close();
