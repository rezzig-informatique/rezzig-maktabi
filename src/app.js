import { $, $$ } from './ui.js';
import './word.js'; import './xl.js'; import './ppt.js'; import './pdf.js'; import './shared.js';
const cls={word:'w',excel:'x',ppt:'p',pdf:'f'};
$$('.apptab').forEach(t=>t.onclick=()=>{ $$('.apptab').forEach(x=>x.classList.toggle('on',x===t)); $$('.app').forEach(a=>a.classList.toggle('on',a.id==='app-'+t.dataset.a)); { const dk=document.body.classList.contains('dark'); document.body.className=cls[t.dataset.a]; if(dk) document.body.classList.add('dark'); } });
