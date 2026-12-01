// Unit tests for the source-check line: validation, slug mapping, formatting.
// Run: node --test src/scorecard.test.mjs (also picked up by build.sh / npm test).
import test from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { execFileSync } from "node:child_process"
import {
  loadScorecards, validateScorecards, pathToSlug, indexBySlug, wantsSourceCheck,
  formatSourceCheck, formatDate,
} from "../plugins/source-check/scorecard.mjs"

const FIXTURE = new URL("./fixtures/scorecards.fixture.json", import.meta.url).pathname
const fixture = () => JSON.parse(fs.readFileSync(FIXTURE, "utf8"))
const entryOf = (k) => fixture().pages[k]
const SQ1 = "Games/Space Quest/1986 - Space Quest I.md"
const KQ5 = "Games/King's Quest/1990 - King's Quest V.md"
const RISE = "Games/Strategy/1996 - The Rise & Rule of Ancient Empires.md"

test("formatting: all optional parts, entry uses partial/unchecked/corrections, ignores refs_now", () => {
  assert.equal(
    formatSourceCheck(entryOf(SQ1)),
    "Source check: 15 of 20 references confirmed · 1 unreachable · 0 contradicted · 2 partly supported · 2 not checked · last reviewed Dec 1, 2026 · 3 corrections made since",
  )
  assert.ok(!formatSourceCheck(entryOf(SQ1)).includes("99"))
})

test("formatting: clean page omits partial/unchecked/corrections; singular correction", () => {
  assert.equal(
    formatSourceCheck({ ...entryOf(KQ5), corrections: 0 }),
    "Source check: 18 of 18 references confirmed · 0 unreachable · 0 contradicted · last reviewed Nov 9, 2026",
  )
  assert.ok(formatSourceCheck(entryOf(KQ5)).endsWith("· 1 correction made since"))
  const noKey = { ...entryOf(KQ5) }
  delete noKey.corrections
  assert.ok(!formatSourceCheck(noKey).includes("correction"))
})

test("formatting: missing entry and no percentage/hallucination wording", () => {
  assert.equal(formatSourceCheck(undefined), "Source check: not yet scored")
  assert.equal(formatSourceCheck(null), "Source check: not yet scored")
  for (const k of Object.keys(fixture().pages)) assert.doesNotMatch(formatSourceCheck(entryOf(k)), /%|halluc/i)
})

test("formatDate has no timezone drift", () => {
  assert.equal(formatDate("2026-01-31"), "Jan 31, 2026")
  assert.equal(formatDate("2026-12-01"), "Dec 1, 2026")
})

test("schema mismatch throws; wrong shapes throw; fixture is valid", () => {
  assert.doesNotThrow(() => validateScorecards(fixture()))
  assert.throws(() => validateScorecards({ schema: 2, pages: {} }), /unsupported schema 2/)
  assert.throws(() => validateScorecards({ pages: {} }), /unsupported schema/)
  assert.throws(() => validateScorecards([]), /top level/)
  const bad = (mut) => { const d = fixture(); mut(d.pages[SQ1]); return d }
  assert.throws(() => validateScorecards(bad((e) => { e.refs_total = "20" })), /refs_total must be a non-negative integer/)
  assert.throws(() => validateScorecards(bad((e) => { e.refs_partial = -1 })), /refs_partial/)
  assert.throws(() => validateScorecards(bad((e) => { e.refs_unreachable = 1.5 })), /refs_unreachable/)
  assert.throws(() => validateScorecards(bad((e) => { delete e.refs_unchecked })), /refs_unchecked/)
  assert.throws(() => validateScorecards(bad((e) => { e.reviewed = "2026-13-40" })), /reviewed/)
  assert.throws(() => validateScorecards(bad((e) => { e.reviewed = "Dec 1" })), /reviewed/)
  assert.throws(() => validateScorecards(bad((e) => { e.corrections = "3" })), /corrections/)
  assert.throws(() => validateScorecards(bad((e) => { e.refs_supports = 21 })), /exceeds refs_total/)
  assert.throws(() => validateScorecards({ schema: 1, pages: { "Games/x": {} } }), /ending in \.md/)
})

