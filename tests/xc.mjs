import puppeteer from 'puppeteer-core'; import fs from 'fs'; import JSZip from 'jszip';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files','--allow-insecure-localhost'],headless:'new'});
const p=await b.newPage(); await p.setViewport({width:1280,height:800}); const errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,200))); p.on('dialog',d=>d.accept());
await p.goto('file://'+process.cwd()+'/maktabi.html'); const w=ms=>new Promise(r=>setTimeout(r,ms)); await w(700);
await p.evaluate(()=>document.querySelector('.apptab[data-a=excel]').click()); await w(500);
await p.evaluate(()=>window.__xl.newSheetWith('Data',[['x',10],['y',20],['z',30]])); await w(300);
const clickBtn=async t=>{ await p.evaluate(t=>[...document.querySelectorAll('#ribbon-excel .rbtn')].find(x=>x.textContent.trim().endsWith(t))?.click(),t); await w(300); };
await p.evaluate(()=>[...document.querySelectorAll('#ribbon-excel *')].find(x=>x.children.length==0&&x.textContent.trim()==='إدراج')?.click()); await w(300);
// select B1:B3 via mouse on cells
const td=async(r,c)=>p.$(`td[data-r="${r}"][data-c="${c}"]`);
let a=await td(0,1), z=await td(2,1); const ba=await a.boundingBox(), bz=await z.boundingBox();
await p.mouse.move(ba.x+5,ba.y+5); await p.mouse.down(); await p.mouse.move(bz.x+5,bz.y+5); await p.mouse.up();
await clickBtn('تعريف اسم'); await p.evaluate(()=>{document.querySelector('#f0').value='Total_Range';}); console.log('ref',await p.evaluate(()=>document.querySelector('#f1').value)); await p.click('#ok'); await w(300);
// formula using name in D1
const d1=await td(0,3); await d1.click(); await p.keyboard.type('=SUM(Total_Range)'); await p.keyboard.press('Enter'); await w(300);
console.log('D1',await p.evaluate(()=>document.querySelector('td[data-r="0"][data-c="3"]').textContent));
// comment on A1
await (await td(0,0)).click(); await clickBtn('تعليق'); await p.evaluate(()=>{document.querySelector('#f0').value='ملاحظة اختبار';}); await p.click('#ok'); await w(300);
console.log('hascm',await p.evaluate(()=>document.querySelectorAll('td.hascm').length));
await p.screenshot({path:'/tmp/xl-cm.png'});
const b64=await p.evaluate(async()=>{ const bl=await window.__xl.writeXlsx(); const ab=await bl.arrayBuffer(); let s=''; new Uint8Array(ab).forEach(c=>s+=String.fromCharCode(c)); return btoa(s); }); fs.writeFileSync('/tmp/o.xlsx',Buffer.from(b64,'base64')); const zz=await JSZip.loadAsync(Buffer.from(b64,'base64')); console.log(Object.keys(zz.files).filter(f=>/comment|vml|rels/.test(f)).join(' ')); console.log((await zz.file('xl/workbook.xml').async('string')).match(/<definedNames>.*<\/definedNames>/)?.[0]); console.log((await zz.file('xl/worksheets/sheet2.xml').async('string')).slice(-120));
await b.close(); console.log(errs);
