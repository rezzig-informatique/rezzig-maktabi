import { $, $$ } from './ui.js';
import './word.js'; import './xl.js'; import './ppt.js'; import './pdf.js';
const cls={word:'w',excel:'x',ppt:'p',pdf:'f'};
$$('.apptab').forEach(t=>t.onclick=()=>{ $$('.apptab').forEach(x=>x.classList.toggle('on',x===t)); $$('.app').forEach(a=>a.classList.toggle('on',a.id==='app-'+t.dataset.a)); document.body.className=cls[t.dataset.a]; });
