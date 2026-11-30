import { useMemo, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useAcademy, type Collection } from '../store/AcademyContext'
import { fileToDataUrl } from '../lib/utils'
import { useI18n } from '../i18n'

/** Renders text with its last word highlighted in volt (keeps the LTR heading look, works for any language). */
export function Hl({ text }: { text: string }) { const i = text.lastIndexOf(' '); return i < 0 ? <span className="text-volt">{text}</span> : <>{text.slice(0, i + 1)}<span className="text-volt">{text.slice(i + 1)}</span></> }

export type Field = {
  key: string; label: string; type: 'text' | 'number' | 'textarea' | 'select' | 'date' | 'datetime' | 'photo'
  options?: { value: string; label: string }[]; required?: boolean; min?: number; max?: number; wide?: boolean; nested?: string
}
export type Column<T> = { label: string; render: (r: T) => ReactNode }

interface Props<T extends { id: string }> {
  title: string; collection: Collection; rows: T[]; fields: Field[]; columns: Column<T>[]
  blank: () => Omit<T, 'id'>; idPrefix: string; beforeSave?: (d: Record<string, unknown>) => Record<string, unknown>; searchText: (r: T) => string; filters?: { label: string; test: (r: T, v: string) => boolean; options: { value: string; label: string }[] }[]
}

const get = (o: Record<string, unknown>, f: Field) => (f.nested ? (o[f.nested] as Record<string, unknown>)?.[f.key] : o[f.key])
const toLocalInput = (iso: string) => { const d = new Date(iso); if (isNaN(+d)) return ''; d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 16) }

