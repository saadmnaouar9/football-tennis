import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PageHero, Empty } from '../components/ui'
import { PlayerCard } from '../components/Cards'
import { useAcademy } from '../store/AcademyContext'
import { AGE_GROUPS } from '../types'
import { SPORTS, teamIdFor } from '../lib/sport'
import { overall } from '../lib/utils'
import { useT } from '../i18n'

export default function Players() {
  const t = useT()
  const { view, sport } = useAcademy()
  const [age, setAge] = useState<string>('All')
  const [pos, setPos] = useState<string>('All')
  const [q, setQ] = useState('')
  const [sort, setSort] = useState<'ovr' | 'goals' | 'assists' | 'name'>('ovr')

  useEffect(() => setPos('All'), [sport])
  const list = useMemo(() => {
    const l = view.players.filter(p => (age === 'All' || p.teamId === teamIdFor(sport, age)) && (pos === 'All' || p.position === pos) && p.name.toLowerCase().includes(q.toLowerCase()))
    return l.sort((a, b) => sort === 'name' ? a.name.localeCompare(b.name) : sort === 'goals' ? b.goals - a.goals : sort === 'assists' ? b.assists - a.assists : overall(b.stats) - overall(a.stats))
  }, [view.players, sport, age, pos, q, sort])

  const chip = (active: boolean) => `display text-lg rounded px-3.5 py-1 border transition-colors ${active ? 'bg-volt text-black border-volt' : 'border-white/20 text-white/75 hover:border-volt hover:text-volt'}`
  return (
    <>
      <PageHero eyebrow={t('The squad')} title={t('Meet the')} accent={t('players.')} sub={t('{count} {sport} players. Filter by age group or position and open any card for the full profile.', { count: view.players.length, sport: t(SPORTS[sport].label).toLowerCase() })} />
      <div className="container-x pb-24">
        <div className="glass sticky top-20 z-30 mb-10 space-y-4 rounded-xl p-4 backdrop-blur-xl">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t('Age group')}>
            {['All', ...AGE_GROUPS].map(a => <button key={a} className={chip(age === a)} onClick={() => setAge(a)}>{t(a)}</button>)}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <input className="input max-w-xs" placeholder={t('Search players…')} value={q} onChange={e => setQ(e.target.value)} aria-label={t('Search players')} />
            <select className="input max-w-[11rem]" value={pos} onChange={e => setPos(e.target.value)} aria-label={t(SPORTS[sport].roleLabel)}><option value="All">{t('All')}</option>{SPORTS[sport].roles.map(p => <option key={p} value={p}>{t(p)}</option>)}</select>
            <select className="input max-w-[12rem]" value={sort} onChange={e => setSort(e.target.value as typeof sort)} aria-label={t('Sort')}><option value="ovr">{t('Top rated')}</option><option value="goals">{sport === 'tennis' ? t('Most wins') : t('Most goals')}</option><option value="assists">{sport === 'tennis' ? t('Most titles') : t('Most assists')}</option><option value="name">{t('Name A–Z')}</option></select>
            <span className="ms-auto text-sm text-white/50">{t('{count} players', { count: list.length })}</span>
          </div>
        </div>
        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {list.map(p => <motion.div layout key={p.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.35 }}><PlayerCard p={p} /></motion.div>)}
          </AnimatePresence>
        </motion.div>
        {!list.length && <Empty>{t('No players match these filters.')}</Empty>}
      </div>
    </>
  )
}
