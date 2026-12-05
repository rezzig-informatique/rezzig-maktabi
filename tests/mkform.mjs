import { PDFDocument } from 'pdf-lib'; import fs from 'fs';
const d=await PDFDocument.create(); const pg=d.addPage([400,300]); const f=d.getForm();
const t=f.createTextField('name'); t.addToPage(pg,{x:50,y:230,width:200,height:24});
const t2=f.createTextField('city'); t2.addToPage(pg,{x:50,y:190,width:200,height:24});
const c=f.createCheckBox('agree'); c.addToPage(pg,{x:50,y:150,width:18,height:18});
const dd=f.createDropdown('size'); dd.addOptions(['S','M','L']); dd.addToPage(pg,{x:50,y:110,width:80,height:22});
fs.writeFileSync('/tmp/form.pdf',await d.save());
