// Unit tests for write-headers.mjs (the _headers / CSP generator run as the
// last step of build.sh). Run: node --test src/write-headers.test.mjs
import test from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import {
  CSP_LINE_LIMIT,
  buildCsp,
  buildHeaders,
  collectHashes,
  cspHash,
  inlineScripts,
  main,
} from "../write-headers.mjs"

test("cspHash matches the known CSP example hash (MDN / CSP spec)", () => {
  assert.equal(cspHash("alert('Hello, world.');"), "'sha256-qznLcsROx4GACP2dm0UCKCzCG+HiZ1guq6ZZDob/Tng='")
})

test("cspHash hashes UTF-8 bytes, not UTF-16 code units", () => {
  // printf 'é' | openssl dgst -sha256 -binary | base64
  assert.equal(cspHash("é"), "'sha256-SplVfkAzw1Od4utlRyAXytX5VX96BiWgnxw/biumnEw='")
})

test("inlineScripts returns the exact text between the tags, whitespace included", () => {
  const html = `<head><script>\n  let a = 1\n</script><script type="module">import x from "/y.js"</script></head>`
  assert.deepEqual(inlineScripts(html), ["\n  let a = 1\n", `import x from "/y.js"`])
})

test("scripts with src, non-JS types and empty bodies are skipped", () => {
  const html = [
    `<script src="/prescript.js"></script>`,
    `<script type="module" src="/postscript.js"></script>`,
    `<script async src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token":"x"}'></script>`,
    `<script type="application/json">{"a":1}</script>`,
    `<script type="application/ld+json">{"@context":"https://schema.org"}</script>`,
    `<script type="text/template"><p>hi</p></script>`,
    `<script></script>`,
    `<script data-src="not-a-src">kept()</script>`,
    `<SCRIPT TYPE="Text/JavaScript">upper()</SCRIPT>`,
  ].join("\n")
  assert.deepEqual(inlineScripts(html), ["kept()", "upper()"])
})

test("collectHashes dedupes across pages and returns them sorted", () => {
  const a = `<script>one()</script><script>two()</script>`
  const b = `<script>two()</script><script>one()</script><script>one()</script>`
  const hashes = collectHashes([a, b])
  assert.equal(hashes.length, 2)
  assert.deepEqual(hashes, [cspHash("one()"), cspHash("two()")].sort())
})

test("scripts that differ only by page depth get distinct hashes", () => {
  const h1 = collectHashes([`<script>fetch("../static/contentIndex.json")</script>`])
  const h2 = collectHashes([`<script>fetch("../../static/contentIndex.json")</script>`])
  assert.notDeepEqual(h1, h2)
  assert.equal(collectHashes([`<script>fetch("../static/contentIndex.json")</script>`]).length, 1)
})

test("CSP keeps the exact jsdelivr file paths and puts hashes in script-src", () => {
  const csp = buildCsp(["'sha256-AAA='"])
  const scriptSrc = csp.split("; ").find((d) => d.startsWith("script-src "))
  assert.equal(
    scriptSrc,
    "script-src 'self' 'unsafe-eval' 'sha256-AAA=' https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js https://cdn.jsdelivr.net/npm/pixi.js@8/dist/pixi.js https://static.cloudflareinsights.com",
  )
  assert.ok(csp.includes("frame-ancestors 'none'"))
  assert.ok(csp.endsWith("upgrade-insecure-requests"))
})

// Valid _headers: optional "#" comment lines, a path line starting with "/",
// then two-space-indented "Name: value" lines.
function assertValidHeadersFile(text) {
  const lines = text.split("\n")
  assert.equal(lines.at(-1), "", "ends with a newline")
  let sawPath = false
  for (const line of lines.slice(0, -1)) {
    if (line === "" || line.startsWith("#")) continue
    if (!line.startsWith(" ")) {
      assert.match(line, /^\/\S*$/, `path line: ${line}`)
      sawPath = true
      continue
    }
    assert.ok(sawPath, "header line before any path line")
    assert.match(line, /^ {2}[A-Za-z0-9-]+: \S.*$/, `header line: ${line}`)
    assert.ok(line.length <= 2000, "Cloudflare 2,000-char line limit")
  }
  assert.ok(sawPath)
}

test("buildHeaders output is a valid _headers rule for /* with the full header set", () => {
  const { text, reportOnly } = buildHeaders([cspHash("a()"), cspHash("b()")])
  assertValidHeadersFile(text)
  assert.equal(reportOnly, false)
  const lines = text.trimEnd().split("\n").filter((l) => !l.startsWith("#"))
  assert.equal(lines[0], "/*")
  const names = lines.slice(1).map((l) => l.trim().split(":")[0])
  assert.deepEqual(names, [
    "Strict-Transport-Security",
    "X-Content-Type-Options",
    "X-Frame-Options",
    "Referrer-Policy",
    "Permissions-Policy",
    "Content-Security-Policy",
  ])
  assert.ok(text.includes("  Strict-Transport-Security: max-age=31536000\n"))
  assert.ok(!text.includes("includeSubDomains"))
})

test("over the line limit the CSP falls back to Report-Only with the same policy", () => {
  const hashes = Array.from({ length: 60 }, (_, i) => cspHash(`s${i}()`))
  const { text, reportOnly, cspLineLength } = buildHeaders(hashes)
  assert.ok(cspLineLength > CSP_LINE_LIMIT)
  assert.equal(reportOnly, true)
  assert.ok(!/^ {2}Content-Security-Policy:/m.test(text))
  assert.ok(text.includes(`  Content-Security-Policy-Report-Only: ${buildCsp(hashes)}\n`))
})

test("at or under the limit the CSP is enforced", () => {
  const hashes = [cspHash("x()")]
  const { cspLineLength } = buildHeaders(hashes)
  assert.equal(buildHeaders(hashes, { limit: cspLineLength }).reportOnly, false)
  assert.equal(buildHeaders(hashes, { limit: cspLineLength - 1 }).reportOnly, true)
})

test("main() scans nested HTML, writes _headers, merges an existing file and is idempotent", (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "write-headers-"))
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
  fs.mkdirSync(path.join(dir, "games", "kq"), { recursive: true })
  fs.writeFileSync(path.join(dir, "index.html"), `<script>fetch("./static/contentIndex.json")</script>`)
  fs.writeFileSync(path.join(dir, "games", "kq", "a.html"), `<script>fetch("../../static/contentIndex.json")</script>`)
  fs.writeFileSync(path.join(dir, "games", "kq", "b.html"), `<script>fetch("../../static/contentIndex.json")</script>`)
  fs.writeFileSync(path.join(dir, "games", "x.js"), `<script>ignored()</script>`)
  const existing = "/static/*\n  Cache-Control: public, max-age=3600\n"
  fs.writeFileSync(path.join(dir, "_headers"), existing)
  t.mock.method(console, "log", () => {})

  main(dir)
  const first = fs.readFileSync(path.join(dir, "_headers"), "utf8")
  assertValidHeadersFile(first)
  assert.ok(first.endsWith(existing), "existing rules kept")
  assert.ok(first.includes(cspHash(`fetch("./static/contentIndex.json")`)))
  assert.ok(first.includes(cspHash(`fetch("../../static/contentIndex.json")`)))
  assert.ok(!first.includes(cspHash("ignored()")))
  assert.equal((first.match(/'sha256-/g) || []).length, 2)

  main(dir)
  assert.equal(fs.readFileSync(path.join(dir, "_headers"), "utf8"), first, "re-run does not duplicate")
})
