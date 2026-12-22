#!/usr/bin/env bash
# Valida HTML, JavaScript y JSON del proyecto. Se usa en CI y en local.
set -euo pipefail
cd "$(dirname "$0")/.."
fallos=0

mapfile -t json < <(find . -name '*.json' -not -path './node_modules/*' -not -path './.git/*')
for f in "${json[@]}"; do
  node -e "JSON.parse(require('fs').readFileSync(process.argv[1],'utf8'))" "$f" \
    && echo "OK  json  $f" || { echo "ERR json  $f"; fallos=1; }
done

mapfile -t js < <(find . -name '*.js' -not -path './node_modules/*' -not -path './.git/*')
for f in "${js[@]}"; do
  node --check "$f" && echo "OK  js    $f" || { echo "ERR js    $f"; fallos=1; }
done

mapfile -t html < <(find . -name '*.html' -not -path './node_modules/*' -not -path './.git/*')
if [ "${#html[@]}" -gt 0 ]; then
  npx --yes htmlhint@1 "${html[@]}" || fallos=1
fi

if [ -f scripts/validar-ciudades.js ]; then
  node scripts/validar-ciudades.js || fallos=1
fi

echo "JSON: ${#json[@]} · JS: ${#js[@]} · HTML: ${#html[@]}"
exit $fallos
