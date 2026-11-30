import { PageHero, Reveal, TiltCard } from '../components/ui'
import { PlayerBust } from '../components/PlayerArt'
import { useAcademy } from '../store/AcademyContext'
import { useT } from '../i18n'

export default function Coaches() {
  const { view } = useAcademy()
  const t = useT()
  return (
    <>
      <PageHero eyebrow={t('Coaching staff')} title={t('The minds behind')} accent={t('the game.')} sub={t('UEFA and ITF licensed coaches and sport scientists committed to every player\'s growth.')} />
      <div className="container-x grid gap-6 pb-24 sm:grid-cols-2 lg:grid-cols-3">
        {view.coaches.map((c, i) => {
          const team = view.teams.find(x => x.coachId === c.id)
          return (
            <Reveal key={c.id} delay={(i % 3) * 0.08}>
              <TiltCard className="h-full">
                <article className="group h-full overflow-hidden rounded-xl border border-white/10 bg-char">
                  <div className="relative h-64 overflow-hidden bg-gradient-to-b from-navy2 to-char">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(248,203,26,.2),transparent_60%)]" />
                    <PlayerBust skin={c.skin} hair={c.hair} coach className="absolute bottom-0 left-1/2 h-[92%] -translate-x-1/2 transition-transform duration-500 group-hover:scale-105" />
                    {team && <span className="absolute end-3 top-3 rounded bg-volt px-2 py-0.5 display text-sm text-black">{team.ageGroup}</span>}
                  </div>
                  <div className="p-5">
                    <h3 className="display text-3xl">{c.name}</h3>
                    <div className="eyebrow !tracking-[.15em] !text-[.75rem] mt-1">{t(c.role)}</div>
                    <p className="mt-3 text-white/65">{t(c.bio)}</p>
                    <div className="mt-4 flex flex-wrap gap-2 text-xs">
                      <span className="rounded-full border border-white/20 px-3 py-1">{t(c.license)}</span>
                      <span className="rounded-full border border-white/20 px-3 py-1">{t('{n} yrs experience', { n: c.years })}</span>
                      <span className="rounded-full border border-volt/40 text-volt px-3 py-1">{t(c.specialty)}</span>
                    </div>
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          )
        })}
      </div>
    </>
  )
}
