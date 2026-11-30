// Verifies every user-visible string coming from seed data and constants has FR and AR dictionary entries.
// Run: node --experimental-strip-types scripts/check-i18n-data.mjs [--list]   (exit 1 on any gap; --list dumps required strings as JSON)
import { register } from 'node:module'
import { readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

register('./ts-resolve.mjs', pathToFileURL(resolve('scripts') + '/'))
const load = p => import(pathToFileURL(resolve(p)).href)
const { buildSeed } = await load('src/data/seed.ts')
const { SPORTS } = await load('src/lib/sport.ts')
const { POSITIONS, TENNIS_STYLES, AGE_GROUPS } = await load('src/types.ts')

const need = new Map() // string -> where
const add = (v, where) => { if (typeof v === 'string' && v.trim() && !need.has(v)) need.set(v, where) }
const db = buildSeed()
const fields = { teams: ['tagline'], coaches: ['role', 'license', 'specialty', 'bio'], players: ['bio', 'nationality', 'position', 'foot'], matches: ['competition', 'venue'], sessions: ['focus', 'pitch', 'day'], news: ['title', 'excerpt', 'body', 'category'] }
for (const [col, fs] of Object.entries(fields)) for (const row of db[col]) for (const f of fs) add(row[f], `${col}.${f}`)
for (const s of Object.values(SPORTS)) {
  add(s.label, 'SPORTS.label'); add(s.roleLabel, 'SPORTS.roleLabel'); add(s.handLabel, 'SPORTS.handLabel'); add(s.numberLabel, 'SPORTS.numberLabel')
  add(s.venue, 'SPORTS.venue'); add(s.scoreUnit, 'SPORTS.scoreUnit')
  Object.values(s.statLabels).forEach(v => add(v, 'SPORTS.statLabels')); s.cols.forEach(v => add(v, 'SPORTS.cols'))
}
POSITIONS.forEach(v => add(v, 'POSITIONS')); TENNIS_STYLES.forEach(v => add(v, 'TENNIS_STYLES')); AGE_GROUPS.forEach(v => add(v, 'AGE_GROUPS'))
// Other constant sets pages may pass through t()
;['Left', 'Right', 'Both', 'Home', 'Away', 'upcoming', 'finished', 'pending', 'approved', 'rejected', 'Pending', 'Approved', 'Rejected',
  'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday',
  'News', 'Event', 'Match Report'].forEach(v => add(v, 'constants'))

if (process.argv.includes('--list')) { console.log(JSON.stringify([...need.keys()], null, 1)); process.exit(0) }

async function dict(lang) {
  const dir = `src/i18n/${lang}`, out = {}
  for (const f of readdirSync(dir).filter(f => f.endsWith('.ts'))) Object.assign(out, (await load(`${dir}/${f}`)).default)
  return out
}
let bad = 0
for (const lang of ['fr', 'ar']) {
  const d = await dict(lang)
  const missing = [...need].filter(([k]) => !(k in d))
  console.log(`${lang}: ${need.size} data strings, ${missing.length} missing`)
  for (const [k, w] of missing) console.log(`  MISSING [${w}] ${k.length > 90 ? k.slice(0, 90) + '…' : k}`)
  bad += missing.length
}
process.exit(bad ? 1 : 0)