export function Resource<T extends { id: string }>({ title, collection, rows, fields, columns, blank, idPrefix, beforeSave, searchText, filters = [] }: Props<T>) {
  const { add, update, remove, uid } = useAcademy()
  const { t, dir } = useI18n()
  const rtl = dir === 'rtl'
  const [q, setQ] = useState('')
  const [fv, setFv] = useState<string[]>(() => filters.map(() => ''))
  const [editing, setEditing] = useState<{ id: string | null; data: Record<string, unknown> } | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [confirm, setConfirm] = useState<string | null>(null)
  const [toast, setToast] = useState('')

  const list = useMemo(() => rows.filter(r => searchText(r).toLowerCase().includes(q.toLowerCase()) && filters.every((f, i) => !fv[i] || f.test(r, fv[i]))), [rows, q, fv, filters, searchText])
  const flash = (m: string) => { setToast(m); setTimeout(() => setToast(''), 2200) }

  const openNew = () => { setErrors({}); setEditing({ id: null, data: blank() as Record<string, unknown> }) }
  const openEdit = (r: T) => { setErrors({}); setEditing({ id: r.id, data: JSON.parse(JSON.stringify(r)) }) }
  const setVal = (f: Field, v: unknown) => setEditing(e => {
    if (!e) return e
    const data = { ...e.data }
    if (f.nested) data[f.nested] = { ...(data[f.nested] as object), [f.key]: v }
    else data[f.key] = v
    return { ...e, data }
  })

  const save = () => {
    if (!editing) return
    const er: Record<string, string> = {}
    fields.forEach(f => {
      const v = get(editing.data, f)
      if (f.required && (v === undefined || v === '' || v === null)) er[f.key] = t('Required')
      if (f.type === 'number' && v !== '' && v !== undefined) { const n = Number(v); if (isNaN(n) || (f.min !== undefined && n < f.min) || (f.max !== undefined && n > f.max)) er[f.key] = t('Enter {min}–{max}', { min: f.min ?? '', max: f.max ?? '' }) }
    })
    setErrors(er)
    if (Object.keys(er).length) return
    const data = beforeSave ? beforeSave(editing.data) : editing.data
    if (editing.id) { update(collection, editing.id, data as never); flash(t('Changes saved')) }
    else { add(collection, { ...data, id: uid(idPrefix) } as never); flash(t('Created successfully')) }
    setEditing(null)
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <h1 className="display text-5xl me-auto">{title}</h1>
        <input className="input max-w-[14rem]" placeholder={t('Search…')} value={q} onChange={e => setQ(e.target.value)} aria-label={t('Search')} />
        {filters.map((f, i) => <select key={f.label} className="input max-w-[10rem]" value={fv[i]} onChange={e => setFv(fv.map((x, j) => (j === i ? e.target.value : x)))} aria-label={f.label}><option value="">{f.label}</option>{f.options.map(o => <option key={o.value} value={o.value}>{t(o.label)}</option>)}</select>)}
        <button className="btn btn-volt btn-sm" onClick={openNew}>{t('+ Add new')}</button>
      </div>
      <div className="overflow-x-auto rounded-xl border border-white/10 bg-char/60">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="bg-white/5 text-start text-[.65rem] uppercase tracking-widest text-white/50"><tr>{columns.map(c => <th key={c.label} className="px-4 py-3 font-semibold">{c.label}</th>)}<th className="px-4 py-3 text-end">{t('Actions')}</th></tr></thead>
          <tbody>
            {list.map(r => (
              <tr key={r.id} className="border-t border-white/10 hover:bg-white/[.03]">
                {columns.map(c => <td key={c.label} className="px-4 py-3">{c.render(r)}</td>)}
                <td className="whitespace-nowrap px-4 py-3 text-end">
                  <button className="btn btn-ghost btn-sm me-2" onClick={() => openEdit(r)} aria-label={t('Edit')}>{t('Edit')}</button>
                  <button className="btn btn-sm bg-red-500/15 text-red-300 hover:bg-red-500 hover:text-white" onClick={() => setConfirm(r.id)} aria-label={t('Delete')}>{t('Delete')}</button>
                </td>
              </tr>
            ))}
            {!list.length && <tr><td colSpan={columns.length + 1} className="px-4 py-12 text-center text-white/45">{t('Nothing here yet.')}</td></tr>}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-white/40">{t('{n} of {total} records', { n: list.length, total: rows.length })}</p>

      <AnimatePresence>
        {editing && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] flex justify-end bg-black/70 backdrop-blur-sm" onClick={() => setEditing(null)}>
            <motion.form initial={{ x: rtl ? -480 : 480 }} animate={{ x: 0 }} exit={{ x: rtl ? -480 : 480 }} transition={{ type: 'spring', damping: 30, stiffness: 300 }} onClick={e => e.stopPropagation()} onSubmit={e => { e.preventDefault(); save() }} className="h-full w-full max-w-lg overflow-y-auto border-s border-white/10 bg-coal p-6" role="dialog" aria-modal="true" aria-label={editing.id ? t('Edit record') : t('New record')}>
              <div className="mb-6 flex items-center justify-between"><h2 className="display text-4xl"><Hl text={editing.id ? t('Edit record') : t('New record')} /></h2><button type="button" className="text-2xl text-white/60 hover:text-white" onClick={() => setEditing(null)} aria-label={t('Close')}>✕</button></div>
              <div className="grid grid-cols-2 gap-4">
                {fields.map(f => {
                  const v = get(editing.data, f)
                  const id = `f-${f.key}`
                  return (
                    <div key={f.key + (f.nested ?? '')} className={f.wide || f.type === 'textarea' || f.type === 'photo' ? 'col-span-2' : 'col-span-2 sm:col-span-1'}>
                      <label className="label" htmlFor={id}>{f.label}{f.required && ' *'}</label>
                      {f.type === 'textarea' ? <textarea id={id} rows={3} className="input" value={String(v ?? '')} onChange={e => setVal(f, e.target.value)} />
                        : f.type === 'select' ? <select id={id} className="input" value={String(v ?? '')} onChange={e => setVal(f, e.target.value)}>{f.options!.map(o => <option key={o.value} value={o.value}>{t(o.label)}</option>)}</select>
                        : f.type === 'photo' ? (
                          <div className="flex items-center gap-3">{v ? <img src={v as string} alt="" className="h-16 w-16 rounded-lg object-cover" /> : <div className="grid h-16 w-16 place-items-center rounded-lg bg-white/10">📷</div>}
                            <input id={id} type="file" accept="image/*" className="text-sm text-white/60 file:me-3 file:rounded file:border-0 file:bg-volt file:px-3 file:py-1.5 file:font-bold file:text-black" onChange={async e => { const file = e.target.files?.[0]; if (file) setVal(f, await fileToDataUrl(file)) }} />
                            {!!v && <button type="button" className="text-xs text-red-300" onClick={() => setVal(f, undefined)}>{t('Remove')}</button>}</div>)
                        : f.type === 'datetime' ? <input id={id} type="datetime-local" className="input" value={toLocalInput(String(v ?? ''))} onChange={e => setVal(f, e.target.value ? new Date(e.target.value).toISOString() : '')} />
                        : <input id={id} type={f.type} className="input" value={String(v ?? '')} min={f.min} max={f.max} onChange={e => setVal(f, f.type === 'number' ? (e.target.value === '' ? '' : Number(e.target.value)) : e.target.value)} />}
                      {errors[f.key] && <p className="mt-1 text-xs text-red-400" role="alert">{errors[f.key]}</p>}
                    </div>
                  )
                })}
              </div>
              <div className="sticky bottom-0 -mx-6 mt-8 flex gap-3 border-t border-white/10 bg-coal px-6 py-4"><button className="btn btn-volt" type="submit">{t('Save')}</button><button type="button" className="btn btn-ghost" onClick={() => setEditing(null)}>{t('Cancel')}</button></div>
            </motion.form>
          </motion.div>
        )}
        {confirm && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[85] grid place-items-center bg-black/70 p-4" onClick={() => setConfirm(null)} role="alertdialog" aria-modal="true">
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} onClick={e => e.stopPropagation()} className="w-full max-w-sm rounded-xl border border-white/10 bg-coal p-6 text-center">
              <div className="display text-4xl">{t('Delete record?')}</div><p className="mt-2 text-white/60">{t('This cannot be undone.')}</p>
              <div className="mt-6 flex justify-center gap-3"><button className="btn btn-sm bg-red-500 text-white" onClick={() => { remove(collection, confirm); setConfirm(null); flash(t('Record deleted')) }}>{t('Delete')}</button><button className="btn btn-ghost btn-sm" onClick={() => setConfirm(null)}>{t('Cancel')}</button></div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>{toast && <motion.div initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }} className="fixed bottom-6 left-1/2 z-[90] -translate-x-1/2 rounded-lg bg-volt px-5 py-3 font-bold text-black shadow-[0_0_30px_rgba(248,203,26,.5)]" role="status">{toast}</motion.div>}</AnimatePresence>
    </div>
  )
}
