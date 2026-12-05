import puppeteer from 'puppeteer-core'; import fs from 'fs';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
const p=await b.newPage(); await p.setViewport({width:1280,height:760}); const errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,200))); p.on('console',m=>{if(m.type()==='error')errs.push('c:'+m.text().slice(0,150))});
await p.goto('file://'+process.cwd()+'/maktabi.html'); await new Promise(r=>setTimeout(r,600)); const w=ms=>new Promise(r=>setTimeout(r,ms));
const files=[['fx/t.docx','t.docx'],['fx/t2.odt','t2.odt'],['fx/t.xlsx','t.xlsx'],['fx/t.pptx','t.pptx'],['fx/t.pdf','t.pdf']]; 
for(const [path,name] of files){ const B=fs.readFileSync(path).toString('base64'); await p.evaluate(async(B,name)=>{ await window.__openAny(new File([Uint8Array.from(atob(B),c=>c.charCodeAt(0))],name)); },B,name); await w(1200);
  console.log(name,'->',await p.evaluate(()=>document.querySelector('.apptab.on').textContent),'|',await p.evaluate(()=>({word:document.getElementById('editor').innerText.slice(0,40),xl:window.__xl.disp(0,0)}))); }
await p.evaluate(async()=>{ await window.__openAny(new File(['سطر أول\nline two'],'a.txt')); }); await w(300); console.log('txt',await p.evaluate(()=>document.getElementById('editor').innerText.slice(0,30)), await p.evaluate(()=>document.querySelector('.apptab.on').textContent));
await p.evaluate(async()=>{ await window.__openAny(new File(['x'],'a.doc')); }); console.log('toast',await p.evaluate(()=>document.getElementById('toast').textContent));
// PDF -> Word
await p.evaluate(()=>document.querySelector('.apptab[data-a=pdf]').click()); await p.evaluate(()=>window.__pdf.toWord()); await w(800); console.log('pdf2word',await p.evaluate(()=>[document.querySelector('.apptab.on').textContent,document.getElementById('editor').innerText.slice(0,40)]));
// prints
await p.evaluate(()=>{ window.__noPrint=true; document.querySelector('.apptab[data-a=excel]').click(); }); await p.evaluate(()=>window.__xl.printSheet()); await p.pdf({path:'/tmp/pr-xl.pdf',printBackground:true,preferCSSPageSize:true});
await p.evaluate(()=>{ document.getElementById('printroot')?.remove(); document.body.classList.remove('printroot-on'); document.querySelector('.apptab[data-a=ppt]').click(); }); await p.evaluate(async()=>await window.__ppt.printDeck()); await w(500); await p.pdf({path:'/tmp/pr-ppt.pdf',printBackground:true,preferCSSPageSize:true});
console.log(errs); await b.close();
