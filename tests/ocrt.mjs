import puppeteer from 'puppeteer-core'; import fs from 'fs';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files'],headless:'new'});
let p=await b.newPage(); await p.setViewport({width:900,height:500});
await p.setContent('<body style="background:#fff;font:30px Cairo,Arial;padding:30px" dir="rtl"><p>مرحبا بكم في متجر رزيق للإعلام الآلي</p><p>أجهزة الكمبيوتر وقطع الغيار في برهوم</p><p dir="ltr">Maktabi offline OCR test 2026, invoice total 12500 DA</p></body>');
await p.screenshot({path:'/tmp/scan.png'});
await p.close();
