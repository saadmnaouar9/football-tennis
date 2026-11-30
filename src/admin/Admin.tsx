import { useState, type FormEvent } from 'react'
import { Link, NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useAcademy } from '../store/AcademyContext'
import { Logo, Counter } from '../components/ui'
import { Resource, Hl, type Field } from './Resource'
import { useI18n } from '../i18n'
import { LangSwitch } from '../i18n/LangSwitch'
import { AGE_GROUPS, POSITIONS, TENNIS_STYLES, type Coach, type Match, type NewsItem, type Player, type Registration, type Session, type Team } from '../types'
import { fmtDate, fmtTime, overall } from '../lib/utils'
import { cn } from '../lib/utils'
import { SPORTS } from '../lib/sport'

function Login() {
  const { login } = useAcademy()
  const { t, dir } = useI18n()
  const [u, setU] = useState(''), [p, setP] = useState(''), [err, setErr] = useState(false)
  const go = (e: FormEvent) => { e.preventDefault(); setErr(!login(u, p)) }
  return (
    <div className="relative grid min-h-screen place-items-center overflow-hidden px-4">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,#10244d,#05070d_65%)]" />
      <motion.form onSubmit={go} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="glass relative w-full max-w-sm rounded-2xl p-8">
        <div className="flex items-center justify-between gap-3"><Logo /><LangSwitch /></div>
        <h1 className="display text-5xl mt-8"><Hl text={t('Staff login')} /></h1>
        <div className="mt-6 space-y-4">
          <div><label className="label" htmlFor="u">{t('Username')}</label><input id="u" className="input" value={u} onChange={e => setU(e.target.value)} autoComplete="username" /></div>
          <div><label className="label" htmlFor="p">{t('Password')}</label><input id="p" type="password" className="input" value={p} onChange={e => setP(e.target.value)} autoComplete="current-password" /></div>
        </div>
        {err && <p className="mt-3 text-sm text-red-400" role="alert">{t('Invalid credentials.')}</p>}
        <button className="btn btn-volt mt-6 w-full" type="submit">{t('Sign in')}</button>
        <p className="mt-4 rounded bg-white/5 p-3 text-xs text-white/55">{t('Demo access:')} <b className="text-white">admin</b> / <b className="text-white">nextgen2026</b>. {t('Data is stored in this browser only.')}</p>
        <Link to="/" className="mt-4 block text-center text-sm text-white/50 hover:text-volt">{dir === 'rtl' ? '→' : '←'} {t('Back to website')}</Link>
      </motion.form>
    </div>
  )
}

