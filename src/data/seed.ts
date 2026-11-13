import { tennisCoaches, tennisMatches, tennisNews, tennisPlayers, tennisSessions, tennisTeams } from './tennis'
import type { AgeGroup, Coach, DB, Match, NewsItem, Player, Position, Session, Stats, Team } from '../types'

const mk = (a: number, b: number, c: number, d: number, e: number, f: number): Stats => ({ pace: a, shooting: b, passing: c, dribbling: d, defending: e, physical: f })

const fbTeams: Team[] = [
  { sport: 'football', id: 'u9', ageGroup: 'U9', name: 'Cubs', tagline: 'Joy first. Skill follows.', coachId: 'c1', wins: 9, draws: 2, losses: 1, hue: 205 },
  { sport: 'football', id: 'u11', ageGroup: 'U11', name: 'Sparks', tagline: 'Fearless on the ball.', coachId: 'c2', wins: 10, draws: 1, losses: 2, hue: 210 },
  { sport: 'football', id: 'u13', ageGroup: 'U13', name: 'Falcons', tagline: 'Think fast. Move faster.', coachId: 'c3', wins: 11, draws: 3, losses: 2, hue: 215 },
  { sport: 'football', id: 'u15', ageGroup: 'U15', name: 'Titans', tagline: 'Built for the big stage.', coachId: 'c4', wins: 12, draws: 2, losses: 3, hue: 220 },
  { sport: 'football', id: 'u17', ageGroup: 'U17', name: 'Phantoms', tagline: 'Silent, ruthless, relentless.', coachId: 'c5', wins: 14, draws: 3, losses: 2, hue: 225 },
  { sport: 'football', id: 'u19', ageGroup: 'U19', name: 'Legion', tagline: 'The final step to pro.', coachId: 'c6', wins: 15, draws: 2, losses: 1, hue: 230 },
]

const fbCoaches: Coach[] = [
  { sport: 'football', id: 'c1', name: 'Marco Bellini', role: 'Head Coach U9', license: 'UEFA B', years: 11, specialty: 'Technical foundations', bio: 'Former Serie B midfielder who believes every great career starts with a happy first touch.', skin: 1, hair: 0 },
  { sport: 'football', id: 'c2', name: 'Amara Diallo', role: 'Head Coach U11', license: 'UEFA B', years: 9, specialty: 'Small-sided games', bio: 'Builds creative, brave players through constant 1v1 and 3v3 play.', skin: 3, hair: 0 },
  { sport: 'football', id: 'c3', name: 'Lucas Ferreira', role: 'Head Coach U13', license: 'UEFA A', years: 14, specialty: 'Positional play', bio: 'Brazilian-born tactician teaching young minds to read the game before it happens.', skin: 2, hair: 1 },
  { sport: 'football', id: 'c4', name: 'Sofia Lindqvist', role: 'Head Coach U15', license: 'UEFA A', years: 12, specialty: 'Pressing & transitions', bio: 'Ex-international defender and data-driven pressing specialist.', skin: 0, hair: 3 },
  { sport: 'football', id: 'c5', name: 'Daniel Okafor', role: 'Head Coach U17', license: 'UEFA A', years: 16, specialty: 'Attacking patterns', bio: 'Has sent 21 graduates into professional academies across Europe.', skin: 4, hair: 0 },
  { sport: 'football', id: 'c6', name: 'Rafael Navarro', role: 'Director of Football & U19', license: 'UEFA Pro', years: 22, specialty: 'Elite pathway', bio: 'Leads the academy vision and the final bridge from youth to the first team.', skin: 1, hair: 1 },
  { sport: 'both', id: 'c7', name: 'Hana Takeda', role: 'Head of Performance', license: 'MSc Sport Science', years: 10, specialty: 'Strength, speed & recovery', bio: 'Designs age-appropriate athletic programmes backed by GPS and biometrics.', skin: 1, hair: 3 },
]

