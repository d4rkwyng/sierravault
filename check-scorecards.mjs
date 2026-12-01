#!/usr/bin/env node
// Build gate: fail loudly if data/scorecards.json exists but is invalid or has an
// unsupported schema. A missing file is fine (every page shows "not yet scored").
import { loadScorecards } from "./plugins/source-check/scorecard.mjs"
try {
  const data = loadScorecards(process.argv[2])
  console.log(data ? `scorecards: ${Object.keys(data.pages).length} page(s), schema ${data.schema}` : "scorecards: data/scorecards.json absent, all pages show \"not yet scored\"")
} catch (err) {
  console.error(`ERROR: ${err.message}`)
  process.exit(1)
}
