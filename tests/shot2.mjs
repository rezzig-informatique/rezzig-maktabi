import puppeteer from 'puppeteer-core';
const [,, app, out, ...js]=process.argv;
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
const p=await b.newPage(); await p.setViewport({width:1280,height:760});
p.on('console',m=>{ if(m.type()==='error') console.log('console:',m.text().slice(0,300)); }); p.on('pageerror',e=>console.log('pageerr',String(e).slice(0,400)));
await p.goto('file://'+process.cwd()+'/maktabi.html'); const FX=JSON.parse((await import('fs')).readFileSync('fx/fx.json','utf8')); await p.evaluate(F=>{window.FX=F; window.u8=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));},FX); await new Promise(r=>setTimeout(r,800));
await p.evaluate(a=>document.querySelector('.apptab[data-a='+a+']').click(),app);
for(const s of js){ await p.evaluate(s); await new Promise(r=>setTimeout(r,700)); }
await p.screenshot({path:out}); await b.close();
