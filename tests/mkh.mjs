import { PDFDocument, StandardFonts } from 'pdf-lib'; import fs from 'fs';
const d=await PDFDocument.create(); const pg=d.addPage([400,200]); const f=await d.embedFont(StandardFonts.Helvetica); pg.drawText('Fateh Rezzig invoice 12500',{x:30,y:120,size:20,font:f});
fs.writeFileSync('/tmp/helv.pdf',await d.save());
