#!/usr/bin/env bash
# Generates the large bundled assets (OCR engine + language data, PDF worker) from npm packages.
set -e
mkdir -p src/assets
cp node_modules/tesseract.js/dist/worker.min.js src/assets/ocr_worker.txt
cp node_modules/tesseract.js-core/tesseract-core-simd-lstm.wasm.js src/assets/ocr_core.txt
base64 -w0 node_modules/@tesseract.js-data/ara/4.0.0_best_int/ara.traineddata.gz > src/assets/ara.b64
base64 -w0 node_modules/@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz > src/assets/eng.b64