function Dashboard() {
  const { db, reset } = useAcademy()
  const { t, dir } = useI18n()
  const pending = db.registrations.filter(r => r.status === 'pending')
  const cards = [[t('Players'), db.players.length, '👤', '/admin/players'], [t('Teams'), db.teams.length, '🛡', '/admin/teams'], [t('Coaches'), db.coaches.length, '🎽', '/admin/coaches'], [t('Upcoming'), db.matches.filter(m => m.status === 'upcoming').length, '⚽', '/admin/matches'], [t('Pending apps'), pending.length, '📝', '/admin/registrations'], [t('Articles'), db.news.length, '📰', '/admin/news']] as const
  const perTeam = db.teams.map(t => ({ t, n: db.players.filter(p => p.teamId === t.id).length }))
  const max = Math.max(1, ...perTeam.map(x => x.n))
  const top = [...db.players].sort((a, b) => b.goals - a.goals).slice(0, 5)
  const fin = db.matches.filter(m => m.status === 'finished')
  const W = fin.filter(m => m.scoreFor > m.scoreAgainst).length, D = fin.filter(m => m.scoreFor === m.scoreAgainst).length, L = fin.length - W - D
  const tot = Math.max(1, fin.length)
  const arc = (a: number, b: number) => { const r = 50, p = (x: number) => [60 + r * Math.cos(x * 2 * Math.PI - Math.PI / 2), 60 + r * Math.sin(x * 2 * Math.PI - Math.PI / 2)]; const [x1, y1] = p(a), [x2, y2] = p(b); return `M${x1} ${y1} A${r} ${r} 0 ${b - a > 0.5 ? 1 : 0} 1 ${x2} ${y2}` }
  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3"><h1 className="display text-5xl">{t('Dashboard')}</h1><button className="btn btn-ghost btn-sm" onClick={() => { if (confirm(t('Reset all data to the demo defaults?'))) reset() }}>{t('Reset demo data')}</button></div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
        {cards.map(([l, n, i, to], k) => <motion.div key={l} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: k * 0.05 }}><Link to={to} className="glass block rounded-xl p-4 transition-colors hover:border-volt/60"><div className="text-xl">{i}</div><div className="display text-5xl text-volt"><Counter to={n} duration={1} /></div><div className="text-[.65rem] uppercase tracking-widest text-white/50">{l}</div></Link></motion.div>)}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="glass rounded-xl p-5 lg:col-span-2">
          <h2 className="display text-2xl mb-4">{t('Players per squad')}</h2>
          <div className="flex h-44 items-end gap-3">{perTeam.map(({ t, n }) => <div key={t.id} className="flex h-full flex-1 flex-col items-center justify-end gap-1"><span className="display text-lg">{n}</span><motion.div className="w-full rounded-t bg-gradient-to-t from-volt2 to-volt" initial={{ height: 0 }} animate={{ height: `${(n / max) * 80}%` }} transition={{ duration: 0.8 }} /><span className="text-xs text-white/55">{SPORTS[t.sport].emoji}{t.ageGroup}</span></div>)}</div>
        </div>
        <div className="glass rounded-xl p-5">
          <h2 className="display text-2xl mb-2">{t('Results')}</h2>
          <svg viewBox="0 0 120 120" className="mx-auto h-36"><circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="12" />
            {W > 0 && <path d={arc(0, Math.min(0.9999, W / tot))} stroke="#f8cb1a" strokeWidth="12" fill="none" />}{D > 0 && <path d={arc(W / tot, Math.min(0.9999, (W + D) / tot))} stroke="#e8f0ff" strokeWidth="12" fill="none" />}{L > 0 && <path d={arc((W + D) / tot, 0.9999)} stroke="#ef4444" strokeWidth="12" fill="none" />}
            <text x="60" y="68" textAnchor="middle" fill="#fff" fontFamily="Barlow Condensed" fontWeight="800" fontSize="28">{fin.length}</text></svg>
          <div className="flex justify-center gap-4 text-xs"><span className="text-volt">● {t('{n} W', { n: W })}</span><span>● {t('{n} D', { n: D })}</span><span className="text-red-400">● {t('{n} L', { n: L })}</span></div>
        </div>
        <div className="glass rounded-xl p-5">
          <h2 className="display text-2xl mb-3">{t('Top scorers')}</h2>
          {top.map((p, i) => <div key={p.id} className="flex items-center justify-between border-t border-white/10 py-2"><span><b className="display text-lg text-white/40 me-2">{i + 1}</b>{p.name}</span><b className="display text-2xl text-volt">{p.goals}</b></div>)}
        </div>
        <div className="glass rounded-xl p-5 lg:col-span-2">
          <div className="mb-3 flex items-center justify-between"><h2 className="display text-2xl">{t('Pending registrations')}</h2><Link to="/admin/registrations" className="text-sm text-volt">{t('Review all')} {dir === 'rtl' ? '←' : '→'}</Link></div>
          {pending.length ? pending.slice(0, 5).map(r => <div key={r.id} className="flex items-center justify-between border-t border-white/10 py-2.5 text-sm"><span><b>{r.playerName}</b> <span className="text-white/50">· {r.ageGroup} · {t(r.position)}</span></span><span className="text-white/45">{r.ref}</span></div>) : <p className="text-white/45">{t('No pending applications. New submissions from the public form appear here.')}</p>}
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
  const { t } = useI18n()
  const teamOpts = db.teams.map(t => ({ value: t.id, label: teamLabel(t) }))
  const num = (key: string, label: string, min = 0, max = 99, nested?: string): Field => ({ key, label, type: 'number', min, max, nested })
  const fields: Field[] = [
    { key: 'photo', label: t('Photo'), type: 'photo' }, { key: 'name', label: t('Full name'), type: 'text', required: true, wide: true },
    { key: 'teamId', label: t('Team'), type: 'select', options: teamOpts }, { key: 'position', label: t('Position / playing style'), type: 'select', options: opt([...POSITIONS, ...TENNIS_STYLES]) },
    { ...num('number', t('Jersey / seed number'), 1, 99), required: true }, { key: 'nationality', label: t('Nationality'), type: 'text' },
    num('age', t('Age'), 6, 21), num('height', t('Height (cm)'), 100, 220), { key: 'foot', label: t('Foot / hand'), type: 'select', options: opt(['Right', 'Left', 'Both']) },
    num('apps', t('Appearances'), 0, 999), num('goals', t('Goals'), 0, 999), num('assists', t('Assists'), 0, 999),
    ...(['pace', 'shooting', 'passing', 'dribbling', 'defending', 'physical'] as const).map(k => num(k, ({ pace: t('Pace'), shooting: t('Shooting'), passing: t('Passing'), dribbling: t('Dribbling'), defending: t('Defending'), physical: t('Physical') })[k], 1, 99, 'stats')),
    { key: 'bio', label: t('Bio'), type: 'textarea' },
  ]
  return <Resource<Player> title={t('Players')} collection="players" rows={db.players} fields={fields} idPrefix="p" beforeSave={d => ({ ...d, sport: sportOf(db, d.teamId) })} searchText={p => `${p.name} ${p.nationality} ${p.position}`}
    filters={[{ label: t('All teams'), options: teamOpts, test: (p, v) => p.teamId === v }]}
    blank={() => ({ sport, name: '', teamId: db.teams.find(t => t.sport === sport)?.id ?? 'u9', position: sport === 'tennis' ? 'All-Court' : 'CM', number: 14, nationality: '', age: 12, height: 150, foot: 'Right', bio: '', stats: { pace: 60, shooting: 60, passing: 60, dribbling: 60, defending: 60, physical: 60 }, apps: 0, goals: 0, assists: 0, skin: 1, hair: 0 })}
    columns={[{ label: t('Player'), render: p => <span className="flex items-center gap-3"><Thumb name={p.name} photo={p.photo} /><b>{p.name}</b></span> }, { label: t('Team'), render: p => `${SPORTS[p.sport].emoji} ${db.teams.find(t => t.id === p.teamId)?.ageGroup ?? ''}` }, { label: t('Pos'), render: p => t(p.position) }, { label: t('#'), render: p => p.number }, { label: t('OVR'), render: p => <b className="text-volt">{overall(p.stats)}</b> }, { label: t('G/A'), render: p => `${p.goals}/${p.assists}` }]} />
}

