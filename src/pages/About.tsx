import { Link } from 'react-router-dom'
import { useI18n } from '../i18n'
import { Counter, PageHero, Reveal, SectionHeading, TiltCard } from '../components/ui'

export default function About() {
  const { t, dir } = useI18n()
  const values = [
    ['01', t('Ambition'), t('We ask every player to chase a bigger version of themselves, every single session.')],
    ['02', t('Respect'), t('For teammates, opponents, officials and the shirt. Character comes before talent.')],
    ['03', t('Intelligence'), t('We coach decisions, not just techniques. Players who read the game, win the game.')],
    ['04', t('Resilience'), t('Setbacks are data. We build players who respond, adapt and rise.')],
  ]
  const timeline = [
    ['2009', t('Founded'), t('Twelve players, one borrowed pitch and a big idea.')],
    ['2014', t('First pro signing'), t('Our first graduate signs with a top-flight youth setup.')],
    ['2019', t('Elite status'), t('Awarded Category 2 academy accreditation.')],
    ['2023', t('Sports campus'), t('Floodlit arena, indoor dome and performance lab open.')],
    ['2026', t('Global network'), t('Partner clubs across Europe, Africa and the Americas.')],
  ]
  return (
    <>
      <PageHero eyebrow={t('About NEXTGEN')} title={t('Built to')} accent={t('develop.')} sub={t('An international football and tennis academy where ambition, science and character come together.')} />
      <section className="container-x grid gap-14 pb-24 lg:grid-cols-2">
        <Reveal>
          <h2 className="display text-4xl md:text-6xl">{t('Our')} <span className="text-volt">{t('mission')}</span></h2>
          <p className="mt-6 text-lg text-white/70">{t('To develop confident, intelligent and resilient footballers, and good people, through elite coaching and an environment where every player is challenged and supported.')}</p>
          <p className="mt-4 text-white/60">{t('From our U9 squads learning the joy of the ball or the first rally to our U19 teams preparing for professional contracts and college scholarships, every age group in football and tennis follows one philosophy: play expressive, brave, intelligent sport and keep learning.')}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="grid grid-cols-2 gap-4">
            {[[2009, '', t('Founded')], [12, '', t('Squads')], [48, '', t('Pro signings')], [14, '', t('Nationalities')]].map(([n, s, l]) => (
              <TiltCard key={l as string}><div className="glass rounded-xl p-6 text-center h-full"><div className="display text-6xl text-volt"><Counter to={n as number} suffix={s as string} /></div><div className="text-xs tracking-widest text-white/55 uppercase mt-1">{l}</div></div></TiltCard>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="bg-coal border-y border-white/10 py-24">
        <div className="container-x">
          <SectionHeading eyebrow={t('Core values')} title={t('What we')} accent={t('stand for.')} />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {values.map(([n, ti, d], i) => (
              <Reveal key={n} delay={i * 0.08}>
                <TiltCard className="h-full"><div className="h-full rounded-xl border border-white/10 bg-char p-6"><div className="display text-7xl text-volt/30">{n}</div><div className="display text-3xl mt-2">{ti}</div><p className="mt-3 text-white/60">{d}</p></div></TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-24">
        <SectionHeading eyebrow={t('Our journey')} title={t('17 years of')} accent={t('growth.')} />
        <div className="relative ms-3 border-s border-volt/40 ps-8 md:ms-0 md:border-s-0 md:ps-0">
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-volt to-transparent md:block" />
          {timeline.map(([y, ti, d], i) => (
            <Reveal key={y} x={(i % 2 ? 40 : -40) * (dir === 'rtl' ? -1 : 1)} y={0} className={`relative mb-10 md:w-1/2 ${i % 2 ? 'md:ms-auto md:ps-12' : 'md:pe-12 md:text-end'}`}>
              <span className={`absolute -start-[39px] top-2 h-3 w-3 rounded-full bg-volt shadow-[0_0_14px_#f8cb1a] md:top-3 ${i % 2 ? 'md:-start-[6px]' : 'md:start-auto md:-end-[6px]'}`} />
              <div className="display text-5xl text-volt">{y}</div><div className="display text-2xl">{ti}</div><p className="text-white/60">{d}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 text-center"><Link to="/coaches" className="btn btn-ghost">{t('Meet our coaches')}</Link></div>
      </section>
    </>
  )
}
