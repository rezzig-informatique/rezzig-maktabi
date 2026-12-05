import puppeteer from 'puppeteer-core'; import fs from 'fs';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
const p=await b.newPage(); p.on('pageerror',e=>console.log('pageerr',String(e).slice(0,300)));
await p.goto('file://'+process.cwd()+'/maktabi.html'); await new Promise(r=>setTimeout(r,600));
await p.evaluate(async()=>{ const ed=document.getElementById('editor'); ed.innerHTML='<h1>عنوان رئيسي</h1><p>فقرة <b>غامق</b> <i>مائل</i> <u>سطر</u> <a href="https://x.org">رابط</a></p><h2>فرعي</h2><ul><li>أ</li><li>ب<ul><li>ب1</li></ul></li></ul><ol><li>واحد</li><li>اثنان</li></ol><table border=1><tr><td>1</td><td>2</td></tr><tr><td colspan=2>3</td></tr></table><p style="text-align:center;color:#ff0000;font-size:20px">وسط أحمر</p><div style="page-break-after:always"></div><p>صفحة جديدة<sup>1</sup></p><blockquote>اقتباس</blockquote>'; });
const data=await p.evaluate(async()=>{ const bl=await window.__word.save(); return Array.from(new Uint8Array(await bl.arrayBuffer())); }); fs.writeFileSync('/tmp/o3.docx',Buffer.from(data)); await b.close();
