// OCR via Tesseract.js (Apache-2.0), tesseract.js-core (Apache-2.0), tessdata_best_int ara/eng (Apache-2.0 / MIT packaging). All bundled, fully offline.
import { createWorker } from 'tesseract.js';
import workerJs from './assets/ocr_worker.txt';
import coreJs from './assets/ocr_core.txt';
import araB64 from './assets/ara.b64';
import engB64 from './assets/eng.b64';
const u8=b=>Uint8Array.from(atob(b),c=>c.charCodeAt(0));
let urls=null;
function setup(){ if(urls) return urls; const mk=(d,t)=>URL.createObjectURL(new Blob([d],{type:t}));
  const data={ 'ara.traineddata.gz':mk(u8(araB64),'application/gzip'), 'eng.traineddata.gz':mk(u8(engB64),'application/gzip') };
  const base='https://maktabi.invalid/data';
  const shim='(function(){ const M='+JSON.stringify(data)+', B='+JSON.stringify(base)+'; const of=self.fetch.bind(self); self.fetch=function(u,o){ u=String(u); if(u.indexOf(B)===0){ const n=u.slice(B.length+1); if(M[n]) return of(M[n]); } return of(u,o); }; })();\n';
  urls={ worker:mk(shim+workerJs,'text/javascript'), core:mk(coreJs,'text/javascript')+'#core.js', base }; return urls; }
export async function ocrRun(canvases,langs,onProg){ const U=setup(); let cb=()=>{}; const w=await createWorker(langs,1,{workerPath:U.worker,corePath:U.core,langPath:U.base,gzip:true,cacheMethod:'none',workerBlobURL:false,logger:m=>cb(m)}); const out=[]; for(let i=0;i<canvases.length;i++){ cb=m=>{ if(m.status==='recognizing text') onProg&&onProg(i,canvases.length,m.progress); }; const cvs=await canvases[i](); const r=await w.recognize(cvs,{},{blocks:true,text:true}); const words=[]; const d=r.data; if(d.words&&d.words.length) d.words.forEach(x=>words.push(x)); else (d.blocks||[]).forEach(b=>(b.paragraphs||[]).forEach(pp=>(pp.lines||[]).forEach(l=>(l.words||[]).forEach(x=>words.push(x))))); out.push({text:d.text,words:words.map(x=>({text:x.text,bbox:x.bbox,conf:x.confidence}))}); } await w.terminate(); return out; }