function TeamsAdmin() {
  const { db, sport } = useAcademy()
  const { t } = useI18n()
  const fields: Field[] = [{ key: 'sport', label: t('Sport'), type: 'select', options: opt(['football', 'tennis']) }, { key: 'ageGroup', label: t('Age group'), type: 'select', options: opt(AGE_GROUPS) }, { key: 'name', label: t('Team name'), type: 'text', required: true }, { key: 'tagline', label: t('Tagline'), type: 'text', wide: true }, { key: 'coachId', label: t('Head coach'), type: 'select', options: db.coaches.map(c => ({ value: c.id, label: c.name })) }, { key: 'wins', label: t('Wins'), type: 'number', min: 0, max: 999 }, { key: 'draws', label: t('Draws'), type: 'number', min: 0, max: 999 }, { key: 'losses', label: t('Losses'), type: 'number', min: 0, max: 999 }, { key: 'hue', label: t('Colour hue (0–360)'), type: 'number', min: 0, max: 360 }]
  return <Resource<Team> title={t('Teams')} collection="teams" rows={db.teams} fields={fields} idPrefix="t" searchText={t => `${t.name} ${t.ageGroup}`}
    blank={() => ({ sport, ageGroup: 'U13', name: '', tagline: '', coachId: db.coaches[0]?.id ?? '', wins: 0, draws: 0, losses: 0, hue: 160 })}
    columns={[{ label: t('Squad'), render: t => <b>{SPORTS[t.sport].emoji} {t.ageGroup} {t.name}</b> }, { label: t('Coach'), render: t => db.coaches.find(c => c.id === t.coachId)?.name ?? '—' }, { label: t('Players'), render: t => db.players.filter(p => p.teamId === t.id).length }, { label: t('W-D-L'), render: t => `${t.wins}-${t.draws}-${t.losses}` }]} />
}

