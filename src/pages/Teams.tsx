import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { PageHero, Reveal } from '../components/ui'
import { PlayerCard } from '../components/Cards'
import { PlayerBust } from '../components/PlayerArt'
import { useAcademy } from '../store/AcademyContext'
import { scrollToEl } from '../components/SmoothScroll'
import { fmtDate } from '../lib/utils'

export default function Teams() {
  const { db, view } = useAcademy()
  const { hash } = useLocation()
  useEffect(() => { if (hash) { const t = setTimeout(() => scrollToEl(document.getElementById(hash.slice(1))), 700); return () => clearTimeout(t) } }, [hash])
  return (
    <>
      <PageHero eyebrow="Age categories" title="Six squads." accent="One standard." sub="From U9 to U19, every team trains with the same philosophy, scaled to the player in front of us.">
        <div className="flex flex-wrap gap-2">{view.teams.map(t => <button key={t.id} onClick={() => scrollToEl(document.getElementById(t.id))} className="display text-2xl rounded border border-white/20 px-4 py-1 hover:bg-volt hover:text-black hover:border-volt transition-colors">{t.ageGroup}</button>)}</div>
      </PageHero>
      <div className="container-x space-y-24 pb-24">
        {view.teams.map(t => {
          const coach = db.coaches.find(c => c.id === t.coachId)
          const squad = view.players.filter(p => p.teamId === t.id)
          const next = db.matches.filter(m => m.teamId === t.id && m.status === 'upcoming').sort((a, b) => +new Date(a.date) - +new Date(b.date))[0]
          const pts = t.wins * 3 + t.draws
          return (
            <section key={t.id} id={t.id} className="scroll-mt-28">
              <Reveal>
                <div className="relative overflow-hidden rounded-2xl border border-white/10 p-6 md:p-10" style={{ background: `linear-gradient(120deg, hsla(${t.hue},80%,20%,.55), #0b0f17 60%)` }}>
                  <div className="display absolute -right-4 -top-10 text-[16rem] leading-none text-white/[.06]">{t.ageGroup}</div>
                  <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
                    <div>
                      <div className="eyebrow">{t.ageGroup} Academy Squad</div>
                      <h2 className="display text-6xl md:text-8xl">{t.name}</h2>
                      <p className="mt-2 italic text-white/65 text-lg">{t.tagline}</p>
                      {coach && <div className="mt-6 flex items-center gap-4"><div className="h-16 w-16 overflow-hidden rounded-full border-2 border-volt bg-navy2"><PlayerBust skin={coach.skin} hair={coach.hair} coach className="h-full translate-y-2" /></div><div><div className="display text-xl">{coach.name}</div><div className="text-sm text-white/55">{coach.role} · {coach.license}</div></div></div>}
                    </div>
                    <div className="grid grid-cols-4 gap-3 text-center">
                      {[['W', t.wins], ['D', t.draws], ['L', t.losses], ['PTS', pts]].map(([l, v]) => <div key={l as string} className="glass rounded-lg px-4 py-3"><div className="display text-4xl text-volt">{v}</div><div className="text-[.65rem] tracking-widest text-white/50">{l}</div></div>)}
                    </div>
                  </div>
                  {next && <div className="relative mt-6 text-sm text-white/60">Next match: <b className="text-white">{next.venue === 'Home' ? 'vs' : '@'} {next.opponent}</b> · {fmtDate(next.date, { weekday: 'long', day: 'numeric', month: 'long' })}</div>}
                </div>
              </Reveal>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {squad.map((p, i) => <Reveal key={p.id} delay={i * 0.06}><PlayerCard p={p} /></Reveal>)}
                {!squad.length && <p className="text-white/50">No players listed yet.</p>}
              </div>
              <div className="mt-6 flex gap-4"><Link to={`/matches?team=${t.id}`} className="btn btn-ghost btn-sm">Fixtures</Link><Link to={`/training?team=${t.id}`} className="btn btn-ghost btn-sm">Training schedule</Link></div>
            </section>
          )
        })}
      </div>
    </>
  )
}
