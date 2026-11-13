import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { DB, Registration, Player, Sport, Team, Coach, Match, Session } from '../types'
import { teamIdFor } from '../lib/sport'
import { buildSeed } from '../data/seed'

const KEY = 'nextgen-db-v3'
const SPORT_KEY = 'nextgen-sport'
const AUTH = 'nextgen-admin-auth'
export type Collection = Exclude<keyof DB, never>
type Item = { id: string }

interface View { teams: Team[]; players: Player[]; coaches: Coach[]; matches: Match[]; sessions: Session[] }
interface Ctx {
  db: DB
  sport: Sport
  setSport: (s: Sport) => void
  view: View
  add: <K extends Collection>(c: K, item: DB[K][number]) => void
  update: <K extends Collection>(c: K, id: string, patch: Partial<DB[K][number]>) => void
  remove: (c: Collection, id: string) => void
  submitRegistration: (r: Omit<Registration, 'id' | 'ref' | 'createdAt' | 'status'>) => Registration
  reviewRegistration: (id: string, status: 'approved' | 'rejected') => void
  reset: () => void
  authed: boolean
  login: (user: string, pass: string) => boolean
  logout: () => void
  uid: (p: string) => string
}

const C = createContext<Ctx | null>(null)
const load = (): DB => {
  try { const s = localStorage.getItem(KEY); if (s) return JSON.parse(s) } catch { /* ignore */ }
  return buildSeed()
}
export const uid = (p: string) => `${p}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`

export function AcademyProvider({ children }: { children: ReactNode }) {
  const [db, setDb] = useState<DB>(load)
  const [sport, setSportState] = useState<Sport>(() => { try { return localStorage.getItem(SPORT_KEY) === 'tennis' ? 'tennis' : 'football' } catch { return 'football' } })
  const setSport = useCallback((s: Sport) => { setSportState(s); try { localStorage.setItem(SPORT_KEY, s) } catch { /* ignore */ } }, [])
  const [authed, setAuthed] = useState(() => { try { return sessionStorage.getItem(AUTH) === '1' } catch { return false } })

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(db)) } catch { /* quota */ }
  }, [db])

  const add: Ctx['add'] = useCallback((c, item) => setDb(d => ({ ...d, [c]: [item, ...(d[c] as Item[])] })), [])
  const update: Ctx['update'] = useCallback((c, id, patch) => setDb(d => ({ ...d, [c]: (d[c] as Item[]).map(i => (i.id === id ? { ...i, ...patch } : i)) })), [])
  const remove = useCallback((c: Collection, id: string) => setDb(d => ({ ...d, [c]: (d[c] as Item[]).filter(i => i.id !== id) })), [])

  const submitRegistration: Ctx['submitRegistration'] = useCallback(r => {
    const reg: Registration = { ...r, id: uid('r'), ref: 'NG-' + Math.random().toString(36).slice(2, 8).toUpperCase(), createdAt: new Date().toISOString(), status: 'pending' }
    setDb(d => ({ ...d, registrations: [reg, ...d.registrations] }))
    return reg
  }, [])

  const reviewRegistration = useCallback((id: string, status: 'approved' | 'rejected') => {
    setDb(d => {
      const reg = d.registrations.find(r => r.id === id)
      if (!reg) return d
      let players = d.players
      if (status === 'approved' && reg.status !== 'approved') {
        const teamId = teamIdFor(reg.sport ?? 'football', reg.ageGroup)
        const used = new Set(d.players.filter(p => p.teamId === teamId).map(p => p.number))
        let number = 2; while (used.has(number)) number++
        const age = Math.max(7, Math.floor((Date.now() - new Date(reg.dob).getTime()) / 31557600000)) || 12
        const p: Player = {
          id: uid('p'), sport: reg.sport ?? 'football', name: reg.playerName, teamId, position: reg.position, number, nationality: reg.nationality || 'Unknown', age, height: 150,
          foot: reg.foot, bio: `New to the academy${reg.previousClub ? ` from ${reg.previousClub}` : ''}. Ready to build the future.`,
          stats: { pace: 55, shooting: 55, passing: 55, dribbling: 55, defending: 55, physical: 55 }, apps: 0, goals: 0, assists: 0,
          skin: Math.floor(Math.random() * 5), hair: Math.floor(Math.random() * 4), photo: reg.photo,
        }
        players = [p, ...d.players]
      }
      return { ...d, players, registrations: d.registrations.map(r => (r.id === id ? { ...r, status } : r)) }
    })
  }, [])

  const reset = useCallback(() => setDb(buildSeed()), [])
  const login = useCallback((u: string, p: string) => {
    const ok = u.trim().toLowerCase() === 'admin' && p === 'nextgen2026'
    if (ok) { setAuthed(true); try { sessionStorage.setItem(AUTH, '1') } catch { /* ignore */ } }
    return ok
  }, [])
  const logout = useCallback(() => { setAuthed(false); try { sessionStorage.removeItem(AUTH) } catch { /* ignore */ } }, [])

  const view = useMemo<View>(() => ({ teams: db.teams.filter(t => t.sport === sport), players: db.players.filter(p => p.sport === sport), coaches: db.coaches.filter(c => c.sport === sport || c.sport === 'both'), matches: db.matches.filter(m => m.sport === sport), sessions: db.sessions.filter(x => x.sport === sport) }), [db, sport])
  const value = useMemo(() => ({ db, sport, setSport, view, add, update, remove, submitRegistration, reviewRegistration, reset, authed, login, logout, uid }), [db, sport, setSport, view, add, update, remove, submitRegistration, reviewRegistration, reset, authed, login, logout])
  return <C.Provider value={value}>{children}</C.Provider>
}

export function useAcademy() {
  const c = useContext(C)
  if (!c) throw new Error('useAcademy outside provider')
  return c
}
