# noahedge.com

Personal site built with Next.js.

Supabase authentication is temporarily disabled. The navigation has no login
control, and `/auth/*` and `/protected/*` redirect to the homepage. Supabase
clients are disabled even when credentials are configured.

### Bape portrait history

Click a portrait in a person's profile modal to view their current and previous
portraits. Portrait data lives in `lib/data/BapeProfiles.ts`.

When replacing `avatarUrl`, first copy the old image into `portraitHistory`
(newest first), including its `addedOn`, `isAiGenerated`, and `swappedOutOn`
date. Then update `avatarUrl`, `avatarAddedOn`, and `avatarIsAiGenerated` for
the new portrait. Added dates can use `YYYY` or `YYYY-MM-DD`; swapped-out dates
use `YYYY-MM-DD`. Leave unknown added dates and AI
status unset, and use `swappedOutOn: null` for unknown replacement dates.
Only portraits explicitly marked `isAiGenerated: true` (or
`avatarIsAiGenerated: true` for the current image) receive an AI label.

Example historical entry:

```ts
portraitHistory: [
  {
    imageUrl: "/images/players/previous-portrait.webp",
    addedOn: "2025-01-15",
    swappedOutOn: "2026-10-06",
    isAiGenerated: true,
  },
],
```

### Use a Google Drive photo on the site

1. In Drive, open **Share** and set **General access** to **Anyone with the
   link** with the **Viewer** role. Only do this for photos intended for public
   viewing.
2. Copy the file ID from the share URL. In
   `https://drive.google.com/file/d/FILE_ID/view?usp=sharing`, it is the part
   between `/d/` and `/view`.
3. Paste that ID into `https://lh3.googleusercontent.com/d/FILE_ID`. Open the
   resulting URL in a private browser window. It should show the image itself
   without a sign-in prompt, Drive viewer, or download.
4. Use the direct URL as the image source. For the 2026 Olympics photo, set
   `imageOfTheDay` in `lib/data/olympics/olympics-2026.ts`.
5. The existing Next.js image configuration allows HTTPS URLs on
   `lh3.googleusercontent.com` with paths matching `/d/*` and no query string.
   Reuse that rule for gallery photos. Open the page and check the new image.

The `lh3.googleusercontent.com` URL format is unofficial, so verify each link
before publishing. If it stops loading, check the file's sharing settings or
serve a copy from the site's `public/` folder.

To restore authentication, set `supabaseEnabled` to `true` in
`lib/supabase/env.ts` and restore the authentication control in
`components/site-nav.tsx`. The existing integration and dependencies are retained.

## Live Gameday scoring

Supabase PostgreSQL stores shots, scorer sessions, and admin reset backups. Live scoring uses the website’s team PINs and admin passcode. It can run with the website’s Supabase Auth integration disabled.

1. In the Supabase project SQL Editor, run [the live-scoring migration](supabase/migrations/20261224000100_beerpong_live_scoring.sql). The database starts with no recorded shots.
2. Set the production server environment variables in Vercel:
   - `BEERPONG_SUPABASE_URL` to the project's API URL.
   - `BEERPONG_SUPABASE_SECRET_KEY` to the server-only Supabase Secret key.
   - Keep `BEERPONG_TEAM_PASSCODES` and `BEERPONG_ADMIN_PASSCODE` set to the existing scoring credentials.
3. Deploy and verify public scoreboard reads, both teams’ PIN unlocks, and admin reset. After verification, remove the old Drive environment variables and archive the Apps Script deployment.

The scoring tables use a private schema. Only the Supabase server role can call the scoring routines. The private tracker refreshes after a team unlocks it, and the public scoreboard shares one cached request per Gameday. Admin reset writes a backup and clears the game in one database transaction, then ends the scoring sessions for that fixture.
