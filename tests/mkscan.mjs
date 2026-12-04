import { PDFDocument } from 'pdf-lib'; import fs from 'fs';
const d=await PDFDocument.create(); const im=await d.embedPng(fs.readFileSync('/tmp/scan.png')); const pg=d.addPage([im.width*0.75,im.height*0.75]); pg.drawImage(im,{x:0,y:0,width:im.width*0.75,height:im.height*0.75}); fs.writeFileSync('/tmp/scan.pdf',await d.save());
