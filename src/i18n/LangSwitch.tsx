import { cn } from '../lib/utils'
import { LANGS, useI18n } from './index'

/** Compact EN / FR / AR switch. Matches the SportSwitch pill. */
export function LangSwitch({ className = '' }: { className?: string }) {
  const { lang, setLang } = useI18n()
  return (
    <div role="group" aria-label="Language" dir="ltr" className={cn('flex rounded-full border border-white/15 bg-black/40 p-1 backdrop-blur', className)}>
      {LANGS.map(l => (
        <button key={l.id} onClick={() => setLang(l.id)} aria-pressed={lang === l.id} lang={l.id} title={l.name} aria-label={l.name}
          className={cn('rounded-full px-2.5 py-1.5 display text-base !font-bold tracking-wider transition-colors', lang === l.id ? 'bg-volt text-black' : 'text-white/70 hover:text-white')}>
          {l.short}
        </button>
      ))}
    </div>
  )
}
