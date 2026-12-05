import puppeteer from 'puppeteer-core'; import fs from 'fs';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
const p=await b.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,200))); p.on('console',m=>{if(m.type()==='error')errs.push('c:'+m.text().slice(0,150))}); p.on('dialog',d=>d.accept());
await p.goto('file://'+process.cwd()+'/maktabi.html'); await new Promise(r=>setTimeout(r,600));
await p.evaluate(()=>document.querySelector('.apptab[data-a=excel]').click());
const F=["=TEXT(0.256,\"0%\")","=TEXT(5,\"0.0\")","=TEXT(1234,\"#,##0\")",'=1/0','=A2','=SUM(A1:A1)','=IF(1>2,"a","b")','=VLOOKUP(2,B1:C3,2,FALSE)','=TEXT(1234.5,"#,##0.00")','=ROUND(2.345,2)','=LEN("مرحبا")','=UPPER("abc")&"x"','=SUMIF(B1:B3,">1",C1:C3)','=COUNTIF(B1:B3,2)','=AVERAGE(B1:B3)','=MAX(B1:B3)-MIN(B1:B3)','=CONCATENATE("a",1)','=DATE(2026,12,4)','=NOW()>0','=IFERROR(1/0,"err")','=MID("abcdef",2,3)','=A15','=SQRT(-1)','=1+','=NOSUCH(1)'];
const r=await p.evaluate(async F=>{ const x=window.__xl; x.setIn(0,0,'=A1+1'); [[1,10],[2,20],[3,30]].forEach(([a,c],i)=>{ x.setIn(i,1,String(a)); x.setIn(i,2,String(c)); }); F.forEach((f,i)=>x.setIn(i+4,5,f)); await new Promise(r=>setTimeout(r,200)); return F.map((f,i)=>f+' => '+x.disp(i+4,5)).concat(['A1 circ => '+x.disp(0,0)]); },F);
console.log(r.join('\n')); console.log(errs); await b.close();
