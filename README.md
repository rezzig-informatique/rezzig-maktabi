# Maktabi مكتبي

**EN:** Offline all-in-one office suite: Word, Excel, PowerPoint and PDF editor with Arabic (RTL) first, plus Arabic+English OCR. One single HTML file, or a portable Windows EXE (Electron). No internet, no account.

**AR:** برنامج مكتبي متكامل يعمل بدون إنترنت: معالج كلمات (Word) وجداول (Excel) وعروض (PowerPoint) ومحرر PDF، مع دعم كامل للعربية من اليمين لليسار والتعرف الضوئي على النص (عربي + إنجليزي).

## Download / التحميل
Windows portable EXE: GitHub **Actions** artifact or **Releases** (tag `v*`). / ملف EXE محمول من تبويب Actions أو Releases.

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
