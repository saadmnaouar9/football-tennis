import { Link } from 'react-router-dom'
import { Counter, PageHero, Reveal, SectionHeading, TiltCard } from '../components/ui'

const values = [
  ['01', 'Ambition', 'We ask every player to chase a bigger version of themselves, every single session.'],
  ['02', 'Respect', 'For teammates, opponents, officials and the shirt. Character comes before talent.'],
  ['03', 'Intelligence', 'We coach decisions, not just techniques. Players who read the game, win the game.'],
  ['04', 'Resilience', 'Setbacks are data. We build players who respond, adapt and rise.'],
]
const timeline = [
  ['2009', 'Founded', 'Twelve players, one borrowed pitch and a big idea.'],
  ['2014', 'First pro signing', 'Our first graduate signs with a top-flight youth setup.'],
  ['2019', 'Elite status', 'Awarded Category 2 academy accreditation.'],
  ['2023', 'Sports campus', 'Floodlit arena, indoor dome and performance lab open.'],
  ['2026', 'Global network', 'Partner clubs across Europe, Africa and the Americas.'],
]

export default function About() {
  return (
    <>
      <PageHero eyebrow="About NEXTGEN" title="Built to" accent="develop." sub="An international football and tennis academy where ambition, science and character come together." />
      <section className="container-x grid gap-14 pb-24 lg:grid-cols-2">
        <Reveal>
          <h2 className="display text-4xl md:text-6xl">Our <span className="text-volt">mission</span></h2>
          <p className="mt-6 text-lg text-white/70">To develop confident, intelligent and resilient footballers, and good people, through elite coaching and an environment where every player is challenged and supported.</p>
          <p className="mt-4 text-white/60">From our U9 squads learning the joy of the ball or the first rally to our U19 teams preparing for professional contracts and college scholarships, every age group in football and tennis follows one philosophy: play expressive, brave, intelligent sport and keep learning.</p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="grid grid-cols-2 gap-4">
            {[[2009, '', 'Founded'], [12, '', 'Squads'], [48, '', 'Pro signings'], [14, '', 'Nationalities']].map(([n, s, l]) => (
              <TiltCard key={l as string}><div className="glass rounded-xl p-6 text-center h-full"><div className="display text-6xl text-volt"><Counter to={n as number} suffix={s as string} /></div><div className="text-xs tracking-widest text-white/55 uppercase mt-1">{l}</div></div></TiltCard>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="bg-coal border-y border-white/10 py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Core values" title="What we" accent="stand for." />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {values.map(([n, t, d], i) => (
              <Reveal key={n} delay={i * 0.08}>
                <TiltCard className="h-full"><div className="h-full rounded-xl border border-white/10 bg-char p-6"><div className="display text-7xl text-volt/30">{n}</div><div className="display text-3xl mt-2">{t}</div><p className="mt-3 text-white/60">{d}</p></div></TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-24">
        <SectionHeading eyebrow="Our journey" title="17 years of" accent="growth." />
        <div className="relative ml-3 border-l border-volt/40 pl-8 md:ml-0 md:border-l-0 md:pl-0">
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-volt to-transparent md:block" />
          {timeline.map(([y, t, d], i) => (
            <Reveal key={y} x={i % 2 ? 40 : -40} y={0} className={`relative mb-10 md:w-1/2 ${i % 2 ? 'md:ml-auto md:pl-12' : 'md:pr-12 md:text-right'}`}>
              <span className={`absolute -left-[39px] top-2 h-3 w-3 rounded-full bg-volt shadow-[0_0_14px_#f8cb1a] md:top-3 ${i % 2 ? 'md:-left-[6px]' : 'md:left-auto md:-right-[6px]'}`} />
              <div className="display text-5xl text-volt">{y}</div><div className="display text-2xl">{t}</div><p className="text-white/60">{d}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 text-center"><Link to="/coaches" className="btn btn-ghost">Meet our coaches</Link></div>
      </section>
    </>
  )
}
