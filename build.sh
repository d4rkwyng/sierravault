#!/usr/bin/env bash
# Build the SierraVault Quartz (v5 / community) site for Cloudflare Workers.
set -euo pipefail
VAULT_SRC="${VAULT_SRC:-vault}"
# Output dir. Default public/ (Cloudflare Workers). mirror-rebuild.sh builds into
# public.new/ and swaps it in only on success: Quartz empties its output dir before
# emitting, so building straight into the served public/ 404'd the mirror for ~1 min.
export QUARTZ_OUT="${QUARTZ_OUT:-public}"

# Fail before building if a guard test fails (vault frontmatter hazards, edge
# redirector slugs); a broken page should stop the deploy, not ship quietly.
# ~1s. Explicit file glob: works on every Node >=18 test runner.
node --test src/*.test.mjs

# Source-check scorecards (data/scorecards.json): absent is fine ("not yet scored");
# present-but-invalid or wrong schema fails the build here, before anything renders.
node check-scorecards.mjs

rm -rf content; mkdir content; cp -R "$VAULT_SRC"/. content/; rm -rf content/.obsidian
mkdir -p quarantine
# Exits non-zero (failing the build) if any page had to be quarantined.
node sanitize-frontmatter.mjs content/ quarantine

# Prepend the release year to game titles so the nav shows/sorts by year
node prefix-year.mjs content

# Make the Welcome page the real site index so "/" is a first-class page (graph
# view + OG previews resolve against the root node). Keep aliases so [[Welcome]]
# links and the old /welcome URL still resolve. Also: absolute logo path +
# last-synced footer.
node -e '
const fs=require("fs"), src="content/Welcome.md", dst="content/index.md";
let s=fs.readFileSync(src,"utf8");
s=s.replace(/src="sg-logo-roger-graham-400x400\.webp"/g,"src=\"/static/sg-logo-roger-graham-400x400.webp\"");
s=s.replace(/\n%%GENERATED%%[\s\S]*$/,"");
if(/^---\n/.test(s)) s=s.replace(/^(---\n[\s\S]*?\n)---\n/, (m,fm)=> /\naliases:/.test(fm) ? m : fm+"aliases: [Welcome, welcome]\n---\n");
else s="---\naliases: [Welcome, welcome]\n---\n"+s;
const ts=new Date().toLocaleString("en-US",{timeZone:"America/Denver",dateStyle:"long",timeStyle:"short"});
s+="\n%%GENERATED%%\n\n---\n*Last synced from GitHub · "+ts+"*\n";
fs.writeFileSync(dst,s); fs.unlinkSync(src);
'

npx quartz plugin install     # v5: fetch remote plugins to .quartz/

# folder-page's `sort` option is a raw fn; let it also accept a string (our
# config passes a release-year sort so game listings are in chronological order)
perl -i -pe 's/const sorter = sort \?\?/const sorter = (typeof sort==="string"?(0,eval)("("+sort+")"):sort) ??/' .quartz/plugins/folder-page/dist/index.js .quartz/plugins/folder-page/src/components/PageList.tsx
# fail fast if a plugin update ever changes the line the patch targets
grep -q 'typeof sort==="string"' .quartz/plugins/folder-page/dist/index.js \
  || { echo "ERROR: folder-page sort patch no longer applies — plugin changed upstream"; exit 1; }

npx quartz build -o "$QUARTZ_OUT"

# crawl-links resolves internal link targets with the *uncollapsed* slugify, but
# pages live at collapsed slugs (see quartz/util/path.ts). Collapse dash-runs
# inside href/data-slug attributes so internal links + hover popovers resolve
# instead of 404ing. Safe for internal targets (no page slug or asset filename
# contains "--"), and external/scheme'd URLs are left untouched — citation links
# legitimately contain "--" (e.g. rpgwatch.com/games/diablo--hellfire-238.html).
find "$QUARTZ_OUT" -name '*.html' -type f -print0 \
  | xargs -0 perl -i -pe 's/((?:href|data-slug)=")([^"]*)"/my($a,$b)=($1,$2);$b=~s{-{2,}}{-}g unless $b=~m{^[a-z][\w+.-]*:|^\/\/}i;$a.$b.chr(34)/ge'

# ambiguous wikilinks (entity in >1 folder) resolve to a bare /slug that 404s;
# emit redirect stubs to the canonical page
node generate-redirect-stubs.mjs

# graph edges: remap contentIndex link targets to real (collapsed, full-path) slugs
node fix-graph-links.mjs

# Security headers: write $QUARTZ_OUT/_headers (Workers static-assets headers,
# incl. a CSP with sha256 hashes of every inline <script>). Must be the LAST
# step: Quartz empties the output dir, and the passes above rewrite the HTML.
node write-headers.mjs "$QUARTZ_OUT"
