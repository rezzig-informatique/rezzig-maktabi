import puppeteer from 'puppeteer-core'; import fs from 'fs';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
const p=await b.newPage(); await p.setViewport({width:1280,height:760}); p.on('pageerror',e=>console.log('pageerr',String(e).slice(0,300))); p.on('console',m=>{if(m.type()==='error')console.log('c:',m.text().slice(0,200))});
await p.goto('file://'+process.cwd()+'/maktabi.html'); await new Promise(r=>setTimeout(r,600));
await p.evaluate(()=>document.querySelector('.apptab[data-a=pdf]').click());
const B=fs.readFileSync('/tmp/form.pdf').toString('base64'); await p.evaluate(async b=>{ await window.__pdf.setBytes(Uint8Array.from(atob(b),c=>c.charCodeAt(0))); },B); await new Promise(r=>setTimeout(r,1000));
await p.evaluate(()=>window.__pdf.fillForm({name:'Fateh Rezzig',city:'الاسم: فاتح Rezzig رقم 123',agree:true,size:'M'})); await new Promise(r=>setTimeout(r,1200));
await p.screenshot({path:'/downloads/m5-pdf-form.png'});
fs.writeFileSync('/tmp/form-filled.pdf',Buffer.from(await p.evaluate(()=>Array.from(window.__pdf.getBytes())))); await b.close();
