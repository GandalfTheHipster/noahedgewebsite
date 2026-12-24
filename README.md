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

Google Drive holds one JSON score file per game. The Apps Script creates files on the first successful team unlock and uses the uploaded Game 4 JSON if present. A Drive lock serializes score changes and revision checks reject stale requests. Admin resets save a copy in `resets/YYYY-MM-DD/` using the Perth date before clearing the game and ending scoring sessions.

### Google Apps Script

1. Use a Drive folder restricted to trusted league organizers. If importing the existing Game 4 file, keep its name `gameday-1-game-4.json`.
2. Put [Code.gs](scripts/beerpong-drive/Code.gs) in a standalone Apps Script project. Set script properties `GAME_FOLDER_ID` and `BRIDGE_SECRET` (a random secret of at least 32 characters). `GAME_FILE_ID` is optional and can point to an existing Game 4 JSON file within the scoring folder.
3. Deploy as a web app executing as the owner, with **Anyone** access so the Next.js server can call it. The script checks the bridge secret before any Drive access. Authorize Drive access as the project owner.
4. Set server-only variables on the website host:
   - `BEERPONG_DRIVE_SCRIPT_URL` to the Apps Script `/exec` URL.
   - `BEERPONG_DRIVE_BRIDGE_SECRET` to the script's `BRIDGE_SECRET`.
   - `BEERPONG_TEAM_PASSCODES` to a JSON object keyed by `DEM`, `TAP`, `HAR`, `TUR`, `KOB`, and `PCK`, with six-digit strings as values.
   - `BEERPONG_ADMIN_PASSCODE` to the separate admin passcode.

The private tracker refreshes after a team unlocks it. It waits two seconds after each request and skips background tabs. The public scoreboard shares one cached request per Gameday and shows cups remaining and game status. Team PINs are required to record shots, and the admin passcode is required for a reset. Refreshing uses a short shared cache and never edits the JSON. Existing locally recorded games can be imported by uploading their JSON files under the same naming convention before the first unlock. Keep Drive editing access restricted if team passcodes are intended to gate access to scores.
