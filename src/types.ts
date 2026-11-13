export type Sport = 'football' | 'tennis'
export type AgeGroup = 'U9' | 'U11' | 'U13' | 'U15' | 'U17' | 'U19'
export const AGE_GROUPS: AgeGroup[] = ['U9', 'U11', 'U13', 'U15', 'U17', 'U19']
export type Position = 'GK' | 'CB' | 'LB' | 'RB' | 'CDM' | 'CM' | 'CAM' | 'LW' | 'RW' | 'ST'
export const POSITIONS: Position[] = ['GK', 'CB', 'LB', 'RB', 'CDM', 'CM', 'CAM', 'LW', 'RW', 'ST']

export type TennisStyle = 'Baseliner' | 'All-Court' | 'Serve & Volley' | 'Counterpuncher' | 'Aggressor'
export const TENNIS_STYLES: TennisStyle[] = ['Baseliner', 'All-Court', 'Serve & Volley', 'Counterpuncher', 'Aggressor']
export type Role = Position | TennisStyle

export interface Stats { pace: number; shooting: number; passing: number; dribbling: number; defending: number; physical: number }
export interface Player {
  id: string; sport: Sport; name: string; teamId: string; position: Role; number: number; nationality: string
  age: number; height: number; foot: 'Left' | 'Right' | 'Both'; bio: string; stats: Stats
  apps: number; goals: number; assists: number; skin: number; hair: number; photo?: string
}
export interface Team { id: string; sport: Sport; ageGroup: AgeGroup; name: string; tagline: string; coachId: string; wins: number; draws: number; losses: number; hue: number }
export interface Coach { id: string; sport: Sport | 'both'; name: string; role: string; license: string; years: number; specialty: string; bio: string; skin: number; hair: number }
export interface Match {
  id: string; sport: Sport; teamId: string; opponent: string; date: string; venue: 'Home' | 'Away'; competition: string
  status: 'upcoming' | 'finished'; scoreFor: number; scoreAgainst: number; scorers: string
}
export interface Session { id: string; sport: Sport; teamId: string; day: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat'; start: string; end: string; focus: string; pitch: string }
export interface NewsItem { id: string; title: string; category: 'News' | 'Event' | 'Match Report'; date: string; excerpt: string; body: string; hue: number }
export interface Registration {
  id: string; ref: string; createdAt: string; status: 'pending' | 'approved' | 'rejected'
  sport: Sport; playerName: string; dob: string; ageGroup: AgeGroup; position: Role; foot: 'Left' | 'Right' | 'Both'
  nationality: string; previousClub: string; guardian: string; email: string; phone: string
  medical: string; notes: string; photo?: string
}
export interface DB { players: Player[]; teams: Team[]; coaches: Coach[]; matches: Match[]; sessions: Session[]; news: NewsItem[]; registrations: Registration[] }
