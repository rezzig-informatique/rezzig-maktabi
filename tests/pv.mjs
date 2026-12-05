import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
const p=await b.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,200)));
await p.goto('file://'+process.cwd()+'/maktabi.html'); await new Promise(r=>setTimeout(r,700));
await p.evaluate(()=>document.querySelector('.apptab[data-a=excel]').click());
const out=await p.evaluate(()=>{ const x=window.__xl; const d=[['city','amt'],['A','10'],['B','5'],['A','7'],['B','1']]; d.forEach((r,i)=>r.forEach((v,j)=>x.setIn(i,j,v))); return x.pivotBuild(0,1,'sum',-1); });
await p.evaluate(()=>{window.__xl.pivotDlg();}); await new Promise(r=>setTimeout(r,300)); const btns=await p.evaluate(()=>[...document.querySelectorAll('dialog button,.dlg button,.modal button, #dlg button')].map(b=>b.textContent)); console.log(btns); await p.click('#ok'); await new Promise(r=>setTimeout(r,500)); console.log(await p.evaluate(()=>[document.querySelector('#sheetbar').innerText, document.querySelector('#xgrid').innerText.slice(0,80)])); await p.screenshot({path:'/tmp/pivot.png'}); console.log(JSON.stringify(out),errs); await b.close();
