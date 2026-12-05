import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
const p=await b.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file://'+process.cwd()+'/maktabi.html'); await new Promise(r=>setTimeout(r,600));
await p.evaluate(()=>document.querySelector('.apptab[data-a=excel]').click());
const F=['=TEXT(5,"0.0")','=TEXT(1234.567,"#,##0.0")','=TEXT(0.256,"0.0%")','=TEXT(7,"000")','=TEXT(DATE(2026,12,4),"dd/mm/yyyy")','=TEXT(DATE(2026,12,4),"yyyy-mm-dd")','=TEXT(3.14159,"0.##")','=TEXT(-1234.5,"#,##0.00")','=TEXT(0.5,"0%")','=TEXT(12,"General")'];
console.log(await p.evaluate(async F=>{ const x=window.__xl; F.forEach((f,i)=>x.setIn(i,0,f)); await new Promise(r=>setTimeout(r,200)); return F.map((f,i)=>f+' => '+x.disp(i,0)); },F)); console.log(errs); await b.close();
