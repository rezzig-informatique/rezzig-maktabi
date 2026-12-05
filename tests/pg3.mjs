import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
const p=await b.newPage(); await p.setViewport({width:1280,height:900}); const errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,200)));
await p.goto('file://'+process.cwd()+'/maktabi.html'); const w=ms=>new Promise(r=>setTimeout(r,ms)); await w(700);
await p.evaluate(()=>{const W=window.__word; let h='<h1>تقرير مكتبي</h1>'; for(let i=0;i<6;i++){h+='<h2>القسم '+i+'</h2><p>'+'نص عربي للتجربة مع English text. '.repeat(14)+'</p>';} W.setHtml(h); Object.assign(W.state,{wm:'مسودة',border:true,header:'رأس المستند',footer:'مكتبي',pageNum:true}); W.drawGuides();});
await w(400);
// shape insert via dialog
await p.evaluate(()=>[...document.querySelectorAll('.tab,.rtab,[role=tab],button,div')].find(x=>x.children.length==0&&x.textContent.trim()==='إدراج')?.click()); await w(300);
const btn=await p.evaluateHandle(()=>[...document.querySelectorAll('.rbtn')].find(x=>x.textContent.includes('أشكال')));
await btn.asElement().click(); await w(300);
await p.evaluate(()=>{document.querySelector('#f0').value='نجمة'; document.querySelector('#f3').value='مكتبي';});
await p.screenshot({path:'/tmp/shape-dlg.png'});
await p.click('#ok'); await w(600);
console.log(await p.evaluate(()=>document.querySelectorAll('#editor img').length),errs);
await p.evaluate(()=>{document.querySelector('.work').scrollTop=0}); await w(300);
await p.screenshot({path:'/tmp/pg-final.png'}); await b.close();
