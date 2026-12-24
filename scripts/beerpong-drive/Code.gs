const SHOT_TYPES = ["made", "missed", "redemption-made", "redemption-missed"];
const TEAM_CODES = ["DEM", "TAP", "HAR", "TUR", "KOB", "PCK"];
const SESSION_HOURS = 12;
const REFRESH_SECONDS = 2;

function doPost(event) {
  try {
    const body = event.postData.contents;
    if (body.length > 4096) return reply_({ status: 400 });
    const input = JSON.parse(body);
    const props = PropertiesService.getScriptProperties();
    const secret = props.getProperty("BRIDGE_SECRET");
    if (!secret || input.secret !== secret) return reply_({ status: 403 });

    const lock = LockService.getScriptLock();
    if (!lock.tryLock(3000)) return reply_({ status: 503 });
    try {
      return reply_(handle_(input, props));
    } finally {
      lock.releaseLock();
    }
  } catch {
    return reply_({ status: 503 });
  }
}

function scoreboard_(round, props) {
  if (!/^[12]$/.test(String(round))) return { status: 400 };
  const saved = props.getProperties();
  const fixtures = new Set(Object.keys(saved)
    .filter((key) => key.startsWith("file:" + round + "-"))
    .map((key) => key.slice(5)));
  if (String(round) === "1" && saved.GAME_FILE_ID) fixtures.add("1-4");

  const games = [];
  for (const fixture of fixtures) {
    const key = "public:" + fixture;
    const indexed = saved[key];
    let game;
    if (indexed && indexed !== "pending") {
      game = JSON.parse(indexed);
    } else {
      const id = saved["file:" + fixture] || (fixture === "1-4" && saved.GAME_FILE_ID);
      const score = JSON.parse(DriveApp.getFileById(id).getBlob().getDataAsString());
      if (!Array.isArray(score.teams) || !validScore_(score, fixture, score.teams)) continue;
      game = { fixture, revision: score.revision, shots: score.shots };
      indexScore_(props, game);
    }
    games.push(game);
  }
  return { status: 200, games };
}

function indexScore_(props, score) {
  const entry = JSON.stringify({ fixture: score.fixture, revision: score.revision, shots: score.shots });
  if (entry.length <= 8000) props.setProperty("public:" + score.fixture, entry);
}

function handle_(input, props) {
  if (input.action === "scoreboard") return scoreboard_(input.round, props);
  const { action, fixture, teams, team, digest, revision, shot, valid } = input;
  if (!["unlock", "read", "save", "reset"].includes(action)) return { status: 400 };
  if (typeof fixture !== "string" || !/^[12]-(?:[1-9]|[12][0-9]|30)$/.test(fixture)) return { status: 400 };
  if (!Array.isArray(teams) || teams.length !== 2 || teams[0] === teams[1] ||
      !teams.every((code) => TEAM_CODES.includes(code))) return { status: 400 };
  if (action !== "reset" && (!teams.includes(team) || !/^[a-f0-9]{64}$/.test(digest))) return { status: 400 };

  const sessionKey = "sessions:" + fixture + ":" + team;
  let sessions = [];
  if (action === "unlock" || action === "reset") {
    const status = checkAttempt_(props, action === "reset" ? "admin" : team, valid);
    if (status !== 200) return { status };
  }
  if (action !== "reset") {
    sessions = JSON.parse(props.getProperty(sessionKey) || "[]").filter((session) => session.expires > Date.now());
    if (action !== "unlock" && !sessions.some((session) => session.digest === digest)) return { status: 401 };
  }

  const cache = CacheService.getScriptCache();
  const cacheKey = "score:" + fixture;
  const cached = action === "read" && cache.get(cacheKey);
  let file;
  let current;
  if (cached) {
    current = JSON.parse(cached);
  } else {
    file = gameFile_(props, fixture, teams, action === "unlock");
    if (!file) return { status: 409 };
    current = JSON.parse(file.getBlob().getDataAsString());
    if (!validScore_(current, fixture, teams)) return { status: 503 };
    cache.put(cacheKey, JSON.stringify(current), REFRESH_SECONDS);
  }
  if (!validScore_(current, fixture, teams)) return { status: 503 };

  if (action === "unlock") {
    sessions.push({ digest, expires: Date.now() + SESSION_HOURS * 60 * 60 * 1000 });
    props.setProperty(sessionKey, JSON.stringify(sessions.slice(-5)));
    return { status: 200, score: current };
  }
  if (action === "read") return { status: 200, score: current };
  if (current.revision !== revision) return { status: 409 };

  let shots;
  if (action === "reset") {
    if (!current.shots.length) return { status: 409 };
    backup_(props, current);
    shots = [];
  } else {
    if (!SHOT_TYPES.includes(shot)) return { status: 400 };
    shots = [...current.shots, shot];
  }

  const next = { ...current, revision: current.revision + 1, shots };
  cache.remove(cacheKey);
  // Mark the index first so a failed index update can be repaired from Drive.
  props.setProperty("public:" + fixture, "pending");
  file.setContent(JSON.stringify(next, null, 2));
  indexScore_(props, next);
  cache.put(cacheKey, JSON.stringify(next), REFRESH_SECONDS);
  if (action === "reset") {
    for (const code of teams) props.deleteProperty("sessions:" + fixture + ":" + code);
  }
  return { status: 200, score: next };
}

