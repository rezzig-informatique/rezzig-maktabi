import puppeteer from 'puppeteer-core'; import fs from 'fs';
const D='/tmp/maktabi/docs/screenshots/';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
const p=await b.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,200))); p.on('dialog',d=>d.accept()); await p.setViewport({width:1280,height:760});
await p.goto('file://'+process.cwd()+'/maktabi.html'); await new Promise(r=>setTimeout(r,700)); const w=ms=>new Promise(r=>setTimeout(r,ms));
const app=a=>p.evaluate(a=>document.querySelector('.apptab[data-a='+a+']').click(),a);
const tab=async n=>{ await p.evaluate(n=>{ [...document.querySelectorAll('.app.on .rtab')].find(x=>x.textContent.includes(n)).click(); },n); await w(200); };
const btn=async t=>{ await p.evaluate(t=>{ [...document.querySelectorAll('.app.on .rbtn')].find(x=>(x.title||x.textContent).includes(t)).click(); },t); await w(400); };
const pick=async t=>{ await p.evaluate(t=>{ [...document.querySelectorAll('.dlg > div > div')].find(d=>d.textContent.startsWith(t)).click(); },t); await w(700); };
const shot=async(n,keep)=>{ if(!keep) await p.evaluate(()=>document.querySelectorAll('.dlgbg').forEach(x=>x.remove())); await w(200); await p.screenshot({path:D+n}); };
const FX=JSON.parse(fs.readFileSync('fx/fx.json','utf8'));
// WORD
await app('word'); await tab('إدراج'); await btn('قوالب'); await shot('word-1-templates.png',1); await p.evaluate(()=>document.querySelectorAll('.dlgbg').forEach(x=>x.remove())); await btn('قوالب'); await pick('تقرير'); await shot('word-2-arabic-report.png');
await p.evaluate(async F=>{ await window.__word.load(Uint8Array.from(atob(F.docx),c=>c.charCodeAt(0)).buffer); const S=window.__word.state; S.header='رأس المستند'; S.footer='مكتبي'; S.pageNum=true; window.__word.drawGuides(); },FX); await w(600); await shot('word-3-docx-header-footer.png');
// EXCEL
await app('excel'); await tab('إدراج'); await btn('قوالب'); await shot('excel-1-templates.png',1); await p.evaluate(()=>document.querySelectorAll('.dlgbg').forEach(x=>x.remove())); await btn('قوالب'); await pick('ميزانية'); await shot('excel-2-budget.png');
await p.evaluate(async F=>{ await window.__xl.load(Uint8Array.from(atob(F.xlsx),c=>c.charCodeAt(0)).buffer); },FX).catch(()=>{}); await w(700); await shot('excel-3-xlsx-file.png');
// PPT
await app('ppt'); await p.evaluate(async()=>{ await window.__ppt.newDeck(); }); await tab('إدراج'); await btn('قوالب'); await shot('powerpoint-1-templates.png',1); await p.evaluate(()=>document.querySelectorAll('.dlgbg').forEach(x=>x.remove())); await btn('قوالب'); await pick('عرض'); await shot('powerpoint-2-template-deck.png');
p.evaluate(()=>window.__ppt.addChart()); await w(500); await p.keyboard.press('Enter'); await w(900); await shot('powerpoint-3-native-chart.png');
// PDF
await app('pdf'); await p.evaluate(async b=>{ await window.__pdf.setBytes(Uint8Array.from(atob(b),c=>c.charCodeAt(0))); },fs.readFileSync('fx/t.pdf').toString('base64')); await w(1200); await shot('pdf-1-open.png'); await p.evaluate(async b=>{ await window.__pdf.setBytes(Uint8Array.from(atob(b),c=>c.charCodeAt(0))); },fs.readFileSync('/tmp/form.pdf').toString('base64')); await w(900);
await p.evaluate(()=>window.__pdf.fillForm({name:'Fateh Rezzig',city:'الاسم: فاتح Rezzig رقم 123',agree:true,size:'M'})); await w(1200); await shot('pdf-2-arabic-form.png');
console.log(errs); await b.close();
