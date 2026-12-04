#!/usr/bin/env bash
# Generates the large bundled assets (OCR engine + language data, PDF worker) from npm packages.
set -e
mkdir -p src/assets
cp node_modules/tesseract.js/dist/worker.min.js src/assets/ocr_worker.txt
cp node_modules/tesseract.js-core/tesseract-core-simd-lstm.wasm.js src/assets/ocr_core.txt
base64 -w0 node_modules/@tesseract.js-data/ara/4.0.0_best_int/ara.traineddata.gz > src/assets/ara.b64
base64 -w0 node_modules/@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz > src/assets/eng.b64
# PDF worker: legacy build, transpiled for Chromium 108, ESM export stripped (loaded as classic worker)
npx esbuild node_modules/pdfjs-dist/legacy/build/pdf.worker.min.mjs --target=chrome108 --minify > src_worker.txt
python3 - <<'PY'
import re
s=open('src_worker.txt',encoding='utf8').read()
open('src_worker.txt','w',encoding='utf8').write(re.sub(r'export\{[^}]*\};?\s*$','',s))
PY
