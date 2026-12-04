# Maktabi مكتبي

**Version: 0.16.0-beta**

**EN:** Offline all-in-one office suite: Word, Excel, PowerPoint and PDF editor with Arabic (RTL) first, plus Arabic+English OCR. One single HTML file, or a portable Windows EXE (Electron). No internet, no account.

**AR:** برنامج مكتبي متكامل يعمل بدون إنترنت: معالج كلمات (Word) وجداول (Excel) وعروض (PowerPoint) ومحرر PDF، مع دعم كامل للعربية من اليمين لليسار والتعرف الضوئي على النص (عربي + إنجليزي).

## Download / التحميل
Windows portable EXE: GitHub **Actions** artifact or **Releases** (tag `v*`). / ملف EXE محمول من تبويب Actions أو Releases.

## Screenshots / لقطات

| | |
|---|---|
| ![Excel dark](docs/screenshots/excel-dark.png) | ![Excel](docs/screenshots/excel.png) |
| ![Word](docs/screenshots/word.png) | ![Word templates](docs/screenshots/word-templates.png) |
| ![PowerPoint template](docs/screenshots/ppt-template.png) | ![PDF OCR](docs/screenshots/pdf-ocr.png) |
| ![PDF form filling](docs/screenshots/pdf-form.png) | ![Excel on a small screen](docs/screenshots/excel-phone.png) |

## Build / البناء
```bash
npm install
npm run build:web   # dist/maktabi.html (single offline file)
npm start           # run in Electron
npm run dist        # portable exe in dist-electron/ (on Windows)
```
Needs Node 20+ and Python 3.

## Features / المزايا (v0.5)
- **Word:** real docx writer (RTL, tables, lists, images, header/footer + page numbers, columns, comments, track changes), TOC, footnotes, print layout.
- **Excel:** formula engine (~90 functions), xlsx read/write with styles, undo/redo, freeze panes, sort, merge, number formats, charts as pictures.
- **PowerPoint:** open/edit/save pptx, shapes, pictures, tables, transitions, themes, slideshow.
- **PDF:** view, edit text (cover and rewrite), annotate, sign (image), pages tools, merge/split, watermark, forms, true redaction, compress, password-protected files (user types the password), **OCR Arabic+English** (Tesseract.js, offline).

## Two EXEs per release / نسختان
- `Maktabi-<ver>-win10-11-x64.exe`: current Electron 33, for Windows 10/11.
- `Maktabi-<ver>-win7-x64.exe`: Electron 22.3.27 (Chromium 108), for Windows 7 SP1 / 8 / 8.1 (also runs on 10/11).
Both are portable (no install). The app code is identical; no Node APIs are used in the page, so no change was needed for the newer Electron.

## Windows compatibility / التوافق
Targets Windows 7 SP1, 8, 10 and 11 (x64). The EXE uses **Electron 22.3.x** (Chromium 108), the last Electron line that runs on Windows 7/8. Code is transpiled with `esbuild --target=chrome108` and uses the legacy pdf.js build. Honest limits: Windows 7 needs SP1 (and the platform update/KB for modern TLS is irrelevant since the app is offline); Chromium 108 is old and receives no security patches, so only open files you trust; not tested on a real Windows 7 machine. The single HTML file also works in any Chrome 108+ browser.
يعمل على Windows 7 (SP1) و8 و10 و11 بنسخة Electron 22 (كروميوم 108). المتصفح قديم وبدون تحديثات أمنية، افتح ملفات موثوقة فقط. لم يُختبر على Windows 7 حقيقي.

## Honest limits / حدود صادقة
- Not a clone of Microsoft Office. Not tested in real Word/PowerPoint yet; tested with LibreOffice, python-docx, openpyxl, python-pptx.
- No password cracking or bypass. Encrypted PDFs open only with the password typed by the user. Owner-password edit restrictions: not supported yet.
- OCR text is shown and exportable; it is not yet embedded as a searchable layer in the PDF. Handwriting OCR is weak.
- Missing: Excel pivot, conditional formatting, filters, validation, charts inside xlsx; PowerPoint animations, notes, per-word formatting, master; cryptographic PDF signatures.
- The EXE is unsigned, so Windows SmartScreen may warn.

## Tests
`tests/*.mjs` are Puppeteer scripts run against `dist/maktabi.html` (need Chrome; adjust `executablePath`). Fixtures in `tests/fixtures`.

## Licence
MIT for Maktabi code, see `LICENSE` and `NOTICE.md`.


## Local exe build
Set `TARGET_SUFFIX` (e.g. `win10-11` or `win7`) before `npm run dist` / `npm run dist:win7` (it names the exe).

## v0.7 additions / إضافات v0.7
- Excel: undo/redo, freeze panes, ~45 more functions, conditional formatting, data validation, filter, fill handle/series, charts saved inside .xlsx.
- PowerPoint: per-word formatting, speaker notes, entrance animations, presenter view, tables, themes, transitions.
- PDF: OCR (Arabic+English, offline) with a searchable invisible text layer; form filling (Arabic text in form fields appears with unconnected letters, a known limit).
- Not done: pivot tables, native pptx charts, slide-master editing, owner-password edit restrictions, cryptographic signatures. Not tested on real Windows/Word/PowerPoint.
