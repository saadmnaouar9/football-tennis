import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Counter, PageHero, Reveal, StatBar, accentLast } from '../components/ui'
import { PlayerBust } from '../components/PlayerArt'
import { PlayerCard } from '../components/Cards'
import { useAcademy } from '../store/AcademyContext'
import { overall, fmtDate } from '../lib/utils'
import { SPORTS } from '../lib/sport'
import { useI18n } from '../i18n'

function Radar({ s, hue }: { s: Record<string, number>; hue: number }) {
  const { t, lang } = useI18n()
  const keys = Object.keys(s), n = keys.length, R = 100, C = 130
  const pt = (i: number, v: number) => { const a = (Math.PI * 2 * i) / n - Math.PI / 2; return [C + Math.cos(a) * R * v, C + Math.sin(a) * R * v] }
  const poly = keys.map((k, i) => pt(i, s[k] / 100).join(',')).join(' ')
  return (
    <svg viewBox="0 0 260 260" className="mx-auto w-full max-w-xs" role="img" aria-label={t('Skills radar chart')}>
      {[0.25, 0.5, 0.75, 1].map(r => <polygon key={r} points={keys.map((_, i) => pt(i, r).join(',')).join(' ')} fill="none" stroke="rgba(255,255,255,.12)" />)}
      {keys.map((k, i) => { const [x, y] = pt(i, 1.2); const [x2, y2] = pt(i, 1); return <g key={k}><line x1={C} y1={C} x2={x2} y2={y2} stroke="rgba(255,255,255,.1)" /><text x={x} y={y} fontSize="9" fill="#8b97ad" textAnchor="middle" dominantBaseline="middle" className="uppercase" letterSpacing="1">{lang === 'ar' ? t(k) : t(k).slice(0, 3)}</text></g> })}
      <motion.polygon points={poly} fill={`hsla(${hue},100%,55%,.28)`} stroke="#f8cb1a" strokeWidth="2" initial={{ opacity: 0, scale: 0.2 }} animate={{ opacity: 1, scale: 1 }} style={{ transformOrigin: '130px 130px' }} transition={{ duration: 0.9, delay: 0.5 }} />
    </svg>
  )
}