type P = [string, AgeGroup, Position, number, string, number, number, 'Left' | 'Right' | 'Both', Stats, number, number, number, string]
const raw: P[] = [
  ['Leo Marchetti', 'U9', 'CAM', 10, 'Italy', 8, 128, 'Left', mk(70, 66, 74, 82, 38, 45), 18, 14, 11, 'Tiny, tricky and always smiling. Leo plays like the ball is a friend.'],
  ['Noah Adeyemi', 'U9', 'ST', 9, 'Nigeria', 9, 133, 'Right', mk(80, 78, 58, 72, 30, 60), 17, 22, 5, 'A natural finisher with a fearless attitude in front of goal.'],
  ['Kai Nakamura', 'U9', 'GK', 1, 'Japan', 9, 135, 'Right', mk(48, 25, 52, 40, 70, 55), 16, 0, 1, 'Quick hands and a loud voice. Already commands his box.'],
  ['Mateo Silva', 'U11', 'RW', 7, 'Portugal', 10, 141, 'Right', mk(86, 72, 66, 84, 35, 52), 20, 19, 12, 'Lightning-quick winger who loves to take on defenders.'],
  ['Zayd Rahman', 'U11', 'CM', 8, 'England', 11, 146, 'Both', mk(68, 62, 80, 74, 58, 64), 21, 7, 15, 'Two-footed metronome who controls the tempo of every game.'],
  ['Oliver Brandt', 'U11', 'CB', 5, 'Germany', 11, 150, 'Right', mk(60, 35, 62, 52, 80, 78), 21, 2, 1, 'Calm, tall, and nearly impossible to beat in the air.'],
  ['Ethan Mbeki', 'U13', 'ST', 9, 'South Africa', 13, 160, 'Right', mk(82, 85, 62, 76, 40, 74), 24, 31, 8, 'Powerful striker with a clinical finishing range.'],
  ['Santi Ortega', 'U13', 'CAM', 10, 'Spain', 12, 154, 'Left', mk(74, 76, 86, 88, 42, 55), 23, 12, 24, 'The creative spark, with vision beyond his years.'],
  ['Ravi Kapoor', 'U13', 'LB', 3, 'India', 13, 158, 'Left', mk(80, 55, 74, 70, 72, 68), 22, 4, 13, 'Overlapping full-back with endless stamina.'],
  ['Jonas Eriksen', 'U15', 'CDM', 6, 'Denmark', 15, 170, 'Right', mk(66, 58, 82, 70, 84, 80), 26, 5, 14, 'A destroyer and distributor, the engine room of the Titans.'],
  ['Idris Bangura', 'U15', 'LW', 11, 'Sierra Leone', 14, 168, 'Right', mk(92, 80, 70, 88, 38, 66), 25, 22, 17, 'Explosive pace and vicious cutbacks. A nightmare to defend.'],
  ['Tomás Reyes', 'U15', 'GK', 1, 'Mexico', 15, 178, 'Left', mk(52, 30, 60, 48, 78, 74), 24, 0, 1, 'Sweeper-keeper with elite distribution.'],
  ['Arjun Mehta', 'U15', 'CM', 8, 'India', 14, 166, 'Both', mk(72, 70, 84, 80, 60, 64), 26, 10, 21, 'Box-to-box with a knack for late runs.'],
  ['Luca Fontaine', 'U17', 'ST', 9, 'France', 17, 182, 'Right', mk(86, 90, 70, 82, 44, 84), 28, 38, 11, 'Complete number nine. Academy top scorer three seasons running.'],
  ['Kwame Boateng', 'U17', 'CB', 4, 'Ghana', 17, 188, 'Right', mk(78, 40, 72, 62, 90, 90), 27, 6, 3, 'Commanding centre-back, captain, and leader of the back line.'],
  ['Rayan El-Amin', 'U17', 'RW', 7, 'Morocco', 16, 174, 'Left', mk(90, 82, 78, 91, 40, 70), 28, 24, 22, 'Cuts inside from the right with deadly precision.'],
  ['Mikael Johansson', 'U17', 'CM', 8, 'Sweden', 17, 180, 'Right', mk(74, 72, 88, 80, 70, 78), 28, 12, 27, 'Press-resistant playmaker linked with two Bundesliga academies.'],
  ['Dante Williams', 'U19', 'CAM', 10, 'USA', 18, 179, 'Left', mk(82, 86, 90, 92, 48, 72), 30, 21, 29, 'Academy talisman. Trains with the senior squad twice a week.'],
  ['Felix Moreau', 'U19', 'CB', 5, 'France', 19, 190, 'Right', mk(76, 42, 74, 66, 92, 91), 29, 5, 2, 'Modern ball-playing defender, cool under any press.'],
  ['Yusuf Karaca', 'U19', 'LB', 3, 'Türkiye', 18, 177, 'Left', mk(88, 62, 80, 78, 82, 80), 28, 6, 14, 'Relentless runner who attacks and defends in equal measure.'],
  ['Andre Costa', 'U19', 'ST', 11, 'Brazil', 19, 184, 'Both', mk(88, 92, 72, 86, 40, 86), 30, 34, 9, 'Two-footed finisher. First-team debut expected this season.'],
  ['Elias Novak', 'U19', 'GK', 1, 'Czechia', 19, 193, 'Right', mk(55, 30, 66, 50, 84, 82), 29, 0, 0, 'Imposing shot-stopper with 12 clean sheets this campaign.'],
]
const fbPlayers: Player[] = raw.map((r, i) => ({
  sport: 'football', id: `p${i + 1}`, name: r[0], teamId: r[1].toLowerCase(), position: r[2], number: r[3], nationality: r[4], age: r[5], height: r[6],
  foot: r[7], stats: r[8], apps: r[9], goals: r[10], assists: r[11], bio: r[12], skin: i % 5, hair: (i * 3) % 4,
}))

