export const $=(s,r=document)=>r.querySelector(s);
export const $$=(s,r=document)=>[...r.querySelectorAll(s)];
export function toast(m){ const t=$('#toast'); t.textContent=m; t.style.display='block'; clearTimeout(toast.t); toast.t=setTimeout(()=>t.style.display='none',3800); }
export function download(blob,name){ const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=name; document.body.appendChild(a); a.click(); a.remove(); }
export function pickFile(accept,cb,multi){ const i=document.createElement('input'); i.type='file'; i.accept=accept; if(multi) i.multiple=true; i.onchange=async()=>{ if(!i.files.length) return; try{ await cb(multi?[...i.files]:i.files[0]); }catch(e){ toast('خطأ: '+e.message); console.error(e); } }; i.click(); }
export const FONTS=['Cairo','Amiri','Noto Naskh Arabic','Noto Kufi Arabic','Tajawal','Almarai','Lateef','Roboto','Segoe UI','Tahoma','Arial','Calibri','Times New Roman','Traditional Arabic','Simplified Arabic','Sakkal Majalla','Courier New','Verdana'];
export const SIZES=[8,9,10,11,12,14,16,18,20,24,28,32,36,48,60,72];
// dialog helpers
export function ask(title,fields){ return new Promise(res=>{ const d=document.createElement('div'); d.className='dlgbg'; let h='<div class="dlg"><h3>'+title+'</h3>'; fields.forEach((f,i)=>{ h+='<label>'+f.label+'</label>'; if(f.type==='select') h+='<select id="f'+i+'">'+f.opts.map(o=>'<option value="'+o[0]+'">'+o[1]+'</option>').join('')+'</select>'; else if(f.type==='area') h+='<textarea id="f'+i+'" rows="4" dir="auto">'+(f.value||'')+'</textarea>'; else h+='<input id="f'+i+'" type="'+(f.type||'text')+'" value="'+(f.value??'')+'" dir="auto">'; }); h+='<div class="dbtn"><button id="ok" class="pri">موافق</button><button id="cx">إلغاء</button></div></div>'; d.innerHTML=h; document.body.appendChild(d); const f0=$('#f0',d); f0&&f0.focus(); const done=v=>{ d.remove(); res(v); }; $('#ok',d).onclick=()=>done(fields.map((f,i)=>$('#f'+i,d).value)); $('#cx',d).onclick=()=>done(null); d.onkeydown=e=>{ if(e.key==='Enter'&&e.target.tagName!=='TEXTAREA') $('#ok',d).click(); if(e.key==='Escape') done(null); }; }); }
// ribbon builder
export function buildRibbon(host, def){
  host.innerHTML=''; const strip=document.createElement('div'); strip.className='rtabs'; const body=document.createElement('div'); body.className='rbody'; host.append(strip,body);
  const panels=[]; def.forEach((tab,ti)=>{ const tb=document.createElement('div'); tb.className='rtab'+(ti===0?' on':''); tb.textContent=tab.label; strip.appendChild(tb); const p=document.createElement('div'); p.className='rpanel'+(ti===0?' on':''); tab.groups.forEach(g=>{ const ge=document.createElement('div'); ge.className='rgroup'; const items=document.createElement('div'); items.className='ritems'; g.items.forEach(it=>items.appendChild(mk(it))); const nm=document.createElement('div'); nm.className='rgname'; nm.textContent=g.name; ge.append(items,nm); p.appendChild(ge); }); body.appendChild(p); panels.push([tb,p]); tb.onclick=()=>panels.forEach(([a,b])=>{ a.classList.toggle('on',a===tb); b.classList.toggle('on',b===p); }); });
}
function mk(it){ if(it.t==='col'){ const c=document.createElement('div'); c.className='rcol'; it.items.forEach(x=>c.appendChild(mk(x))); return c; } if(it.t==='row'){ const c=document.createElement('div'); c.className='rrow'; it.items.forEach(x=>c.appendChild(mk(x))); return c; }
  let e;
  if(it.t==='sel'){ e=document.createElement('select'); e.className='rsel'; if(it.w) e.style.width=it.w+'px'; if(it.id) e.id=it.id; if(it.ph){ e.innerHTML='<option value="">'+it.ph+'</option>'; } it.opts.forEach(o=>{ const op=document.createElement('option'); op.value=Array.isArray(o)?o[0]:o; op.textContent=Array.isArray(o)?o[1]:o; if(it.font) op.style.fontFamily=op.value; e.appendChild(op); }); if(it.val!==undefined) e.value=it.val; e.onchange=()=>{ it.fn(e.value,e); if(it.ph) e.value=''; }; e.title=it.tip||''; return e; }
  if(it.t==='color'){ e=document.createElement('label'); e.className='rbtn small colorbtn'; e.title=it.tip||it.lb; e.innerHTML='<span class="ic" style="border-bottom:4px solid '+(it.def||'#000')+'">'+it.ic+'</span>'; const i=document.createElement('input'); i.type='color'; i.value=it.def||'#000000'; i.oninput=()=>{ e.querySelector('.ic').style.borderBottomColor=i.value; }; i.onchange=()=>it.fn(i.value); i.onmousedown=ev=>ev.stopPropagation(); e.appendChild(i); e.onmousedown=ev=>{}; return e; }
  if(it.t==='num'){ e=document.createElement('input'); e.type='number'; e.className='rnum'; e.value=it.val; e.title=it.tip||''; e.onchange=()=>it.fn(+e.value); return e; }
  if(it.t==='sep'){ e=document.createElement('span'); e.className='rsep'; return e; }
  e=document.createElement('button'); e.className='rbtn'+(it.big?' big':' small'); e.title=it.tip||it.lb; if(it.id) e.id=it.id; e.innerHTML='<span class="ic">'+it.ic+'</span>'+(it.lb?'<span class="lb">'+it.lb+'</span>':''); e.onmousedown=ev=>ev.preventDefault(); e.onclick=()=>it.fn(e); return e; }

