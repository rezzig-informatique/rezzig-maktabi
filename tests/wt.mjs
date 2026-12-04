import puppeteer from 'puppeteer-core'; import fs from 'fs';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
const p=await b.newPage(); await p.setViewport({width:1280,height:760}); p.on('pageerror',e=>console.log('pageerr',String(e).slice(0,300))); p.on('console',m=>{if(m.type()==='error')console.log('c:',m.text().slice(0,200))});
await p.goto('file://'+process.cwd()+'/dist/maktabi.html'); await new Promise(r=>setTimeout(r,600));
const FX=JSON.parse(fs.readFileSync('fx/fx.json','utf8')); const w=ms=>new Promise(r=>setTimeout(r,ms));
await p.evaluate(async F=>{ await window.__word.load(Uint8Array.from(atob(F.docx),c=>c.charCodeAt(0)).buffer); const ed=document.getElementById('editor'); for(let i=0;i<30;i++) ed.insertAdjacentHTML('beforeend','<p>فقرة رقم '+i+' نص عربي طويل للتجربة مع English text للتحقق من الصفحات.</p>'); ed.insertAdjacentHTML('beforeend','<p>نص <span data-c="تعليق للتجربة" class="cmt">معلق عليه</span> و<ins>مضاف</ins> و<del>محذوف</del>.</p>'); const S=window.__word.state; S.header='رأس المستند'; S.footer='مكتبي'; S.pageNum=true; window.__word.setCols(1); window.__word.drawGuides(); },FX);
await w(800); await p.screenshot({path:'/downloads/m3-word.png'});
const data=await p.evaluate(async()=>{ const bl=await window.__word.save(); return Array.from(new Uint8Array(await bl.arrayBuffer())); }); fs.writeFileSync('/tmp/o2.docx',Buffer.from(data)); await b.close();
