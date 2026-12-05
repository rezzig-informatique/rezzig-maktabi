# Maktabi

[العربية](README.ar.md) | **English**

**Version: 0.24.0-beta**

Offline all-in-one office suite: a Word processor, a spreadsheet, a presentation editor and a PDF editor, with Arabic (right-to-left) first and Arabic+English OCR. It is one single HTML file, or a portable Windows EXE (Electron). No internet, no account. Free and open source (MIT).

## Screenshots

| Word | Excel |
|---|---|
| ![Word templates](docs/screenshots/word-1-templates.png) Template library | ![Excel templates](docs/screenshots/excel-1-templates.png) Template library |
| ![Word report](docs/screenshots/word-2-arabic-report.png) Arabic report template | ![Excel budget](docs/screenshots/excel-2-budget.png) Monthly budget with formulas |
| ![Excel comments and names](docs/screenshots/excel-4-comments-names.png) Comment on A1 and a named range | ![Slide sorter](docs/screenshots/powerpoint-4-slide-sorter.png) Slide sorter |
| ![Master formatting](docs/screenshots/powerpoint-5-master-format.png) Master formatting applied to all slides | ![PDF bookmarks](docs/screenshots/pdf-4-outline-bookmarks.png) PDF bookmarks panel |
| ![Ruler and equations](docs/screenshots/word-6-ruler-equations.png) Ruler and equations | ![PDF remove images](docs/screenshots/pdf-5-remove-images.png) Remove page images (before / after) |
| ![Master text](docs/screenshots/powerpoint-6-master-text.png) Fixed text from the master on slides | ![Word text box](docs/screenshots/word-7-text-box.png) Word text box |
| ![Word pagination](docs/screenshots/word-4-pagination-shapes.png) Pages, border, watermark, header/footer, shape | ![Shapes dialog](docs/screenshots/word-5-shapes-dialog.png) Shapes dialog |
| ![Word docx](docs/screenshots/word-3-docx-header-footer.png) A .docx file with header and footer | ![Excel xlsx](docs/screenshots/excel-3-xlsx-file.png) Opening an .xlsx file |

| PowerPoint | PDF |
|---|---|
| ![PowerPoint templates](docs/screenshots/powerpoint-1-templates.png) Template library | ![PDF open](docs/screenshots/pdf-1-open.png) Opening a PDF |
| ![PowerPoint deck](docs/screenshots/powerpoint-2-template-deck.png) A deck from a template | ![PDF Arabic form](docs/screenshots/pdf-2-arabic-form.png) Form fields with connected Arabic letters |
| ![PowerPoint chart](docs/screenshots/powerpoint-3-native-chart.png) Native editable chart | ![PDF OCR](docs/screenshots/pdf-3-ocr.png) OCR Arabic+English with a searchable layer |

More: [dark mode](docs/screenshots/extra-dark-mode.png), [Excel on a phone](docs/screenshots/extra-phone-excel.png), [PowerPoint on a phone](docs/screenshots/extra-phone-powerpoint.png), [open any file](docs/screenshots/extra-open-any-pdf.png), [PDF to Word](docs/screenshots/extra-pdf-to-word.png), [PowerPoint to PDF](docs/screenshots/extra-print-powerpoint-pdf.png).

## Features
- **Word:** opens and saves .docx. RTL text, tables, real lists, heading styles, hyperlinks, images, header/footer and page numbers, columns, comments, track changes, real footnotes, TOC field, page breaks, print layout, autosave and recovery.
- **Excel:** formula engine (about 90 functions, including TEXT), xlsx read/write with styles, undo/redo, freeze panes, sort, merge, number formats, conditional formatting, data validation, filter, fill handle, charts inside xlsx, a pivot table that refreshes (values, not a native Excel PivotTable).
- **PowerPoint:** open, edit and save pptx. Shapes, pictures, tables, per-word formatting, notes, entrance animations, transitions, themes, presenter view, native editable charts (column, line, pie).
- **PDF:** view, edit text (cover and rewrite), annotate, sign with an image, page tools, merge and split, watermark, forms (Arabic letters connected), true redaction, compress, password-protected files (the user types the password), OCR Arabic+English with a searchable layer.
- **One program for every file:** the "Open any file" button in the top bar and drag-and-drop open .docx, .odt, .txt, .html, .xlsx, .xls, .csv, .ods, .pptx and .pdf in the right module. Convert PDF to editable Word text. Print or save as PDF from Word, Excel and PowerPoint.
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
- Old binary .doc, .ppt and .rtf files are not read (save them as docx/pptx first). PDF to Word converts text only (no tables, no images).
- Word: on-screen pagination works at block level (a very long paragraph is not split across pages; 2+ columns use plain page guides). Watermark and page colour are not saved to docx (page border is). TOC page numbers are approximate until Word updates the field.
- Excel: the pivot is a values sheet that refreshes inside Maktabi, not a native PivotTable. No native chart objects in xlsx.
- PowerPoint: charts are edited in PowerPoint (re-insert them in Maktabi). No slide-master editing. No combo or 3D charts.
- PDF: text editing is cover-and-rewrite. No cryptographic signatures. Handwriting OCR is weak.
- Touch: no pinch zoom inside slides, no long-press menus, limited finger multi-cell selection.
- The EXE is unsigned, so Windows SmartScreen may warn.

## Tests
`tests/*.mjs` are Puppeteer scripts (about 40: Word, Excel, PowerPoint, PDF, OCR, pivot, dark mode, touch, libraries). Run `bash tests/run-all.sh` after `npm run build:web` (needs Chrome; set `CHROME` if it is not `/usr/bin/google-chrome`). Fixtures are in `tests/fx`. `tests/screenshots.mjs` regenerates `docs/screenshots`. See [CHANGELOG.md](CHANGELOG.md).

## Licence
MIT for Maktabi code. See `LICENSE` and `NOTICE.md` for third-party libraries and fonts with their licences.


## New in 0.22
- Excel: cell comments and named ranges (saved in xlsx).
- PowerPoint: slide sorter, master formatting (background, title colour, fonts).
- PDF: bookmarks panel and add-bookmark.
- Limits: no master shape editing; comments are plain notes without threads; not tested in real Office.


## New in 0.23
- Word: ruler with draggable margins; equations.
- PDF: remove images from the current page.
- Limits: equations are not Office math objects; ruler margin is symmetric.


## New in 0.24
- PowerPoint: master/layout shapes now render; fixed master text.
- Word: text box.
- Limits: master pictures not drawn; text box is inline.