const day = 86400000
const iso = (offset: number, h = 10) => { const d = new Date(Date.now() + offset * day); d.setHours(h, 0, 0, 0); return d.toISOString() }
const opp = ['Riverside FC', 'Northgate Youth', 'Real Alameda', 'Harbor United', 'Redwood Academy', 'FC Valencia Juniors', 'Sunset Rovers', 'Ajax Youth Select']
const comp = ['Elite Youth League', 'Regional Cup', 'Friendly', 'International Cup']
const fbMatches: Match[] = []
fbTeams.forEach((t, ti) => {
  for (let k = 0; k < 3; k++) {
    const sf = (ti + k * 2 + 1) % 5, sa = (ti + k) % 3
    const w = sf > sa
    fbMatches.push({ sport: 'football', id: `m${ti}f${k}`, teamId: t.id, opponent: opp[(ti + k) % 8], date: iso(-(4 + k * 7) - ti), venue: k % 2 ? 'Away' : 'Home', competition: comp[k % 3], status: 'finished', scoreFor: sf, scoreAgainst: sa, scorers: w ? 'Scorers: ' + fbPlayers.filter(p => p.teamId === t.id).slice(0, 2).map(p => p.name.split(' ')[1]).join(', ') : '' })
  }
  for (let k = 0; k < 2; k++) fbMatches.push({ sport: 'football', id: `m${ti}u${k}`, teamId: t.id, opponent: opp[(ti + k + 3) % 8], date: iso(2 + k * 7 + ti, 11 + k * 3), venue: (k + ti) % 2 ? 'Away' : 'Home', competition: comp[(k + 1) % 4], status: 'upcoming', scoreFor: 0, scoreAgainst: 0, scorers: '' })
})

