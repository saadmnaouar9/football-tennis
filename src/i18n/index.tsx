import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { setDateLocale } from '../lib/utils'

export type Lang = 'en' | 'fr' | 'ar'
export const LANGS: { id: Lang; short: string; name: string; dir: 'ltr' | 'rtl'; locale: string }[] = [
  { id: 'en', short: 'EN', name: 'English', dir: 'ltr', locale: 'en-GB' },
  { id: 'fr', short: 'FR', name: 'Français', dir: 'ltr', locale: 'fr-FR' },
  // Latin digits (nu-latn) are the norm in Morocco and keep scores/dates readable.
  { id: 'ar', short: 'ع', name: 'العربية', dir: 'rtl', locale: 'ar-u-nu-latn' },
]
type Dict = Record<string, string>
type Vars = Record<string, string | number>
const KEY = 'nextgen-lang'

/**
 * Dictionaries are plain `English text -> translation` maps, one file per area in ./fr and ./ar
 * (each default-exports a Dict). They are loaded on demand so English users never download them.
 * Missing keys fall back to the English text, so a gap can never break the page.
 */
const loaders: Record<Exclude<Lang, 'en'>, () => Promise<Dict>> = {
  fr: () => merge(import.meta.glob<{ default: Dict }>('./fr/*.ts')),
  ar: () => merge(import.meta.glob<{ default: Dict }>('./ar/*.ts')),
}
async function merge(files: Record<string, () => Promise<{ default: Dict }>>): Promise<Dict> {
  const parts = await Promise.all(Object.values(files).map(f => f()))
  return Object.assign({}, ...parts.map(p => p.default))
}

const fill = (s: string, vars?: Vars) => (vars ? s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? '')) : s)

interface I18n { lang: Lang; setLang: (l: Lang) => void; t: (text: string, vars?: Vars) => string; dir: 'ltr' | 'rtl'; locale: string }
const Ctx = createContext<I18n | null>(null)

const initial = (): Lang => { try { const s = localStorage.getItem(KEY); return s === 'fr' || s === 'ar' ? s : 'en' } catch { return 'en' } }

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initial)
  const [dict, setDict] = useState<Dict | null>(null)

  useEffect(() => {
    let live = true
    if (lang === 'en') { setDict(null); return }
    loaders[lang]().then(d => { if (live) setDict(d) })
    return () => { live = false }
  }, [lang])

  const meta = LANGS.find(l => l.id === lang)!
  const ready = lang === 'en' || dict !== null
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = meta.dir
    setDateLocale(meta.locale)
  }, [lang, meta])

  const setLang = useCallback((l: Lang) => { setLangState(l); try { localStorage.setItem(KEY, l) } catch { /* ignore */ } }, [])
  const t = useCallback((text: string, vars?: Vars) => fill(dict?.[text] ?? text, vars), [dict])
  const value = useMemo(() => ({ lang, setLang, t, dir: meta.dir, locale: meta.locale }), [lang, setLang, t, meta])
  // Hold the first paint until the dictionary is in, so a reload never flashes English.
  return <Ctx.Provider value={value}>{ready ? children : null}</Ctx.Provider>
}

export function useI18n() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useI18n outside LangProvider')
  return c
}
/** Shorthand: const t = useT() */
export const useT = () => useI18n().t
