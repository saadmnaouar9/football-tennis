import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PageHero, Reveal, Empty, Counter, accentLast } from '../components/ui'
import { MatchCard } from '../components/Cards'
import { useAcademy } from '../store/AcademyContext'
import { SPORTS } from '../lib/sport'
import { fmtDate } from '../lib/utils'
import { useT } from '../i18n'

function Countdown({ to }: { to: string }) {
  const t = useT()
  const [now, setNow] = useState(Date.now())
  useEffect(() => { const i = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(i) }, [])
  const d = Math.max(0, +new Date(to) - now)
  const parts: [string, number][] = [[t('Days'), Math.floor(d / 864e5)], [t('Hrs'), Math.floor(d / 36e5) % 24], [t('Min'), Math.floor(d / 6e4) % 60], [t('Sec'), Math.floor(d / 1e3) % 60]]
  return <div className="flex gap-3">{parts.map(([l, v]) => <div key={l} className="min-w-[64px] rounded-lg bg-black/40 py-2 text-center"><div className="display text-4xl tabular-nums text-volt">{String(v).padStart(2, '0')}</div><div className="text-[.6rem] tracking-widest text-white/50 uppercase">{l}</div></div>)}</div>
}

export default function Matches() {
  const t = useT()
  const { view, sport } = useAcademy()
  const [sp, setSp] = useSearchParams()
  const team = sp.get('team') || 'all'
  const [tab, setTab] = useState<'results' | 'fixtures'>('results')
  const filtered = useMemo(() => view.matches.filter(m => team === 'all' || m.teamId === team), [view.matches, team])
  const results = filtered.filter(m => m.status === 'finished').sort((a, b) => +new Date(b.date) - +new Date(a.date))
  const fixtures = filtered.filter(m => m.status === 'upcoming').sort((a, b) => +new Date(a.date) - +new Date(b.date))
  const w = results.filter(m => m.scoreFor > m.scoreAgainst).length, d = results.filter(m => m.scoreFor === m.scoreAgainst).length
  const gf = results.reduce((s, m) => s + m.scoreFor, 0), ga = results.reduce((s, m) => s + m.scoreAgainst, 0)
  const next = fixtures[0]
  const nextTeam = view.teams.find(x => x.id === next?.teamId)
  const table = view.teams.map(x => ({ t: x, pts: x.wins * 3 + x.draws, p: x.wins + x.draws + x.losses })).sort((a, b) => b.pts - a.pts)
  const list = tab === 'results' ? results : fixtures

  return (
    <>
      <PageHero eyebrow={t('Matches & results')} title={t('Matchday')} accent={t('central.')} sub={t('Live fixtures, final scores and the academy table, filtered by age group.')} />
      <div className="container-x pb-24">
        {next && (
          <Reveal>
            <div className="relative mb-12 overflow-hidden rounded-2xl border border-volt/30 bg-gradient-to-r from-navy2 to-ink p-6 md:p-10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_50%,rgba(248,203,26,.18),transparent_55%)]" />
              <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="eyebrow">{SPORTS[sport].emoji} {t('Next up')} · {nextTeam?.ageGroup} {nextTeam?.name}</div>
                  <div className="display text-4xl sm:text-6xl mt-2">NextGen <span className="text-volt">{t('vs')}</span> {next.opponent}</div>
                  <div className="mt-2 text-white/60">{fmtDate(next.date, { weekday: 'long', day: 'numeric', month: 'long' })} · {t(next.competition)} · {t(next.venue)}</div>
                </div>
                <Countdown to={next.date} />
              </div>
            </div>
          </Reveal>
        )}

        <div className="mb-10 grid grid-cols-2 gap-4 md:grid-cols-5">
          {[[t('Played'), results.length], [t('Won'), w], [t('Drawn'), d], [sport === 'tennis' ? t('Sets for') : t('Goals for'), gf], [sport === 'tennis' ? t('Sets against') : t('Goals against'), ga]].map(([l, v]) => <div key={l as string} className="glass rounded-xl p-4 text-center"><div className="display text-5xl text-volt"><Counter to={v as number} duration={1} /></div><div className="text-[.65rem] tracking-widest text-white/50 uppercase">{l}</div></div>)}
        </div>

        <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
          <div>
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <div className="flex rounded-lg bg-white/5 p-1">
                {(['results', 'fixtures'] as const).map(k => <button key={k} onClick={() => setTab(k)} className={`display text-xl px-5 py-1.5 rounded-md capitalize transition-colors ${tab === k ? 'bg-volt text-black' : 'text-white/70 hover:text-white'}`}>{k === 'results' ? t('Results') : t('Fixtures')}</button>)}
              </div>
              <select className="input max-w-[11rem]" value={team} onChange={e => { const v = e.target.value; v === 'all' ? setSp({}) : setSp({ team: v }) }} aria-label={t('Filter by team')}>
                <option value="all">{t('All squads')}</option>{view.teams.map(x => <option key={x.id} value={x.id}>{x.ageGroup}</option>)}
              </select>
            </div>
            <div className="space-y-4">{list.map(m => <MatchCard key={m.id} m={m} />)}</div>
            {!list.length && <Empty>{tab === 'results' ? t('No results to show.') : t('No fixtures to show.')}</Empty>}
          </div>
          <aside>
            <div className="glass sticky top-28 rounded-xl p-5">
              <h3 className="display text-3xl mb-4">{accentLast(t('Academy table'))}</h3>
              <table className="w-full text-sm">
                <thead className="text-[.65rem] tracking-widest text-white/45 uppercase"><tr><th className="text-start pb-2">#</th><th className="text-start">{t('Squad')}</th><th>{t('P')}</th><th>{t('Pts')}</th></tr></thead>
                <tbody>{table.map((r, i) => <tr key={r.t.id} className="border-t border-white/10"><td className="py-2.5 display text-lg text-white/60">{i + 1}</td><td className="display text-xl">{r.t.ageGroup} {r.t.name}</td><td className="text-center text-white/60">{r.p}</td><td className="text-center display text-xl text-volt">{r.pts}</td></tr>)}</tbody>
              </table>
            </div>
          </aside>
        </div>
      </div>
    </>
  )
}
