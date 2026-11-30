import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from 'react'
import { motion, useInView, useMotionValue, useSpring, useTransform, useScroll } from 'framer-motion'
import gsap from 'gsap'
import { cn } from '../lib/utils'
import { Link } from 'react-router-dom'
import { useI18n } from '../i18n'

/** Highlights the last word of an (already translated) heading in the accent colour. */
export function accentLast(s: string) { const i = s.lastIndexOf(' '); return <>{s.slice(0, i + 1)}<span className="text-volt">{s.slice(i + 1)}</span></> }

export function Logo({ className = '' }: { className?: string }) {
  return (
    <Link to="/" className={cn('flex shrink-0 items-center group', className)} aria-label="Sporting Club Oubaha home">
      <img src="/logo.png" alt="Sporting Club Oubaha" width={828} height={494} className="h-14 md:h-[4.5rem] w-auto shrink-0 object-contain transition-transform group-hover:scale-105" />
    </Link>
  )
}

export function Reveal({ children, delay = 0, y = 40, className = '', x = 0 }: { children: ReactNode; delay?: number; y?: number; x?: number; className?: string }) {
  const { dir } = useI18n()
  return (
    <motion.div className={className} initial={{ opacity: 0, y, x: dir === 'rtl' ? -x : x }} whileInView={{ opacity: 1, y: 0, x: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  )
}

export function Counter({ to, suffix = '', prefix = '', duration = 2 }: { to: number; suffix?: string; prefix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const { locale } = useI18n()
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const o = { n: 0 }
    const tw = gsap.to(o, { n: to, duration, ease: 'power3.out', onUpdate: () => setV(Math.round(o.n)) })
    return () => { tw.kill() }
  }, [inView, to, duration])
  return <span ref={ref}>{prefix}{v.toLocaleString(locale)}{suffix}</span>
}

/** 3D tilt-on-hover wrapper with a moving glare. */
export function TiltCard({ children, className = '', max = 12 }: { children: ReactNode; className?: string; max?: number }) {
  const rx = useMotionValue(0), ry = useMotionValue(0)
  const sx = useSpring(rx, { stiffness: 220, damping: 20 }), sy = useSpring(ry, { stiffness: 220, damping: 20 })
  const gx = useMotionValue(50), gy = useMotionValue(50)
  const glare = useTransform([gx, gy], ([x, y]) => `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,.22), transparent 55%)`)
  const move = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height
    ry.set((px - 0.5) * 2 * max); rx.set(-(py - 0.5) * 2 * max); gx.set(px * 100); gy.set(py * 100)
  }
  const leave = () => { rx.set(0); ry.set(0) }
  return (
    <div style={{ perspective: 1000 }} className={className}>
      <motion.div onMouseMove={move} onMouseLeave={leave} style={{ rotateX: sx, rotateY: sy, transformStyle: 'preserve-3d' }} className="relative h-full" whileHover={{ scale: 1.03 }} transition={{ type: 'spring', stiffness: 300, damping: 22 }}>
        {children}
        <motion.div className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 hover:opacity-100 transition-opacity" style={{ background: glare }} />
      </motion.div>
    </div>
  )
}

export function SectionHeading({ eyebrow, title, accent, sub, center = false }: { eyebrow: string; title: string; accent?: string; sub?: string; center?: boolean }) {
  return (
    <Reveal className={cn('mb-12 md:mb-16', center && 'text-center mx-auto max-w-3xl')}>
      <div className="eyebrow mb-3 flex items-center gap-3 justify-start" style={center ? { justifyContent: 'center' } : {}}><span className="h-px w-10 bg-volt" />{eyebrow}</div>
      <h2 className="display text-5xl md:text-7xl">{title} {accent && <span className="text-volt">{accent}</span>}</h2>
      {sub && <p className="mt-5 text-white/65 max-w-2xl text-lg" style={center ? { marginInline: 'auto' } : {}}>{sub}</p>}
    </Reveal>
  )
}

export function PageHero({ eyebrow, title, accent, sub, children }: { eyebrow: string; title: string; accent?: string; sub?: string; children?: ReactNode }) {
  const { dir } = useI18n()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 160])
  const o = useTransform(scrollYProgress, [0, 1], [1, 0])
  return (
    <section ref={ref} className="relative overflow-hidden pt-36 pb-16 md:pt-44 md:pb-24 noise">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_0%,rgba(16,36,77,.9),transparent_60%),linear-gradient(#05070d,#0b0f17)]" />
      <motion.div style={{ y }} className="absolute -end-10 top-10 display text-[22vw] leading-none outline-text opacity-40 select-none pointer-events-none whitespace-nowrap">{(accent || title).split(' ')[0]}</motion.div>
      <div className="absolute left-1/2 top-0 h-[120%] w-[40%] -translate-x-1/2 bg-[conic-gradient(from_160deg_at_50%_0%,transparent_0deg,rgba(248,203,26,.12)_10deg,transparent_28deg)] beam pointer-events-none" />
      <motion.div style={{ opacity: o }} className="container-x relative">
        <motion.div initial={{ opacity: 0, x: dir === 'rtl' ? 30 : -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }} className="eyebrow mb-4 flex items-center gap-3"><span className="h-px w-10 bg-volt" />{eyebrow}</motion.div>
        <h1 className="display text-6xl sm:text-7xl md:text-9xl max-w-5xl">
          {title.split(' ').map((w, i) => <span key={i} className="inline-block overflow-hidden align-bottom me-[.25em]"><motion.span className="inline-block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}>{w}</motion.span></span>)}
          {accent && <span className="inline-block overflow-hidden align-bottom"><motion.span className="inline-block text-volt" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}>{accent}</motion.span></span>}
        </h1>
        {sub && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-6 max-w-2xl text-lg md:text-xl text-white/70">{sub}</motion.p>}
        {children && <div className="mt-8">{children}</div>}
      </motion.div>
    </section>
  )
}

export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items]
  return (
    <div className="overflow-hidden border-y border-white/10 bg-volt text-black py-3" aria-hidden="true">
      <div className="marquee flex w-max gap-10 whitespace-nowrap">
        {row.concat(row).map((t, i) => <span key={i} className="display text-2xl flex items-center gap-10">{t}<span className="text-black/40">⚽</span></span>)}
      </div>
    </div>
  )
}

export function StatBar({ label, value, delay = 0 }: { label: string; value: number; delay?: number }) {
  const color = value >= 85 ? '#f8cb1a' : value >= 70 ? '#ffe27a' : value >= 55 ? '#e8f0ff' : '#8b97ad'
  return (
    <div className="flex items-center gap-3">
      <span className="w-24 text-[.7rem] tracking-[.15em] uppercase text-white/55 font-semibold">{label}</span>
      <div className="relative h-2 flex-1 rounded-full bg-white/10 overflow-hidden">
        <motion.div className="absolute inset-y-0 start-0 rounded-full" style={{ background: color, boxShadow: `0 0 12px ${color}` }} initial={{ width: 0 }} whileInView={{ width: `${value}%` }} viewport={{ once: true }} transition={{ duration: 1, delay, ease: 'easeOut' }} />
      </div>
      <span className="w-8 text-end display text-xl" style={{ color }}>{value}</span>
    </div>
  )
}

export function Empty({ children }: { children: ReactNode }) {
  return <div className="glass rounded-lg py-16 text-center text-white/55">{children}</div>
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const w = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return <motion.div style={{ scaleX: w }} className="fixed top-0 left-0 right-0 h-[3px] origin-left rtl:origin-right bg-volt z-[70] shadow-[0_0_14px_#f8cb1a]" />
}
