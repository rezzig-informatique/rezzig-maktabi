import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
const p=await b.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,200)));
await p.goto('file://'+process.cwd()+'/maktabi.html'); await new Promise(r=>setTimeout(r,700)); const w=ms=>new Promise(r=>setTimeout(r,ms));
await p.evaluate(()=>document.querySelector('.apptab[data-a=excel]').click());
await p.evaluate(()=>{ const x=window.__xl; [['city','amt'],['A','10'],['B','5'],['A','7']].forEach((r,i)=>r.forEach((v,j)=>x.setIn(i,j,v))); x.pivotDlg(); }); await w(300); await p.click('#ok'); await w(400);
console.log('pivot1',await p.evaluate(()=>[window.__xl.disp(1,1),window.__xl.disp(2,1)]));
// edit source then go back to pivot tab
await p.evaluate(()=>{ [...document.querySelectorAll('#sheetbar button')][0].click(); }); await w(200);
await p.evaluate(()=>window.__xl.setIn(1,1,'100')); await w(100);
await p.evaluate(()=>{ [...document.querySelectorAll('#sheetbar button')][1].click(); }); await w(500);
console.log('pivot2',await p.evaluate(()=>[window.__xl.disp(1,0),window.__xl.disp(1,1),window.__xl.disp(2,1)]),errs); await b.close();
