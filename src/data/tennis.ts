import type { Coach, Match, NewsItem, Player, Role, Session, Stats, Team } from '../types'

const mk = (a: number, b: number, c: number, d: number, e: number, f: number): Stats => ({ pace: a, shooting: b, passing: c, dribbling: d, defending: e, physical: f })
const day = 86400000
const iso = (offset: number, h = 10) => { const d = new Date(Date.now() + offset * day); d.setHours(h, 0, 0, 0); return d.toISOString() }
const days: Session['day'][] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export const tennisTeams: Team[] = [
  { sport: 'tennis', id: 'tn-u9', ageGroup: 'U9', name: 'Aces', tagline: 'Mini-court magic.', coachId: 'tc1', wins: 8, draws: 0, losses: 2, hue: 40 },
  { sport: 'tennis', id: 'tn-u11', ageGroup: 'U11', name: 'Rally', tagline: 'Every ball comes back.', coachId: 'tc1', wins: 9, draws: 0, losses: 3, hue: 43 },
  { sport: 'tennis', id: 'tn-u13', ageGroup: 'U13', name: 'Smash', tagline: 'Power with purpose.', coachId: 'tc2', wins: 11, draws: 0, losses: 2, hue: 46 },
  { sport: 'tennis', id: 'tn-u15', ageGroup: 'U15', name: 'Baseliners', tagline: 'Grind. Construct. Finish.', coachId: 'tc3', wins: 12, draws: 0, losses: 3, hue: 49 },
  { sport: 'tennis', id: 'tn-u17', ageGroup: 'U17', name: 'Volley', tagline: 'Own the net.', coachId: 'tc3', wins: 13, draws: 0, losses: 2, hue: 52 },
  { sport: 'tennis', id: 'tn-u19', ageGroup: 'U19', name: 'Grand Slam', tagline: 'Built for the majors.', coachId: 'tc4', wins: 14, draws: 0, losses: 1, hue: 55 },
]

export const tennisCoaches: Coach[] = [
  { sport: 'tennis', id: 'tc1', name: 'Camille Laurent', role: 'Head Coach U9 and U11', license: 'ITF Level 2', years: 10, specialty: 'Mini-tennis and coordination', bio: 'Former junior circuit player who makes the first rallies unforgettable.', skin: 0, hair: 2 },
  { sport: 'tennis', id: 'tc2', name: 'Mateo Alvarez', role: 'Head Coach U13', license: 'ITF Level 3', years: 13, specialty: 'Clay-court construction', bio: 'Spanish clay-court specialist who teaches patience, spin and point building.', skin: 2, hair: 0 },
  { sport: 'tennis', id: 'tc3', name: 'Aiko Tanaka', role: 'Head Coach U15 and U17', license: 'ITF Level 3', years: 15, specialty: 'Serve and return', bio: 'Ex-WTA qualifier focused on biomechanics, first-strike tennis and match tactics.', skin: 1, hair: 0 },
  { sport: 'tennis', id: 'tc4', name: 'Viktor Hallberg', role: 'Director of Tennis and U19', license: 'ITF Level 3', years: 20, specialty: 'Pro-tour pathway', bio: 'Former ATP top-200 player guiding our oldest squad towards college and pro tours.', skin: 0, hair: 1 },
]

type T = [string, string, Role, number, string, number, number, 'Left' | 'Right', Stats, number, number, number, string]
const traw: T[] = [
  ['Mia Okonkwo', 'tn-u9', 'All-Court', 1, 'Nigeria', 8, 130, 'Right', mk(78, 55, 66, 62, 64, 60), 14, 11, 3, 'Fearless mini-court competitor who loves coming to the net.'],
  ['Theo Lambert', 'tn-u9', 'Aggressor', 2, 'France', 9, 134, 'Left', mk(74, 68, 70, 58, 55, 58), 13, 9, 2, 'Left-hander with a huge forehand for his age.'],
  ['Ana Petrova', 'tn-u11', 'Baseliner', 1, 'Bulgaria', 11, 146, 'Right', mk(70, 62, 82, 78, 76, 80), 20, 16, 4, 'Metronomic from the baseline and relentless in long rallies.'],
  ['Kenji Ito', 'tn-u11', 'Counterpuncher', 2, 'Japan', 10, 142, 'Right', mk(82, 55, 72, 74, 84, 78), 19, 13, 2, 'Lightning footwork turns defence into attack in a heartbeat.'],
  ['Sofia Marin', 'tn-u13', 'All-Court', 1, 'Romania', 13, 160, 'Right', mk(76, 74, 80, 78, 78, 76), 24, 20, 5, 'Complete game with a slice backhand that skids low.'],
  ['Lucas Duarte', 'tn-u13', 'Serve & Volley', 2, 'Brazil', 12, 156, 'Left', mk(74, 84, 70, 66, 68, 70), 22, 15, 3, 'Big lefty serve and fearless net play.'],
  ['Zara Whitfield', 'tn-u15', 'Aggressor', 1, 'United Kingdom', 14, 168, 'Right', mk(80, 86, 84, 78, 74, 80), 26, 22, 6, 'First-strike forehand and a serve that regularly clocks over 150 km/h.'],
  ['Omar Haddad', 'tn-u15', 'Baseliner', 2, 'Egypt', 15, 176, 'Right', mk(72, 70, 82, 84, 80, 86), 25, 18, 4, 'Heavy topspin and exceptional stamina on clay.'],
  ['Elena Rossi', 'tn-u17', 'All-Court', 1, 'Italy', 16, 172, 'Right', mk(80, 82, 88, 86, 82, 84), 28, 24, 8, 'Regional champion with elite shot variety and calm under pressure.'],
  ['Jonas Weber', 'tn-u17', 'Aggressor', 2, 'Germany', 17, 187, 'Right', mk(78, 90, 82, 76, 72, 80), 27, 20, 5, 'Tall power hitter with a weapon of a serve.'],
  ['Maya Chen', 'tn-u19', 'Baseliner', 1, 'China', 18, 170, 'Right', mk(82, 80, 90, 90, 88, 88), 30, 26, 10, 'Two-handed backhand artist preparing for a college tennis scholarship.'],
  ['Alex Novak', 'tn-u19', 'Serve & Volley', 2, 'Czechia', 19, 190, 'Left', mk(80, 92, 82, 78, 76, 82), 29, 22, 7, 'Rare serve-and-volley specialist with delicate hands at the net.'],
]
export const tennisPlayers: Player[] = traw.map((r, i) => ({
  sport: 'tennis', id: `tp${i + 1}`, name: r[0], teamId: r[1], position: r[2], number: r[3], nationality: r[4], age: r[5], height: r[6],
  foot: r[7], stats: r[8], apps: r[9], goals: r[10], assists: r[11], bio: r[12], skin: (i + 1) % 5, hair: (i * 2) % 4,
}))

