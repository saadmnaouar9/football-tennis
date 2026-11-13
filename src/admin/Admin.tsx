import { useState, type FormEvent } from 'react'
import { Link, NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useAcademy } from '../store/AcademyContext'
import { Logo, Counter } from '../components/ui'
import { Resource, type Field } from './Resource'
import { AGE_GROUPS, POSITIONS, TENNIS_STYLES, type Coach, type Match, type NewsItem, type Player, type Registration, type Session, type Team } from '../types'
import { fmtDate, fmtTime, overall } from '../lib/utils'
import { cn } from '../lib/utils'
import { SPORTS } from '../lib/sport'

const nav = [['/admin', 'Dashboard', '▦'], ['/admin/players', 'Players', '👤'], ['/admin/teams', 'Teams', '🛡'], ['/admin/coaches', 'Coaches', '🎽'], ['/admin/matches', 'Matches', '⚽'], ['/admin/schedules', 'Schedules', '🗓'], ['/admin/registrations', 'Registrations', '📝'], ['/admin/news', 'News & Events', '📰']] as const

function Login() {
  const { login } = useAcademy()
  const [u, setU] = useState(''), [p, setP] = useState(''), [err, setErr] = useState(false)
  const go = (e: FormEvent) => { e.preventDefault(); setErr(!login(u, p)) }
  return (
    <div className="relative grid min-h-screen place-items-center overflow-hidden px-4">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,#10244d,#05070d_65%)]" />
      <motion.form onSubmit={go} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="glass relative w-full max-w-sm rounded-2xl p-8">
        <Logo />
        <h1 className="display text-5xl mt-8">Staff <span className="text-volt">login</span></h1>
        <div className="mt-6 space-y-4">
          <div><label className="label" htmlFor="u">Username</label><input id="u" className="input" value={u} onChange={e => setU(e.target.value)} autoComplete="username" /></div>
          <div><label className="label" htmlFor="p">Password</label><input id="p" type="password" className="input" value={p} onChange={e => setP(e.target.value)} autoComplete="current-password" /></div>
        </div>
        {err && <p className="mt-3 text-sm text-red-400" role="alert">Invalid credentials.</p>}
        <button className="btn btn-volt mt-6 w-full" type="submit">Sign in</button>
        <p className="mt-4 rounded bg-white/5 p-3 text-xs text-white/55">Demo access: <b className="text-white">admin</b> / <b className="text-white">nextgen2026</b>. Data is stored in this browser only.</p>
        <Link to="/" className="mt-4 block text-center text-sm text-white/50 hover:text-volt">← Back to website</Link>
      </motion.form>
    </div>
  )
}

