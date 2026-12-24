#!/bin/bash
# Scrub check for a program site folder. Run from hs-programs:
#   bash scrub.sh <folder>        for example: bash scrub.sh _template
# Looks through the site's source (src, public, index.html, the config files)
# and its built dist for anything left over from the two model sites.
# The only allowed mention of the designer is the footer credit
# "Main Line Web Design". Ends with "SCRUB: 0 hits" when the folder is clean.
# /usr/bin/grep on purpose: the shell's own grep may skip ignored folders (dist).

dir="${1:-_template}"
if [ ! -d "$dir" ]; then echo "No such folder: $dir"; exit 2; fi
cd "$dir" || exit 2

G=/usr/bin/grep
hits=0

# 1. Names and words. -i: any case. Word edges keep "spaces" and "programs" out.
WORDS='spring[ -]?ford|springford|\brams?\b|ram country|dempsey|royersford|sframsbball|\baces\b|aceshoops|acesbasketball|lower merion|\bkobe\b|downer|central league|ardmore|pioneer athletic|firebase|firestore|vercel\.app'
# 2. Case sensitive marks and ids.
MARKS='\bPAC\b|\bLM\b|\bLMHS\b|sf_[a-z]|dba_|dba-|rams-navigate|__sfContent|AIza[0-9A-Za-z_-]{20,}|G-[A-Z0-9]{8,}|UA-[0-9]{5,}'
# 3. Colors that belong to the model sites.
COLORS='#060c1a|#0d1830|#142448|#14224f|#040913|#2c4a9a|#c9aa5b|#ebddae|#8e7431|#e9edf5|#97a2ba|#5bd08a|#f08a8a|#0b1532|#c4ccdd|#1a2b63|#b39446|#d5dbe8|#c9d0df|#850037|#840036|#6b002c|#c9a44a|#9e0040|#0a0005|#0d0008|#2a0018|#4a001e|rgba\(132, ?0, ?54|rgba\(201, ?164, ?74|rgba\(201, ?170, ?91'

targets=""
for t in src public index.html vite.config.js vercel.json TEMPLATE.md research dist; do
  if [ -e "$t" ]; then targets="$targets $t"; fi
done

scan() { # label, flags, pattern
  out=$($G -rEno $2 --binary-files=text -e "$3" $targets 2>/dev/null | cut -c1-160)
  if [ -n "$out" ]; then
    echo "== $1 =="
    echo "$out" | head -40
    n=$(echo "$out" | wc -l | tr -d ' ')
    hits=$((hits + n))
  fi
}
scan "names and words" "-i" "$WORDS"
scan "marks and ids" "" "$MARKS"
scan "model site colors" "-i" "$COLORS"

# 4. "Main Line" anywhere except the credit "Main Line Web Design".
ml=$($G -rEnoi --binary-files=text -e 'main line( web design)?' $targets 2>/dev/null | $G -vi 'main line web design$' | cut -c1-160)
if [ -n "$ml" ]; then echo "== Main Line outside the credit =="; echo "$ml" | head -20; n=$(echo "$ml" | wc -l | tr -d ' '); hits=$((hits + n)); fi

# 5. Hex colors outside theme.css (page styles must read the theme variables).
if [ -d src ]; then
  hx=$($G -rEno --include='*.css' --include='*.jsx' --include='*.js' -e '#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b' src 2>/dev/null | $G -v '^src/theme.css' | $G -vE ':#(000|111|fff|FFF)$' | cut -c1-160)
  if [ -n "$hx" ]; then echo "== hex colors outside src/theme.css =="; echo "$hx" | head -20; n=$(echo "$hx" | wc -l | tr -d ' '); hits=$((hits + n)); fi
fi

# 6. Dashes used as punctuation: a long dash anywhere in the source, and " - "
#    between words in the data files. (Hyphens in scores, records and seasons
#    are fine. Page text is also checked in the browser, see TEMPLATE.md.)
if [ -d src ]; then
  ds=$($G -rEn --include='*.jsx' --include='*.js' --include='*.css' -e '—|–' src index.html 2>/dev/null | cut -c1-160)
  dd=$($G -rEn -e '[A-Za-z,.] - [A-Za-z]' src/data 2>/dev/null | cut -c1-160)
  if [ -n "$ds$dd" ]; then echo "== dashes as punctuation =="; echo "$ds"; echo "$dd"; hits=$((hits + 1)); fi
fi

echo "SCRUB: $hits hits in $dir (scanned:$targets)"
[ "$hits" -eq 0 ]
