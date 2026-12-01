// Source-check scorecards: loading, validation, slug mapping and formatting.
// Pure logic (no Quartz/preact imports beyond the shared slug helper) so it can
// be unit tested with `node --test` (see src/scorecard.test.mjs).
import fs from "node:fs"
import path from "node:path"
import { slugifyFilePath } from "@quartz-community/utils"

export const SCHEMA_VERSION = 1
export const DEFAULT_PATH = path.join("data", "scorecards.json")

const COUNT_FIELDS = [
  "refs_total",
  "refs_supports",
  "refs_partial",
  "refs_unreachable",
  "refs_contradicts",
  "refs_unchecked",
  "unsupported_claims",
  "embarrassing_links",
]

const isCount = (v) => typeof v === "number" && Number.isInteger(v) && v >= 0

/** Throws a clear Error if `raw` (parsed JSON) is not a valid schema-1 scorecard file. */
export function validateScorecards(raw, where = "scorecards") {
  const bad = (msg) => {
    throw new Error(`${where}: ${msg}`)
  }
  if (raw === null || typeof raw !== "object" || Array.isArray(raw)) bad("top level must be an object")
  if (raw.schema !== SCHEMA_VERSION)
    bad(`unsupported schema ${JSON.stringify(raw.schema)} (this build only understands schema ${SCHEMA_VERSION})`)
  if (raw.pages === null || typeof raw.pages !== "object" || Array.isArray(raw.pages))
    bad('"pages" must be an object keyed by vault-relative path')
  for (const [key, e] of Object.entries(raw.pages)) {
    const at = `pages[${JSON.stringify(key)}]`
    if (!key.endsWith(".md")) bad(`${at}: key must be a vault-relative path ending in .md`)
    if (e === null || typeof e !== "object" || Array.isArray(e)) bad(`${at}: entry must be an object`)
    if (typeof e.page !== "string" || !e.page) bad(`${at}.page must be a non-empty string`)
    if (typeof e.reviewed !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(e.reviewed) || Number.isNaN(Date.parse(e.reviewed)) || new Date(e.reviewed + "T00:00:00Z").toISOString().slice(0, 10) !== e.reviewed)
      bad(`${at}.reviewed must be a real YYYY-MM-DD date`)
    for (const f of COUNT_FIELDS) if (!isCount(e[f])) bad(`${at}.${f} must be a non-negative integer`)
    if (typeof e.report !== "string") bad(`${at}.report must be a string`)
    if (e.corrections !== undefined && !isCount(e.corrections)) bad(`${at}.corrections must be a non-negative integer when present`)
    if (e.refs_now !== undefined && !isCount(e.refs_now)) bad(`${at}.refs_now must be a non-negative integer when present`)
    if (e.refs_supports > e.refs_total) bad(`${at}: refs_supports (${e.refs_supports}) exceeds refs_total (${e.refs_total})`)
  }
  return raw
}

/** Reads + validates the scorecard file. Missing file => null (every page "not yet scored"). */
export function loadScorecards(file = path.resolve(DEFAULT_PATH)) {
  let text
  try {
    text = fs.readFileSync(file, "utf8")
  } catch (err) {
    if (err && err.code === "ENOENT") return null
    throw err
  }
  let raw
  try {
    raw = JSON.parse(text)
  } catch (err) {
    throw new Error(`${file}: invalid JSON (${err.message})`)
  }
  return validateScorecards(raw, file)
}

/** Vault-relative path (with .md) -> the slug Quartz gives that page. */
export function pathToSlug(vaultPath) {
  return slugifyFilePath(vaultPath.normalize("NFC")).replace(/-{2,}/g, "-")
}

/** Index scorecard pages by Quartz slug. Two keys colliding on one slug is a build error. */
export function indexBySlug(data) {
  const bySlug = new Map()
  if (!data) return bySlug
  for (const [key, entry] of Object.entries(data.pages)) {
    const slug = pathToSlug(key)
    if (bySlug.has(slug)) throw new Error(`scorecards: "${key}" and "${bySlug.get(slug).key}" map to the same page slug "${slug}"`)
    bySlug.set(slug, { key, entry })
  }
  return bySlug
}

/** Which pages get a line: vault content pages inside a section folder. Not home, tags, folder indexes, root pages. */
export function wantsSourceCheck({ slug, relativePath }) {
  if (!slug || !relativePath || !relativePath.endsWith(".md")) return false
  if (slug === "index" || slug.endsWith("/index") || slug.startsWith("tags/")) return false
  return relativePath.includes("/") // root-level pages (Welcome, Site Index, News, splash) are not content pages
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

/** "2026-12-01" -> "Dec 1, 2026" (no timezone math). */
export function formatDate(iso) {
  const [y, m, d] = iso.split("-").map(Number)
  return `${MONTHS[m - 1]} ${d}, ${y}`
}

/** The full text of the line for an entry (or "not yet scored" when entry is absent). */
export function formatSourceCheck(entry) {
  if (!entry) return "Source check: not yet scored"
  let s = `Source check: ${entry.refs_supports} of ${entry.refs_total} references confirmed`
  s += ` · ${entry.refs_unreachable} unreachable · ${entry.refs_contradicts} contradicted`
  if (entry.refs_partial > 0) s += ` · ${entry.refs_partial} partly supported`
  if (entry.refs_unchecked > 0) s += ` · ${entry.refs_unchecked} not checked`
  s += ` · last reviewed ${formatDate(entry.reviewed)}`
  if (entry.corrections > 0) s += ` · ${entry.corrections} ${entry.corrections === 1 ? "correction" : "corrections"} made since`
  return s
}
