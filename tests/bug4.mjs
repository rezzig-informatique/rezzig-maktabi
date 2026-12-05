import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
const p=await b.newPage(); const errs=[]; p.on('pageerror',e=>errs.push('PE '+String(e).slice(0,150))); p.on('unhandledrejection',()=>{}); p.on('dialog',d=>{errs.push('dlg '+d.message().slice(0,80)); d.accept();});
await p.goto('file://'+process.cwd()+'/maktabi.html'); await new Promise(r=>setTimeout(r,600));
for(const [a,fn] of [['pdf','window.__pdf.setBytes(new Uint8Array([1,2,3,4]))'],['word','window.__word.load(new Uint8Array([1,2,3]).buffer)'],['ppt','window.__ppt.load&&window.__ppt.load(new Uint8Array([1,2,3]).buffer)'],['excel','window.__xl.load&&window.__xl.load(new Uint8Array([1,2,3]).buffer)']]){
 await p.evaluate(a=>document.querySelector('.apptab[data-a='+a+']').click(),a);
 const r=await p.evaluate(async f=>{ try{ await eval(f); return 'ok'; }catch(e){ return 'threw '+String(e).slice(0,80); } },fn); const t=await p.evaluate(()=>document.querySelector('.toast,#toast')?.textContent||''); console.log(a,r,'| toast:',t); }
console.log(errs); await b.close();
