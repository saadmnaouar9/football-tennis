// Verifies every t('literal') call in src/ has a French and an Arabic translation.
// Dictionaries are plain `export default {...}` files, loaded with Node's built-in TypeScript stripping.
// Run: node --experimental-strip-types scripts/check-i18n.mjs   (exit 1 on any gap)
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const walk = d => readdirSync(d).flatMap(f => {
  const p = join(d, f)
  if (statSync(p).isDirectory()) return f === 'i18n' ? [] : walk(p)
  return /\.tsx?$/.test(p) ? [p] : []
})
const RE = /\bt\(\s*(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"|`((?:[^`\\$]|\\.)*)`)/g
const unescape = s => s.replace(/\\(['"`\\])/g, '$1')
const keys = new Map()
for (const f of walk('src')) {
  for (const m of readFileSync(f, 'utf8').matchAll(RE)) {
    const k = unescape(m[1] ?? m[2] ?? m[3])
    if (!keys.has(k)) keys.set(k, f)
  }
}
async function load(lang) {
  const dir = `src/i18n/${lang}`
  const out = {}
  for (const f of readdirSync(dir).filter(f => f.endsWith('.ts')))
    Object.assign(out, (await import(pathToFileURL(resolve(dir, f)).href)).default)
  return out
}
let bad = 0
for (const lang of ['fr', 'ar']) {
  const d = await load(lang)
  const missing = [...keys].filter(([k]) => !(k in d))
  console.log(`${lang}: ${keys.size} keys used, ${Object.keys(d).length} entries, ${missing.length} missing`)
  for (const [k, f] of missing) console.log(`  MISSING [${f}] ${k}`)
  bad += missing.length
}
process.exit(bad ? 1 : 0)
