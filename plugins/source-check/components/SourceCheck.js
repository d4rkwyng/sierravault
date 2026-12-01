import { h } from "preact"
import { loadScorecards, indexBySlug, wantsSourceCheck, formatSourceCheck } from "../scorecard.mjs"

const css = `
.source-check {
  margin: 1rem 0 0 0;
  color: var(--darkgray);
  font-size: 0.8rem;
}
`

let cached
function index() {
  // Read once per build process. Throws (failing the build) on a bad schema or bad data.
  if (!cached) cached = indexBySlug(loadScorecards())
  return cached
}

function SourceCheck(props) {
  const { fileData, displayClass } = props
  if (!wantsSourceCheck({ slug: fileData.slug, relativePath: fileData.relativePath })) return null
  const hit = index().get(fileData.slug)
  const cls = displayClass ? `source-check ${displayClass}` : "source-check"
  return h("p", { class: cls }, formatSourceCheck(hit && hit.entry))
}
SourceCheck.css = css

export default () => SourceCheck