const focuses = ['Ball mastery & dribbling', 'Passing patterns', 'Finishing & shooting', 'Tactical shape', 'Small-sided games', 'Speed & agility', 'Pressing triggers', 'Match preparation']
const days: Session['day'][] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const fbSessions: Session[] = []
fbTeams.forEach((t, ti) => {
  ;[0, 2, 4].forEach((d, k) => {
    const h = 15 + (ti > 2 ? 2 : 0)
    fbSessions.push({ sport: 'football', id: `s${ti}${k}`, teamId: t.id, day: days[(d + (ti % 2)) % 6], start: `${h}:30`, end: `${h + 1}:45`, focus: focuses[(ti + k * 3) % 8], pitch: ['Pitch A', 'Pitch B', 'Arena 3G', 'Indoor Dome'][(ti + k) % 4] })
  })
  fbSessions.push({ sport: 'football', id: `s${ti}x`, teamId: t.id, day: 'Sat', start: '09:00', end: '10:30', focus: 'Match day / Friendly', pitch: 'Main Stadium' })
})

const baseNews: NewsItem[] = [
  { id: 'n1', title: 'Legion U19 clinch Elite League title with a 4-0 masterclass', category: 'Match Report', date: iso(-3), hue: 215, excerpt: 'Dante Williams scored twice as the Legion sealed a record 15th win of the season.', body: 'In front of a packed Main Stadium, the Legion U19 produced their finest performance of the campaign. Dante Williams opened the scoring with a curling free kick before Andre Costa added two more. Coach Rafael Navarro praised the fearless, intelligent football on display and credited the academy integrated performance programme.' },
  { id: 'n2', title: 'Summer Elite ID Camp: applications now open', category: 'Event', date: iso(21), hue: 45, excerpt: 'Five days. Pro-licensed coaches. One shot to join the academy pathway.', body: 'Our flagship ID camp returns for ages 8 to 18. Players will be coached across technical, tactical and athletic sessions, with performance data captured by our analysis team. Top performers are offered trial places in the following academy season. Register online through the Registration page.' },
  { id: 'n3', title: 'Three NextGen graduates sign professional youth contracts', category: 'News', date: iso(-9), hue: 220, excerpt: 'The academy pathway continues to deliver as three U17 players move to European clubs.', body: 'We are proud to confirm that three former U17 players have signed with professional academies in Spain, Germany and the Netherlands. Their journeys began right here at NEXTGEN, and their success is a testament to the dedication of our coaching and support staff.' },
  { id: 'n4', title: 'New 3G floodlit arena opens to all squads', category: 'News', date: iso(-15), hue: 210, excerpt: 'A 5,000 m2 all-weather pitch with pro-grade LED floodlights is now live.', body: 'Our new floodlit arena allows year-round, evening training in any weather. The pitch uses FIFA Quality Pro turf and is paired with an overhead tracking-camera system that provides every player with post-session video analysis.' },
  { id: 'n5', title: 'Parents Open Evening and Academy Showcase', category: 'Event', date: iso(9, 18), hue: 205, excerpt: 'Meet the coaches, tour the facilities and watch live showcase matches.', body: 'Join us for a relaxed evening of football. Tour our facilities, meet the coaching staff, learn about the education programme and watch all six age groups in short showcase matches under the lights.' },
  { id: 'n6', title: 'U13 Falcons reach International Cup semi-final', category: 'Match Report', date: iso(-6), hue: 225, excerpt: 'Ethan Mbeki stoppage-time winner sends the Falcons to the last four.', body: 'A dramatic 3-2 victory over Redwood Academy puts the Falcons into the International Cup semi-finals. Mbeki late strike capped a remarkable second-half comeback driven by Santi Ortega creativity in midfield.' },
]

export const teams: Team[] = [...fbTeams, ...tennisTeams]
export const coaches: Coach[] = [...fbCoaches, ...tennisCoaches]
export const players: Player[] = [...fbPlayers, ...tennisPlayers]
export const matches: Match[] = [...fbMatches, ...tennisMatches]
export const sessions: Session[] = [...fbSessions, ...tennisSessions]
export const news: NewsItem[] = [...baseNews, ...tennisNews]

export const buildSeed = (): DB => ({ players, teams, coaches, matches, sessions, news, registrations: [] })
