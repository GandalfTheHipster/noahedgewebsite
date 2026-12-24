const assert = require("node:assert/strict")
const { readFileSync } = require("node:fs")
const { join } = require("node:path")
const { test } = require("node:test")
const vm = require("node:vm")

const source = readFileSync(join(__dirname, "Code.gs"), "utf8")
const digest = (value) => value.repeat(64)
const pilot = { fixture: "1-4", teams: ["TUR", "PCK"], revision: 0, shots: [] }

function bridge() {
  const properties = new Map([["BRIDGE_SECRET", "private"], ["GAME_FOLDER_ID", "folder"], ["GAME_FILE_ID", "pilot"]])
  const cache = new Map()
  const files = new Map([["pilot", { name: "gameday-1-game-4.json", text: JSON.stringify(pilot) }]])
  const backups = []
  let reads = 0
  let writes = 0
  let backupFails = false

  function getFileById(id) {
    const file = files.get(id)
    assert.ok(file, "file must exist")
    return {
      getId: () => id,
      getBlob: () => ({ getDataAsString: () => { reads++; return file.text } }),
      setContent: (text) => { writes++; file.text = text },
    }
  }

  const backupFolder = {
    getFoldersByName: () => ({ hasNext: () => false }),
    createFolder: () => backupFolder,
    createFile: (name, text) => {
      if (backupFails) throw new Error("Drive write failed")
      backups.push({ name, score: JSON.parse(text) })
    },
  }
  const folder = {
    ...backupFolder,
    getFilesByName: (name) => {
      const matches = [...files].filter(([, file]) => file.name === name)
      return { hasNext: () => matches.length > 0, next: () => getFileById(matches.shift()[0]) }
    },
    createFile: (name, text) => {
      const id = String(files.size + 1)
      files.set(id, { name, text })
      return getFileById(id)
    },
  }

  const context = vm.createContext({
    PropertiesService: {
      getScriptProperties: () => ({
        getProperty: (key) => properties.get(key),
        getProperties: () => Object.fromEntries(properties),
        setProperty: (key, value) => properties.set(key, value),
        deleteProperty: (key) => properties.delete(key),
      }),
    },
    LockService: { getScriptLock: () => ({ tryLock: () => true, releaseLock: () => {} }) },
    CacheService: { getScriptCache: () => ({
      get: (key) => cache.get(key),
      put: (key, value, ttl) => { assert.equal(ttl, 2); cache.set(key, value) },
      remove: (key) => cache.delete(key),
    }) },
    DriveApp: { getFileById, getFolderById: () => folder },
    Utilities: { formatDate: () => "2027-02-27" },
    MimeType: { PLAIN_TEXT: "text/plain" },
    ContentService: {
      createTextOutput: (json) => ({ setMimeType: () => json }),
      MimeType: { JSON: "application/json" },
    },
  })
  vm.runInContext(source, context)
  return {
    call: (overrides) => JSON.parse(context.doPost({
      postData: { contents: JSON.stringify({
        secret: "private", fixture: "1-4", teams: pilot.teams, team: "TUR", digest: digest("a"),
        ...overrides,
      }) },
    })),
    counts: () => ({ reads, writes, files: files.size }),
    backups,
    failBackup: () => { backupFails = true },
  }
}

test("unauthorized requests do not touch Drive, and failed PIN attempts are capped", () => {
  const { call, counts } = bridge()
  assert.equal(call({ action: "unlock", secret: "wrong", valid: true }).status, 403)
  assert.equal(call({ action: "read" }).status, 401)
  for (let attempt = 0; attempt < 5; attempt++) {
    assert.equal(call({ action: "unlock", valid: false }).status, 403)
  }
  assert.equal(call({ action: "unlock", valid: true }).status, 429)
  assert.deepEqual(counts(), { reads: 0, writes: 0, files: 1 })
})

test("unlocks reuse Game 4, create other fixtures lazily, and scope sessions to the game", () => {
  const { call, counts } = bridge()
  assert.equal(call({ action: "unlock", valid: true }).status, 200)
  assert.deepEqual(call({ action: "read" }).score, pilot)
  assert.deepEqual(counts(), { reads: 1, writes: 0, files: 1 })
  const other = { fixture: "2-7", teams: ["TUR", "KOB"] }
  assert.equal(call({ ...other, action: "read" }).status, 401)
  assert.equal(call({ ...other, action: "unlock", valid: true, digest: digest("b") }).status, 200)
  assert.equal(counts().files, 2)
  assert.equal(call({ ...other, action: "read" }).status, 401)
  assert.equal(call({ ...other, action: "read", digest: digest("b") }).score.fixture, "2-7")
})

test("polling is read-only, stale writes are rejected, and reset archives before revoking sessions", () => {
  const { call, counts, backups, failBackup } = bridge()
  assert.equal(call({ action: "unlock", valid: true }).status, 200)
  assert.equal(call({ action: "unlock", valid: true, digest: digest("b") }).status, 200)
  assert.equal(call({ action: "save", revision: 0, shot: "made" }).status, 200)
  assert.equal(call({ action: "save", revision: 0, shot: "missed", digest: digest("b") }).status, 409)
  assert.deepEqual(call({ action: "read", digest: digest("b") }).score.shots, ["made"])
  assert.equal(counts().writes, 1)
  assert.equal(call({ action: "reset", revision: 1, valid: true }).status, 200)
  assert.deepEqual(backups[0].score.shots, ["made"])
  assert.equal(call({ action: "read" }).status, 401)

  assert.equal(call({ action: "unlock", valid: true }).status, 200)
  assert.equal(call({ action: "save", revision: 2, shot: "missed" }).status, 200)
  failBackup()
  assert.equal(call({ action: "reset", revision: 3, valid: true }).status, 503)
  assert.deepEqual(call({ action: "read" }).score.shots, ["missed"])
})

test("the scoreboard is indexed from Drive and reflects resets without a team session", () => {
  const { call, counts } = bridge()
  assert.equal(call({ action: "scoreboard", round: 1, secret: "wrong" }).status, 403)
  assert.deepEqual(call({ action: "scoreboard", round: 2 }).games, [])
  assert.equal(call({ action: "scoreboard", round: 1 }).games[0].revision, 0)
  assert.equal(counts().reads, 1)
  assert.equal(call({ action: "unlock", valid: true }).status, 200)
  assert.equal(call({ action: "save", revision: 0, shot: "made" }).status, 200)
  const afterSave = counts().reads
  assert.deepEqual(call({ action: "scoreboard", round: 1 }).games[0].shots, ["made"])
  assert.equal(counts().reads, afterSave)
  assert.equal(call({ action: "reset", revision: 1, valid: true }).status, 200)
  const reset = call({ action: "scoreboard", round: 1 }).games[0]
  assert.equal(reset.revision, 2)
  assert.deepEqual(reset.shots, [])
})
