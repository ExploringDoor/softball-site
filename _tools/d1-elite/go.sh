#!/bin/bash
# usage: go.sh <folder> <vercel project name>   (run from a scratch folder holding a git archive copy)
cd "$(dirname "$0")/$1" || exit 1
printf '_shots\ndev-server.mjs\n.env*\nSOURCES.md\n' > .vercelignore
npx --yes vercel project add "$2" --scope adammiller22-4647s-projects < /dev/null 2>&1 | tail -1
npx --yes vercel link --yes --project "$2" --scope adammiller22-4647s-projects < /dev/null 2>&1 | tail -1
rm -f .env.local
npx --yes vercel deploy --prod --yes --scope adammiller22-4647s-projects < /dev/null 2>&1 | tail -3
rm -f .env.local
