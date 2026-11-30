import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useT } from '../i18n'
import { PageHero, Reveal } from '../components/ui'

export default function Contact() {
  const t = useT()
  const faqs = [
    [t('What ages do you accept?'), t('Players aged 7–19 across our U9, U11, U13, U15, U17 and U19 squads.')],
    [t('Do players need prior club experience?'), t('No. We assess potential, attitude and coachability, not just a CV.')],
    [t('How much does the academy cost?'), t('Fees vary by age group. Scholarships are available. Contact us for the current fee sheet.')],
    [t('How do trials work?'), t('Register online; shortlisted players are invited to a 2-hour assessment session.')],
  ]
  const [f, setF] = useState({ name: '', email: '', topic: 'General enquiry', message: '' })
  const [e, setE] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)
  const [open, setOpen] = useState<number | null>(0)
  const submit = (ev: React.FormEvent) => {
    ev.preventDefault()
    const er: Record<string, string> = {}
    if (f.name.trim().length < 2) er.name = t('Please enter your name')
    if (!/^\S+@\S+\.\S+$/.test(f.email)) er.email = t('Please enter a valid email')
    if (f.message.trim().length < 10) er.message = t('Tell us a little more (10+ characters)')
    setE(er)
    if (Object.keys(er).length) return
    try { const k = 'nextgen-messages'; const all = JSON.parse(localStorage.getItem(k) || '[]'); all.push({ ...f, at: new Date().toISOString() }); localStorage.setItem(k, JSON.stringify(all)) } catch { /* ignore */ }
    setSent(true)
  }
  return (
    <>
      <PageHero eyebrow={t('Contact')} title={t("Let's")} accent={t('talk.')} sub={t('Questions about trials, fees, visits or partnerships? We reply within one working day.')} />
      <div className="container-x grid gap-10 pb-16 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <div className="glass rounded-2xl p-6 md:p-10">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div key="ok" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-10 text-center" role="status">
                  <div className="display text-6xl text-volt">{t('Message sent ✓')}</div>
                  <p className="mt-3 text-white/70">{t("Thanks {name}, we'll be in touch at {email}.", { name: f.name.split(' ')[0], email: f.email })}</p>
                  <button className="btn btn-ghost mt-6" onClick={() => { setSent(false); setF({ name: '', email: '', topic: 'General enquiry', message: '' }) }}>{t('Send another')}</button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={submit} noValidate className="space-y-5" exit={{ opacity: 0 }}>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div><label className="label" htmlFor="cn">{t('Name')}</label><input id="cn" className="input" value={f.name} onChange={x => setF({ ...f, name: x.target.value })} />{e.name && <p className="mt-1 text-sm text-red-400">{e.name}</p>}</div>
                    <div><label className="label" htmlFor="ce">{t('Email')}</label><input id="ce" type="email" className="input" value={f.email} onChange={x => setF({ ...f, email: x.target.value })} />{e.email && <p className="mt-1 text-sm text-red-400">{e.email}</p>}</div>
                  </div>
                  <div><label className="label" htmlFor="ct">{t('Topic')}</label><select id="ct" className="input" value={f.topic} onChange={x => setF({ ...f, topic: x.target.value })}>{[t('General enquiry'), t('Trials & registration'), t('Fees & scholarships'), t('Visit the campus'), t('Partnerships')].map((o, i) => <option key={i} value={['General enquiry', 'Trials & registration', 'Fees & scholarships', 'Visit the campus', 'Partnerships'][i]}>{o}</option>)}</select></div>
                  <div><label className="label" htmlFor="cm">{t('Message')}</label><textarea id="cm" rows={5} className="input" value={f.message} onChange={x => setF({ ...f, message: x.target.value })} />{e.message && <p className="mt-1 text-sm text-red-400">{e.message}</p>}</div>
                  <button className="btn btn-volt" type="submit">{t('Send message')}</button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="space-y-4">
            {[['📍', t('Campus'), t('NEXTGEN Sports Campus, 1 Stadium Way, Metro City')], ['📞', t('Phone'), '+1 (555) 014-2026'], ['✉️', t('Email'), 'hello@nextgen-academy.example'], ['🕒', t('Office hours'), t('Mon–Fri 9:00–18:00 · Sat 9:00–13:00')]].map(([i, t, v]) => (
              <div key={t} className="glass flex gap-4 rounded-xl p-5"><span className="text-2xl">{i}</span><div><div className="eyebrow !text-[.7rem]">{t}</div><div className="text-white/85"><bdi>{v}</bdi></div></div></div>
            ))}
            <div className="relative h-48 overflow-hidden rounded-xl border border-white/10 bg-navy">
              <svg viewBox="0 0 400 200" className="h-full w-full" aria-label={t('Stylised campus map')}><g stroke="rgba(255,255,255,.1)" strokeWidth="1">{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${i * 45} 0V200M0 ${i * 22}H400`} />)}</g><path d="M0 150 Q120 90 220 120 T400 60" stroke="#f8cb1a" strokeOpacity=".4" strokeWidth="6" fill="none" /><circle cx="230" cy="105" r="24" fill="rgba(248,203,26,.2)"><animate attributeName="r" values="14;30;14" dur="2.4s" repeatCount="indefinite" /></circle><circle cx="230" cy="105" r="8" fill="#f8cb1a" /></svg>
            </div>
          </div>
        </Reveal>
      </div>
      <div className="container-x max-w-3xl pb-24">
        <h2 className="display text-5xl mb-6">{t('Quick')} <span className="text-volt">{t('answers')}</span></h2>
        {faqs.map(([q, a], i) => (
          <div key={q} className="border-b border-white/10">
            <button className="flex w-full items-center justify-between py-4 text-start display text-2xl" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>{q}<span className="text-volt text-3xl">{open === i ? '−' : '+'}</span></button>
            <AnimatePresence initial={false}>{open === i && <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden pb-4 text-white/65">{a}</motion.p>}</AnimatePresence>
          </div>
        ))}
      </div>
    </>
  )
}