function Dashboard() {
  const { db, reset } = useAcademy()
  const pending = db.registrations.filter(r => r.status === 'pending')
  const cards = [['Players', db.players.length, '👤', '/admin/players'], ['Teams', db.teams.length, '🛡', '/admin/teams'], ['Coaches', db.coaches.length, '🎽', '/admin/coaches'], ['Upcoming', db.matches.filter(m => m.status === 'upcoming').length, '⚽', '/admin/matches'], ['Pending apps', pending.length, '📝', '/admin/registrations'], ['Articles', db.news.length, '📰', '/admin/news']] as const
  const perTeam = db.teams.map(t => ({ t, n: db.players.filter(p => p.teamId === t.id).length }))
  const max = Math.max(1, ...perTeam.map(x => x.n))
  const top = [...db.players].sort((a, b) => b.goals - a.goals).slice(0, 5)
  const fin = db.matches.filter(m => m.status === 'finished')
  const W = fin.filter(m => m.scoreFor > m.scoreAgainst).length, D = fin.filter(m => m.scoreFor === m.scoreAgainst).length, L = fin.length - W - D
  const tot = Math.max(1, fin.length)
  const arc = (a: number, b: number) => { const r = 50, p = (x: number) => [60 + r * Math.cos(x * 2 * Math.PI - Math.PI / 2), 60 + r * Math.sin(x * 2 * Math.PI - Math.PI / 2)]; const [x1, y1] = p(a), [x2, y2] = p(b); return `M${x1} ${y1} A${r} ${r} 0 ${b - a > 0.5 ? 1 : 0} 1 ${x2} ${y2}` }
  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3"><h1 className="display text-5xl">Dashboard</h1><button className="btn btn-ghost btn-sm" onClick={() => { if (confirm('Reset all data to the demo defaults?')) reset() }}>Reset demo data</button></div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
        {cards.map(([l, n, i, to], k) => <motion.div key={l} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: k * 0.05 }}><Link to={to} className="glass block rounded-xl p-4 transition-colors hover:border-volt/60"><div className="text-xl">{i}</div><div className="display text-5xl text-volt"><Counter to={n} duration={1} /></div><div className="text-[.65rem] uppercase tracking-widest text-white/50">{l}</div></Link></motion.div>)}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="glass rounded-xl p-5 lg:col-span-2">
          <h2 className="display text-2xl mb-4">Players per squad</h2>
          <div className="flex h-44 items-end gap-3">{perTeam.map(({ t, n }) => <div key={t.id} className="flex h-full flex-1 flex-col items-center justify-end gap-1"><span className="display text-lg">{n}</span><motion.div className="w-full rounded-t bg-gradient-to-t from-volt2 to-volt" initial={{ height: 0 }} animate={{ height: `${(n / max) * 80}%` }} transition={{ duration: 0.8 }} /><span className="text-xs text-white/55">{SPORTS[t.sport].emoji}{t.ageGroup}</span></div>)}</div>
        </div>
        <div className="glass rounded-xl p-5">
          <h2 className="display text-2xl mb-2">Results</h2>
          <svg viewBox="0 0 120 120" className="mx-auto h-36"><circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="12" />
            {W > 0 && <path d={arc(0, Math.min(0.9999, W / tot))} stroke="#f8cb1a" strokeWidth="12" fill="none" />}{D > 0 && <path d={arc(W / tot, Math.min(0.9999, (W + D) / tot))} stroke="#e8f0ff" strokeWidth="12" fill="none" />}{L > 0 && <path d={arc((W + D) / tot, 0.9999)} stroke="#ef4444" strokeWidth="12" fill="none" />}
            <text x="60" y="68" textAnchor="middle" fill="#fff" fontFamily="Barlow Condensed" fontWeight="800" fontSize="28">{fin.length}</text></svg>
          <div className="flex justify-center gap-4 text-xs"><span className="text-volt">● {W} W</span><span>● {D} D</span><span className="text-red-400">● {L} L</span></div>
        </div>
        <div className="glass rounded-xl p-5">
          <h2 className="display text-2xl mb-3">Top scorers</h2>
          {top.map((p, i) => <div key={p.id} className="flex items-center justify-between border-t border-white/10 py-2"><span><b className="display text-lg text-white/40 mr-2">{i + 1}</b>{p.name}</span><b className="display text-2xl text-volt">{p.goals}</b></div>)}
        </div>
        <div className="glass rounded-xl p-5 lg:col-span-2">
          <div className="mb-3 flex items-center justify-between"><h2 className="display text-2xl">Pending registrations</h2><Link to="/admin/registrations" className="text-sm text-volt">Review all →</Link></div>
          {pending.length ? pending.slice(0, 5).map(r => <div key={r.id} className="flex items-center justify-between border-t border-white/10 py-2.5 text-sm"><span><b>{r.playerName}</b> <span className="text-white/50">· {r.ageGroup} · {r.position}</span></span><span className="text-white/45">{r.ref}</span></div>) : <p className="text-white/45">No pending applications. New submissions from the public form appear here.</p>}
        </div>
      </div>
    </div>
  )
}

