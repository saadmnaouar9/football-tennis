import { useEffect, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Logo, ScrollProgress } from './ui'
import { LangSwitch } from '../i18n/LangSwitch'
import { useI18n, useT } from '../i18n'
import { scrollToTop } from './SmoothScroll'
import { cn } from '../lib/utils'
import { useAcademy } from '../store/AcademyContext'
import { SPORTS } from '../lib/sport'
import type { Sport } from '../types'

const links = [
  ['/', 'Home'], ['/about', 'About'], ['/teams', 'Teams'], ['/players', 'Players'], ['/matches', 'Matches'],
  ['/training', 'Training'], ['/coaches', 'Coaches'], ['/news', 'News'], ['/contact', 'Contact'],
] as const

export function SportSwitch({ className = '' }: { className?: string }) {
  const { sport, setSport } = useAcademy()
  const t = useT()
  return (
    <div role="group" aria-label={t('Choose sport')} className={cn('relative flex rounded-full border border-white/15 bg-black/40 p-1 backdrop-blur', className)}>
      {(['football', 'tennis'] as Sport[]).map(s => (
        <button key={s} onClick={() => setSport(s)} aria-pressed={sport === s} className={cn('relative z-10 flex items-center gap-1.5 rounded-full px-3 py-1.5 display text-base !font-bold tracking-wider transition-colors', sport === s ? 'text-black' : 'text-white/70 hover:text-white')}>
          {sport === s && <motion.span layoutId={'sportpill' + className} className="absolute inset-0 -z-10 rounded-full bg-volt shadow-[0_0_16px_rgba(248,203,26,.5)]" />}
          <span aria-hidden="true">{SPORTS[s].emoji}</span><span className="hidden sm:inline">{t(SPORTS[s].label)}</span>
        </button>
      ))}
    </div>
  )
}

