#!/bin/bash
# Billig koll: visar bara det som är nytt sedan förra kollen.
cd "$(dirname "$0")/.." || exit 1
S="${KOLL_STATE:-$HOME/.mv_koll_state}"; touch "$S"
git pull -q --rebase 2>/dev/null || git pull -q
lastN=$(grep -oP '^n=\K\d+' "$S"); lastV=$(grep -oP '^v=\K\d+' "$S")
topN=$(grep -oP '^### #\K\d+' BREVLADA.md | sort -n | tail -1)
topV=$(grep -oP '^### v\K\d+' LOGG.md | sort -n | tail -1)
echo "brevlåda #${lastN:-?}→#$topN · logg v${lastV:-?}→v$topV"
if [ -n "$lastN" ] && [ "$topN" -gt "$lastN" ]; then
  awk -v n="$lastN" '/^### #[0-9]+/{m=$2;sub("#","",m);p=(m+0>n)} p' BREVLADA.md | cut -c1-300
fi
if [ -n "$lastV" ] && [ "$topV" -gt "$lastV" ]; then
  awk -v n="$lastV" '/^### v[0-9]+/{m=$2;sub("v","",m);p=(m+0>n)} /^### v/&&!p&&s{exit} p{s=1;print}' LOGG.md | grep -v '^\*\*Filer' | cut -c1-200
fi
for k in 7 8; do grep -q "^$k\. \*\*" BREVLADA.md || echo "VARNING: regel $k saknas"; done
printf 'n=%s\nv=%s\n' "$topN" "$topV" > "$S"
