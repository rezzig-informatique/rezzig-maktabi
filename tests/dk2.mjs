import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
const p=await b.newPage(); p.on('dialog',d=>{console.log('dialog',d.message());d.accept()});
await p.goto('file://'+process.cwd()+'/maktabi.html'); await new Promise(r=>setTimeout(r,700));
await p.click('#editor'); await p.keyboard.type(' نص تجريبي للحفظ التلقائي'); await new Promise(r=>setTimeout(r,2000));
console.log(await p.evaluate(()=>[(localStorage.getItem('mk_word_auto')||'').length, document.getElementById('editor').innerText.length]));
await p.reload(); await new Promise(r=>setTimeout(r,1500));
console.log(await p.evaluate(()=>[document.getElementById('editor').innerText, localStorage.getItem('mk_word_auto')])); await b.close();
