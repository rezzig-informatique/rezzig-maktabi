import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
const p=await b.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,150))); p.on('dialog',d=>d.accept()); await p.setViewport({width:1280,height:760});
await p.goto('file://'+process.cwd()+'/maktabi.html'); await new Promise(r=>setTimeout(r,700));
await p.click('#darkbtn'); await p.click('#editor'); await p.keyboard.type(' نص تجريبي للحفظ التلقائي طويل بما يكفي لاختبار الاستعادة'); await new Promise(r=>setTimeout(r,1900));
await p.tap?.call; await p.evaluate(()=>document.querySelector('.apptab[data-a=excel]').click()); await new Promise(r=>setTimeout(r,300)); await p.screenshot({path:'/tmp/dark.png'});
await p.reload(); await new Promise(r=>setTimeout(r,1500));
console.log(await p.evaluate(()=>({dark:document.body.classList.contains('dark'),txt:document.getElementById('editor').innerText.includes('الحفظ التلقائي')})),errs); await b.close();