// touch bridge: one-finger drag on editing surfaces becomes mouse events (shapes, PDF tools, fill handle); scrolling elsewhere stays native
(function(){ let on=false; const ok=t=>t&&t.closest&&(t.closest('.sp')||t.closest('.rz')||t.closest('#xfill')||(t.closest('#pdfov')&&window.__pdfTool&&window.__pdfTool()!=='select'));
 const fire=(type,tc,tg)=>tg.dispatchEvent(new MouseEvent(type,{bubbles:true,cancelable:true,clientX:tc.clientX,clientY:tc.clientY,view:window,buttons:1}));
 document.addEventListener('touchstart',e=>{ if(e.touches.length!==1) return; if(!ok(e.target)) return; on=true; fire('mousedown',e.touches[0],e.target); },{passive:true});
 document.addEventListener('touchmove',e=>{ if(!on) return; e.preventDefault(); const tc=e.touches[0]; fire('mousemove',tc,document.elementFromPoint(tc.clientX,tc.clientY)||document.body); fire('mouseover',tc,document.elementFromPoint(tc.clientX,tc.clientY)||document.body); },{passive:false});
 document.addEventListener('touchend',e=>{ if(!on) return; on=false; const tc=e.changedTouches[0]; const tg=document.elementFromPoint(tc.clientX,tc.clientY)||document.body; fire('mouseup',tc,tg); },{passive:true}); })();

import noticeTxt from './notice.txt';
document.addEventListener('click',e=>{ const d=document.getElementById('aboutdlg'); if(!d) return; if(e.target.closest&&e.target.closest('#aboutbtn')){ document.getElementById('aboutlic').textContent=noticeTxt; d.style.display='flex'; } else if(e.target.id==='aboutclose'||e.target===d) d.style.display='none'; });