const opt = (a: readonly string[]) => a.map(v => ({ value: v, label: v }))
const Thumb = ({ name, photo }: { name: string; photo?: string }) => photo ? <img src={photo} alt="" className="h-9 w-9 rounded-full object-cover" /> : <span className="grid h-9 w-9 place-items-center rounded-full bg-volt/15 display text-lg text-volt">{name[0]}</span>

const sportOf = (db: { teams: { id: string; sport: 'football' | 'tennis' }[] }, teamId: unknown) => db.teams.find(t => t.id === teamId)?.sport ?? 'football'
const teamLabel = (t: { sport: string; ageGroup: string; name: string }) => `${t.sport === 'tennis' ? '\uD83C\uDFBE' : '\u26BD'} ${t.ageGroup} ${t.name}`

function PlayersAdmin() {
  const { db, sport } = useAcademy()
  const teamOpts = db.teams.map(t => ({ value: t.id, label: teamLabel(t) }))
  const num = (key: string, label: string, min = 0, max = 99, nested?: string): Field => ({ key, label, type: 'number', min, max, nested })
  const fields: Field[] = [
    { key: 'photo', label: 'Photo', type: 'photo' }, { key: 'name', label: 'Full name', type: 'text', required: true, wide: true },
    { key: 'teamId', label: 'Team', type: 'select', options: teamOpts }, { key: 'position', label: 'Position / playing style', type: 'select', options: opt([...POSITIONS, ...TENNIS_STYLES]) },
    { ...num('number', 'Jersey / seed number', 1, 99), required: true }, { key: 'nationality', label: 'Nationality', type: 'text' },
    num('age', 'Age', 6, 21), num('height', 'Height (cm)', 100, 220), { key: 'foot', label: 'Foot / hand', type: 'select', options: opt(['Right', 'Left', 'Both']) },
    num('apps', 'Appearances', 0, 999), num('goals', 'Goals', 0, 999), num('assists', 'Assists', 0, 999),
    ...(['pace', 'shooting', 'passing', 'dribbling', 'defending', 'physical'] as const).map(k => num(k, k[0].toUpperCase() + k.slice(1), 1, 99, 'stats')),
    { key: 'bio', label: 'Bio', type: 'textarea' },
  ]
  return <Resource<Player> title="Players" collection="players" rows={db.players} fields={fields} idPrefix="p" beforeSave={d => ({ ...d, sport: sportOf(db, d.teamId) })} searchText={p => `${p.name} ${p.nationality} ${p.position}`}
    filters={[{ label: 'All teams', options: teamOpts, test: (p, v) => p.teamId === v }]}
    blank={() => ({ sport, name: '', teamId: db.teams.find(t => t.sport === sport)?.id ?? 'u9', position: sport === 'tennis' ? 'All-Court' : 'CM', number: 14, nationality: '', age: 12, height: 150, foot: 'Right', bio: '', stats: { pace: 60, shooting: 60, passing: 60, dribbling: 60, defending: 60, physical: 60 }, apps: 0, goals: 0, assists: 0, skin: 1, hair: 0 })}
    columns={[{ label: 'Player', render: p => <span className="flex items-center gap-3"><Thumb name={p.name} photo={p.photo} /><b>{p.name}</b></span> }, { label: 'Team', render: p => `${SPORTS[p.sport].emoji} ${db.teams.find(t => t.id === p.teamId)?.ageGroup ?? ''}` }, { label: 'Pos', render: p => p.position }, { label: '#', render: p => p.number }, { label: 'OVR', render: p => <b className="text-volt">{overall(p.stats)}</b> }, { label: 'G/A', render: p => `${p.goals}/${p.assists}` }]} />
}

