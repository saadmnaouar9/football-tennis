import { Link } from 'react-router-dom'
import type { Match, Player, Team } from '../types'
import { PlayerBust } from './PlayerArt'
import { TiltCard } from './ui'
import { fmtDate, fmtTime, overall } from '../lib/utils'
import { useAcademy } from '../store/AcademyContext'
import { SPORTS } from '../lib/sport'
import { useT } from '../i18n'

export function PlayerCard({ p }: { p: Player }) {
  const t = useT()
  const { db } = useAcademy()
  const team = db.teams.find(x => x.id === p.teamId)
  const ovr = overall(p.stats)
  const sp = SPORTS[p.sport]
  const tennis = p.sport === 'tennis'
  return (
    <TiltCard className="h-full">
      <Link to={`/players/${p.id}`} className="group relative block h-full overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-navy2 via-navy to-ink" aria-label={t('{name} profile', { name: p.name })}>
        <div className="absolute inset-0 opacity-70" style={{ background: `radial-gradient(circle at 70% 20%, hsla(${team?.hue ?? 150},100%,50%,.28), transparent 60%)` }} />
        <div className="display absolute end-3 top-1 text-[9rem] text-white/[.07] leading-none select-none">{tennis ? `#${p.number}` : p.number}</div>
        <div className="relative flex items-start justify-between p-4">
          <div><div className="display text-5xl text-volt leading-none">{ovr}</div><div className="display text-lg text-white/80">{t(p.position)}</div></div>
          <span className="rounded bg-volt px-2 py-0.5 display text-sm text-black">{team?.ageGroup}</span>
        </div>
        <div className="relative -mt-2 h-56 flex items-end justify-center" style={{ transform: 'translateZ(40px)' }}>
          {p.photo ? <img src={p.photo} alt={p.name} className="h-full w-full object-cover object-top [mask-image:linear-gradient(#000_70%,transparent)]" /> : <PlayerBust skin={p.skin} hair={p.hair} tennis={tennis} number={tennis ? undefined : p.number} className="h-full transition-transform duration-500 group-hover:scale-110" />}
        </div>
        <div className="relative border-t border-white/10 bg-ink/70 p-4 backdrop-blur">
          <div className="display text-2xl truncate">{p.name}</div>
          <div className="mt-1 text-xs tracking-widest text-white/50 uppercase">{t(p.nationality)} · {tennis ? `${t(sp.numberLabel)} ${p.number}` : `#${p.number}`}</div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            {[[t(sp.cols[0]), p.apps], [t(sp.cols[1]), p.goals], [t(sp.cols[2]), p.assists]].map(([l, v]) => <div key={l as string} className="rounded bg-white/5 py-1.5"><div className="display text-xl text-white">{v}</div><div className="text-[.6rem] tracking-widest text-white/45">{l}</div></div>)}
          </div>
        </div>
      </Link>
    </TiltCard>
  )
}

export function TeamCard({ t }: { t: Team }) {
  const tr = useT()
  const { db } = useAcademy()
  const count = db.players.filter(p => p.teamId === t.id).length
  const coach = db.coaches.find(c => c.id === t.coachId)
  return (
    <TiltCard className="h-full">
      <Link to={`/teams#${t.id}`} className="group relative block h-full min-h-[280px] overflow-hidden rounded-xl border border-white/10 bg-char p-6">
        <div className="absolute inset-0 transition-opacity duration-500 opacity-60 group-hover:opacity-100" style={{ background: `linear-gradient(160deg, hsla(${t.hue},90%,40%,.35), transparent 60%)` }} />
        <div className="display absolute -end-2 -bottom-6 text-[11rem] leading-none text-white/[.06] group-hover:text-volt/20 transition-colors">{t.ageGroup}</div>
        <div className="relative">
          <div className="eyebrow">{SPORTS[t.sport].emoji} {tr(SPORTS[t.sport].label)} · {t.ageGroup}</div>
          <div className="display text-5xl mt-2">{t.name}</div>
          <p className="mt-2 text-white/60 italic">{tr(t.tagline)}</p>
          <dl className="mt-6 grid grid-cols-3 gap-2 text-center">
            <div><dd className="display text-3xl text-volt">{t.wins}</dd><dt className="text-[.65rem] tracking-widest text-white/50">{tr('WINS')}</dt></div>
            <div><dd className="display text-3xl">{t.draws}</dd><dt className="text-[.65rem] tracking-widest text-white/50">{tr('DRAWS')}</dt></div>
            <div><dd className="display text-3xl text-white/60">{t.losses}</dd><dt className="text-[.65rem] tracking-widest text-white/50">{tr('LOSSES')}</dt></div>
          </dl>
          <div className="mt-5 text-sm text-white/55">{tr('{count} players · Coach {name}', { count, name: coach?.name.split(' ')[1] ?? '' })}</div>
        </div>
      </Link>
    </TiltCard>
  )
}

export function MatchCard({ m }: { m: Match }) {
  const t = useT()
  const { db } = useAcademy()
  const team = db.teams.find(x => x.id === m.teamId)
  const fin = m.status === 'finished'
  const res = fin ? (m.scoreFor > m.scoreAgainst ? 'W' : m.scoreFor === m.scoreAgainst ? 'D' : 'L') : null
  const home = m.venue === 'Home'
  const us = `NextGen ${team?.ageGroup ?? ''}${m.sport === 'tennis' ? ' Tennis' : ''}`
  const sc = m.scorers ? (m.scorers.startsWith('Sets: ') ? t('Sets: {sets}', { sets: m.scorers.slice(6) }) : t('Scorers: {names}', { names: m.scorers.replace(/^Scorers: /, '') })) : ''
  const A = <div className="flex-1 text-end"><div className="display text-2xl sm:text-3xl">{home ? us : m.opponent}</div></div>
  const B = <div className="flex-1"><div className="display text-2xl sm:text-3xl">{home ? m.opponent : us}</div></div>
  const [s1, s2] = home ? [m.scoreFor, m.scoreAgainst] : [m.scoreAgainst, m.scoreFor]
  return (
    <div className="glass group relative overflow-hidden rounded-xl p-5 transition-colors hover:border-volt/50">
      <div className="flex items-center justify-between text-xs tracking-widest text-white/50 uppercase mb-4">
        <span>{t(m.competition)}</span>
        <span>{fmtDate(m.date, { weekday: 'short', day: 'numeric', month: 'short' })} · {fmtTime(m.date)}</span>
      </div>
      <div dir="ltr" className="flex items-center gap-4">
        {A}
        <div className="min-w-[110px] text-center">
          {fin ? <div className="display text-5xl tabular-nums bg-black/40 rounded px-3 py-1">{s1}<span className="text-volt mx-1">:</span>{s2}</div> : <div className="display text-3xl text-volt rounded border border-volt/40 px-3 py-2">{t('VS')}</div>}
        </div>
        {B}
      </div>
      <div className="mt-4 flex items-center justify-between text-sm text-white/55">
        <span>{m.venue === 'Home' ? t(SPORTS[m.sport].venue) : t('Away at {opponent}', { opponent: m.opponent })}{m.status === 'finished' && m.sport === 'tennis' ? ` · ${t('sets')}` : ''}</span>
        {res ? <span className={`display text-lg rounded px-2.5 ${res === 'W' ? 'bg-volt text-black' : res === 'D' ? 'bg-white/20' : 'bg-red-500/80'}`}>{t(res)}</span> : <span className="text-volt text-xs tracking-widest uppercase">{t('Upcoming')}</span>}
      </div>
      {fin && m.scorers && <div className="mt-2 text-xs text-white/40">{sc}</div>}
    </div>
  )
}
