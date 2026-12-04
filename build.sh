#!/usr/bin/env bash
# Builds dist/maktabi.html (single offline file)
set -e
bash scripts/prepare-assets.sh
npx esbuild src/app.js --bundle --format=iife --platform=browser --loader:.txt=text --loader:.b64=text --loader:.json=json --minify --target=chrome108 --outfile=bundle.js
python3 build.py
mkdir -p dist && mv maktabi.html dist/maktabi.html
