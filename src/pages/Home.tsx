import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Football3D from '../components/Football3D'
import { Counter, Marquee, Reveal, SectionHeading, TiltCard } from '../components/ui'
import { MatchCard, PlayerCard, TeamCard } from '../components/Cards'
import { useAcademy } from '../store/AcademyContext'
import { overall, fmtDate } from '../lib/utils'
import { useI18n, useT } from '../i18n'
import { lenis, scrollToEl } from '../components/SmoothScroll'
import { SPORTS } from '../lib/sport'
import type { Sport } from '../types'

gsap.registerPlugin(ScrollTrigger)

function Hero() {
  const { sport } = useAcademy()
  const { t, lang } = useI18n()
  const root = useRef<HTMLElement>(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.15, defaults: { ease: 'power4.out' } })
      tl.from('.h-char', { yPercent: 120, rotateX: -80, opacity: 0, duration: 1.1, stagger: 0.035 })
        .from('.h-fade', { y: 30, opacity: 0, duration: 0.8, stagger: 0.12 }, '-=0.6')
        .from('.h-tower', { opacity: 0, duration: 1.6, stagger: 0.25 }, 0)
      gsap.to('.h-bg', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
      gsap.to('.h-copy', { yPercent: -18, opacity: 0.1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
    }, root)
    return () => ctx.revert()
  }, [])

  // Arabic letters must stay joined, so they animate per word instead of per character.
  const word = (w: string, cls = '') => w.split(' ').map((x, k) => (
    <span key={k}>{k > 0 && ' '}<span className={`inline-block overflow-hidden align-bottom pb-[.06em] ${cls}`} style={{ perspective: 600 }}>
      {(lang === 'ar' ? [x] : x.split('')).map((c, i) => <span key={i} className="h-char inline-block origin-bottom">{c}</span>)}
    </span></span>
  ))

  return (
    <section ref={root} className="relative min-h-[100svh] overflow-hidden noise" aria-label={t('Hero')}>
      <div className="h-bg absolute inset-0 -top-20 -bottom-20 bg-[radial-gradient(ellipse_at_50%_-10%,#13285a_0%,#0a1630_40%,#05070d_80%)]">
        {/* Realistic background video. Drop your file at public/videos/hero.mp4 (and optionally hero-poster.jpg). */}
        <video className="absolute inset-0 z-[1] h-full w-full object-cover" key={sport} src={`${import.meta.env.BASE_URL}videos/${sport === 'tennis' ? 'hero-tennis' : 'hero'}.mp4`} autoPlay muted loop playsInline preload="auto" aria-hidden="true" onError={e => { e.currentTarget.style.display = 'none' }} />
        <div className="absolute inset-0 z-[2] bg-gradient-to-b from-ink/60 via-ink/20 to-ink/85" />
        {/* stadium light towers + beams */}
        {[12, 38, 66, 90].map((l, i) => (
          <div key={i} className="h-tower absolute top-[6%] -translate-x-1/2" style={{ left: `${l}%` }}>
            <div className="mx-auto grid grid-cols-3 gap-1 w-14">{Array.from({ length: 9 }).map((_, k) => <span key={k} className="h-2.5 rounded-full bg-white shadow-[0_0_14px_5px_rgba(255,244,200,.9)]" />)}</div>
            <div className="beam absolute left-1/2 top-4 h-[85vh] w-[34vw] max-w-[520px] -translate-x-1/2 origin-top" style={{ background: 'linear-gradient(to bottom, rgba(255,244,200,.28), rgba(248,203,26,.06) 55%, transparent)', clipPath: 'polygon(45% 0, 55% 0, 100% 100%, 0 100%)', transform: `translateX(-50%) rotate(${(i - 1.5) * 9}deg)`, animationDelay: `${i * 0.7}s` }} />
          </div>
        ))}
        {/* crowd */}
        <div className="absolute inset-x-0 bottom-[16%] h-[22%] opacity-40" style={{ background: 'radial-gradient(circle at 50% 100%, transparent 0 0), repeating-linear-gradient(90deg, #0b1330 0 6px, #060a18 6px 12px)', maskImage: 'linear-gradient(transparent, #000 60%)' }} />
        <div className="absolute inset-x-0 bottom-[16%] h-[18%] opacity-70" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,.55) 1px, transparent 1.4px)', backgroundSize: '9px 7px', maskImage: 'linear-gradient(transparent, #000 90%)' }} />
        {/* pitch in perspective */}
        <div className="absolute inset-x-0 bottom-0 h-[34%] overflow-hidden" style={{ perspective: 500 }}>
          <div className="absolute inset-x-[-40%] bottom-0 h-[220%] origin-bottom" style={{ transform: 'rotateX(62deg)', background: 'repeating-linear-gradient(0deg, #0a2a55 0 70px, #0f3a75 70px 140px)', boxShadow: 'inset 0 0 200px #000' }}>
            <div className="absolute left-1/2 top-[30%] h-[35%] w-[35%] -translate-x-1/2 border-2 border-white/40 rounded-[50%]" />
            <div className="absolute inset-x-0 top-[47%] h-0.5 bg-white/40" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-transparent to-ink/70" />
        </div>
      </div>
      <div className="absolute inset-0 rtl:-scale-x-100 bg-[linear-gradient(90deg,rgba(5,7,13,.8),rgba(5,7,13,.35)_60%,transparent)]" />

      <Football3D variant="hero" showBall={false} className="absolute inset-0 z-10 pointer-events-none" />

      <div className="h-copy container-x relative z-20 flex min-h-[100svh] flex-col justify-center pt-28 pb-24">
        <div className="h-fade eyebrow mb-5 flex items-center gap-3"><span className="h-px w-10 bg-volt" />{t('Elite Youth {sport} · U9 – U19', { sport: t(SPORTS[sport].label) })}</div>
        <h1 className={`display max-w-5xl ${lang === 'fr' ? 'text-[clamp(2.6rem,7.2vw,7rem)]' : lang === 'ar' ? 'text-[clamp(2.8rem,7.5vw,7.5rem)]' : 'text-[clamp(3.4rem,10vw,9.5rem)]'}`} aria-label={t('Build your future. Own the game.')}>
          <span aria-hidden="true">
            {word(t('BUILD YOUR'))}<br />{word(t('FUTURE.'))}<br />
            {word(t('OWN THE GAME.'), 'text-volt')}
          </span>
        </h1>
        <p className="h-fade mt-7 max-w-xl text-lg md:text-xl text-white/75">{t('Pro-licensed coaches. Data-driven training. A proven pathway from the first touch to the professional game.')}</p>
        <div className="h-fade mt-9 flex flex-wrap gap-4">
          <Link to="/register" className="btn btn-volt">{t('Start your journey')}</Link>
          <Link to="/teams" className="btn btn-ghost">{t('Explore squads')}</Link>
        </div>
      </div>
      <button onClick={() => scrollToEl(document.getElementById('stats'))} className="absolute bottom-6 left-1/2 z-20 -translate-x-1/2 flex flex-col items-center gap-2 text-[.65rem] tracking-[.4em] text-white/60" aria-label={t('Scroll down')}>
        {t('SCROLL')}<motion.span animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 1.6 }} className="h-10 w-px bg-gradient-to-b from-volt to-transparent" />
      </button>
    </section>
  )
}