export default function PlayerProfile() {
  const { id } = useParams()
  const { t, dir } = useI18n()
  const { db } = useAcademy()
  const p = db.players.find(x => x.id === id)
  if (!p) return <PageHero eyebrow="404" title={t('Player not')} accent={t('found.')} sub={t('This player may have moved on.')}><Link to="/players" className="btn btn-volt">{t('Back to players')}</Link></PageHero>
  const team = db.teams.find(x => x.id === p.teamId)
  const coach = db.coaches.find(c => c.id === team?.coachId)
  const ovr = overall(p.stats)
  const sp = SPORTS[p.sport]
  const tennis = p.sport === 'tennis'
  const labelled = Object.fromEntries(Object.entries(p.stats).map(([k, v]) => [sp.statLabels[k as keyof typeof sp.statLabels], v])) as Record<string, number>
  const mates = db.players.filter(x => x.teamId === p.teamId && x.id !== p.id).slice(0, 4)
  const matches = db.matches.filter(m => m.teamId === p.teamId && m.status === 'finished').sort((a, b) => +new Date(b.date) - +new Date(a.date)).slice(0, 3)
  return (
    <>
      <section className="relative overflow-hidden pt-32 md:pt-40 pb-16">
        <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at 75% 30%, hsla(${team?.hue},90%,35%,.5), transparent 60%), linear-gradient(#05070d, #0b0f17)` }} />
        <div className="display absolute -start-6 top-24 text-[30vw] leading-none text-white/[.05] select-none">{p.number}</div>
        <div className="container-x relative grid items-end gap-10 md:grid-cols-2">
          <div>
            <Link to="/players" className="text-sm text-white/55 hover:text-volt">{dir === 'rtl' ? '→' : '←'} {t('All players')}</Link>
            <div className="eyebrow mt-6">{team?.ageGroup} {team?.name} · {t(p.position)}</div>
            <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="display text-6xl sm:text-7xl md:text-8xl mt-2">{p.name.split(' ')[0]}<br /><span className="text-volt">{p.name.split(' ').slice(1).join(' ')}</span></motion.h1>
            <p className="mt-5 max-w-lg text-lg text-white/70">{t(p.bio)}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {[[t('Nation'), t(p.nationality)], [t('Age'), p.age], [t('Height'), t('{n} cm', { n: p.height })], [t(sp.handLabel), t(p.foot)], [t(sp.numberLabel), `#${p.number}`]].map(([l, v]) => <div key={l as string} className="glass rounded-lg px-4 py-2"><div className="text-[.6rem] tracking-[.2em] uppercase text-white/45">{l}</div><div className="display text-2xl">{v}</div></div>)}
            </div>
          </div>
          <motion.div initial={{ opacity: 0, scale: 0.85, rotateY: -25 }} animate={{ opacity: 1, scale: 1, rotateY: 0 }} transition={{ duration: 1, delay: 0.2 }} className="relative mx-auto w-full max-w-sm" style={{ perspective: 900 }}>
            <div className="absolute -inset-6 rounded-full bg-volt/10 blur-3xl" />
            <div className="relative aspect-[5/6] overflow-hidden rounded-2xl border border-volt/30 bg-gradient-to-b from-navy2 to-ink">
              {p.photo ? <img src={p.photo} alt={p.name} className="h-full w-full object-cover object-top" /> : <PlayerBust skin={p.skin} hair={p.hair} tennis={tennis} number={tennis ? undefined : p.number} className="absolute bottom-0 h-[92%] left-1/2 -translate-x-1/2" />}
              <div className="absolute start-4 top-4"><div className="display text-7xl text-volt leading-none">{ovr}</div><div className="display text-xl">{t('OVR')}</div></div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="container-x grid gap-10 pb-20 lg:grid-cols-3">
        <Reveal className="glass rounded-2xl p-6 lg:col-span-1">
          <h3 className="display text-3xl mb-4">{accentLast(t('Season numbers'))}</h3>
          <div className="grid grid-cols-3 gap-3 text-center">
            {[[tennis ? t('Matches') : t('Apps'), p.apps], [tennis ? t('Wins') : t('Goals'), p.goals], [tennis ? t('Titles') : t('Assists'), p.assists]].map(([l, v]) => <div key={l as string} className="rounded-lg bg-white/5 py-4"><div className="display text-5xl text-volt"><Counter to={v as number} /></div><div className="text-xs tracking-widest text-white/50 uppercase">{l}</div></div>)}
          </div>
          <div className="mt-6"><Radar s={labelled} hue={team?.hue ?? 150} /></div>
        </Reveal>
        <Reveal delay={0.1} className="glass rounded-2xl p-6 lg:col-span-2">
          <h3 className="display text-3xl mb-6">{t('Attributes')}</h3>
          <div className="space-y-4">{Object.entries(labelled).map(([k, v], i) => <StatBar key={k} label={t(k)} value={v} delay={i * 0.08} />)}</div>
          {coach && <div className="mt-8 border-t border-white/10 pt-5 text-white/60">{t('Coached by')} <Link to="/coaches" className="text-white hover:text-volt">{coach.name}</Link> · {t(coach.license)}</div>}
          {!!matches.length && <div className="mt-6"><div className="eyebrow mb-3">{t('Recent team results')}</div>{matches.map(m => <div key={m.id} className="flex justify-between border-b border-white/10 py-2 text-sm"><span>{m.venue === 'Home' ? t('vs') : '@'} {m.opponent} · {fmtDate(m.date)}</span><b className={m.scoreFor > m.scoreAgainst ? 'text-volt' : 'text-white/70'}><span dir="ltr">{m.scoreFor}–{m.scoreAgainst}</span>{tennis ? ` ${t('sets')}` : ''}</b></div>)}</div>}
        </Reveal>
      </section>

      {!!mates.length && <section className="container-x pb-20"><h3 className="display text-4xl mb-6">{t('Teammates')}</h3><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{mates.map(m => <PlayerCard key={m.id} p={m} />)}</div></section>}
    </>
  )
}