export function Navbar() {
  const { t, lang } = useI18n()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const loc = useLocation()
  useEffect(() => { const f = () => setScrolled(window.scrollY > 40); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f) }, [])
  useEffect(() => setOpen(false), [loc.pathname])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; return () => { document.body.style.overflow = '' } }, [open])

  return (
    <>
      <motion.header initial={{ y: -80 }} animate={{ y: 0 }} transition={{ duration: 0.7, delay: 0.1 }} className={cn('fixed inset-x-0 top-0 z-50 transition-all duration-500', scrolled ? 'bg-ink/80 backdrop-blur-xl border-b border-white/10 py-3' : 'py-5')}>
        <div className="container-x flex items-center justify-between gap-6">
          <Logo />
          <nav className="hidden xl:flex items-center gap-1" aria-label={t('Main')}>
            {links.map(([to, label]) => (
              <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => cn('relative py-2 display tracking-wider !font-bold whitespace-nowrap transition-colors', lang !== 'en' ? 'px-1.5 text-base' : 'px-3 text-lg', isActive ? 'text-volt' : 'text-white/75 hover:text-white')}>
                {({ isActive }) => <>{t(label)}{isActive && <motion.span layoutId="navdot" className={cn('absolute -bottom-0.5 h-[3px]', lang !== 'en' ? 'inset-x-1.5' : 'inset-x-3') + ' bg-volt shadow-[0_0_10px_#f8cb1a]'} />}</>}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <LangSwitch />
            <SportSwitch />
            <Link to="/register" className="btn btn-volt btn-sm hidden 2xl:inline-flex">{t('Join the Academy')}</Link>
            <button onClick={() => setOpen(o => !o)} className="xl:hidden relative h-11 w-11 grid place-items-center" aria-label={t('Toggle menu')} aria-expanded={open}>
              <span className={cn('absolute h-0.5 w-7 bg-white transition-all', open ? 'rotate-45' : '-translate-y-2')} />
              <span className={cn('absolute h-0.5 w-7 bg-volt transition-all', open && 'opacity-0')} />
              <span className={cn('absolute h-0.5 w-7 bg-white transition-all', open ? '-rotate-45' : 'translate-y-2')} />
            </button>
          </div>
        </div>
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ clipPath: 'circle(0% at 95% 5%)' }} animate={{ clipPath: 'circle(150% at 95% 5%)' }} exit={{ clipPath: 'circle(0% at 95% 5%)' }} transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }} className="fixed inset-0 z-40 bg-ink/98 bg-[radial-gradient(circle_at_20%_80%,rgba(248,203,26,.12),transparent_50%)] pt-28 px-8 overflow-y-auto">
            <nav className="flex flex-col gap-1">
              {links.map(([to, label], i) => (
                <motion.div key={to} initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2 + i * 0.05 }}>
                  <NavLink to={to} end={to === '/'} className={({ isActive }) => cn('display text-5xl block py-1', isActive ? 'text-volt' : 'text-white')}>{t(label)}</NavLink>
                </motion.div>
              ))}
              <div className="mt-6 flex flex-wrap items-center gap-3"><SportSwitch /><LangSwitch /></div>
              <Link to="/register" className="btn btn-volt mt-6 self-start">{t('Join the Academy')}</Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export function Footer() {
  const t = useT()
  return (
    <footer className="relative border-t border-white/10 bg-coal mt-24 overflow-hidden">
      <div className="display absolute -bottom-10 left-1/2 -translate-x-1/2 text-[20vw] outline-text opacity-20 whitespace-nowrap select-none pointer-events-none">NEXTGEN</div>
      <div className="container-x relative py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo className="[&_img]:h-24 md:[&_img]:h-28" />
          <p className="mt-5 text-white/60 max-w-md">{t('Elite football and tennis development for players aged 8 to 19. World-class coaching, modern facilities and a clear pathway to the professional game.')}</p>
          <Link to="/register" className="btn btn-volt mt-6">{t('Register your player')}</Link>
        </div>
        <div>
          <h4 className="eyebrow mb-4">{t('Explore')}</h4>
          <ul className="space-y-2 text-white/70">{links.slice(1, 7).map(([to, l]) => <li key={to}><Link className="hover:text-volt transition-colors" to={to}>{t(l)}</Link></li>)}</ul>
        </div>
        <div>
          <h4 className="eyebrow mb-4">{t('Visit')}</h4>
          <address className="not-italic text-white/70 space-y-2">
            <p>{t('NEXTGEN Sports Campus')}<br />{t('1 Stadium Way, Metro City')}</p>
            <p>+1 (555) 014-2026<br />hello@nextgen-academy.example</p>
          </address>
        </div>
      </div>
      <div className="container-x relative border-t border-white/10 py-6 flex flex-wrap gap-4 justify-between text-sm text-white/45">
        <span>© {new Date().getFullYear()} {t('NEXTGEN Football & Tennis Academy. All rights reserved.')}</span>
        <Link to="/admin" className="hover:text-volt transition-colors">{t('Staff / Admin portal')} {document.documentElement.dir === 'rtl' ? '←' : '→'}</Link>
      </div>
    </footer>
  )
}

/** Route transition: content fades while volt/navy panels wipe across the screen. */
export function PageShell({ children }: { children: ReactNode }) {
  const loc = useLocation()
  return (
    <>
      <AnimatePresence mode="wait" onExitComplete={scrollToTop}>
        <motion.main key={loc.pathname} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.45, ease: 'easeOut' }}>
          {children}
        </motion.main>
      </AnimatePresence>
      <Wipe key={loc.key} />
    </>
  )
}

function Wipe() {
  const [first] = useState(() => !(window as unknown as { __wipe?: boolean }).__wipe)
  useEffect(() => { (window as unknown as { __wipe?: boolean }).__wipe = true }, [])
  if (first) return null
  return (
    <div className="pointer-events-none fixed inset-0 z-[90] flex" aria-hidden="true">
      {[0, 1, 2, 3, 4].map(i => (
        <motion.div key={i} className={cn('flex-1', i % 2 ? 'bg-volt' : 'bg-navy2')} initial={{ scaleY: 0, originY: 1 }} animate={{ scaleY: [0, 1, 1, 0], originY: [1, 1, 0, 0] }} transition={{ duration: 1, times: [0, 0.42, 0.55, 1], delay: i * 0.05, ease: 'easeInOut' }} />
      ))}
    </div>
  )
}

export function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <PageShell>{children}</PageShell>
      <Footer />
    </>
  )
}
