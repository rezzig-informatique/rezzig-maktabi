// Simple shape picker for Word: renders an SVG shape to PNG and hands the data URL to the caller. Original code, MIT.
import { ask } from './ui.js';
const SH={ 'مستطيل':(f,s)=>`<rect x="8" y="8" width="304" height="184" fill="${f}" stroke="${s}" stroke-width="6"/>`,
 'مستطيل مدور':(f,s)=>`<rect x="8" y="8" width="304" height="184" rx="36" fill="${f}" stroke="${s}" stroke-width="6"/>`,
 'دائرة / بيضاوي':(f,s)=>`<ellipse cx="160" cy="100" rx="152" ry="92" fill="${f}" stroke="${s}" stroke-width="6"/>`,
 'مثلث':(f,s)=>`<polygon points="160,8 312,192 8,192" fill="${f}" stroke="${s}" stroke-width="6" stroke-linejoin="round"/>`,
 'معين':(f,s)=>`<polygon points="160,8 312,100 160,192 8,100" fill="${f}" stroke="${s}" stroke-width="6" stroke-linejoin="round"/>`,
 'سداسي':(f,s)=>`<polygon points="80,8 240,8 312,100 240,192 80,192 8,100" fill="${f}" stroke="${s}" stroke-width="6" stroke-linejoin="round"/>`,
 'سهم يمين':(f,s)=>`<polygon points="8,64 190,64 190,16 312,100 190,184 190,136 8,136" fill="${f}" stroke="${s}" stroke-width="6" stroke-linejoin="round"/>`,
 'سهم يسار':(f,s)=>`<polygon points="312,64 130,64 130,16 8,100 130,184 130,136 312,136" fill="${f}" stroke="${s}" stroke-width="6" stroke-linejoin="round"/>`,
 'نجمة':(f,s)=>{ let p=[]; for(let i=0;i<10;i++){ const r=i%2?38:96, a=-Math.PI/2+i*Math.PI/5; p.push((160+r*1.55*Math.cos(a)).toFixed(1)+','+(104+r*Math.sin(a)).toFixed(1)); } return `<polygon points="${p.join(' ')}" fill="${f}" stroke="${s}" stroke-width="6" stroke-linejoin="round"/>`; },
 'فقاعة كلام':(f,s)=>`<path d="M30 12h260a22 22 0 0 1 22 22v100a22 22 0 0 1-22 22H120l-50 38 10-38H30a22 22 0 0 1-22-22V34a22 22 0 0 1 22-22z" fill="${f}" stroke="${s}" stroke-width="6" stroke-linejoin="round"/>`,
 'خط':(f,s)=>`<line x1="8" y1="100" x2="312" y2="100" stroke="${s}" stroke-width="8" stroke-linecap="round"/>`,
 'قلب':(f,s)=>`<path d="M160 188C60 120 12 80 12 48 12 24 32 10 56 10c40 0 90 30 104 60 14-30 64-60 104-60 24 0 44 14 44 38 0 32-48 72-148 140z" fill="${f}" stroke="${s}" stroke-width="6" stroke-linejoin="round"/>` };
export async function shapePng(name,fill,stroke,text){ const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200">${SH[name](fill,stroke)}</svg>`; const img=new Image(); img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg); await img.decode(); const c=document.createElement('canvas'); c.width=960; c.height=600; const g=c.getContext('2d'); g.drawImage(img,0,0,960,600); if(text){ g.fillStyle='#fff'; g.font='bold 72px Cairo,Arial,sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(text,480,300,800); } return c.toDataURL('image/png'); }
export async function shapesDialog(insert){ const v=await ask('إدراج شكل',[{label:'الشكل',type:'select',opts:Object.keys(SH).map(k=>[k,k])},{label:'لون التعبئة',type:'color',value:'#4472c4'},{label:'لون الحدود',type:'color',value:'#1f3864'},{label:'نص داخل الشكل (اختياري)',value:''}]); if(!v) return; insert(await shapePng(v[0],v[1],v[2],v[3])); }
