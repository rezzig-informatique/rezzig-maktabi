import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
const p=await b.newPage(); await p.setViewport({width:1280,height:760}); p.on('pageerror',e=>console.log('pageerr',String(e).slice(0,300)));
await p.goto('file://'+process.cwd()+'/dist/maktabi.html'); await new Promise(r=>setTimeout(r,600));
await p.evaluate(()=>document.querySelector('.apptab[data-a=excel]').click());
const w=ms=>new Promise(r=>setTimeout(r,ms));
await p.evaluate(()=>{ const X=window.__xl; X.setIn(0,0,'الاسم'); X.setIn(0,1,'القيمة'); for(let i=1;i<40;i++){ X.setIn(i,0,'item'+i); X.setIn(i,1,String(i*3)); }
 X.setIn(0,3,'=IFERROR(1/0,"خطأ")'); X.setIn(1,3,'=LEFT("Maktabi",3)&MID("Maktabi",4,2)'); X.setIn(2,3,'=SUMIFS(B2:B40,B2:B40,">30")'); X.setIn(3,3,'=INDEX(A2:A40,MATCH(30,B2:B40,0))'); X.setIn(4,3,'=DATE(2026,12,4)'); X.setIn(5,3,'=IFERROR(A2+1,"x")'); X.render&&X.render(); });
await w(300);
console.log(await p.evaluate(()=>[0,1,2,3,4,5].map(r=>window.__xl.disp(r,3)).join(' | ')));
await p.evaluate(()=>{ window.__xl.setIn(0,0,'CHANGED'); }); 
await p.click('td[data-r="2"][data-c="0"]'); await p.keyboard.type('zzz'); await p.keyboard.press('Enter'); await w(200);
console.log('before undo',await p.evaluate(()=>window.__xl.disp(2,0)));
await p.evaluate(()=>window.__xl.undoX()); await w(200); console.log('after undo',await p.evaluate(()=>window.__xl.disp(2,0)));
await p.evaluate(()=>window.__xl.redoX()); await w(200); console.log('after redo',await p.evaluate(()=>window.__xl.disp(2,0)));
await p.evaluate(()=>window.__xl.freezeX('row')); await p.evaluate(()=>{document.querySelector('#xwrap').scrollTop=400}); await w(300);
await p.screenshot({path:'/downloads/m3-excel.png'});
const keys=Object.keys(await p.evaluate(()=>window.__xl));console.log(keys.join(','));
await b.close();