// command palette (Ctrl+K / button): search every ribbon command of the active app
(function(){ let box=null;
 function close(){ if(box){ box.remove(); box=null; } }
 function open(){ if(box) return close(); const app=document.querySelector('.app.on'); if(!app) return;
  const cmds=[...app.querySelectorAll('.rbtn')].map(b=>({b,t:(b.title||b.textContent||'').trim()})).filter(c=>c.t);
  box=document.createElement('div'); box.id='cmdk'; box.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.35);z-index:120;display:flex;justify-content:center;align-items:flex-start;padding-top:12vh';
  box.innerHTML='<div style="background:#fff;color:#222;width:min(520px,92%);border-radius:8px;box-shadow:0 8px 30px rgba(0,0,0,.4);direction:rtl"><input id="cmdkin" placeholder="ابحث عن أمر… (Ctrl+K)" style="width:100%;box-sizing:border-box;padding:12px;font:inherit;border:0;border-bottom:1px solid #ddd;outline:0"><div id="cmdklist" style="max-height:50vh;overflow:auto"></div></div>';
  document.body.appendChild(box); const inp=box.querySelector('#cmdkin'), list=box.querySelector('#cmdklist');
  const render=()=>{ const q=inp.value.trim().toLowerCase(); list.innerHTML=''; cmds.filter(c=>!q||c.t.toLowerCase().includes(q)).slice(0,12).forEach((c,i)=>{ const d=document.createElement('div'); d.textContent=c.t; d.style.cssText='padding:10px 14px;cursor:pointer'+(i===0?';background:#eef3fb':''); d.onclick=()=>{ close(); c.b.click(); }; list.appendChild(d); }); };
  inp.oninput=render; inp.onkeydown=e=>{ if(e.key==='Escape') close(); if(e.key==='Enter'){ const f=list.firstChild; if(f) f.click(); } }; box.onclick=e=>{ if(e.target===box) close(); }; render(); inp.focus(); }
 document.addEventListener('keydown',e=>{ if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){ e.preventDefault(); open(); } });
 document.addEventListener('click',e=>{ if(e.target.closest&&e.target.closest('#cmdkbtn')) open(); }); })();

// dark mode (remembered) and Word autosave/recovery
(function(){ try{ if(localStorage.getItem('mk_dark')==='1') document.body.classList.add('dark'); }catch(e){}
 document.addEventListener('click',e=>{ if(e.target.closest&&e.target.closest('#darkbtn')){ const on=document.body.classList.toggle('dark'); try{ localStorage.setItem('mk_dark',on?'1':'0'); }catch(e){} } });
 let tm=null;
 window.addEventListener('load',()=>setTimeout(()=>{ try{ const s=localStorage.getItem('mk_word_auto'); const ed=document.getElementById('editor'); if(s&&s.length>40&&ed&&ed.innerText.includes('مرحبا بك في مكتبي')&&ed.innerText.trim().length<200&&s.replace(/<[^>]*>/g,'').trim().length>10&&confirm('استعادة آخر عمل غير محفوظ في Word؟')) ed.innerHTML=s; }catch(e){} },900));
 document.addEventListener('input',e=>{ if(!e.target||e.target.id!=='editor') return; clearTimeout(tm); tm=setTimeout(()=>{ try{ localStorage.setItem('mk_word_auto',e.target.innerHTML); }catch(x){} },1500); }); })();

export function printHtml(node,pageCss){ let st=document.getElementById('printroot-css'); if(!st){ st=document.createElement('style'); st.id='printroot-css'; document.head.appendChild(st); }
  st.textContent='@page{'+(pageCss||'size:A4')+'}@media screen{#printroot{display:none}}@media print{body.printroot-on,body.printroot-on #printroot{background:#fff!important}body.printroot-on>*:not(#printroot){display:none!important}body.printroot-on #printroot{display:block!important;position:static}}';
  let r=document.getElementById('printroot'); if(r) r.remove(); r=document.createElement('div'); r.id='printroot'; r.appendChild(node); document.body.appendChild(r); document.body.classList.add('printroot-on');
  const done=()=>{ document.body.classList.remove('printroot-on'); r.remove(); window.removeEventListener('afterprint',done); };
  if(window.__noPrint) return; window.addEventListener('afterprint',done); window.print(); }
