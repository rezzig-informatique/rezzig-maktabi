# Changelog

## 0.24.0-beta
PowerPoint: master and layout decorative shapes (non-placeholder text boxes, shapes, lines) are now drawn under every slide when opening real pptx files (before, they were not shown). New "نص ثابت للكل" button adds fixed text (company name, copyright) to the master. Word: "مربع نص" inserts a shaded, bordered text box (a one-cell table, so it exports to docx). Limits: pictures placed on masters or layouts are not drawn; the Word text box is inline, not floating.

## 0.23.0-beta
Word: ruler (cm ticks, draggable margin markers) and equation insert (text syntax: x^2, a_1, (a+b)/c, sqrt(x), greek names; shown as styled HTML). PDF: remove all images from the current page (real removal from the content stream, text is kept). Limits: equations are not Office math objects and export to docx as plain text; the ruler sets one margin for all four sides; PDF image removal is per page, not per picture.

## 0.22.0-beta
Excel: cell comments (red corner, hover text, saved to and read from xlsx) and named ranges (defined names usable in formulas, saved to and read from xlsx). PowerPoint: slide sorter view (drag to reorder, double-click to open, delete) and slide master formatting (background, title colour, title and body fonts, applied to every slide and shown on screen). PDF: bookmarks panel (reads the outline, click to jump) and "add bookmark here" that appends to the existing outline without flattening it. Limits: master formatting changes the master only (layouts that override colours keep them); comments are plain text notes, no threads; named ranges are workbook-wide only; no master shape editing yet.

## 0.21.0-beta
Word: real on-screen pagination (white page sheets with gaps, blocks pushed to the next page instead of cutting through, headings kept with the next block, page-break blocks respected, header/footer/page number per page, status-bar page count). New "Page look" dialog: watermark text, page border (also exported to docx), page colour. New Shapes dialog (12 shapes with fill, outline and text, inserted as PNG). Limits: a very long single paragraph is not split across pages; watermark and page colour are not exported to docx; with 2+ columns the page guides are drawn without block pushing.

## 0.20.0-beta
Gaps found in an audit against the original request (one program for all file types, like the real Office apps): "Open any file" button and drag-and-drop for docx/odt/txt/html/xlsx/xls/csv/ods/pptx/pdf; Word opens odt, txt and html; PDF to Word conversion; print / save as PDF from Excel and PowerPoint, and a PDF export button in Word; Word format painter. Bug: the real Word Open button lost underline and strike (now fixed).

## 0.19.1-beta
Fixes: Excel TEXT() added; general number and date formats (0.0, #,##0.0, 0.0%, 000, dd/mm/yyyy); SQRT(-1) shows #NUM!; docx export keeps lists inside table cells. README split into English and Arabic with screenshots for every module.

## 0.19
PowerPoint: native editable charts (column, line, pie, several series, palettes) with an embedded workbook.

## 0.18
Word docx: real footnotes and a real TOC field.

## 0.17
Word docx: Heading 1-4 styles, real bullet and numbered lists (nested), hyperlinks, page breaks; opening docx keeps underline and strike.

## 0.16
Excel: pivot table refreshes (remembers its source, refresh button, refreshes on opening its tab).

## 0.15
Built-in offline libraries: 10 Word, 6 Excel, 4 PowerPoint templates (Arabic and Latin), symbols, 20 icons, chart palettes.

## 0.14
PDF forms: Arabic text with connected letters and correct order (own shaper, merged Arabic+Latin font).

## 0.13
PDF: offline standard fonts, canvas RTL fix (Latin text no longer garbled), pinch zoom. Dark mode, command palette (Ctrl+K), Word autosave and recovery, About/licences dialog, touch-friendly layout.

## 0.7 - 0.12
Excel: undo/redo, freeze panes, ~45 more functions, conditional formatting, data validation, filter, fill handle and series, charts in xlsx, pivot summary. PowerPoint: per-word formatting, notes, entrance animations, presenter view. PDF: OCR Arabic+English with a searchable layer, form filling.

## 0.1 - 0.6
First suite: Word (docx writer), Excel (formula engine, xlsx), PowerPoint (pptx editing, shapes, tables, themes), PDF (view, edit, annotate, merge/split, watermark, redaction, compress, encrypted files by password), Windows 7 and Windows 10/11 portable EXEs, GitHub Actions build.