const opp = ['Baseline Tennis Club', 'Net Set Academy', 'Ace Point Club', 'Riverside Racquet Club', 'Clay Court Juniors', 'Grand Slam Prep']
const comp = ['Junior Tour', 'Regional Open', 'Friendly Tie', 'Cup Final']
const res: [number, number, string][] = [[2, 0, '6-3, 6-4'], [2, 1, '4-6, 7-5, 6-2'], [1, 2, '6-7, 6-4, 3-6'], [2, 0, '6-2, 6-1']]
export const tennisMatches: Match[] = []
tennisTeams.forEach((t, ti) => {
  for (let k = 0; k < 3; k++) {
    const r = res[(ti + k) % 4]
    tennisMatches.push({ sport: 'tennis', id: `tm${ti}f${k}`, teamId: t.id, opponent: opp[(ti + k) % 6], date: iso(-(3 + k * 6) - ti), venue: k % 2 ? 'Away' : 'Home', competition: comp[k % 3], status: 'finished', scoreFor: r[0], scoreAgainst: r[1], scorers: 'Sets: ' + r[2] })
  }
  for (let k = 0; k < 2; k++) tennisMatches.push({ sport: 'tennis', id: `tm${ti}u${k}`, teamId: t.id, opponent: opp[(ti + k + 2) % 6], date: iso(3 + k * 7 + ti, 10 + k * 3), venue: (k + ti) % 2 ? 'Away' : 'Home', competition: comp[(k + 1) % 4], status: 'upcoming', scoreFor: 0, scoreAgainst: 0, scorers: '' })
})

const focus = ['Serve mechanics', 'Forehand and backhand drills', 'Footwork and agility', 'Return of serve', 'Point construction', 'Match-play and tie-breaks', 'Net play and volleys', 'Mental toughness']
export const tennisSessions: Session[] = []
tennisTeams.forEach((t, ti) => {
  ;[0, 2, 4].forEach((d, k) => {
    const h = 16 + (ti > 2 ? 1 : 0)
    tennisSessions.push({ sport: 'tennis', id: `ts${ti}${k}`, teamId: t.id, day: days[(d + (ti % 2)) % 6], start: `${h}:00`, end: `${h + 1}:30`, focus: focus[(ti + k * 3) % 8], pitch: ['Hard Court 1', 'Clay Court 2', 'Indoor Hall', 'Hard Court 3'][(ti + k) % 4] })
  })
  tennisSessions.push({ sport: 'tennis', id: `ts${ti}x`, teamId: t.id, day: 'Sat', start: '09:30', end: '11:30', focus: 'Match day / Tie', pitch: 'Centre Court' })
})

export const tennisNews: NewsItem[] = [
  { id: 'n7', title: 'Elena Rossi wins the Regional Junior Open U17 title', category: 'Match Report', date: iso(-4), hue: 48, excerpt: 'A composed 6-4, 6-3 final victory gives our U17 number one her biggest title yet.', body: 'Elena Rossi controlled the final from the baseline, breaking serve three times and saving all four break points she faced. Coach Aiko Tanaka praised her tactical discipline and calm under pressure, and the result moves her up the regional junior rankings.' },
  { id: 'n8', title: 'Tennis programme launches: six squads and six new courts', category: 'News', date: iso(-12), hue: 50, excerpt: 'NEXTGEN now offers elite tennis development from U9 to U19 alongside football.', body: 'Our new tennis wing opens with two clay courts, four hard courts and an indoor hall, all coached by ITF-licensed staff. Players follow the same age-group pathway as our football squads, with video analysis and performance testing included.' },
  { id: 'n9', title: 'Open Tennis Trial Day for ages 8 to 18', category: 'Event', date: iso(14, 10), hue: 52, excerpt: 'Free assessment day on our new courts. All levels welcome, racquets provided.', body: 'Join our coaches for a relaxed day of drills, short matches and a free technical assessment. Racquets and balls are provided. Register through the Registration page and choose Tennis.' },
]
