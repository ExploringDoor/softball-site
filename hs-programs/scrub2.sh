#!/bin/bash
# Scrub check for the sites built from _template2. Run from hs-programs:
#   bash scrub2.sh <folder>
# Looks for anything left over from the model sites or the placeholder program,
# colors outside theme.css, long dashes and missing safety tags.
# A real word that trips it (a true opponent, a real mascot) goes in <folder>/scrub.allow,
# one plain regular expression per line, with a comment line above it saying why.
# The "Built by a coach who uses it" block in src/pages/StatsPage.jsx is the only place
# the owner's own program may be named; the script checks it is there exactly once.
# Ends with "SCRUB: 0 hits" when the folder is clean.
dir="${1:?usage: bash scrub2.sh <folder>}"
HERE="$(cd "$(dirname "$0")" && pwd)"
cd "$HERE/$dir" || { echo "No such folder: $dir"; exit 2; }
G=/usr/bin/grep
hits=0
ALLOW=$(mktemp "${TMPDIR:-/tmp}/scrub.XXXXXX")
if [ -f scrub.allow ]; then $G -vE '^[[:space:]]*(#|$)' scrub.allow > "$ALLOW"; fi
keep() { if [ -s "$ALLOW" ]; then $G -vE -f "$ALLOW"; else cat; fi; }
report() { # label, text
  if [ -n "$2" ]; then
    echo "== $1 =="; echo "$2" | head -30
    n=$(echo "$2" | wc -l | tr -d ' '); hits=$((hits + n))
  fi
}
SRC=""
for t in src public index.html vite.config.js vercel.json; do [ -e "$t" ] && SRC="$SRC $t"; done

# 1. The model sites. Case does not matter.
WORDS='spring[ -]?ford|\brams?\b|ram country|dempsey|royersford|sframsbball|\baces\b|aceshoops|acesbasketball|lower merion|\bkobe\b|downer|ardmore|pioneer athletic|firebase|firestore'
report "names from the model sites" "$($G -rEnoi --binary-files=without-match -e "$WORDS" $SRC 2>/dev/null | $G -v '^src/pages/StatsPage.jsx' | keep | cut -c1-170)"

# 2. The placeholder program.
report "placeholder words" "$($G -rEnoi --binary-files=without-match -e 'zephyrs?|sampleville|template high|lorem ipsum|example\.com|placeholder-|chris sample|\bTODO\b|\bFIXME\b' $SRC 2>/dev/null | keep | cut -c1-170)"

# 3. The builder's block: exactly once, nowhere else.
if [ -f src/pages/StatsPage.jsx ]; then
  n=$($G -c "assistant coach at Lower Merion High School and I built and run aceshoops.com" src/pages/StatsPage.jsx)
  [ "$n" = "1" ] || report "builder block" "found $n times in StatsPage.jsx, should be 1"
fi

# 4. Hex colors outside theme.css.
report "hex colors outside src/theme.css" "$($G -rEno --include='*.css' --include='*.jsx' --include='*.js' -e '#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b' src 2>/dev/null | $G -v '^src/theme.css' | $G -vEi ':#(000|111|fff)$' | keep | cut -c1-170)"

# 5. Dashes as punctuation.
report "long dashes" "$($G -rEn --include='*.jsx' --include='*.js' --include='*.css' --include='*.html' -e '—|–' src index.html 2>/dev/null | keep | cut -c1-170)"
report "spaced hyphen as punctuation in the data" "$($G -rEn -e '[A-Za-z,.] - [A-Za-z]' src/data 2>/dev/null | keep | cut -c1-170)"

# 6. Contact details that do not belong on a sample site.
report "phone numbers or personal email" "$($G -rEno --binary-files=without-match -e '\(?[0-9]{3}\)?[-. ][0-9]{3}[-. ][0-9]{4}\b|[A-Za-z0-9._%+-]+@(gmail|yahoo|hotmail|aol|icloud|verizon|comcast|outlook)\.[a-z]+' src index.html 2>/dev/null | keep | cut -c1-170)"

# 7. Search engines stay out, and vercel.json keeps its shape.
$G -q 'noindex, nofollow' index.html || report "noindex" "missing in index.html"
$G -q 'noindex, nofollow' vercel.json || report "noindex" "missing in vercel.json"
$G -q 'cleanUrls' vercel.json && report "vercel.json" "cleanUrls must not be there"

# 8. Link preview picture.
[ -f public/og.jpg ] || report "link preview" "public/og.jpg is missing"

# 9. Pictures: too heavy, or never used.
if [ -d public ]; then
  report "pictures over 450 KB" "$(find public -type f \( -name '*.jpg' -o -name '*.png' -o -name '*.webp' \) -size +450k -exec ls -la {} \; | awk '{print $5, $NF}')"
  un=""
  for f in $(find public -type f \( -name '*.jpg' -o -name '*.png' -o -name '*.webp' -o -name '*.svg' \) | sed 's#^public##'); do
    $G -rqF -- "$f" src index.html vite.config.js 2>/dev/null || un="$un$f
"
  done
  un=$(printf '%s' "$un" | $G -v '^/og.jpg$' | keep)
  report "pictures nobody uses" "$un"
fi

# 10. Anything a page asks for that is not there.
miss=""
for f in $($G -rhvE "^[[:space:]]*(//|\*|/\*)" src 2>/dev/null | $G -oE "[\"'(]/(photos|logos|img)/[A-Za-z0-9_./-]+\.(jpg|jpeg|png|webp|svg)" | cut -c2- | sort -u); do [ -f "public$f" ] || miss="$miss$f
"; done
report "pictures asked for but missing" "$(printf '%s' "$miss" | keep)"
rm -f "$ALLOW"
echo "SCRUB: $hits hits in $dir"
[ "$hits" -eq 0 ]
