import { PDFDocument } from 'pdf-lib'; import fontkit from '@pdf-lib/fontkit'; import fs from 'fs';
const ttf=Buffer.from(fs.readFileSync('src/assets/naskh_ar.b64','utf8'),'base64');
const d=await PDFDocument.create(); d.registerFontkit(fontkit); const pg=d.addPage([400,200]);
const f1=await d.embedFont(ttf,{subset:false}); const f2=await d.embedFont(ttf,{subset:false,features:{rlig:true}});
pg.drawText('برهوم مرحبا بكم',{x:30,y:150,size:24,font:f1});
const rev=[...'برهوم مرحبا بكم'].reverse().join('');
pg.drawText(rev,{x:30,y:100,size:24,font:f1});
fs.writeFileSync('/tmp/shp.pdf',await d.save());
