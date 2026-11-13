import { POSITIONS, TENNIS_STYLES, type Role, type Sport, type Stats } from '../types'

export interface SportInfo {
  id: Sport; label: string; emoji: string; roleLabel: string; handLabel: string; numberLabel: string
  roles: readonly Role[]; statLabels: Record<keyof Stats, string>; cols: [string, string, string]; venue: string; scoreUnit: string
}
export const SPORTS: Record<Sport, SportInfo> = {
  football: {
    id: 'football', label: 'Football', emoji: '⚽', roleLabel: 'Position', handLabel: 'Foot', numberLabel: 'Jersey', roles: POSITIONS,
    statLabels: { pace: 'Pace', shooting: 'Shooting', passing: 'Passing', dribbling: 'Dribbling', defending: 'Defending', physical: 'Physical' },
    cols: ['APP', 'GLS', 'AST'], venue: 'Main Stadium', scoreUnit: 'goals',
  },
  tennis: {
    id: 'tennis', label: 'Tennis', emoji: '🎾', roleLabel: 'Playing style', handLabel: 'Plays', numberLabel: 'Seed', roles: TENNIS_STYLES,
    statLabels: { pace: 'Speed', shooting: 'Serve', passing: 'Forehand', dribbling: 'Backhand', defending: 'Return', physical: 'Stamina' },
    cols: ['MP', 'WIN', 'TTL'], venue: 'Centre Court', scoreUnit: 'sets',
  },
}
export const teamIdFor = (sport: Sport, ageGroup: string) => (sport === 'tennis' ? 'tn-' : '') + ageGroup.toLowerCase()