function CoachesAdmin() {
  const { db, sport } = useAcademy()
  const { t } = useI18n()
  const fields: Field[] = [{ key: 'sport', label: t('Sport'), type: 'select', options: opt(['football', 'tennis', 'both']) }, { key: 'name', label: t('Name'), type: 'text', required: true }, { key: 'role', label: t('Role'), type: 'text', required: true }, { key: 'license', label: t('Licence'), type: 'text' }, { key: 'years', label: t('Years experience'), type: 'number', min: 0, max: 60 }, { key: 'specialty', label: t('Specialty'), type: 'text', wide: true }, { key: 'bio', label: t('Bio'), type: 'textarea' }]
  return <Resource<Coach> title={t('Coaches')} collection="coaches" rows={db.coaches} fields={fields} idPrefix="c" searchText={c => `${c.name} ${c.role}`}
    blank={() => ({ sport, name: '', role: '', license: sport === 'tennis' ? 'ITF Level 2' : 'UEFA B', years: 5, specialty: '', bio: '', skin: 1, hair: 0 })}
    columns={[{ label: t('Name'), render: c => <b>{c.name}</b> }, { label: t('Sport'), render: c => t(c.sport) }, { label: t('Role'), render: c => t(c.role) }, { label: t('Licence'), render: c => c.license }, { label: t('Exp.'), render: c => t('{n} yrs', { n: c.years }) }]} />
}

function MatchesAdmin() {
  const { db, sport } = useAcademy()
  const { t } = useI18n()
  const teamOpts = db.teams.map(t => ({ value: t.id, label: teamLabel(t) }))
  const fields: Field[] = [{ key: 'teamId', label: t('Academy team'), type: 'select', options: teamOpts }, { key: 'opponent', label: t('Opponent'), type: 'text', required: true }, { key: 'date', label: t('Date & time'), type: 'datetime', required: true, wide: true }, { key: 'venue', label: t('Venue'), type: 'select', options: opt(['Home', 'Away']) }, { key: 'competition', label: t('Competition'), type: 'text' }, { key: 'status', label: t('Status'), type: 'select', options: opt(['upcoming', 'finished']) }, { key: 'scoreFor', label: t('Goals / sets for'), type: 'number', min: 0, max: 99 }, { key: 'scoreAgainst', label: t('Goals / sets against'), type: 'number', min: 0, max: 99 }, { key: 'scorers', label: t('Scorers / notes'), type: 'textarea' }]
  return <Resource<Match> title={t('Matches')} collection="matches" rows={[...db.matches].sort((a, b) => +new Date(b.date) - +new Date(a.date))} fields={fields} idPrefix="m" beforeSave={d => ({ ...d, sport: sportOf(db, d.teamId) })} searchText={m => `${m.opponent} ${m.competition}`}
    filters={[{ label: t('All teams'), options: teamOpts, test: (m, v) => m.teamId === v }, { label: t('Any status'), options: opt(['upcoming', 'finished']), test: (m, v) => m.status === v }]}
    blank={() => ({ sport, teamId: db.teams.find(t => t.sport === sport)?.id ?? 'u9', opponent: '', date: new Date(Date.now() + 7 * 864e5).toISOString(), venue: 'Home', competition: 'Friendly', status: 'upcoming', scoreFor: 0, scoreAgainst: 0, scorers: '' })}
    columns={[{ label: t('Date'), render: m => `${fmtDate(m.date)} ${fmtTime(m.date)}` }, { label: t('Team'), render: m => `${SPORTS[m.sport].emoji} ${db.teams.find(t => t.id === m.teamId)?.ageGroup ?? ''}` }, { label: t('Opponent'), render: m => <b>{m.venue === 'Home' ? t('vs') : '@'} {m.opponent}</b> }, { label: t('Score'), render: m => m.status === 'finished' ? <b className="text-volt">{m.scoreFor}–{m.scoreAgainst}</b> : <span className="text-white/40">—</span> }, { label: t('Status'), render: m => <span className={cn('rounded px-2 py-0.5 text-xs', m.status === 'finished' ? 'bg-white/10' : 'bg-volt/20 text-volt')}>{t(m.status)}</span> }]} />
}