function gameFile_(props, fixture, teams, create) {
  const property = "file:" + fixture;
  const id = props.getProperty(property) || (fixture === "1-4" && props.getProperty("GAME_FILE_ID"));
  if (id) return DriveApp.getFileById(id);
  if (!create) return null;

  const folder = DriveApp.getFolderById(props.getProperty("GAME_FOLDER_ID"));
  const [round, game] = fixture.split("-");
  const name = "gameday-" + round + "-game-" + game + ".json";
  const files = folder.getFilesByName(name);
  let file;
  if (files.hasNext()) {
    file = files.next();
    if (files.hasNext()) throw new Error("Duplicate game files: " + name);
  } else {
    file = folder.createFile(name, JSON.stringify({ fixture, teams, revision: 0, shots: [] }, null, 2), MimeType.PLAIN_TEXT);
  }
  props.setProperty(property, file.getId());
  return file;
}

function validScore_(score, fixture, teams) {
  return score.fixture === fixture && Array.isArray(score.teams) &&
    score.teams.join(",") === teams.join(",") && Array.isArray(score.shots) &&
    score.shots.every((shot) => SHOT_TYPES.includes(shot)) &&
    Number.isSafeInteger(score.revision) && score.revision >= score.shots.length;
}

function backup_(props, score) {
  const folder = DriveApp.getFolderById(props.getProperty("GAME_FOLDER_ID"));
  const now = new Date();
  const day = folder_(folder_(folder, "resets"), Utilities.formatDate(now, "Australia/Perth", "yyyy-MM-dd"));
  const backup = { ...score, resetAt: now.toISOString() };
  day.createFile("game-" + score.fixture + "-" + now.getTime() + ".json", JSON.stringify(backup, null, 2), MimeType.PLAIN_TEXT);
}

function checkAttempt_(props, scope, valid) {
  const key = "attempts:" + scope;
  const now = Date.now();
  const stored = JSON.parse(props.getProperty(key) || "null");
  const attempts = stored && stored.expires > now ? stored : { count: 0, expires: now + 600000 };
  if (attempts.count >= 5) return 429;
  if (valid === true) return 200;
  attempts.count++;
  props.setProperty(key, JSON.stringify(attempts));
  return 403;
}

function folder_(parent, name) {
  const matching = parent.getFoldersByName(name);
  return matching.hasNext() ? matching.next() : parent.createFolder(name);
}

function reply_(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
