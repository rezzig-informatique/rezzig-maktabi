# Changelog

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