function SchedulesAdmin() {
  const { db, sport } = useAcademy()
  const { t } = useI18n()
  const teamOpts = db.teams.map(t => ({ value: t.id, label: teamLabel(t) }))
  const dayOrder = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const rows = [...db.sessions].sort((a, b) => a.teamId.localeCompare(b.teamId, undefined, { numeric: true }) || dayOrder.indexOf(a.day) - dayOrder.indexOf(b.day))
  const fields: Field[] = [{ key: 'teamId', label: t('Team'), type: 'select', options: teamOpts }, { key: 'day', label: t('Day'), type: 'select', options: opt(dayOrder) }, { key: 'start', label: t('Start'), type: 'text', required: true }, { key: 'end', label: t('End'), type: 'text', required: true }, { key: 'focus', label: t('Focus'), type: 'text', required: true, wide: true }, { key: 'pitch', label: t('Pitch / venue'), type: 'text' }]
  return <Resource<Session> title={t('Training schedules')} collection="sessions" rows={rows} fields={fields} idPrefix="s" beforeSave={d => ({ ...d, sport: sportOf(db, d.teamId) })} searchText={s => `${s.focus} ${s.pitch}`}
    filters={[{ label: t('All teams'), options: teamOpts, test: (s, v) => s.teamId === v }]}
    blank={() => ({ sport, teamId: db.teams.find(t => t.sport === sport)?.id ?? 'u9', day: 'Mon', start: '16:00', end: '17:30', focus: '', pitch: 'Pitch A' })}
    columns={[{ label: t('Team'), render: s => <b>{SPORTS[s.sport].emoji} {db.teams.find(t => t.id === s.teamId)?.ageGroup}</b> }, { label: t('Day'), render: s => t(s.day) }, { label: t('Time'), render: s => `${s.start}–${s.end}` }, { label: t('Focus'), render: s => t(s.focus) }, { label: t('Pitch'), render: s => t(s.pitch) }]} />
}

function NewsAdmin() {
  const { db } = useAcademy()
  const { t } = useI18n()
  const fields: Field[] = [{ key: 'title', label: t('Title'), type: 'text', required: true, wide: true }, { key: 'category', label: t('Category'), type: 'select', options: opt(['News', 'Event', 'Match Report']) }, { key: 'date', label: t('Date'), type: 'datetime', required: true }, { key: 'excerpt', label: t('Excerpt'), type: 'textarea', required: true }, { key: 'body', label: t('Full article'), type: 'textarea' }, { key: 'hue', label: t('Colour hue'), type: 'number', min: 0, max: 360 }]
  return <Resource<NewsItem> title={t('News & events')} collection="news" rows={[...db.news].sort((a, b) => +new Date(b.date) - +new Date(a.date))} fields={fields} idPrefix="n" searchText={n => `${n.title} ${n.category}`}
    blank={() => ({ title: '', category: 'News', date: new Date().toISOString(), excerpt: '', body: '', hue: 160 })}
    columns={[{ label: t('Title'), render: n => <b>{t(n.title)}</b> }, { label: t('Type'), render: n => t(n.category) }, { label: t('Date'), render: n => fmtDate(n.date) }]} />
}