test("loadScorecards: missing file => null; bad JSON and bad schema throw", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "sc-"))
  assert.equal(loadScorecards(path.join(dir, "nope.json")), null)
  const f = path.join(dir, "s.json")
  fs.writeFileSync(f, "{not json")
  assert.throws(() => loadScorecards(f), /invalid JSON/)
  fs.writeFileSync(f, JSON.stringify({ schema: 2, pages: {} }))
  assert.throws(() => loadScorecards(f), /unsupported schema/)
  assert.equal(loadScorecards(FIXTURE).schema, 1)
})

test("build gate script: exit 0 when absent, exit 1 with clear error on schema mismatch", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "sc-"))
  const script = new URL("../check-scorecards.mjs", import.meta.url).pathname
  execFileSync("node", [script, path.join(dir, "absent.json")])
  const f = path.join(dir, "s.json")
  fs.writeFileSync(f, JSON.stringify({ schema: 7, pages: {} }))
  assert.throws(() => execFileSync("node", [script, f], { stdio: "pipe" }), (e) => e.status === 1 && /unsupported schema 7/.test(String(e.stderr)))
})

test("path -> slug mapping: spaces, apostrophes, ampersands, year prefixes", () => {
  assert.equal(pathToSlug(SQ1), "games/space-quest/1986-space-quest-i")
  assert.equal(pathToSlug(KQ5), "games/king's-quest/1990-king's-quest-v")
  assert.equal(pathToSlug(RISE), "games/strategy/1996-the-rise-and-rule-of-ancient-empires")
  assert.equal(pathToSlug("Games/Sierra Pro Pilot/1998 - Sierra Pro Pilot '99.md"), "games/sierra-pro-pilot/1998-sierra-pro-pilot-'99")
  assert.equal(pathToSlug("Games/Fan Games/2002 - King's Quest II+ - Romancing the Stones.md"), "games/fan-games/2002-king's-quest-ii+-romancing-the-stones")
  assert.equal(pathToSlug("Games/Strategy/1996 - Birthright - The Gorgon's Alliance.md"), "games/strategy/1996-birthright-the-gorgon's-alliance")
  assert.equal(pathToSlug("Series/King's Quest Series.md"), "series/king's-quest-series")
  assert.equal(pathToSlug("Guides/Playing Sierra Games Today.md"), "guides/playing-sierra-games-today")
})

test("path -> slug mapping: unicode normalisation (NFD key equals NFC key)", () => {
  assert.equal(pathToSlug("Designers/André Lamothe.md"), pathToSlug("Designers/André Lamothe.md"))
})

test("indexBySlug keys by slug, keeps original key; duplicate slugs throw", () => {
  const idx = indexBySlug(fixture())
  assert.equal(idx.size, 3)
  assert.equal(idx.get("games/strategy/1996-the-rise-and-rule-of-ancient-empires").key, RISE)
  assert.equal(indexBySlug(null).size, 0)
  const d = fixture()
  d.pages["Games/Strategy/1996 - The Rise and Rule of Ancient Empires.md"] = d.pages[RISE]
  assert.throws(() => indexBySlug(d), /same page slug/)
})

test("wantsSourceCheck: content pages yes; home, tags, folder indexes, root pages no", () => {
  assert.equal(wantsSourceCheck({ slug: "games/space-quest/1986-space-quest-i", relativePath: SQ1 }), true)
  assert.equal(wantsSourceCheck({ slug: "designers/roberta-williams", relativePath: "Designers/Roberta Williams.md" }), true)
  assert.equal(wantsSourceCheck({ slug: "reference/awards", relativePath: "Reference/Awards.md" }), true)
  assert.equal(wantsSourceCheck({ slug: "index", relativePath: "index.md" }), false)
  assert.equal(wantsSourceCheck({ slug: "tags/adventure", relativePath: "tags/adventure.md" }), false)
  assert.equal(wantsSourceCheck({ slug: "games/index", relativePath: "Games/index.md" }), false)
  assert.equal(wantsSourceCheck({ slug: "games", relativePath: undefined }), false)
  assert.equal(wantsSourceCheck({ slug: "site-index", relativePath: "Site Index.md" }), false)
  assert.equal(wantsSourceCheck({ slug: "news-&-updates", relativePath: "News & Updates.md" }), false)
})
