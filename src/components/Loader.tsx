import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function Loader({ onDone }: { onDone: () => void }) {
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
      <motion.svg viewBox="0 0 120 120" className="h-28 w-28 md:h-36 md:w-36" initial={{ rotate: -90 }} animate={{ rotate: 0 }} transition={{ duration: 1.6, ease: 'easeOut' }}>
        <motion.path d="M60 6 L108 24 V62 C108 88 88 106 60 116 C32 106 12 88 12 62 V24Z" fill="none" stroke="#f8cb1a" strokeWidth="3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.5 }} />
        <motion.path d="M36 82 V40 L84 82 V40" fill="none" stroke="#fff" strokeWidth="9" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.5, delay: 0.4 }} />
      </motion.svg>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="display text-5xl md:text-7xl mt-8 tracking-wide">NEXT<span className="text-volt">GEN</span></motion.div>
      <div className="mt-2 text-xs tracking-[.5em] text-white/50 font-bold">FOOTBALL · TENNIS ACADEMY</div>
      <div className="mt-12 w-64 md:w-96">
        <div className="relative h-[3px] bg-white/10 overflow-visible">
          <div className="absolute inset-y-0 left-0 bg-volt shadow-[0_0_16px_#f8cb1a]" style={{ width: `${n}%` }} />
          <div className="absolute -top-3 text-xl" style={{ left: `calc(${n}% - 12px)`, transform: `rotate(${n * 12}deg)` }}>⚽</div>
        </div>
        <div className="mt-6 flex justify-between display text-xl text-white/60"><span>Warming up…</span><span className="text-volt">{n}%</span></div>
      </div>
    </motion.div>
  )
}
