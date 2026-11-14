#!/usr/bin/env node
/**
 * Downloads the thiagobodruk KJV JSON dataset and saves it to src/data/bible-kjv.json.
 * Run with: node scripts/fetch-kjv.mjs
 * Requires Node 18+ (built-in fetch).
 */
import { writeFileSync, mkdirSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const outDir = join(__dirname, '..', 'src', 'data')
const outFile = join(outDir, 'bible-kjv.json')
const url = 'https://raw.githubusercontent.com/thiagobodruk/bible/master/json/en_kjv.json'

console.log(`Fetching KJV data from: ${url}`)
const response = await fetch(url)
if (!response.ok) {
  throw new Error(`HTTP ${response.status} ${response.statusText}`)
}
const data = await response.json()
console.log(`Downloaded ${data.length} books.`)

mkdirSync(outDir, { recursive: true })
writeFileSync(outFile, JSON.stringify(data), 'utf8')
console.log(`Saved to: ${outFile}`)
