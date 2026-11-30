import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { PageHero, Reveal, SectionHeading, TiltCard } from '../components/ui'
import { useAcademy } from '../store/AcademyContext'
import type { Session } from '../types'
import { useT } from '../i18n'

const DAYS: Session['day'][] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const footballFacilities = [
  { id: 'stadium', name: 'Main Stadium', tag: '2,500 seats', desc: 'Hybrid-grass match pitch with broadcast-grade floodlights and tunnel entrance.', kind: 'pitch', hue: 150 },
  { id: 'arena', name: 'Floodlit 3G Arena', tag: 'FIFA Quality Pro', desc: 'Year-round all-weather training with overhead tracking cameras.', kind: 'pitch', hue: 175 },
  { id: 'dome', name: 'Indoor Dome', tag: '40 × 25 m', desc: 'Climate-controlled for technical work, futsal and winter sessions.', kind: 'dome', hue: 200 },
  { id: 'lab', name: 'Performance Lab', tag: 'GPS · Biometrics', desc: 'Strength, speed testing and load monitoring led by sport scientists.', kind: 'lab', hue: 215 },
  { id: 'video', name: 'Video Analysis Suite', tag: 'Match intelligence', desc: 'Every player receives clips and tactical feedback after each match.', kind: 'video', hue: 230 },
  { id: 'recovery', name: 'Recovery Centre', tag: 'Hydro · Physio', desc: 'Cold plunge, hydrotherapy and on-site physiotherapy.', kind: 'recovery', hue: 160 },
]

const tennisFacilities = [
  { id: 'centre', name: 'Centre Court', tag: '1,200 seats', desc: 'Show court with tiered seating and floodlights for tie days and finals.', kind: 'court', hue: 100 },
  { id: 'clay', name: 'Clay Courts', tag: '2 courts', desc: 'Red clay for sliding, spin and patient point construction.', kind: 'clay', hue: 25 },
  { id: 'hard', name: 'Hard Courts', tag: '4 courts', desc: 'Competition-grade acrylic hard courts, floodlit for evening sessions.', kind: 'court', hue: 200 },
  { id: 'indoor', name: 'Indoor Tennis Hall', tag: '3 courts', desc: 'Climate-controlled hall for year-round training in any weather.', kind: 'dome', hue: 215 },
  { id: 'lab', name: 'Performance Lab', tag: 'Serve speed · Biometrics', desc: 'Radar serve analysis, strength testing and load monitoring.', kind: 'lab', hue: 120 },
  { id: 'recovery', name: 'Recovery Centre', tag: 'Hydro · Physio', desc: 'Cold plunge, hydrotherapy and on-site physiotherapy.', kind: 'recovery', hue: 160 },
]
type Facility = typeof footballFacilities[number]

