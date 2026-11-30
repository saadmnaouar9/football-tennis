import { useRef, useState, type ChangeEvent, type DragEvent } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { PageHero } from '../components/ui'
import { useAcademy } from '../store/AcademyContext'
import { AGE_GROUPS, type AgeGroup, type Registration, type Role, type Sport } from '../types'
import { SPORTS } from '../lib/sport'
import { fileToDataUrl } from '../lib/utils'
import { useT } from '../i18n'

type Form = Omit<Registration, 'id' | 'ref' | 'createdAt' | 'status'>
const empty: Form = { sport: 'football', playerName: '', dob: '', ageGroup: 'U13', position: 'CM', foot: 'Right', nationality: '', previousClub: '', guardian: '', email: '', phone: '', medical: '', notes: '', photo: undefined }
const steps = ['Player', 'Football', 'Guardian', 'Review']

const ageFromDob = (dob: string) => { const d = new Date(dob); if (isNaN(+d)) return null; return Math.floor((Date.now() - +d) / 31557600000) }

export default function Register() {
  const t = useT()
  const { submitRegistration, sport: siteSport } = useAcademy()
  const [f, setF] = useState<Form>(() => ({ ...empty, sport: siteSport, position: siteSport === 'tennis' ? 'All-Court' : 'CM' }))
  const [step, setStep] = useState(0)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [done, setDone] = useState<Registration | null>(null)
  const [photoErr, setPhotoErr] = useState('')
  const [drag, setDrag] = useState(false)
  const [agree, setAgree] = useState(false)
  const file = useRef<HTMLInputElement>(null)
  const set = <K extends keyof Form>(k: K, v: Form[K]) => { setF(p => ({ ...p, [k]: v })); setErrors(e => ({ ...e, [k]: '' })) }

  const handleFile = async (file?: File) => {
    setPhotoErr('')
    if (!file) return
    if (!file.type.startsWith('image/')) return setPhotoErr(t('Please choose an image file (JPG, PNG, WebP).'))
    if (file.size > 8 * 1024 * 1024) return setPhotoErr(t('Image must be under 8 MB.'))
    try { set('photo', await fileToDataUrl(file)) } catch { setPhotoErr(t('Could not process that image.')) }
  }

  const validate = (s: number) => {
    const e: Record<string, string> = {}
    if (s === 0) {
      if (f.playerName.trim().length < 2) e.playerName = t('Enter the player’s full name')
      const a = ageFromDob(f.dob)
      if (a === null) e.dob = t('Enter a valid date of birth')
      else if (a < 7 || a > 19) e.dob = t('Players must be between 7 and 19 years old')
      if (!f.nationality.trim()) e.nationality = t('Enter nationality')
    }
    if (s === 2) {
      if (f.guardian.trim().length < 2) e.guardian = t('Enter parent / guardian name')
      if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = t('Enter a valid email')
      if (f.phone.replace(/\D/g, '').length < 7) e.phone = t('Enter a valid phone number')
    }
    if (s === 3 && !agree) e.agree = t('Please accept the terms to continue')
    setErrors(e)
    return !Object.keys(e).length
  }
  const next = () => { if (validate(step)) setStep(s => s + 1) }
  const submit = () => { if (validate(3)) setDone(submitRegistration(f)) }

  const err = (k: string) => errors[k] ? <p className="mt-1 text-sm text-red-400" role="alert">{errors[k]}</p> : null
  const sp = SPORTS[f.sport]
  const suggested = (() => { const a = ageFromDob(f.dob); if (a === null) return null; return AGE_GROUPS.find(g => a <= Number(g.slice(1))) || 'U19' })()

  if (done) return (
    <section className="relative grid min-h-screen place-items-center overflow-hidden px-4 pt-28 pb-16">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(248,203,26,.18),transparent_60%)]" />
      {Array.from({ length: 28 }).map((_, i) => <motion.span key={i} className="absolute top-1/3 left-1/2 h-2 w-2 rounded-sm" style={{ background: i % 2 ? '#f8cb1a' : '#fff' }} initial={{ x: 0, y: 0, opacity: 1 }} animate={{ x: (Math.random() - 0.5) * 900, y: Math.random() * 500 - 150, rotate: Math.random() * 720, opacity: 0 }} transition={{ duration: 2 + Math.random(), ease: 'easeOut' }} />)}
      <motion.div initial={{ opacity: 0, scale: 0.9, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} className="glass relative w-full max-w-xl rounded-2xl p-8 text-center" role="status">
        <motion.svg viewBox="0 0 52 52" className="mx-auto h-24 w-24"><motion.circle cx="26" cy="26" r="23" fill="none" stroke="#f8cb1a" strokeWidth="3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7 }} /><motion.path d="M14 27 L23 35 L39 18" fill="none" stroke="#f8cb1a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.6, duration: 0.5 }} /></motion.svg>
        <h1 className="display text-5xl mt-4">{t('Registration')} <span className="text-volt">{t('received!')}</span></h1>
        <p className="mt-3 text-white/70">{(() => { const [a, b] = t('Thank you, {guardian}. {player} is now in our review queue for the {squad} squad.', { guardian: done.guardian, player: done.playerName, squad: '\u0000' }).split('\u0000'); return <>{a}<b>{done.ageGroup} {t(SPORTS[done.sport ?? 'football'].label)}</b>{b}</> })()}</p>
        <div className="mt-6 rounded-xl border border-dashed border-volt/50 bg-black/30 p-4">
          <div className="text-xs tracking-[.3em] text-white/50">{t('REFERENCE NUMBER')}</div>
          <div className="display text-5xl text-volt tracking-widest">{done.ref}</div>
        </div>
        <div className="mt-6 flex items-center gap-4 rounded-xl bg-white/5 p-4 text-start">
          {done.photo ? <img src={done.photo} alt={t('Uploaded')} className="h-16 w-16 rounded-lg object-cover" /> : <div className="grid h-16 w-16 place-items-center rounded-lg bg-white/10 text-2xl">⚽</div>}
          <div className="text-sm text-white/70"><b className="text-white">{done.playerName}</b><br />{t(SPORTS[done.sport ?? 'football'].label)} · {t(done.position)} · {done.ageGroup} · {t('confirmation sent to {email}', { email: done.email })}</div>
        </div>
        <p className="mt-4 text-sm text-white/50">{t('Our team reviews applications within 3 working days. Keep your reference number.')}</p>
        <div className="mt-6 flex justify-center gap-3"><Link to="/" className="btn btn-volt">{t('Back home')}</Link><button className="btn btn-ghost" onClick={() => { setF({ ...empty, sport: siteSport, position: siteSport === 'tennis' ? 'All-Court' : 'CM' }); setStep(0); setDone(null); setAgree(false) }}>{t('Register another')}</button></div>
      </motion.div>
    </section>
  )

  return (
    <>
      <PageHero eyebrow={t('Join the academy')} title={t('Register your')} accent={t('player.')} sub={t('Football or tennis. Four quick steps. Applications are reviewed by our coaching team within three working days.')} />
      <div className="container-x max-w-3xl pb-24">
        <ol className="mb-10 flex items-center" aria-label={t('Progress')}>
          {steps.map((s, i) => (
            <li key={s} className="flex flex-1 items-center last:flex-none">
              <div className={`grid h-10 w-10 place-items-center rounded-full display text-xl transition-colors ${i <= step ? 'bg-volt text-black' : 'bg-white/10 text-white/50'}`} aria-current={i === step ? 'step' : undefined}>{i < step ? '✓' : i + 1}</div>
              <span className={`ms-2 hidden sm:inline display text-lg ${i === step ? 'text-white' : 'text-white/40'}`}>{t(s)}</span>
              {i < steps.length - 1 && <div className="mx-3 h-px flex-1 bg-white/15"><motion.div className="h-full bg-volt" animate={{ width: i < step ? '100%' : '0%' }} /></div>}
            </li>
          ))}
        </ol>

        <form onSubmit={e => { e.preventDefault(); step === 3 ? submit() : next() }} noValidate className="glass rounded-2xl p-6 md:p-10">
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.3 }} className="space-y-5">
              {step === 0 && <>
                <div><span className="label">{t('Sport')}</span><div className="flex gap-2">{(['football', 'tennis'] as Sport[]).map(s => <button type="button" key={s} aria-pressed={f.sport === s} onClick={() => { set('sport', s); set('position', SPORTS[s].roles[s === 'tennis' ? 1 : 5] as Role) }} className={`display flex items-center gap-2 rounded border px-5 py-2 text-2xl transition-colors ${f.sport === s ? 'border-volt bg-volt text-black' : 'border-white/20 hover:border-volt'}`}><span aria-hidden="true">{SPORTS[s].emoji}</span>{t(SPORTS[s].label)}</button>)}</div></div>
                <div
                  onDragOver={(e: DragEvent) => { e.preventDefault(); setDrag(true) }} onDragLeave={() => setDrag(false)} onDrop={(e: DragEvent) => { e.preventDefault(); setDrag(false); handleFile(e.dataTransfer.files[0]) }}
                  className={`flex flex-col items-center gap-3 rounded-xl border-2 border-dashed p-6 text-center transition-colors ${drag ? 'border-volt bg-volt/10' : 'border-white/20'}`}>
                  {f.photo ? <img src={f.photo} alt={t('Player preview')} className="h-32 w-32 rounded-full border-2 border-volt object-cover" /> : <div className="grid h-24 w-24 place-items-center rounded-full bg-white/10 text-4xl">📷</div>}
                  <div className="text-white/70">{t('Drag a photo here, or')}</div>
                  <div className="flex gap-2"><button type="button" className="btn btn-ghost btn-sm" onClick={() => file.current?.click()}>{f.photo ? t('Change photo') : t('Choose photo')}</button>{f.photo && <button type="button" className="btn btn-ghost btn-sm" onClick={() => set('photo', undefined)}>{t('Remove')}</button>}</div>
                  <input ref={file} type="file" accept="image/*" className="hidden" aria-label={t('Player photo')} onChange={(e: ChangeEvent<HTMLInputElement>) => { handleFile(e.target.files?.[0]); e.target.value = '' }} />
                  {photoErr && <p className="text-sm text-red-400" role="alert">{photoErr}</p>}
                  <p className="text-xs text-white/40">{t('Optional · JPG/PNG/WebP up to 8 MB')}</p>
                </div>
                <div><label className="label" htmlFor="pn">{t('Player full name *')}</label><input id="pn" className="input" value={f.playerName} onChange={e => set('playerName', e.target.value)} />{err('playerName')}</div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div><label className="label" htmlFor="dob">{t('Date of birth *')}</label><input id="dob" type="date" className="input" max={new Date().toISOString().slice(0, 10)} value={f.dob} onChange={e => { set('dob', e.target.value); const a = ageFromDob(e.target.value); if (a !== null) { const g = AGE_GROUPS.find(x => a <= Number(x.slice(1))); if (g) set('ageGroup', g) } }} />{err('dob')}{suggested && !errors.dob && <p className="mt-1 text-xs text-volt">{t('Suggested squad: {squad}', { squad: suggested })}</p>}</div>
                  <div><label className="label" htmlFor="nat">{t('Nationality *')}</label><input id="nat" className="input" value={f.nationality} onChange={e => set('nationality', e.target.value)} />{err('nationality')}</div>
                </div>
              </>}
              {step === 1 && <>
                <div><span className="label">{t('Age group')}</span><div className="flex flex-wrap gap-2">{AGE_GROUPS.map(g => <button type="button" key={g} onClick={() => set('ageGroup', g as AgeGroup)} aria-pressed={f.ageGroup === g} className={`display text-2xl rounded px-5 py-2 border transition-colors ${f.ageGroup === g ? 'bg-volt text-black border-volt' : 'border-white/20 hover:border-volt'}`}>{g}</button>)}</div></div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div><label className="label" htmlFor="pos">{t(sp.roleLabel)}</label><select id="pos" className="input" value={f.position} onChange={e => set('position', e.target.value as Role)}>{sp.roles.map(p => <option key={p} value={p}>{t(p)}</option>)}</select></div>
                  <div><label className="label" htmlFor="foot">{f.sport === 'tennis' ? t('Playing hand') : t('Strong foot')}</label><select id="foot" className="input" value={f.foot} onChange={e => set('foot', e.target.value as Form['foot'])}><option value="Right">{t('Right')}</option><option value="Left">{t('Left')}</option><option value="Both">{t('Both')}</option></select></div>
                </div>
                <div><label className="label" htmlFor="club">{t('Previous club (optional)')}</label><input id="club" className="input" value={f.previousClub} onChange={e => set('previousClub', e.target.value)} /></div>
              </>}
              {step === 2 && <>
                <div><label className="label" htmlFor="g">{t('Parent / guardian name *')}</label><input id="g" className="input" value={f.guardian} onChange={e => set('guardian', e.target.value)} />{err('guardian')}</div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div><label className="label" htmlFor="em">{t('Email *')}</label><input id="em" type="email" className="input" value={f.email} onChange={e => set('email', e.target.value)} />{err('email')}</div>
                  <div><label className="label" htmlFor="ph">{t('Phone *')}</label><input id="ph" type="tel" className="input" value={f.phone} onChange={e => set('phone', e.target.value)} />{err('phone')}</div>
                </div>
                <div><label className="label" htmlFor="med">{t('Medical conditions / allergies')}</label><textarea id="med" rows={2} className="input" value={f.medical} onChange={e => set('medical', e.target.value)} /></div>
                <div><label className="label" htmlFor="nt">{t('Anything else we should know?')}</label><textarea id="nt" rows={3} className="input" value={f.notes} onChange={e => set('notes', e.target.value)} /></div>
              </>}
              {step === 3 && <>
                <h3 className="display text-3xl">{t('Review &')} <span className="text-volt">{t('submit')}</span></h3>
                <div className="flex items-center gap-4 rounded-xl bg-white/5 p-4">
                  {f.photo ? <img src={f.photo} alt="" className="h-20 w-20 rounded-lg object-cover" /> : <div className="grid h-20 w-20 place-items-center rounded-lg bg-white/10 text-3xl">⚽</div>}
                  <div><div className="display text-3xl">{f.playerName}</div><div className="text-white/60">{t(sp.label)} · {f.ageGroup} · {t(f.position)} · {f.sport === 'tennis' ? t('Playing hand') : t('Strong foot')}: {t(f.foot)}</div></div>
                </div>
                <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
                  {[[t('Date of birth'), f.dob], [t('Nationality'), f.nationality], [t('Previous club'), f.previousClub || '—'], [t('Guardian'), f.guardian], [t('Email'), f.email], [t('Phone'), f.phone], [t('Medical'), f.medical || t('None stated')]].map(([k, v]) => <div key={k}><dt className="label !mb-0">{k}</dt><dd className="text-white/85">{v}</dd></div>)}
                </dl>
                <label className="flex cursor-pointer items-start gap-3 text-sm text-white/70"><input type="checkbox" className="mt-1 h-4 w-4 accent-[#f8cb1a]" checked={agree} onChange={e => { setAgree(e.target.checked); setErrors({}) }} />{t('I confirm the details are accurate and consent to NEXTGEN contacting me about this application.')}</label>
                {err('agree')}
              </>}
            </motion.div>
          </AnimatePresence>
          <div className="mt-8 flex justify-between">
            <button type="button" className="btn btn-ghost" disabled={step === 0} style={{ opacity: step === 0 ? 0.3 : 1 }} onClick={() => setStep(s => s - 1)}>{t('Back')}</button>
            <button type="submit" className="btn btn-volt">{step === 3 ? t('Submit registration') : t('Continue')}</button>
          </div>
        </form>
      </div>
    </>
  )
}