function TeamsAdmin() {
  const { db, sport } = useAcademy()
  const fields: Field[] = [{ key: 'sport', label: 'Sport', type: 'select', options: opt(['football', 'tennis']) }, { key: 'ageGroup', label: 'Age group', type: 'select', options: opt(AGE_GROUPS) }, { key: 'name', label: 'Team name', type: 'text', required: true }, { key: 'tagline', label: 'Tagline', type: 'text', wide: true }, { key: 'coachId', label: 'Head coach', type: 'select', options: db.coaches.map(c => ({ value: c.id, label: c.name })) }, { key: 'wins', label: 'Wins', type: 'number', min: 0, max: 999 }, { key: 'draws', label: 'Draws', type: 'number', min: 0, max: 999 }, { key: 'losses', label: 'Losses', type: 'number', min: 0, max: 999 }, { key: 'hue', label: 'Colour hue (0–360)', type: 'number', min: 0, max: 360 }]
  return <Resource<Team> title="Teams" collection="teams" rows={db.teams} fields={fields} idPrefix="t" searchText={t => `${t.name} ${t.ageGroup}`}
    blank={() => ({ sport, ageGroup: 'U13', name: '', tagline: '', coachId: db.coaches[0]?.id ?? '', wins: 0, draws: 0, losses: 0, hue: 160 })}
    columns={[{ label: 'Squad', render: t => <b>{SPORTS[t.sport].emoji} {t.ageGroup} {t.name}</b> }, { label: 'Coach', render: t => db.coaches.find(c => c.id === t.coachId)?.name ?? '—' }, { label: 'Players', render: t => db.players.filter(p => p.teamId === t.id).length }, { label: 'W-D-L', render: t => `${t.wins}-${t.draws}-${t.losses}` }]} />
}

function CoachesAdmin() {
  const { db, sport } = useAcademy()
  const fields: Field[] = [{ key: 'sport', label: 'Sport', type: 'select', options: opt(['football', 'tennis', 'both']) }, { key: 'name', label: 'Name', type: 'text', required: true }, { key: 'role', label: 'Role', type: 'text', required: true }, { key: 'license', label: 'Licence', type: 'text' }, { key: 'years', label: 'Years experience', type: 'number', min: 0, max: 60 }, { key: 'specialty', label: 'Specialty', type: 'text', wide: true }, { key: 'bio', label: 'Bio', type: 'textarea' }]
  return <Resource<Coach> title="Coaches" collection="coaches" rows={db.coaches} fields={fields} idPrefix="c" searchText={c => `${c.name} ${c.role}`}
    blank={() => ({ sport, name: '', role: '', license: sport === 'tennis' ? 'ITF Level 2' : 'UEFA B', years: 5, specialty: '', bio: '', skin: 1, hair: 0 })}
    columns={[{ label: 'Name', render: c => <b>{c.name}</b> }, { label: 'Sport', render: c => c.sport }, { label: 'Role', render: c => c.role }, { label: 'Licence', render: c => c.license }, { label: 'Exp.', render: c => `${c.years} yrs` }]} />
}

