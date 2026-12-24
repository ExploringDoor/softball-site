# Edit kit

Lets a client change the words and pictures on their own site, right on the page, from a phone.
"Admin" in the footer, sign in once, press Change this page, tap a dotted box, type or pick a picture, Save. There is an Undo.

Adam asks for it like this: **"add edit kit for ____ site"**. This file is what to do then.

## What it fits

- A plain static site (HTML, CSS, JS) that is its own Vercel project, with the site folder as the project root.
- Not for Next.js or Firebase apps (the league platform, STS/STX engine): those have their own admin.
- A site that already has a hand-built editor (Clark Legion, D-1 Elite) keeps its own. Do not install over it.

## What the client can and cannot change

Can: any words in the page body (inside `<main>`, or the whole body if there is no `<main>`), and any picture that is an `<img>` at least 48px wide. A changed picture changes everywhere that same picture is used. Words change on the one page.

Cannot: the menu, header, buttons, form fields, background pictures set in CSS, prices or anything else marked `data-noedit`, adding or removing whole sections, and anything a script works out (a total, a countdown).

Before installing, look through the site for words that must not be hand-edited (prices that feed math, dates that feed a calendar file, legal lines, "sample" labels) and put `data-noedit` on them, or list their selectors in `window.EDITKIT = { skip: '.price, .legal' }` in a script tag before the kit script.

## Steps

1. **Read the site first.** Which folder is served, is there a `vercel.json`, an `api/` folder, a build step? Run the check: `node install.mjs <site folder> --name "Site Name" --check`. Fix or think through every WARNING.
2. **Install:** `node install.mjs <site folder> --name "Site Name"` (`--home` if the home page is not `index.html`).
3. **Match the look (optional):** in the site's css set `:root { --ek-ink: <dark bar color>; --ek-accent: <the site's accent> }`. Leave the boxes dotted.
4. **Test on the Mac:** `node dev-server.mjs` in the site folder (or add a launch entry), sign in at `/edit.html` with the password `test`. At phone width: change words on two pages, swap a picture, Save, look at the pages signed out, press Undo. Check that every page still looks and works the same when signed out, and that nothing scrolls sideways. Delete `.local-store` when done.
5. **Vercel, from a folder linked to the site's project:**
   - storage: `npx --yes vercel blob create-store <site>-edits --access public --yes --environment production`
   - password: ask Adam what it should be (never invent one silently, never print it). Save it in a private file outside the deployed folder, then pipe it in: `... | npx --yes vercel env add ADMIN_PASSWORD production` (`--force` to replace one).
   - deploy the way that site is normally deployed. `git fetch` first. `dev-server.mjs`, `.local-store` and `.env*` must be in `.vercelignore` (the installer adds them).
6. **Check live:** `/api/live` answers 200 with `window.EKLIVE=null;`, a wrong password gets 401 from `/api/content`, the right one gets `{"ok":true}`, `/dev-server.mjs` and `/package.json` are not served. Do one save and one undo through the API, then tell Adam the test saves are in the history and ask before deleting them (the Vercel CLI will not delete a blob without a person's yes: `vercel blob delete <path> --confirm-name <path>` with `BLOB_READ_WRITE_TOKEN` set from `vercel env pull`).
7. **Tell Adam** what the client can and cannot change on this site, what was not checked (a real phone), and where the password is kept.

## How it works

- `ek/edit-kit.js` runs on every page. It reads `window.EKLIVE` (from `/api/live`, a small script cached at Vercel's edge) and puts saved words and pictures on the page. Words are keyed by page name plus a hash of the original words, pictures by a hash of the original address. If the original words are later changed in the HTML, that one saved change quietly stops applying, which is the safe way to fail.
- `api/content.mjs` checks the password and saves. Every save is a new file in the site's Blob store; Undo publishes the older one again. Pictures are shrunk to 1600px on the phone and stored in the same Blob store.
- `api/_store.mjs` only ever stores plain words and addresses in the site's own Blob store.

## Known limits

- A visitor's browser loads the original picture for an instant before the new one shows.
- A new picture fills the old picture's box (`object-fit: cover`, aimed a little above center). A very different shape gets cropped, so check for cut heads.
- A save shows at once on the phone that made it. Other visitors can see the old version for one more page load.
- Pressing Undo twice brings the change back.
- For a site drawn by a script from one data file, words that appear on many pages are better handled the D-1 way (`d1-elite-washington/js/live.js`): marks on the data, so one change shows everywhere.

## Files

- `install.mjs`: the installer. Safe to run again to update a site to a newer kit.
- `kit/`: what gets copied into a site.
- `test-site/`: a three page throwaway site for trying changes to the kit (`node test-site/dev-server.mjs 4350`).
