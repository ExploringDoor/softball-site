Rebuild js/fall-2026.js (Empire's real fall results from the USSSA tournament pages).

1. Pull every Island fall 2026 division with an Empire Express team (uses the league-platform USSSA readers):
   cd ~/Desktop/league-platform && ./node_modules/.bin/tsx <this folder>/pull-empire.ts /tmp/empire-fall.json
2. Turn it into the site's data file:
   python3 -I <this folder>/to-js.py /tmp/empire-fall.json <empire folder>/js/fall-2026.js
3. Bump fall-2026.js?v= on scores.html, tournament.html and team.html.

Champion and runner up come from the host's posted USSSA placings (they win over the bracket drawing).
Read only: public USSSA game center data. Kept off the live site by .vercelignore.
