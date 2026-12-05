// One entry for every file type: the top "open any file" button and drag-and-drop.
import { $, $$, toast, pickFile } from './ui.js';
const go=a=>$('.apptab[data-a='+a+']').click();
export async function openAny(f){ const ext=(f.name.split('.').pop()||'').toLowerCase();
  try{
    if(['docx','odt','txt','html','htm','md'].includes(ext)){ go('word'); await window.__word.openFile(f); }
    else if(['xlsx','xls','csv','tsv','ods','xlsm'].includes(ext)){ go('excel'); await window.__xl.openX(f); }
    else if(ext==='pptx'){ go('ppt'); await window.__ppt.load(await f.arrayBuffer(),f.name.replace(/\.pptx$/i,'')); }
    else if(ext==='pdf'){ go('pdf'); await window.__pdf.openF(f); }
    else if(['doc','ppt','rtf'].includes(ext)) toast('صيغة '+ext+' القديمة غير مدعومة: احفظها بصيغة '+(ext==='doc'||ext==='rtf'?'docx':'pptx')+' ثم افتحها');
    else toast('صيغة غير معروفة: '+f.name);
  }catch(e){ toast('خطأ: '+e.message); console.error(e); } }
const b=document.createElement('span'); b.className='apptab'; b.id='openany'; b.textContent='📂 فتح أي ملف'; b.style.marginInlineStart='auto'; b.onclick=()=>pickFile('.docx,.odt,.txt,.html,.htm,.md,.xlsx,.xls,.csv,.tsv,.ods,.pptx,.pdf,.doc,.ppt,.rtf',openAny,true&&false);
const top=$('#top'); const ab=$('#aboutbtn'); if(ab) top.insertBefore(b,ab.closest('span')===top?ab:ab); else top.appendChild(b);
window.addEventListener('dragover',e=>{ if(e.dataTransfer&&[...e.dataTransfer.types].includes('Files')) e.preventDefault(); });
window.addEventListener('drop',e=>{ if(e.dataTransfer&&e.dataTransfer.files&&e.dataTransfer.files.length){ e.preventDefault(); [...e.dataTransfer.files].forEach(openAny); } });
window.__openAny=openAny;
