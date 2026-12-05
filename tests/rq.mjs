import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
const p=await b.newPage(); await p.setViewport({width:1280,height:800}); const errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,200)));
await p.goto('file://'+process.cwd()+'/maktabi.html'); const w=ms=>new Promise(r=>setTimeout(r,ms)); await w(700);
await p.evaluate(()=>{ const W=window.__word; W.setHtml('<h1>معادلات</h1><p>قانون فيثاغورس: '+W.eqHtml('x^2+y^2=z^2')+' والكسر '+W.eqHtml('(a+b)/c')+' والجذر '+W.eqHtml('sqrt(x^2+1)')+' و '+W.eqHtml('alpha_1+pi')+'</p><p>نص عادي للاختبار.</p>'); W.toggleRuler(); }); await w(500);
const box=await p.$('.rm[data-s=l]').then(e=>e.boundingBox()); await p.mouse.move(box.x+5,box.y+5); await p.mouse.down(); await p.mouse.move(box.x+65,box.y+5,{steps:5}); await p.mouse.up(); await w(400);
console.log(await p.evaluate(()=>document.getElementById('editor').style.padding),errs); await p.screenshot({path:'/tmp/word-ruler-eq.png'}); await b.close();
