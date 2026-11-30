import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useT } from '../i18n'

export default function Loader({ onDone }: { onDone: () => void }) {
  const t = useT()
  const [n, setN] = useState(0)
  useEffect(() => {
    const start = performance.now()
    const dur = 2300
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur)
      setN(Math.round((1 - Math.pow(1 - p, 2.2)) * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else setTimeout(onDone, 350)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onDone])

  return (
    <motion.div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink overflow-hidden" exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }} initial={{ clipPath: 'inset(0 0 0% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(248,203,26,.14),transparent_55%)]" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 opacity-30" style={{ background: 'repeating-linear-gradient(90deg, rgba(248,203,26,.12) 0 60px, transparent 60px 120px)', maskImage: 'linear-gradient(transparent, #000)' }} />
      <motion.img src="/logo.png" alt="Sporting Club Oubaha" width={828} height={494} className="h-40 md:h-56 w-auto" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, ease: 'easeOut' }} />
      <div className="mt-6 text-xs tracking-[.5em] text-white/50 font-bold">{t('FOOTBALL · TENNIS ACADEMY')}</div>
      <div className="mt-12 w-64 md:w-96">
        <div className="relative h-[3px] bg-white/10 overflow-visible">
          <div className="absolute inset-y-0 start-0 bg-volt shadow-[0_0_16px_#f8cb1a]" style={{ width: `${n}%` }} />
          <div className="absolute -top-3 text-xl" style={{ insetInlineStart: `calc(${n}% - 12px)`, transform: `rotate(${n * 12}deg)` }}>⚽</div>
        </div>
        <div className="mt-6 flex justify-between display text-xl text-white/60"><span>{t('Warming up…')}</span><span className="text-volt">{n}%</span></div>
      </div>
    </motion.div>
  )
}