function FacilityArt({ kind, hue }: { kind: string; hue: number }) {
  const c = `hsl(${hue},90%,55%)`
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><linearGradient id={`g${kind}${hue}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={`hsl(${hue},60%,12%)`} /><stop offset="1" stopColor="#05070d" /></linearGradient></defs>
      <rect width="400" height="260" fill={`url(#g${kind}${hue})`} />
      {kind === 'pitch' && <g stroke="rgba(255,255,255,.55)" fill="none" strokeWidth="1.5"><path d="M20 250 L110 120 H290 L380 250Z" fill="rgba(15,70,134,.55)" stroke="none" /><path d="M20 250 L110 120 H290 L380 250Z" /><path d="M65 185 H335" /><ellipse cx="200" cy="185" rx="38" ry="10" /><path d="M150 120 L125 150 H275 L250 120" />
        {[40, 140, 260, 360].map(x => <g key={x}><rect x={x - 3} y="40" width="6" height="60" fill="#222c42" stroke="none" /><rect x={x - 18} y="28" width="36" height="14" fill="#fff" stroke="none" opacity=".9" /><path d={`M${x} 42 L${x - 70} 250 L${x + 70} 250Z`} fill="rgba(255,244,200,.07)" stroke="none" /></g>)}</g>}
      {(kind === 'court' || kind === 'clay') && <g fill="none" stroke="rgba(255,255,255,.8)" strokeWidth="1.5"><path d="M50 235 L120 90 H280 L350 235Z" fill={kind === 'clay' ? 'rgba(190,80,40,.55)' : 'rgba(30,110,200,.5)'} stroke="none" /><path d="M50 235 L120 90 H280 L350 235Z" /><path d="M85 235 L135 90 M315 235 L265 90 M70 175 H330 M104 150 H296 M200 90 V235" opacity=".8" /><path d="M42 168 H358" stroke="#fff" strokeWidth="3" opacity=".95" /><path d="M42 168 V190 M358 168 V190" stroke="#fff" strokeWidth="3" />
        {[30, 370].map(x => <g key={x}><rect x={x - 3} y="30" width="6" height="55" fill="#222c42" stroke="none" /><rect x={x - 16} y="20" width="32" height="12" fill="#fff" stroke="none" /><path d={`M${x} 32 L${x - 60} 240 L${x + 60} 240Z`} fill="rgba(255,244,200,.06)" stroke="none" /></g>)}<circle cx="250" cy="120" r="6" fill="#f8cb1a" stroke="none" /></g>}
      {kind === 'dome' && <g fill="none" stroke={c} strokeWidth="1.5"><path d="M-20 260 Q200 -80 420 260" /><path d="M30 260 Q200 -20 370 260" opacity=".6" /><path d="M0 200 H400" opacity=".4" /><rect x="120" y="190" width="160" height="60" fill="rgba(15,70,134,.4)" /><circle cx="200" cy="220" r="14" stroke="#fff" /></g>}
      {kind === 'lab' && <g fill="none" stroke={c} strokeWidth="2"><path d="M20 190 L70 150 L110 175 L160 90 L210 130 L260 60 L310 100 L380 40" /><path d="M20 220 H380" stroke="rgba(255,255,255,.2)" />{[70, 160, 260, 380].map((x, i) => <circle key={x} cx={x} cy={[150, 90, 60, 40][i]} r="5" fill={c} />)}<rect x="30" y="30" width="80" height="50" rx="6" stroke="rgba(255,255,255,.25)" /><text x="42" y="62" fill={c} fontSize="22" fontFamily="Barlow Condensed" fontWeight="800" stroke="none">HR 142</text></g>}
      {kind === 'video' && <g><rect x="40" y="40" width="320" height="170" rx="8" fill="rgba(0,0,0,.5)" stroke={c} /><g stroke="rgba(255,255,255,.5)" fill="none"><path d="M60 190 L120 70 H280 L340 190Z" /></g>{[[150, 120], [210, 150], [260, 105], [190, 95]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="6" fill={i % 2 ? '#fff' : c} />)}<path d="M150 120 L210 150 M210 150 L260 105" stroke={c} strokeDasharray="4 4" /><path d="M170 232 H230" stroke={c} strokeWidth="3" /></g>}
      {kind === 'recovery' && <g fill="none" stroke={c} strokeWidth="1.5">{[0, 1, 2, 3].map(i => <path key={i} d={`M0 ${150 + i * 25} Q50 ${135 + i * 25} 100 ${150 + i * 25} T200 ${150 + i * 25} T300 ${150 + i * 25} T400 ${150 + i * 25}`} opacity={1 - i * 0.2} />)}<circle cx="300" cy="70" r="30" opacity=".5" /><circle cx="300" cy="70" r="16" fill={c} opacity=".3" /></g>}
    </svg>
  )
}

export default function Training() {
  const t = useT()
  const { view, sport } = useAcademy()
  const facilities = sport === 'tennis' ? tennisFacilities : footballFacilities
  const [sp, setSp] = useSearchParams()
  const requested = sp.get('team')
  const team = view.teams.find(x => x.id === requested)?.id ?? view.teams[0]?.id
  const [open, setOpen] = useState<Facility | null>(null)
  const sess = view.sessions.filter(s => s.teamId === team)
  const tm = view.teams.find(x => x.id === team)

  return (
    <>
      <PageHero eyebrow={t('Training')} title={t('Train like it')} accent={t('matters.')} sub={t('Structured weekly programmes for every age group, supported by world-class facilities.')} />
      <div className="container-x pb-24">
        <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label={t('Select squad')}>
          {view.teams.map(x => <button role="tab" aria-selected={x.id === team} key={x.id} onClick={() => setSp({ team: x.id })} className={`display text-xl rounded px-4 py-1.5 border transition-colors ${x.id === team ? 'bg-volt text-black border-volt' : 'border-white/20 text-white/75 hover:border-volt'}`}>{x.ageGroup}</button>)}
        </div>
        <h3 className="display text-4xl mb-6">{tm?.ageGroup} {tm?.name} <span className="text-volt">{t('weekly schedule')}</span></h3>
        <AnimatePresence mode="wait">
          <motion.div key={team} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }} className="grid gap-3 md:grid-cols-6">
            {DAYS.map(d => {
              const items = sess.filter(s => s.day === d)
              return (
                <div key={d} className="rounded-xl border border-white/10 bg-char/60 p-3 min-h-[120px]">
                  <div className="display text-2xl text-volt border-b border-white/10 pb-2 mb-2">{t(d)}</div>
                  {items.length ? items.map(s => (
                    <div key={s.id} className="mb-2 rounded-lg bg-white/5 p-3 hover:bg-volt/10 transition-colors">
                      <div className="display text-xl">{s.start} – {s.end}</div>
                      <div className="text-sm text-white/80">{t(s.focus)}</div>
                      <div className="text-xs text-white/45 mt-1">📍 {t(s.pitch)}</div>
                    </div>
                  )) : <div className="text-sm text-white/30 pt-2">{t('Rest day')}</div>}
                </div>
              )
            })}
          </motion.div>
        </AnimatePresence>

        <div className="mt-24">
          <SectionHeading eyebrow={t('The method')} title={t('Four pillars of')} accent={t('development.')} />
          <div className="grid gap-5 md:grid-cols-4">
            {(sport === 'tennis' ? [['Technical', 'Clean strokes, serve mechanics and racquet feel built through repetition.'], ['Tactical', 'Pattern play, point construction and scouting from U11 up.'], ['Physical', 'Footwork, explosiveness, shoulder health and stamina for long matches.'], ['Mental', 'Routines, composure and resilience for every score line.']] : [['Technical', 'Thousands of quality touches. Ball mastery is non-negotiable.'], ['Tactical', 'Positional play and game-model education from U11 up.'], ['Physical', 'Age-appropriate speed, strength and injury prevention.'], ['Mental', 'Sport psychology, leadership and resilience workshops.']]).map(([a, b], i) => (
              <Reveal key={a} delay={i * 0.08}><TiltCard className="h-full"><div className="h-full rounded-xl border border-white/10 bg-char p-6"><div className="display text-6xl text-volt/30">0{i + 1}</div><div className="display text-3xl">{t(a)}</div><p className="text-white/60 mt-2">{t(b)}</p></div></TiltCard></Reveal>
            ))}
          </div>
        </div>

        <div className="mt-24">
          <SectionHeading eyebrow={t('Facilities')} title={t('Our home.')} accent={t('Your edge.')} sub={t('Click any space to explore it.')} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {facilities.map((f, i) => (
              <Reveal key={f.id} delay={i * 0.06}>
                <TiltCard max={7}>
                  <button onClick={() => setOpen(f)} className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/10 text-start" aria-label={t('Open {name}', { name: t(f.name) })}>
                    <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"><FacilityArt kind={f.kind} hue={f.hue} /></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5"><div className="eyebrow !text-[.7rem]">{t(f.tag)}</div><div className="display text-3xl">{t(f.name)}</div></div>
                  </button>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] grid place-items-center bg-black/85 p-4 backdrop-blur" onClick={() => setOpen(null)} role="dialog" aria-modal="true" aria-label={t(open.name)}>
            <motion.div initial={{ scale: 0.85, y: 40 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} onClick={e => e.stopPropagation()} className="w-full max-w-3xl overflow-hidden rounded-2xl border border-volt/30 bg-coal">
              <div className="aspect-[16/9]"><FacilityArt kind={open.kind} hue={open.hue} /></div>
              <div className="flex items-start justify-between gap-4 p-6">
                <div><div className="eyebrow">{t(open.tag)}</div><div className="display text-4xl">{t(open.name)}</div><p className="mt-2 text-white/65">{t(open.desc)}</p></div>
                <button className="btn btn-ghost btn-sm" onClick={() => setOpen(null)}>{t('Close')}</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
