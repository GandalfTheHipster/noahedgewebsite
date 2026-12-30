# noahedge.com

Personal site built with Next.js.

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
    imageUrl: "https://lh3.googleusercontent.com/d/FILE_ID",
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
5. Use `DirectImage` and open the page to check the new image. The site serves
   image URLs directly with the Next.js image optimizer disabled.

The `lh3.googleusercontent.com` URL format is unofficial, so verify each link
before publishing. If it stops loading, check the file's sharing settings and file ID.

### BAPE portrait and gallery WebP copies

Keep the Drive URL in the portrait or gallery data. Save the two WebP copies in
`public/bape-media/` as `FILE_ID-thumb.webp` and `FILE_ID-large.webp`, then add
the ID to `lib/data/bape-media.json`. Keep the original aspect ratio. Use up to
320 pixels on the longest edge for portrait thumbnails and 600 pixels for
gallery thumbnails. The larger copies can use up to 1,200 pixels for portraits
and 1,440 pixels for gallery photos.

The grid and portrait cards use the thumbnail. The preview loads the larger
copy when opened. Entries without the WebP pair use the existing source URL.

## Live Gameday scoring

Supabase PostgreSQL stores shots, scorer sessions, and admin reset backups. Hold a team tile for three seconds and enter its passcode to open the scoring window. The header button reopens scoring in that team's games for up to 12 hours in the current tab. Signing in to another team replaces the current team. Hold the center score or “vs” for five seconds to open the admin reset form.

1. In the Supabase project SQL Editor, apply the pending Beer Pong migrations in timestamp order, starting with [live scoring](supabase/migrations/20261224000100_beerpong_live_scoring.sql) on a fresh database. Apply [shot attribution](supabase/migrations/20261230031221_beerpong_shot_attribution.sql) immediately before deploying the matching website build, between games. Both are required to accept attributed shots.
2. Set the production server environment variables in Vercel:
   - `BEERPONG_SUPABASE_URL` to the project's API URL.
   - `BEERPONG_SUPABASE_SECRET_KEY` to the server-only Supabase Secret key.
   - `BEERPONG_TEAM_PASSCODES` to a JSON object mapping team codes to distinct six-digit strings, such as `{"BAC":"123456","WIL":"654321"}`.
   - `BEERPONG_ADMIN_PASSCODE` to the existing admin reset credential.
3. Deploy and verify public scoreboard reads, scoring from both team tiles, and admin reset. After verification, remove the old Drive environment variables and archive the Apps Script deployment.

The scoring tables use a private schema. Only the Supabase server role can call the scoring routines. The private tracker refreshes after a team unlocks it, and the public scoreboard shares one cached request per Gameday. Admin reset writes a backup and clears the game in one database transaction, then ends the scoring sessions for that fixture.

The first player on each team's roster is selected for its opening shot. Multi-player teams can change that selection and choose a shooter for each later attempt. When a team calls a shuffle, the scorer can credit a different teammate. The game dialog shows team and player stats and a shot log with cup positions, rack formations, and shuffle callers. The [2027 stats page](/beerpong/stats) totals regular-season and playoff shooting. Earlier shots with unknown players still count toward team totals.