function MatchesAdmin() {
  const { db, sport } = useAcademy()
  const teamOpts = db.teams.map(t => ({ value: t.id, label: teamLabel(t) }))
  const fields: Field[] = [{ key: 'teamId', label: 'Academy team', type: 'select', options: teamOpts }, { key: 'opponent', label: 'Opponent', type: 'text', required: true }, { key: 'date', label: 'Date & time', type: 'datetime', required: true, wide: true }, { key: 'venue', label: 'Venue', type: 'select', options: opt(['Home', 'Away']) }, { key: 'competition', label: 'Competition', type: 'text' }, { key: 'status', label: 'Status', type: 'select', options: opt(['upcoming', 'finished']) }, { key: 'scoreFor', label: 'Goals / sets for', type: 'number', min: 0, max: 99 }, { key: 'scoreAgainst', label: 'Goals / sets against', type: 'number', min: 0, max: 99 }, { key: 'scorers', label: 'Scorers / notes', type: 'textarea' }]
  return <Resource<Match> title="Matches" collection="matches" rows={[...db.matches].sort((a, b) => +new Date(b.date) - +new Date(a.date))} fields={fields} idPrefix="m" beforeSave={d => ({ ...d, sport: sportOf(db, d.teamId) })} searchText={m => `${m.opponent} ${m.competition}`}
    filters={[{ label: 'All teams', options: teamOpts, test: (m, v) => m.teamId === v }, { label: 'Any status', options: opt(['upcoming', 'finished']), test: (m, v) => m.status === v }]}
    blank={() => ({ sport, teamId: db.teams.find(t => t.sport === sport)?.id ?? 'u9', opponent: '', date: new Date(Date.now() + 7 * 864e5).toISOString(), venue: 'Home', competition: 'Friendly', status: 'upcoming', scoreFor: 0, scoreAgainst: 0, scorers: '' })}
    columns={[{ label: 'Date', render: m => `${fmtDate(m.date)} ${fmtTime(m.date)}` }, { label: 'Team', render: m => `${SPORTS[m.sport].emoji} ${db.teams.find(t => t.id === m.teamId)?.ageGroup ?? ''}` }, { label: 'Opponent', render: m => <b>{m.venue === 'Home' ? 'vs' : '@'} {m.opponent}</b> }, { label: 'Score', render: m => m.status === 'finished' ? <b className="text-volt">{m.scoreFor}–{m.scoreAgainst}</b> : <span className="text-white/40">—</span> }, { label: 'Status', render: m => <span className={cn('rounded px-2 py-0.5 text-xs', m.status === 'finished' ? 'bg-white/10' : 'bg-volt/20 text-volt')}>{m.status}</span> }]} />
}

function SchedulesAdmin() {
  const { db, sport } = useAcademy()
  const teamOpts = db.teams.map(t => ({ value: t.id, label: teamLabel(t) }))
  const dayOrder = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const rows = [...db.sessions].sort((a, b) => a.teamId.localeCompare(b.teamId, undefined, { numeric: true }) || dayOrder.indexOf(a.day) - dayOrder.indexOf(b.day))
  const fields: Field[] = [{ key: 'teamId', label: 'Team', type: 'select', options: teamOpts }, { key: 'day', label: 'Day', type: 'select', options: opt(dayOrder) }, { key: 'start', label: 'Start', type: 'text', required: true }, { key: 'end', label: 'End', type: 'text', required: true }, { key: 'focus', label: 'Focus', type: 'text', required: true, wide: true }, { key: 'pitch', label: 'Pitch / venue', type: 'text' }]
  return <Resource<Session> title="Training schedules" collection="sessions" rows={rows} fields={fields} idPrefix="s" beforeSave={d => ({ ...d, sport: sportOf(db, d.teamId) })} searchText={s => `${s.focus} ${s.pitch}`}
    filters={[{ label: 'All teams', options: teamOpts, test: (s, v) => s.teamId === v }]}
    blank={() => ({ sport, teamId: db.teams.find(t => t.sport === sport)?.id ?? 'u9', day: 'Mon', start: '16:00', end: '17:30', focus: '', pitch: 'Pitch A' })}
    columns={[{ label: 'Team', render: s => <b>{SPORTS[s.sport].emoji} {db.teams.find(t => t.id === s.teamId)?.ageGroup}</b> }, { label: 'Day', render: s => s.day }, { label: 'Time', render: s => `${s.start}–${s.end}` }, { label: 'Focus', render: s => s.focus }, { label: 'Pitch', render: s => s.pitch }]} />
}