function RegistrationsAdmin() {
  const { db, reviewRegistration, remove } = useAcademy()
  const { t } = useI18n()
  const [f, setF] = useState<'all' | Registration['status']>('all')
  const [view, setView] = useState<Registration | null>(null)
  const list = db.registrations.filter(r => f === 'all' || r.status === f)
  const badge = { pending: 'bg-amber-400/20 text-amber-300', approved: 'bg-volt/20 text-volt', rejected: 'bg-red-500/20 text-red-300' }
  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-3"><h1 className="display text-5xl me-auto">{t('Registrations')}</h1>
        {(['all', 'pending', 'approved', 'rejected'] as const).map(s => <button key={s} onClick={() => setF(s)} className={cn('display rounded px-3 py-1 text-lg capitalize border', f === s ? 'border-volt bg-volt text-black' : 'border-white/20')}>{t(s)}</button>)}</div>
      <div className="grid gap-4">
        {list.map(r => (
          <div key={r.id} className="glass flex flex-wrap items-center gap-4 rounded-xl p-4">
            {r.photo ? <img src={r.photo} alt="" className="h-16 w-16 rounded-lg object-cover" /> : <div className="grid h-16 w-16 place-items-center rounded-lg bg-white/10 text-2xl">⚽</div>}
            <div className="min-w-[200px] flex-1"><div className="display text-2xl">{r.playerName}</div><div className="text-sm text-white/55">{SPORTS[r.sport ?? 'football'].emoji} {r.ageGroup} · {t(r.position)} · {t(r.nationality)} · {r.ref}</div><div className="text-xs text-white/40">{t('Submitted {date} by {name}', { date: fmtDate(r.createdAt), name: r.guardian })}</div></div>
            <span className={cn('rounded px-2.5 py-1 text-xs font-bold uppercase', badge[r.status])}>{t(r.status)}</span>
            <div className="flex gap-2">
              <button className="btn btn-ghost btn-sm" onClick={() => setView(r)}>{t('Details')}</button>
              {r.status !== 'approved' && <button className="btn btn-volt btn-sm" onClick={() => reviewRegistration(r.id, 'approved')}>{t('Approve')}</button>}
              {r.status === 'pending' && <button className="btn btn-sm bg-red-500/15 text-red-300 hover:bg-red-500 hover:text-white" onClick={() => reviewRegistration(r.id, 'rejected')}>{t('Reject')}</button>}
              <button className="btn btn-sm bg-white/5 hover:bg-red-500" onClick={() => remove('registrations', r.id)} aria-label={t('Delete registration')}>✕</button>
            </div>
          </div>
        ))}
        {!list.length && <div className="glass rounded-xl py-14 text-center text-white/50">{f === 'all' ? t('No registrations.') : t('No registrations with status “{status}”.', { status: t(f) })} <Link to="/register" className="text-volt">{t('Open the public registration form')}</Link></div>}
      </div>
      <p className="mt-4 text-xs text-white/40">{t('Approving a registration automatically creates the player in the matching squad.')}</p>
      <AnimatePresence>{view && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] grid place-items-center bg-black/70 p-4" onClick={() => setView(null)}>
          <motion.div initial={{ scale: 0.92 }} animate={{ scale: 1 }} onClick={e => e.stopPropagation()} className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/10 bg-coal p-6">
            <div className="flex items-center gap-4">{view.photo && <img src={view.photo} alt="" className="h-24 w-24 rounded-xl object-cover" />}<div><div className="display text-4xl">{view.playerName}</div><div className="text-white/55">{view.ref}</div></div></div>
            <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">{[[t('Sport'), t(view.sport ?? 'football')], [t('Squad'), view.ageGroup], [t('Position'), t(view.position)], [t('Foot'), t(view.foot)], [t('DOB'), view.dob], [t('Nationality'), t(view.nationality)], [t('Previous club'), view.previousClub || '—'], [t('Guardian'), view.guardian], [t('Email'), view.email], [t('Phone'), view.phone], [t('Medical'), view.medical || '—'], [t('Notes'), view.notes || '—']].map(([k, v]) => <div key={k}><dt className="label !mb-0">{k}</dt><dd>{v}</dd></div>)}</dl>
            <button className="btn btn-ghost mt-6" onClick={() => setView(null)}>{t('Close')}</button>
          </motion.div>
        </motion.div>)}</AnimatePresence>
    </div>
  )
}

