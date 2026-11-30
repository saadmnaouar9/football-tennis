import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { PageHero, Reveal, Empty } from '../components/ui'
import { useAcademy } from '../store/AcademyContext'
import { fmtDate } from '../lib/utils'
import { useI18n } from '../i18n'

const cats = ['All', 'News', 'Event', 'Match Report'] as const

export function News() {
  const { db } = useAcademy()
  const { t, dir } = useI18n()
  const arrow = dir === 'rtl' ? '←' : '→'
  const [cat, setCat] = useState<string>('All')
  const list = db.news.filter(n => cat === 'All' || n.category === cat).sort((a, b) => +new Date(b.date) - +new Date(a.date))
  const events = db.news.filter(n => n.category === 'Event' && +new Date(n.date) > Date.now()).sort((a, b) => +new Date(a.date) - +new Date(b.date))
  const [first, ...rest] = list
  return (
    <>
      <PageHero eyebrow={t('News & events')} title={t('Inside the')} accent={t('academy.')} sub={t('Match reports, announcements and upcoming events.')} />
      <div className="container-x pb-24">
        <div className="mb-8 flex flex-wrap gap-2">{cats.map(c => <button key={c} onClick={() => setCat(c)} className={`display text-lg rounded px-4 py-1 border transition-colors ${cat === c ? 'bg-volt text-black border-volt' : 'border-white/20 text-white/75 hover:border-volt'}`}>{t(c)}</button>)}</div>
        {!list.length && <Empty>{t('No articles yet.')}</Empty>}
        <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
          <div className="space-y-6">
            {first && (
              <Reveal>
                <Link to={`/news/${first.id}`} className="group relative block overflow-hidden rounded-2xl border border-white/10 p-8 md:p-12 min-h-[320px]" style={{ background: `linear-gradient(135deg, hsl(${first.hue},70%,18%), #05070d 70%)` }}>
                  <div className="display absolute -end-4 -bottom-10 text-[14rem] text-white/[.06] group-hover:text-volt/20 transition-colors leading-none">{t(first.category).split(' ')[0]}</div>
                  <span className="rounded bg-volt px-2 py-0.5 display text-black">{t(first.category)}</span>
                  <h2 className="display text-4xl md:text-6xl mt-4 max-w-2xl group-hover:text-volt transition-colors">{t(first.title)}</h2>
                  <p className="mt-4 max-w-xl text-white/70">{t(first.excerpt)}</p>
                  <div className="mt-6 text-sm text-white/50">{fmtDate(first.date)} · {t('Read more')} {arrow}</div>
                </Link>
              </Reveal>
            )}
            <div className="grid gap-6 sm:grid-cols-2">
              {rest.map((n, i) => (
                <Reveal key={n.id} delay={(i % 2) * 0.08}>
                  <Link to={`/news/${n.id}`} className="group block h-full overflow-hidden rounded-xl border border-white/10 bg-char">
                    <div className="h-32 relative" style={{ background: `linear-gradient(135deg, hsl(${n.hue},70%,20%), #05070d)` }}><span className="absolute start-4 top-4 rounded bg-volt px-2 py-0.5 display text-sm text-black">{t(n.category)}</span></div>
                    <div className="p-5"><div className="text-xs tracking-widest text-white/45">{fmtDate(n.date)}</div><h3 className="display text-2xl mt-1 group-hover:text-volt transition-colors">{t(n.title)}</h3><p className="mt-2 text-sm text-white/60">{t(n.excerpt)}</p></div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
          <aside>
            <div className="glass sticky top-28 rounded-xl p-5">
              <h3 className="display text-3xl mb-4">{t('Upcoming')} <span className="text-volt">{t('events')}</span></h3>
              {events.length ? events.map(e => (
                <Link key={e.id} to={`/news/${e.id}`} className="flex gap-4 border-t border-white/10 py-4 group">
                  <div className="min-w-[56px] rounded bg-volt py-1 text-center text-black"><div className="display text-3xl leading-none">{new Date(e.date).getDate()}</div><div className="text-[.65rem] font-bold uppercase">{fmtDate(e.date, { month: 'short' })}</div></div>
                  <div className="display text-xl leading-tight group-hover:text-volt transition-colors">{t(e.title)}</div>
                </Link>
              )) : <p className="text-white/50 text-sm">{t('No upcoming events.')}</p>}
            </div>
          </aside>
        </div>
      </div>
    </>
  )
}

export function NewsArticle() {
  const { id } = useParams()
  const { db } = useAcademy()
  const { t, dir } = useI18n()
  const n = db.news.find(x => x.id === id)
  if (!n) return <PageHero eyebrow="404" title={t('Article not')} accent={t('found.')}><Link to="/news" className="btn btn-volt">{t('Back to news')}</Link></PageHero>
  const more = db.news.filter(x => x.id !== n.id).slice(0, 3)
  return (
    <>
      <section className="relative overflow-hidden pt-40 pb-16" style={{ background: `linear-gradient(160deg, hsl(${n.hue},60%,16%), #05070d 70%)` }}>
        <div className="container-x max-w-4xl">
          <Link to="/news" className="text-sm text-white/55 hover:text-volt">{dir === 'rtl' ? '→' : '←'} {t('All news')}</Link>
          <div className="mt-6 flex items-center gap-3"><span className="rounded bg-volt px-2 py-0.5 display text-black">{t(n.category)}</span><span className="text-sm text-white/55">{fmtDate(n.date, { day: 'numeric', month: 'long', year: 'numeric' })}</span></div>
          <h1 className="display text-5xl md:text-7xl mt-4">{t(n.title)}</h1>
        </div>
      </section>
      <article className="container-x max-w-3xl py-14">
        <p className="text-2xl text-white/85 leading-snug font-medium">{t(n.excerpt)}</p>
        <div className="mt-6 space-y-5 text-lg text-white/70 leading-relaxed">{n.body.split('\n').map((p, i) => <p key={i}>{t(p)}</p>)}</div>
        {n.category === 'Event' && <Link to="/register" className="btn btn-volt mt-8">{t('Register interest')}</Link>}
      </article>
      <section className="container-x pb-24"><h3 className="display text-4xl mb-6">{t('More')} <span className="text-volt">{t('stories')}</span></h3><div className="grid gap-6 md:grid-cols-3">{more.map(m => <Link key={m.id} to={`/news/${m.id}`} className="rounded-xl border border-white/10 bg-char p-5 hover:border-volt/60 transition-colors"><div className="text-xs text-white/45">{fmtDate(m.date)}</div><div className="display text-2xl mt-1">{t(m.title)}</div></Link>)}</div></section>
    </>
  )
}
