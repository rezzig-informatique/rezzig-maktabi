import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
for(const h of process.argv.slice(2)){
 const p=await b.newPage(); await p.setViewport({width:1100,height:700});
 p.on('console',m=>console.log(h,'console:',m.text().slice(0,300))); p.on('pageerror',e=>console.log(h,'pageerr',String(e).slice(0,300)));
 await p.goto('file://'+process.cwd()+'/test.html#'+h);
 await new Promise(r=>setTimeout(r,h==='pdf'?6000:2000));
 await p.screenshot({path:'/downloads/maktabi-'+h+'.png'}); await p.close();
}
await b.close();
