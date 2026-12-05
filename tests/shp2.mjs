import { PDFDocument } from 'pdf-lib'; import fontkit from '@pdf-lib/fontkit'; import fs from 'fs'; import {toVisual} from './src/arshape.js';
const ttf=Buffer.from(fs.readFileSync(process.argv[2],'utf8'),'base64');
const d=await PDFDocument.create(); d.registerFontkit(fontkit); const pg=d.addPage([400,200]);
const nf={ccmp:false,init:false,medi:false,fina:false,isol:false,rlig:false,liga:false,calt:false,locl:false,mark:false,mkmk:false,curs:false,kern:false};
const f=await d.embedFont(ttf,{subset:false,features:nf});
pg.drawText(toVisual('برهوم مرحبا بكم في متجر رزيق للإعلام الآلي'),{x:20,y:150,size:20,font:f});
pg.drawText(toVisual('الاسم: فاتح Rezzig رقم 123'),{x:20,y:100,size:20,font:f});
fs.writeFileSync('/tmp/shp2.pdf',await d.save());
