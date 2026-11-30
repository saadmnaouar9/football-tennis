import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { PageHero, Reveal } from '../components/ui'
import { PlayerCard } from '../components/Cards'
import { PlayerBust } from '../components/PlayerArt'
import { useAcademy } from '../store/AcademyContext'
import { scrollToEl } from '../components/SmoothScroll'
import { fmtDate } from '../lib/utils'
import { useT } from '../i18n'

export default function Teams() {
  const t = useT()
  const { db, view } = useAcademy()
  const { hash } = useLocation()
  useEffect(() => { if (hash) { const to = setTimeout(() => scrollToEl(document.getElementById(hash.slice(1))), 700); return () => clearTimeout(to) } }, [hash])
  return (
    <>
      <PageHero eyebrow={t('Age categories')} title={t('Six squads.')} accent={t('One standard.')} sub={t('From U9 to U19, every team trains with the same philosophy, scaled to the player in front of us.')}>
        <div className="flex flex-wrap gap-2">{view.teams.map(x => <button key={x.id} onClick={() => scrollToEl(document.getElementById(x.id))} className="display text-2xl rounded border border-white/20 px-4 py-1 hover:bg-volt hover:text-black hover:border-volt transition-colors">{x.ageGroup}</button>)}</div>
      </PageHero>
      <div className="container-x space-y-24 pb-24">
        {view.teams.map(tm => {
          const coach = db.coaches.find(c => c.id === tm.coachId)
          const squad = view.players.filter(p => p.teamId === tm.id)
          const next = db.matches.filter(m => m.teamId === tm.id && m.status === 'upcoming').sort((a, b) => +new Date(a.date) - +new Date(b.date))[0]
          const pts = tm.wins * 3 + tm.draws
          return (
            <section key={tm.id} id={tm.id} className="scroll-mt-28">
              <Reveal>
                <div className="relative overflow-hidden rounded-2xl border border-white/10 p-6 md:p-10" style={{ background: `linear-gradient(120deg, hsla(${tm.hue},80%,20%,.55), #0b0f17 60%)` }}>
                  <div className="display absolute -end-4 -top-10 text-[16rem] leading-none text-white/[.06]">{tm.ageGroup}</div>
                  <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
                    <div>
                      <div className="eyebrow">{t('{age} Academy Squad', { age: tm.ageGroup })}</div>
                      <h2 className="display text-6xl md:text-8xl">{tm.name}</h2>
                      <p className="mt-2 italic text-white/65 text-lg">{t(tm.tagline)}</p>
                      {coach && <div className="mt-6 flex items-center gap-4"><div className="h-16 w-16 overflow-hidden rounded-full border-2 border-volt bg-navy2"><PlayerBust skin={coach.skin} hair={coach.hair} coach className="h-full translate-y-2" /></div><div><div className="display text-xl">{coach.name}</div><div className="text-sm text-white/55">{t(coach.role)} · {t(coach.license)}</div></div></div>}
                    </div>
                    <div className="grid grid-cols-4 gap-3 text-center">
                      {[[t('W'), tm.wins], [t('D'), tm.draws], [t('L'), tm.losses], [t('PTS'), pts]].map(([l, v]) => <div key={l as string} className="glass rounded-lg px-4 py-3"><div className="display text-4xl text-volt">{v}</div><div className="text-[.65rem] tracking-widest text-white/50">{l}</div></div>)}
                    </div>
                  </div>
                  {next && <div className="relative mt-6 text-sm text-white/60">{t('Next match:')} <b className="text-white">{next.venue === 'Home' ? t('vs') : '@'} {next.opponent}</b> · {fmtDate(next.date, { weekday: 'long', day: 'numeric', month: 'long' })}</div>}
                </div>
              </Reveal>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {squad.map((p, i) => <Reveal key={p.id} delay={i * 0.06}><PlayerCard p={p} /></Reveal>)}
                {!squad.length && <p className="text-white/50">{t('No players listed yet.')}</p>}
              </div>
              <div className="mt-6 flex gap-4"><Link to={`/matches?team=${tm.id}`} className="btn btn-ghost btn-sm">{t('Fixtures')}</Link><Link to={`/training?team=${tm.id}`} className="btn btn-ghost btn-sm">{t('Training schedule')}</Link></div>
            </section>
          )
        })}
      </div>
    </>
  )
}
