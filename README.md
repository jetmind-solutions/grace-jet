# Jeith & Gracious — Online Invitation

January 16, 2027 · 3:00 PM · Westwood Farm, Care, Tarlac City

## The easiest way to send invitations

Open **https://jetmind-solutions.github.io/grace-jet/links/** on your phone. Type the person's name, then tap
**Copy message** next to the right invitation and paste it in Messenger. The name and their personal link
are already in the message. Send the invitation picture and the Details picture first.

## All the links

| Who | Seats | Link (add `?to=Name` for "Dear Name,") |
|---|---|---|
| Guest | 1 – 5 | `/guest-1/` … `/guest-5/` |
| Ninong | 1 – 5 | `/ninong-1/` … `/ninong-5/` |
| Ninang | 1 – 5 | `/ninang-1/` … `/ninang-5/` |
| Groomsmen | 1 – 5 | `/groomsmen-1/` … `/groomsmen-5/` |
| Bridesmaids | 1 – 5 | `/bridesmaids-1/` … `/bridesmaids-5/` |
| Mr. and Mrs. Parazo (Ruel & Jeny Lyn) | seats of honor (2) | `/mr-and-mrs-parazo/` |
| Ptr. Ricky De Guzman | seat of honor | `/ptr-ricky/` |
| Tita Beth (Mrs. Erlinda De Guzman) | seat of honor | `/tita-beth/` |
| Generous Lency "Glen" De Guzman (in America) | with us in spirit | `/generous-lency/` |
| Glorious Gail De Guzman | seat of honor | `/glorious-gail/` |

All start with `https://jetmind-solutions.github.io/grace-jet`.

- **Guest, Ninong, Ninang pages** have the RSVP form, the attire guide and the gift note.
- **Groomsmen and Bridesmaids pages** have no RSVP and no color motif. They show the seats reserved,
  a thank-you note, and the Mendoza Gown fitting details (Tarlac City Public Market, F. Tañedo St., back of Chowking).
- **Family pages** are personal letters with a **Seat of Honor**. No RSVP, attire or gift note.

To change a family member's seats: edit the number in `PAGES` in `tools/build_pages.py`, run
`python3 tools/build_pages.py website`, and re-upload that page.

---

## Step 1 — Put the website on GitHub (10 min)

1. Open your repository **`jetmind-solutions/grace-jet`** on GitHub (it must be public for free GitHub Pages).
2. Upload **everything inside the `website` folder** (not the folder itself) to the repository's main branch.
   *If GitHub's web uploader complains about many files, upload `assets` in a second batch.*
3. Repository **Settings → Pages → Source: Deploy from a branch → Branch: `main` / `(root)` → Save.**
4. Wait 1–2 minutes, then open https://jetmind-solutions.github.io/grace-jet/guest-2/

> If you ever move the site to another address, change `SITE_URL` in `tools/build_pages.py` and rebuild
> (it's used for the link previews in Messenger and for the links in the messages).

## Step 2 — Connect the RSVP to Google Sheets (10 min)

1. Create a new Google Sheet, name it **Jeith & Gracious RSVP**.
2. **Extensions → Apps Script.** Delete what's there, paste all of `google-apps-script/Code.gs`, click Save.
3. Choose **`setup`** in the function dropdown → **Run** → allow the permissions
   (Google says the app isn't verified: click *Advanced → Go to project*; it's your own script).
   This creates the tabs **Guests**, **Ninong**, **Ninang**, **Invite List** and **Summary**.
4. **Deploy → New deployment → Web app** · Execute as: **Me** · Who has access: **Anyone** → **Deploy**
   → copy the **Web app URL** (ends with `/exec`).
5. Paste it into `website/assets/config.js`:
   ```js
   rsvpScriptUrl: "https://script.google.com/macros/s/AKfy.../exec",
   ```
6. Upload `config.js` to GitHub, wait 2–3 minutes, open **/links/** and tap **Test connection**.
   It checks the whole chain by itself (sheet answers → a reply is saved in the right tab →
   the Invite List updates → the test rows are removed). You need to see **All good!** before sending.
   If it says *Not working yet*, the message tells you what to check (almost always: access must be **Anyone**,
   and the URL must end in **/exec**).

> If you edit `Code.gs` later: **Deploy → Manage deployments → ✏ → Version: New version → Deploy** (same URL).

### Why the connection is reliable
- A guest only sees **"confirmed"** after the sheet itself answers that the reply was saved. If anything fails,
  they see an error and the suggestion to just reply "Yes" on Messenger, never a false confirmation.
- If the first send's answer can't be read, the page asks the sheet whether the reply arrived, and if not,
  sends it again through a second route. The same person is never added twice.
- This was tested against your actual `Code.gs` in an Apps Script look-alike with normal and broken
  connections (lost send, blocked answer, wrong deployment setting, sheet error).

## How the sheet works

- A reply from a **guest** link goes to the **Guests** tab, a **ninong** link to **Ninong**, a **ninang** link to **Ninang**.
- If someone changes their answer on the same phone, their row is updated (no duplicates).
- **Messenger replies** ("Yes", "Oo", "Opo"): add one row in the right tab. Type the name, pick
  **Attending** and **Messenger**, and enter the seats.
- **Invite List** fills itself: every time you tap **Copy message** on the `/links/` page (after the sheet is
  connected), that person is listed with their group, seats and the date. Its **Reply status** column turns
  to *Replied* when their RSVP arrives and shows *Not yet* for those to remind. Groomsmen, bridesmaids and
  family show *No RSVP needed*.
- **Summary** = total seats confirmed (your caterer headcount), seats per tab, attending / not attending
  per tab, replies via Messenger, invitations sent, still waiting for a reply.

> Connect the sheet **before** you start sending, so the Invite List catches everyone.

## Gifts

Every guest, Ninong, Ninang, groomsman and bridesmaid page shows the gift note, your GCash QR, and
your GCash number **0968-308-8640 (Jeith Ruelson M. Parazo)** with a *Copy number* button.

## Other settings in `assets/config.js`

- `rsvpBy` — last day to reply (currently **January 5, 2027**).
- `mapsUrl` — for an exact pin, open Westwood Farm in Google Maps → Share → paste the link here.
- `musicFile` — `music.mp3` (*I Choose You*, karaoke version). Replace the file to change the song, or set `""` for none.
- `messengerUrl` — optional, e.g. `https://m.me/your.username` to show a "Message us" button.

## How each invitation page flows

1. Cover with wax seal → **Open invitation** (starts the music)
2. Names over the scenery video → the invitation → Bible verse
3. Personal note (sponsor request, groomsman/bridesmaid thank-you, or family letter)
4. Seats reserved + countdown (+ **Reply** button on RSVP pages)
5. Photo slideshow → When & where → Attire or fitting → Gift note
6. **R.S.V.P.** card (guest / ninong / ninang pages only)
7. More photos → footer (Powered by JetMind Solutions Enterprises)

## What's in this folder

```
website/                 → upload to GitHub
  index.html             → general invitation (1 guest seat)
  guest-*, ninong-*, ninang-*, groomsmen-*, bridesmaids-*, mr-and-mrs-parazo, ptr-ricky, tita-beth, generous-lency, glorious-gail
  links/                 → your "Send invitations" helper page
  assets/config.js       → the settings you edit
google-apps-script/Code.gs
tools/build_pages.py     → regenerates all pages, the links page and the messages (+ template.html, hub.html)
messenger-messages.txt   → every message, ready to copy
graphics/                → invitation and Details pictures for Messenger
```
