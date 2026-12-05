import puppeteer from 'puppeteer-core'; import fs from 'fs';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
const p=await b.newPage(); p.on('pageerror',e=>console.log('err',String(e)));
await p.goto('file://'+process.cwd()+'/test.html#word'); await new Promise(r=>setTimeout(r,1500));
await p.evaluate(()=>{ document.getElementById('editor').insertAdjacentHTML('beforeend','<ul><li>بند أول</li><li>second <b>bold</b></li></ul><p style="text-align:center"><i>نص مائل وسط</i> و <u>تحته خط</u></p><p dir="ltr">English paragraph left.</p>'); });
const data=await p.evaluate(async()=>{ const bl=await window.__saveDocx(); const ab=await bl.arrayBuffer(); return Array.from(new Uint8Array(ab)); });
fs.writeFileSync('/tmp/out.docx',Buffer.from(data)); await b.close(); console.log('saved',data.length);
