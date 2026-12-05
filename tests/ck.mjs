import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
const p=await b.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,150))); await p.setViewport({width:1280,height:760});
await p.goto('file://'+process.cwd()+'/maktabi.html'); await new Promise(r=>setTimeout(r,700));
await p.keyboard.down('Control'); await p.keyboard.press('k'); await p.keyboard.up('Control'); await p.keyboard.type('Bold'.slice(0,0)+'عدد'); await new Promise(r=>setTimeout(r,200));
console.log(await p.evaluate(()=>[...document.querySelectorAll('#cmdklist div')].map(d=>d.textContent)));
await p.screenshot({path:'/tmp/cmdk.png'}); await p.keyboard.press('Enter'); await new Promise(r=>setTimeout(r,300));
console.log(await p.evaluate(()=>document.getElementById('toast').textContent), errs); await b.close();
