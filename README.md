# Maktabi

[العربية](README.ar.md) | **English**

**Version: 0.19.1-beta**

Offline all-in-one office suite: a Word processor, a spreadsheet, a presentation editor and a PDF editor, with Arabic (right-to-left) first and Arabic+English OCR. It is one single HTML file, or a portable Windows EXE (Electron). No internet, no account. Free and open source (MIT).

## Screenshots

| Word | Excel |
|---|---|
| ![Word templates](docs/word-1-templates.png) Template library | ![Excel templates](docs/excel-1-templates.png) Template library |
| ![Word report](docs/word-2-arabic-report.png) Arabic report template | ![Excel budget](docs/excel-2-budget.png) Monthly budget with formulas |
| ![Word docx](docs/word-3-docx-header-footer.png) A .docx file with header and footer | ![Excel xlsx](docs/excel-3-xlsx-file.png) Opening an .xlsx file |

| PowerPoint | PDF |
|---|---|
| ![PowerPoint templates](docs/powerpoint-1-templates.png) Template library | ![PDF open](docs/pdf-1-open.png) Opening a PDF |
| ![PowerPoint deck](docs/powerpoint-2-template-deck.png) A deck from a template | ![PDF Arabic form](docs/pdf-2-arabic-form.png) Form fields with connected Arabic letters |
| ![PowerPoint chart](docs/powerpoint-3-native-chart.png) Native editable chart | |

## Features
- **Word:** opens and saves .docx. RTL text, tables, real lists, heading styles, hyperlinks, images, header/footer and page numbers, columns, comments, track changes, real footnotes, TOC field, page breaks, print layout, autosave and recovery.
- **Excel:** formula engine (about 90 functions, including TEXT), xlsx read/write with styles, undo/redo, freeze panes, sort, merge, number formats, conditional formatting, data validation, filter, fill handle, charts inside xlsx, a pivot table that refreshes (values, not a native Excel PivotTable).
- **PowerPoint:** open, edit and save pptx. Shapes, pictures, tables, per-word formatting, notes, entrance animations, transitions, themes, presenter view, native editable charts (column, line, pie).
- **PDF:** view, edit text (cover and rewrite), annotate, sign with an image, page tools, merge and split, watermark, forms (Arabic letters connected), true redaction, compress, password-protected files (the user types the password), OCR Arabic+English with a searchable layer.
- **Libraries (offline):** 10 Word, 6 Excel and 4 PowerPoint templates (Arabic and Latin), symbols, 20 icons, chart palettes, 8 bundled fonts.
- **Modern touches:** Ctrl+K command palette, dark mode, touch-friendly layout for phone and tablet.

## Download
Windows portable EXE from GitHub **Actions** (artifact) or **Releases** (tag `v*`). Two files per release:
- `Maktabi-<ver>-win10-11-x64.exe`: Electron 33, for Windows 10/11.
- `Maktabi-<ver>-win7-x64.exe`: Electron 22.3.27 (Chromium 108), for Windows 7 SP1 / 8 / 8.1 (also runs on 10/11).

Both are portable (no install). The single HTML file also works in Chrome 108 or newer.

## Build
```bash
npm install
npm run build:web   # dist/maktabi.html (single offline file)
npm start           # run in Electron
npm run dist        # portable exe in dist-electron/ (on Windows)
```
Needs Node 20+ and Python 3. Set `TARGET_SUFFIX` (`win10-11` or `win7`) before `npm run dist` or `npm run dist:win7`.

## Windows compatibility
Targets Windows 7 SP1, 8, 10 and 11 (x64). Code is transpiled with `esbuild --target=chrome108` and uses the legacy pdf.js build. Chromium 108 gets no security patches, so open only files you trust. Not tested on a real Windows 7 machine.

## Honest limits
- Not a clone of Microsoft Office. Tested with LibreOffice, python-docx, openpyxl, python-pptx and headless Chrome, not in real Word, Excel or PowerPoint, real Windows or Android.
- No password cracking or bypass. Encrypted PDFs open only with the password typed by the user. Owner-password restrictions are not supported.
- Word: basic fidelity. No real on-screen pagination (page guides only). TOC page numbers are approximate until Word updates the field.
- Excel: the pivot is a values sheet that refreshes inside Maktabi, not a native PivotTable. No native chart objects in xlsx.
- PowerPoint: charts are edited in PowerPoint (re-insert them in Maktabi). No slide-master editing. No combo or 3D charts.
- PDF: text editing is cover-and-rewrite. No cryptographic signatures. Handwriting OCR is weak.
- Touch: no pinch zoom inside slides, no long-press menus, limited finger multi-cell selection.
- The EXE is unsigned, so Windows SmartScreen may warn.

## Tests
`tests/*.mjs` are Puppeteer scripts run against `dist/maktabi.html` (need Chrome; adjust `executablePath`). Fixtures are in `tests/fixtures`.

## Licence
MIT for Maktabi code. See `LICENSE` and `NOTICE.md` for third-party libraries and fonts with their licences.
