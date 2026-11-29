// Unit tests for write-headers.mjs (the _headers / CSP generator run as the
// last step of build.sh). Run: node --test src/write-headers.test.mjs
import test from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import {
  CSP_HARD_LIMIT,
  CSP_LINE_LIMIT,
  SPLASH_PATHS,
  buildCsp,
  buildHeaders,
  collectHashes,
  cspHash,
  inlineScripts,
  main,
} from "../write-headers.mjs"

test("cspHash matches the known CSP example hash (MDN / CSP spec)", () => {
  assert.equal(
    cspHash("alert('Hello, world.');"),
    "'sha256-qznLcsROx4GACP2dm0UCKCzCG+HiZ1guq6ZZDob/Tng='",
  )
})

test("cspHash hashes UTF-8 bytes, not UTF-16 code units", () => {
  // printf 'é' | openssl dgst -sha256 -binary | base64
  assert.equal(cspHash("é"), "'sha256-SplVfkAzw1Od4utlRyAXytX5VX96BiWgnxw/biumnEw='")
})

test("inlineScripts returns the exact text between the tags, whitespace included", () => {
  const html = `<head><script>\n  let a = 1\n</script><script type="module">import x from "/y.js"</script></head>`
  assert.deepEqual(inlineScripts(html), ["\n  let a = 1\n", `import x from "/y.js"`])
})

test("a '>' inside a quoted attribute does not end the opening tag", () => {
  const html = `<script data-x="a>b" data-y='c>d'>real()</script><script type="application/json" data-z="1>0">{"a":1}</script>`
  assert.deepEqual(inlineScripts(html), ["real()"])
})

test("CRLF and lone CR in a script body are normalized to LF, as the browser's textContent is", () => {
  const html = "<script>\r\n  let a = 1\r\n  let b = 2\r</script>"
  assert.deepEqual(inlineScripts(html), ["\n  let a = 1\n  let b = 2\n"])
  assert.equal(collectHashes([html])[0], cspHash("\n  let a = 1\n  let b = 2\n"))
})