function NewsAdmin() {
  const { db } = useAcademy()
  const fields: Field[] = [{ key: 'title', label: 'Title', type: 'text', required: true, wide: true }, { key: 'category', label: 'Category', type: 'select', options: opt(['News', 'Event', 'Match Report']) }, { key: 'date', label: 'Date', type: 'datetime', required: true }, { key: 'excerpt', label: 'Excerpt', type: 'textarea', required: true }, { key: 'body', label: 'Full article', type: 'textarea' }, { key: 'hue', label: 'Colour hue', type: 'number', min: 0, max: 360 }]
  return <Resource<NewsItem> title="News & events" collection="news" rows={[...db.news].sort((a, b) => +new Date(b.date) - +new Date(a.date))} fields={fields} idPrefix="n" searchText={n => `${n.title} ${n.category}`}
    blank={() => ({ title: '', category: 'News', date: new Date().toISOString(), excerpt: '', body: '', hue: 160 })}
    columns={[{ label: 'Title', render: n => <b>{n.title}</b> }, { label: 'Type', render: n => n.category }, { label: 'Date', render: n => fmtDate(n.date) }]} />
}

function RegistrationsAdmin() {
  const { db, reviewRegistration, remove } = useAcademy()
  const [f, setF] = useState<'all' | Registration['status']>('all')
  const [view, setView] = useState<Registration | null>(null)
  const list = db.registrations.filter(r => f === 'all' || r.status === f)
  const badge = { pending: 'bg-amber-400/20 text-amber-300', approved: 'bg-volt/20 text-volt', rejected: 'bg-red-500/20 text-red-300' }
  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-3"><h1 className="display text-5xl mr-auto">Registrations</h1>
        {(['all', 'pending', 'approved', 'rejected'] as const).map(s => <button key={s} onClick={() => setF(s)} className={cn('display rounded px-3 py-1 text-lg capitalize border', f === s ? 'border-volt bg-volt text-black' : 'border-white/20')}>{s}</button>)}</div>
      <div className="grid gap-4">
        {list.map(r => (
          <div key={r.id} className="glass flex flex-wrap items-center gap-4 rounded-xl p-4">
            {r.photo ? <img src={r.photo} alt="" className="h-16 w-16 rounded-lg object-cover" /> : <div className="grid h-16 w-16 place-items-center rounded-lg bg-white/10 text-2xl">⚽</div>}
            <div className="min-w-[200px] flex-1"><div className="display text-2xl">{r.playerName}</div><div className="text-sm text-white/55">{SPORTS[r.sport ?? 'football'].emoji} {r.ageGroup} · {r.position} · {r.nationality} · {r.ref}</div><div className="text-xs text-white/40">Submitted {fmtDate(r.createdAt)} by {r.guardian}</div></div>
            <span className={cn('rounded px-2.5 py-1 text-xs font-bold uppercase', badge[r.status])}>{r.status}</span>
            <div className="flex gap-2">
              <button className="btn btn-ghost btn-sm" onClick={() => setView(r)}>Details</button>
              {r.status !== 'approved' && <button className="btn btn-volt btn-sm" onClick={() => reviewRegistration(r.id, 'approved')}>Approve</button>}
              {r.status === 'pending' && <button className="btn btn-sm bg-red-500/15 text-red-300 hover:bg-red-500 hover:text-white" onClick={() => reviewRegistration(r.id, 'rejected')}>Reject</button>}
              <button className="btn btn-sm bg-white/5 hover:bg-red-500" onClick={() => remove('registrations', r.id)} aria-label="Delete registration">✕</button>
            </div>
          </div>
        ))}
        {!list.length && <div className="glass rounded-xl py-14 text-center text-white/50">No registrations {f !== 'all' && `with status “${f}”`}. Submit one from the public <Link to="/register" className="text-volt">registration form</Link>.</div>}
      </div>
      <p className="mt-4 text-xs text-white/40">Approving a registration automatically creates the player in the matching squad.</p>
      <AnimatePresence>{view && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] grid place-items-center bg-black/70 p-4" onClick={() => setView(null)}>
          <motion.div initial={{ scale: 0.92 }} animate={{ scale: 1 }} onClick={e => e.stopPropagation()} className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/10 bg-coal p-6">
            <div className="flex items-center gap-4">{view.photo && <img src={view.photo} alt="" className="h-24 w-24 rounded-xl object-cover" />}<div><div className="display text-4xl">{view.playerName}</div><div className="text-white/55">{view.ref}</div></div></div>
            <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">{[['Sport', view.sport ?? 'football'], ['Squad', view.ageGroup], ['Position', view.position], ['Foot', view.foot], ['DOB', view.dob], ['Nationality', view.nationality], ['Previous club', view.previousClub || '—'], ['Guardian', view.guardian], ['Email', view.email], ['Phone', view.phone], ['Medical', view.medical || '—'], ['Notes', view.notes || '—']].map(([k, v]) => <div key={k}><dt className="label !mb-0">{k}</dt><dd>{v}</dd></div>)}</dl>
            <button className="btn btn-ghost mt-6" onClick={() => setView(null)}>Close</button>
          </motion.div>
        </motion.div>)}</AnimatePresence>
    </div>
  )
}