function Stats() {
  const { db } = useAcademy()
  const t = useT()
  const items: [number, string, string][] = [
    [Math.max(320, db.players.length * 15), '+', t('Players developed')],
    [48, '', t('Pro contracts signed')],
    [db.coaches.length * 4, '+', t('Licensed staff')],
    [26, '', t('League & cup titles')],
  ]
  return (
    <section id="stats" className="relative border-b border-white/10 bg-coal">
      <div className="container-x grid grid-cols-2 gap-y-10 py-14 md:grid-cols-4">
        {items.map(([n, s, l], i) => (
          <Reveal key={l} delay={i * 0.1} className="text-center md:border-s first:border-0 border-white/10">
            <div className="display text-6xl md:text-8xl text-white"><Counter to={n} suffix={s} /></div>
            <div className="mt-2 eyebrow !text-white/55 !tracking-[.2em]">{l}</div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Pathway() {
  const { view } = useAcademy()
  const { t, dir } = useI18n()
  const root = useRef<HTMLElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState(0)
  const trig = useRef<ScrollTrigger | null>(null)
  const steps = view.teams
  const { sport } = useAcademy()
  const copy = sport === 'tennis' ? [
    t('Mini-court rallies build coordination, racquet feel and a love for the game.'),
    t('Orange and green ball stages develop technique, spin and early match play.'),
    t('Serve, forehand and backhand foundations, plus point construction and tactics.'),
    t('Junior tour events, fitness programmes and mental skills training.'),
    t('High-performance coaching, video analysis and exposure to college and tour scouts.'),
    t('The final bridge: pro-style training, ranking strategy and scholarship guidance.'),
  ] : [
    t('Fun and creative. First touch, coordination and a love for the game.'),
    t('Small-sided games and 1v1 duels build bravery and confident decisions.'),
    t('Players learn to read space, support teammates and press as a unit.'),
    t('Athletic growth meets tactical identity in competitive league football.'),
    t('Pro-style training, video analysis and exposure to top European clubs.'),
    t('The final bridge: senior-squad sessions and a direct route to the pro game.'),
  ]
  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 0px)', () => {
      const st = ScrollTrigger.create({
        trigger: root.current, start: 'top top', end: `+=${steps.length * 260}`, pin: true, scrub: true,
        onUpdate: s => { setStep(Math.min(steps.length - 1, Math.floor(s.progress * steps.length))); if (bar.current) bar.current.style.transform = `scaleX(${s.progress})` },
      })
      trig.current = st
      return () => { st.kill(); trig.current = null }
    })
    return () => mm.revert()
  }, [steps.length])
  /** Jump the pinned scroll to the middle of step i (the step index is floor(progress * steps)). */
  const goTo = (i: number) => {
    const st = trig.current
    if (!st) return
    const y = st.start + ((i + 0.5) / steps.length) * (st.end - st.start)
    if (lenis) lenis.scrollTo(y, { duration: 1.2 }); else window.scrollTo({ top: y, behavior: 'smooth' })
  }
  const tm = steps[step]
  return (
    <section ref={root} className="relative h-screen overflow-hidden bg-gradient-to-b from-ink via-navy to-ink">
      <div className="absolute inset-0 opacity-30" style={{ background: `radial-gradient(circle at 80% 50%, hsla(${tm?.hue ?? 150},100%,50%,.4), transparent 55%)`, transition: 'background .6s' }} />
      <div className="container-x relative flex h-full flex-col justify-center pt-20 pb-4 md:py-0">
        <div className="eyebrow mb-4 flex items-center gap-3"><span className="h-px w-10 bg-volt" />{t('The pathway')}</div>
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <h2 className="display text-5xl md:text-7xl max-md:[@media(max-height:780px)]:text-4xl">{t('From first touch to')} <span className="text-volt">{t('first team.')}</span></h2>
            <p className="mt-4 md:mt-6 text-lg text-white/70 max-w-md min-h-[60px] md:min-h-[84px]">{copy[step]}</p>
            <Link to={`/teams#${tm?.id}`} className="btn btn-ghost mt-4 btn-sm">{t('Meet the {age} {name}', { age: tm?.ageGroup ?? '', name: tm?.name ?? '' })} {dir === 'rtl' ? '←' : '→'}</Link>
          </div>
          <div className="relative h-[24vh] md:h-[50vh] grid place-items-center">
            <motion.div key={step} initial={{ opacity: 0, scale: 0.7, rotateX: 50 }} animate={{ opacity: 1, scale: 1, rotateX: 0 }} transition={{ duration: 0.6 }} className="display text-[26vw] md:text-[17rem] leading-none text-transparent" style={{ WebkitTextStroke: '2px #f8cb1a', textShadow: '0 0 60px rgba(248,203,26,.4)' }}>{tm?.ageGroup}</motion.div>
          </div>
        </div>
        <div className="mt-6 md:mt-10">
          <div className="relative h-1 bg-white/10"><div ref={bar} className="absolute inset-0 origin-left rtl:origin-right bg-volt shadow-[0_0_14px_#f8cb1a]" style={{ transform: 'scaleX(0)' }} /></div>
          <div className="mt-4 flex justify-between">
            {steps.map((s, i) => <button key={s.id} type="button" onClick={() => goTo(i)} aria-current={i === step ? 'step' : undefined} aria-label={t('Go to {age}', { age: s.ageGroup })} className={`display text-2xl md:text-4xl transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-volt focus-visible:outline-offset-4 ${i <= step ? 'text-volt' : 'text-white/25 hover:text-white/70'}`}>{s.ageGroup}</button>)}
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  const { db, view, sport, setSport } = useAcademy()
  const { t, dir } = useI18n()
  const top = [...view.players].sort((a, b) => overall(b.stats) - overall(a.stats)).slice(0, 4)
  const recent = view.matches.filter(m => m.status === 'finished').sort((a, b) => +new Date(b.date) - +new Date(a.date)).slice(0, 3)
  const next = view.matches.filter(m => m.status === 'upcoming').sort((a, b) => +new Date(a.date) - +new Date(b.date)).slice(0, 3)
  const news = [...db.news].sort((a, b) => +new Date(b.date) - +new Date(a.date)).slice(0, 3)
  return (
    <>
      <Hero />
      <Marquee items={[t('BUILD YOUR FUTURE'), t('OWN THE GAME'), t('FOOTBALL'), t('TENNIS'), 'U9 · U11 · U13 · U15 · U17 · U19', t('PRO PATHWAY'), t('NEXTGEN ACADEMY')]} />
      <Stats />

      <section className="container-x py-20 md:py-28" aria-label={t('Choose your sport')}>
        <SectionHeading eyebrow={t('Two sports. One academy.')} title={t('Choose your')} accent={t('game.')} sub={t('Football and tennis programmes share the same pathway, coaching standards and campus. Pick a sport to explore its squads, players and fixtures.')} />
        <div className="grid gap-6 md:grid-cols-2">
          {(['football', 'tennis'] as Sport[]).map((s, i) => {
            const n = db.teams.filter(x => x.sport === s).length, pl = db.players.filter(p => p.sport === s).length
            return (
              <Reveal key={s} delay={i * 0.1} className="h-full">
                <TiltCard max={6} className="h-full">
                  <Link to="/teams" onClick={() => setSport(s)} className={`group relative block h-full min-h-[320px] overflow-hidden rounded-2xl border p-8 transition-colors ${sport === s ? 'border-volt/70' : 'border-white/10'}`} style={{ background: s === 'football' ? 'linear-gradient(135deg,#0f4686,#05070d 70%)' : 'linear-gradient(135deg,#4d3d04,#05070d 70%)' }}>
                    <div className="absolute -end-6 -bottom-10 text-[15rem] leading-none opacity-20 transition-transform duration-700 group-hover:scale-110 group-hover:rotate-12" aria-hidden="true">{SPORTS[s].emoji}</div>
                    <div className="eyebrow">{t('{n} squads · {pl} players', { n, pl })}</div>
                    <h3 className="display mt-2 text-7xl md:text-8xl">{t(SPORTS[s].label)}</h3>
                    <p className="mt-3 max-w-sm text-white/70">{s === 'football' ? t('Technical, tactical and athletic development from U9 to U19 on stadium-grade pitches.') : t('ITF-licensed coaching on clay, hard and indoor courts from mini-tennis to the junior tour.')}</p>
                    <span className="btn btn-volt mt-6">{t('Explore {sport}', { sport: t(SPORTS[s].label) })}</span>
                  </Link>
                </TiltCard>
              </Reveal>
            )
          })}
        </div>
      </section>

      <section className="container-x py-24 md:py-32">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow={t('Who we are')} title={t('More than a')} accent={t('football club.')} sub={t('NEXTGEN is an international academy built around a simple belief: talent is everywhere, opportunity is not. We give driven young players the coaching, environment and exposure to turn potential into performance.')} />
            <Reveal delay={0.1}><ul className="grid gap-4 sm:grid-cols-2">
              {[[t('UEFA-licensed coaching'), t('Every squad led by A/Pro-licence staff.')], [t('Performance science'), t('GPS, video and biometrics from U13.')], [t('Education first'), t('Tutoring and balanced schedules.')], [t('Real pathway'), t('48 players signed to pro clubs.')]].map(([a, b]) => (
                <li key={a} className="border-s-2 border-volt ps-4"><div className="display text-2xl">{a}</div><div className="text-white/60 text-sm">{b}</div></li>
              ))}
            </ul></Reveal>
            <Reveal delay={0.2}><Link to="/about" className="btn btn-ghost mt-8">{t('Our story')}</Link></Reveal>
          </div>
          <Reveal x={dir === 'rtl' ? -40 : 40}>
            <TiltCard className="mx-auto max-w-md" max={8}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-navy2 to-ink">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(248,203,26,.25),transparent_60%)]" />
                <Football3D variant="small" className="absolute inset-0" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink to-transparent p-6" style={{ transform: 'translateZ(50px)' }}>
                  <div className="display text-3xl">{t('Train like a')} <span className="text-volt">{t('pro.')}</span></div>
                  <div className="text-sm text-white/60">{t('3 pitches · indoor dome · performance lab')}</div>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        </div>
      </section>

      <Pathway />

      <section className="container-x py-24 md:py-32">
        <SectionHeading eyebrow={t('Spotlight')} title={t('Rising')} accent={t('stars.')} sub={t('The highest-rated players across the academy right now.')} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{top.map((p, i) => <Reveal key={p.id} delay={i * 0.08}><PlayerCard p={p} /></Reveal>)}</div>
        <div className="mt-10 text-center"><Link to="/players" className="btn btn-ghost">{t('All players')}</Link></div>
      </section>

      <section className="bg-coal py-24 md:py-32 border-y border-white/10">
        <div className="container-x">
          <SectionHeading eyebrow={t('Age groups')} title={t('Six squads. One')} accent={t('identity.')} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{view.teams.map((tm, i) => <Reveal key={tm.id} delay={i * 0.07}><TeamCard t={tm} /></Reveal>)}</div>
        </div>
      </section>

      <section className="container-x py-24 md:py-32">
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <h3 className="display text-4xl mb-6">{t('Latest')} <span className="text-volt">{t('results')}</span></h3>
            <div className="space-y-4">{recent.map(m => <Reveal key={m.id}><MatchCard m={m} /></Reveal>)}</div>
          </div>
          <div>
            <h3 className="display text-4xl mb-6">{t('Next')} <span className="text-volt">{t('fixtures')}</span></h3>
            <div className="space-y-4">{next.map(m => <Reveal key={m.id}><MatchCard m={m} /></Reveal>)}</div>
          </div>
        </div>
        <div className="mt-10 text-center"><Link to="/matches" className="btn btn-ghost">{t('Full fixtures & results')}</Link></div>
      </section>

      <section className="container-x pb-24">
        <SectionHeading eyebrow={t('Newsroom')} title={t('Latest from the')} accent={t('academy.')} />
        <div className="grid gap-6 md:grid-cols-3">
          {news.map((n, i) => (
            <Reveal key={n.id} delay={i * 0.1}>
              <Link to={`/news/${n.id}`} className="group block overflow-hidden rounded-xl border border-white/10 bg-char h-full">
                <div className="h-44 relative overflow-hidden" style={{ background: `linear-gradient(135deg, hsl(${n.hue},70%,18%), #05070d)` }}>
                  <div className="display absolute -bottom-6 start-3 text-9xl text-white/10 group-hover:text-volt/30 transition-colors duration-500 group-hover:scale-110 origin-left rtl:origin-right">{t(n.category).split(' ')[0]}</div>
                  <span className="absolute start-4 top-4 rounded bg-volt px-2 py-0.5 display text-sm text-black">{t(n.category)}</span>
                </div>
                <div className="p-5"><div className="text-xs tracking-widest text-white/45">{fmtDate(n.date)}</div><h4 className="display text-2xl mt-2 group-hover:text-volt transition-colors">{t(n.title)}</h4></div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-volt2 to-volt" />
        <div className="display absolute end-0 top-1/2 -translate-y-1/2 text-[24vw] text-black/10 select-none">{t('JOIN')}</div>
        <div className="container-x relative py-20 text-black">
          <h2 className="display text-5xl md:text-8xl max-w-3xl">{t('Your future starts with one decision.')}</h2>
          <p className="mt-4 text-lg font-medium max-w-xl">{t('Registrations for the next intake are open for all six age groups. Places are limited.')}</p>
          <Link to="/register" className="btn mt-8 bg-black text-volt hover:bg-ink">{t('Register now')}</Link>
        </div>
      </section>
    </>
  )
}
