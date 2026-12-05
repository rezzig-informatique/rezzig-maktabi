import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
const p=await b.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,150))); await p.setViewport({width:1280,height:760});
await p.goto('file://'+process.cwd()+'/maktabi.html'); await new Promise(r=>setTimeout(r,700));
await p.click('#aboutbtn'); await new Promise(r=>setTimeout(r,200)); await p.screenshot({path:'/tmp/about.png'});
console.log(await p.evaluate(()=>document.getElementById('aboutlic').textContent.length), errs); await b.close();
