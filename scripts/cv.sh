#!/bin/sh
# Gera os currículos em PDF a partir de src/content/resume.ts. Precisa de Chromium, Python e curl.
set -e
cd "$(dirname "$0")/.."
npx astro build >/dev/null
python3 -m http.server 4399 --bind 127.0.0.1 -d dist >/dev/null 2>&1 &
server=$!
trap 'kill $server 2>/dev/null' EXIT
print() {
  url="http://127.0.0.1:4399/$1"
  curl -fsS --retry 20 --retry-delay 1 --retry-connrefused -o /dev/null "$url" 2>/dev/null || { echo "Página não abriu: $url" >&2; exit 1; }
  "${CHROMIUM:-chromium}" --headless=new --no-sandbox --no-pdf-header-footer --virtual-time-budget=3000 \
    --print-to-pdf="public/$2" "$url" 2>/dev/null
  cp "public/$2" dist/
}
print curriculo/ Vinicius_Rodrigues_PT.pdf
print en/resume/ Vinicius_Rodrigues_EN.pdf