export default function Admin() {
  const { authed, logout, db } = useAcademy()
  const { t, dir } = useI18n()
  const rtl = dir === 'rtl'
  const loc = useLocation()
  const [open, setOpen] = useState(false)
  if (!authed) return <Login />
  const pending = db.registrations.filter(r => r.status === 'pending').length
  const nav = [['/admin', t('Dashboard'), '▦'], ['/admin/players', t('Players'), '👤'], ['/admin/teams', t('Teams'), '🛡'], ['/admin/coaches', t('Coaches'), '🎽'], ['/admin/matches', t('Matches'), '⚽'], ['/admin/schedules', t('Schedules'), '🗓'], ['/admin/registrations', t('Registrations'), '📝'], ['/admin/news', t('News & Events'), '📰']] as const
  const side = (
    <nav className="flex flex-col gap-1 p-3" aria-label={t('Admin')}>
      {nav.map(([to, l, i]) => (
        <NavLink key={to} to={to} end={to === '/admin'} onClick={() => setOpen(false)} className={({ isActive }) => cn('flex items-center gap-3 rounded-lg px-4 py-2.5 display text-xl tracking-wide transition-colors', isActive ? 'bg-volt text-black' : 'text-white/70 hover:bg-white/5 hover:text-white')}>
          <span className="w-6 text-center">{i}</span>{l}{to === '/admin/registrations' && pending > 0 && <span className="ms-auto rounded-full bg-red-500 px-2 text-xs text-white">{pending}</span>}
        </NavLink>
      ))}
    </nav>
  )
  return (
    <div className="min-h-screen bg-ink lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="fixed inset-y-0 start-0 z-40 hidden w-[260px] flex-col border-e border-white/10 bg-coal lg:flex">
        <div className="p-5"><Logo /></div>{side}
        <div className="mt-auto space-y-2 p-4"><LangSwitch className="mx-auto w-fit" /><Link to="/" className="btn btn-ghost btn-sm w-full">{t('View website')}</Link><button onClick={logout} className="btn btn-sm w-full bg-white/5 hover:bg-red-500">{t('Log out')}</button></div>
      </aside>
      <div className="lg:col-start-2">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/10 bg-ink/90 px-4 py-3 backdrop-blur lg:hidden">
          <Logo /><div className="flex items-center gap-2"><LangSwitch /><button onClick={() => setOpen(true)} className="btn btn-ghost btn-sm" aria-label={t('Open menu')}>{t('Menu')}</button></div>
        </header>
        <AnimatePresence>{open && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/70 lg:hidden" onClick={() => setOpen(false)}><motion.div initial={{ x: rtl ? 280 : -280 }} animate={{ x: 0 }} exit={{ x: rtl ? 280 : -280 }} onClick={e => e.stopPropagation()} className="h-full w-72 bg-coal">{side}<div className="space-y-2 p-4"><Link to="/" className="btn btn-ghost btn-sm w-full">{t('View website')}</Link><button onClick={logout} className="btn btn-sm w-full bg-white/5">{t('Log out')}</button></div></motion.div></motion.div>}</AnimatePresence>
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