test("script text is raw: entities and markup-like text are not decoded or parsed", () => {
  assert.deepEqual(inlineScripts(`<script>if (a &amp;&amp; b < c) x("</div>")</script>`), [
    `if (a &amp;&amp; b < c) x("</div>")`,
  ])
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
// then two-space-indented "Name: value" or "! Name" (detach) lines. Every
// line, path and comment lines included, is under Cloudflare's 2,000-char limit.
function assertValidHeadersFile(text) {
  const lines = text.split("\n")
  assert.equal(lines.at(-1), "", "ends with a newline")
  let sawPath = false
  for (const line of lines.slice(0, -1)) {
    assert.ok(line.length < 2000, `Cloudflare 2,000-char line limit (${line.length})`)
    if (line === "" || line.startsWith("#")) continue
    if (!line.startsWith(" ")) {
      assert.match(line, /^\/\S*$/, `path line: ${line}`)
      sawPath = true
      continue
    }
    assert.ok(sawPath, "header line before any path line")
    assert.match(line, /^ {2}(?:[A-Za-z0-9-]+: \S.*|! [A-Za-z0-9-]+)$/, `header line: ${line}`)
  }
  assert.ok(sawPath)
}

test("buildHeaders output is a valid _headers rule for /* with the full header set", () => {
  const { text, unsafeInline } = buildHeaders([cspHash("a()"), cspHash("b()")])
  assertValidHeadersFile(text)
  assert.equal(unsafeInline, false)
  const lines = text
    .trimEnd()
    .split("\n")
    .filter((l) => !l.startsWith("#"))
  assert.equal(lines[0], "/*")
  const names = lines.slice(1, lines.indexOf(SPLASH_PATHS[0])).map((l) => l.trim().split(":")[0])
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

// Parse our generated block into [{ path, lines }] rules.
function rules(text) {
  const out = []
  for (const line of text.trimEnd().split("\n")) {
    if (line.startsWith("#") || line === "") continue
    if (line.startsWith("/")) out.push({ path: line, lines: [] })
    else out.at(-1).lines.push(line.trim())
  }
  return out
}

test("splash rules: exact paths only; detach inherited X-Frame-Options and CSP, then allow same-origin framing only", () => {
  const hashes = [cspHash("a()"), cspHash("b()")]
  const { text } = buildHeaders(hashes)
  assertValidHeadersFile(text)
  // Exact paths, never a wildcard: a /static/splash/* rule would also match a
  // missing URL there, which Cloudflare serves as 404.html under the original
  // request path, making the 404 document frameable.
  assert.deepEqual(SPLASH_PATHS, ["/static/splash/", "/static/splash/index.html"])
  const [global, ...splashRules] = rules(text)
  assert.equal(global.path, "/*")
  assert.deepEqual(
    splashRules.map((r) => r.path),
    SPLASH_PATHS,
  )
  for (const r of rules(text)) assert.ok(r.path === "/*" || !r.path.includes("*"), `no wildcard: ${r.path}`)
  assert.ok(!text.includes("/static/splash/*"))
  assert.ok(global.lines.includes("X-Frame-Options: DENY"))
  assert.ok(global.lines.includes(`Content-Security-Policy: ${buildCsp(hashes)}`))
  assert.ok(buildCsp(hashes).includes("frame-ancestors 'none'"))
  for (const splash of splashRules) {
    assert.deepEqual(splash.lines, [
      "! X-Frame-Options",
      "! Content-Security-Policy",
      "X-Frame-Options: SAMEORIGIN",
      `Content-Security-Policy: ${buildCsp(hashes, { frameAncestors: "'self'" })}`,
    ])
    // Identical to the global CSP except frame-ancestors.
    const g = buildCsp(hashes).split("; ")
    const sp = splash.lines[3].slice("Content-Security-Policy: ".length).split("; ")
    assert.equal(sp.length, g.length)
    for (let i = 0; i < g.length; i++) {
      if (g[i].startsWith("frame-ancestors ")) assert.equal(sp[i], "frame-ancestors 'self'")
      else assert.equal(sp[i], g[i])
    }
    // Non-framing headers are inherited from /*, not repeated or detached.
    for (const name of [
      "Strict-Transport-Security",
      "X-Content-Type-Options",
      "Referrer-Policy",
      "Permissions-Policy",
    ])
      assert.ok(!splash.lines.some((l) => l.includes(name)), name)
  }
  // No blank line inside our block (main() uses the first blank line as its end).
  assert.ok(!text.trimEnd().includes("\n\n"))
})

test("splash rule follows the global rule into the 'unsafe-inline' fallback", () => {
  const hashes = Array.from({ length: 60 }, (_, i) => cspHash(`s${i}()`))
  const { text, unsafeInline } = buildHeaders(hashes)
  assert.equal(unsafeInline, true)
  assertValidHeadersFile(text)
  const [, ...splashRules] = rules(text)
  assert.equal(splashRules.length, SPLASH_PATHS.length)
  for (const splash of splashRules)
    assert.equal(
      splash.lines[3],
      `Content-Security-Policy: ${buildCsp(["'unsafe-inline'"], { frameAncestors: "'self'" })}`,
    )
  assert.ok(!text.includes("'sha256-"))
})

test("over the line limit the CSP stays enforced with 'unsafe-inline' instead of the hashes", () => {
  const hashes = Array.from({ length: 60 }, (_, i) => cspHash(`s${i}()`))
  assert.ok(`  Content-Security-Policy: ${buildCsp(hashes)}`.length > CSP_LINE_LIMIT)
  const { text, unsafeInline, cspLineLength } = buildHeaders(hashes)
  assert.equal(unsafeInline, true)
  assertValidHeadersFile(text)
  assert.ok(cspLineLength < CSP_HARD_LIMIT)
  assert.ok(!text.includes("Report-Only"))
  assert.ok(!text.includes("'sha256-"))
  const cspLine = text.split("\n").find((l) => l.startsWith("  Content-Security-Policy: "))
  assert.equal(cspLine, `  Content-Security-Policy: ${buildCsp(["'unsafe-inline'"])}`)
  assert.equal(cspLine.length, cspLineLength) // 'none' and 'self' are the same length
  // Only the hash list changed: every other directive is identical to the hashed policy.
  const dirs = (csp) => csp.split("; ")
  const hashed = dirs(buildCsp(hashes))
  const fallback = dirs(cspLine.slice("  Content-Security-Policy: ".length))
  assert.equal(fallback.length, hashed.length)
  for (let i = 0; i < hashed.length; i++) {
    if (hashed[i].startsWith("script-src ")) {
      assert.equal(
        fallback[i],
        "script-src 'self' 'unsafe-eval' 'unsafe-inline' https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js https://cdn.jsdelivr.net/npm/pixi.js@8/dist/pixi.js https://static.cloudflareinsights.com",
      )
    } else assert.equal(fallback[i], hashed[i])
  }
})

test("mode switch: hashes up to the limit, 'unsafe-inline' one char past it", () => {
  const hashes = [cspHash("x()")]
  const { cspLineLength, unsafeInline } = buildHeaders(hashes)
  assert.equal(unsafeInline, false)
  assert.ok(buildHeaders(hashes).text.includes(hashes[0]))
  assert.equal(buildHeaders(hashes, { limit: cspLineLength }).unsafeInline, false)
  const over = buildHeaders(hashes, { limit: cspLineLength - 1 })
  assert.equal(over.unsafeInline, true)
  assert.ok(!over.text.includes(hashes[0]))
  assert.ok(over.text.includes("'unsafe-inline'"))
})

test("hard limit: the final CSP line must be under 2,000 chars, else buildHeaders throws", () => {
  assert.equal(CSP_HARD_LIMIT, 2000)
  const fallbackLen = `  Content-Security-Policy: ${buildCsp(["'unsafe-inline'"])}`.length
  assert.ok(fallbackLen < CSP_HARD_LIMIT, `fallback line is ${fallbackLen} chars`)
  // Thousands of hashes still produce a deployable line.
  const many = Array.from({ length: 5000 }, (_, i) => cspHash(`m${i}()`))
  assert.ok(buildHeaders(many).cspLineLength < CSP_HARD_LIMIT)
  // If even the fallback were too long, fail loudly rather than ship a line Cloudflare drops.
  assert.equal(buildHeaders([], { hardLimit: fallbackLen + 1 }).unsafeInline, false)
  assert.throws(
    () => buildHeaders(many, { hardLimit: fallbackLen }),
    /even with the 'unsafe-inline' fallback/,
  )
  assert.throws(() => buildHeaders([], { limit: 0, hardLimit: fallbackLen }), /must be < /)
})

test("main() scans nested HTML, writes _headers, merges an existing file and is idempotent", (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "write-headers-"))
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
  fs.mkdirSync(path.join(dir, "games", "kq"), { recursive: true })
  fs.writeFileSync(
    path.join(dir, "index.html"),
    `<script>fetch("./static/contentIndex.json")</script>`,
  )
  fs.writeFileSync(
    path.join(dir, "games", "kq", "a.html"),
    `<script>fetch("../../static/contentIndex.json")</script>`,
  )
  fs.writeFileSync(
    path.join(dir, "games", "kq", "b.html"),
    `<script>fetch("../../static/contentIndex.json")</script>`,
  )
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
  // Each hash appears in the global CSP and in both splash rules' CSPs.
  assert.equal((first.match(/'sha256-/g) || []).length, 6)

  main(dir)
  assert.equal(
    fs.readFileSync(path.join(dir, "_headers"), "utf8"),
    first,
    "re-run does not duplicate",
  )
})