export default function Admin() {
  const { authed, logout, db } = useAcademy()
  const loc = useLocation()
  const [open, setOpen] = useState(false)
  if (!authed) return <Login />
  const pending = db.registrations.filter(r => r.status === 'pending').length
  const side = (
    <nav className="flex flex-col gap-1 p-3" aria-label="Admin">
      {nav.map(([to, l, i]) => (
        <NavLink key={to} to={to} end={to === '/admin'} onClick={() => setOpen(false)} className={({ isActive }) => cn('flex items-center gap-3 rounded-lg px-4 py-2.5 display text-xl tracking-wide transition-colors', isActive ? 'bg-volt text-black' : 'text-white/70 hover:bg-white/5 hover:text-white')}>
          <span className="w-6 text-center">{i}</span>{l}{l === 'Registrations' && pending > 0 && <span className="ml-auto rounded-full bg-red-500 px-2 text-xs text-white">{pending}</span>}
        </NavLink>
      ))}
    </nav>
  )
  return (
    <div className="min-h-screen bg-ink lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[260px] flex-col border-r border-white/10 bg-coal lg:flex">
        <div className="p-5"><Logo /></div>{side}
        <div className="mt-auto space-y-2 p-4"><Link to="/" className="btn btn-ghost btn-sm w-full">View website</Link><button onClick={logout} className="btn btn-sm w-full bg-white/5 hover:bg-red-500">Log out</button></div>
      </aside>
      <div className="lg:col-start-2">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/10 bg-ink/90 px-4 py-3 backdrop-blur lg:hidden">
          <Logo /><button onClick={() => setOpen(true)} className="btn btn-ghost btn-sm" aria-label="Open menu">Menu</button>
        </header>
        <AnimatePresence>{open && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/70 lg:hidden" onClick={() => setOpen(false)}><motion.div initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }} onClick={e => e.stopPropagation()} className="h-full w-72 bg-coal">{side}<div className="space-y-2 p-4"><Link to="/" className="btn btn-ghost btn-sm w-full">View website</Link><button onClick={logout} className="btn btn-sm w-full bg-white/5">Log out</button></div></motion.div></motion.div>}</AnimatePresence>
        <main className="p-4 md:p-8">
          <motion.div key={loc.pathname} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            <Routes>
              <Route index element={<Dashboard />} /><Route path="players" element={<PlayersAdmin />} /><Route path="teams" element={<TeamsAdmin />} />
              <Route path="coaches" element={<CoachesAdmin />} /><Route path="matches" element={<MatchesAdmin />} /><Route path="schedules" element={<SchedulesAdmin />} />
              <Route path="registrations" element={<RegistrationsAdmin />} /><Route path="news" element={<NewsAdmin />} /><Route path="*" element={<Navigate to="/admin" replace />} />
            </Routes>
          </motion.div>
        </main>
      </div>
    </div>
  )
}
