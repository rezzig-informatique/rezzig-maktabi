import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
const p=await b.newPage(); await p.goto('file://'+process.cwd()+'/maktabi.html'); await new Promise(r=>setTimeout(r,600));
for(const a of ['word','excel','ppt','pdf']){ await p.evaluate(a=>document.querySelector('.apptab[data-a='+a+']').click(),a);
 const tabs=await p.evaluate(()=>[...document.querySelectorAll('.app.on .rtab')].map(x=>x.textContent));
 for(const t of tabs){ await p.evaluate(t=>[...document.querySelectorAll('.app.on .rtab')].find(x=>x.textContent===t).click(),t); await new Promise(r=>setTimeout(r,120));
  const items=await p.evaluate(()=>[...document.querySelectorAll('.app.on .rpanel:not([style*="none"]) .rbtn, .app.on .rpanel:not([style*="none"]) select, .app.on .rpanel:not([style*="none"]) input')].map(x=>(x.title||x.textContent||x.placeholder||x.tagName).trim().slice(0,22)));
  console.log(a,'|',t,'|',items.join(' · ')); } }
await b.close();
