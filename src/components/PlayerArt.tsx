import { useId } from 'react'
import { useT } from '../i18n'

export const SKINS = ['#f1c9a5', '#d9a577', '#b9794b', '#8a5532', '#5e3b23']
export const HAIRS = ['#14110f', '#3b2416', '#c9a14a', '#1c1c24']

/** Illustrated player bust in academy kit — used wherever a player/coach has no uploaded photo. */
export function PlayerBust({ skin = 0, hair = 0, number, coach = false, tennis = false, className = '' }: { skin?: number; hair?: number; number?: number; coach?: boolean; tennis?: boolean; className?: string }) {
  const t = useT()
  const id = useId().replace(/:/g, '')
  const s = SKINS[skin % 5], h = HAIRS[hair % 4]
  const shade = 'rgba(0,0,0,.18)'
  return (
    <svg viewBox="0 0 300 360" className={className} role="img" aria-label={t('Player portrait')}>
      <defs>
        <linearGradient id={`k${id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={tennis ? '#f4f7fb' : coach ? '#1a2238' : '#12306b'} /><stop offset="1" stopColor={tennis ? '#c5d0e0' : coach ? '#0a0f1c' : '#07132e'} /></linearGradient>
      </defs>
      {/* shoulders / kit */}
      <path d="M20 360 C25 280 70 250 120 240 L180 240 C230 250 275 280 280 360 Z" fill={`url(#k${id})`} />
      <path d="M120 240 L150 285 L180 240" fill="none" stroke="#f8cb1a" strokeWidth="9" strokeLinejoin="round" />
      <path d="M20 360 C22 330 30 300 45 280 L70 300 C60 320 55 340 55 360Z" fill="#f8cb1a" opacity=".9" />
      <path d="M280 360 C278 330 270 300 255 280 L230 300 C240 320 245 340 245 360Z" fill="#f8cb1a" opacity=".9" />
      {number !== undefined && !coach && !tennis && <text x="150" y="335" textAnchor="middle" fontFamily="Barlow Condensed" fontWeight="800" fontSize="64" fill="#fff" opacity=".92">{number}</text>}
      {tennis && !coach && <g><path d="M118 262 L182 262" stroke="#f8cb1a" strokeWidth="6" strokeLinecap="round" /><text x="150" y="330" textAnchor="middle" fontFamily="Barlow Condensed" fontWeight="800" fontSize="26" letterSpacing="4" fill="#0a1630">NEXTGEN</text></g>}
      {coach && <text x="150" y="330" textAnchor="middle" fontFamily="Barlow Condensed" fontWeight="800" fontSize="28" letterSpacing="4" fill="#f8cb1a">NEXTGEN</text>}
      {/* neck */}
      <path d="M125 190 L125 245 Q150 268 175 245 L175 190Z" fill={s} /><path d="M125 220 Q150 245 175 220 L175 190 L125 190Z" fill={shade} />
      {/* head */}
      <ellipse cx="150" cy="130" rx="58" ry="68" fill={s} />
      <ellipse cx="92" cy="140" rx="9" ry="16" fill={s} /><ellipse cx="208" cy="140" rx="9" ry="16" fill={s} />
      {/* hair */}
      {hair % 4 === 0 && <path d="M90 118 C85 55 130 45 155 48 C195 46 218 75 210 118 C195 92 175 84 150 84 C120 84 100 95 90 118Z" fill={h} />}
      {hair % 4 === 1 && <path d="M88 125 C80 50 125 38 152 42 C192 40 222 66 212 125 C205 85 180 72 150 72 C120 72 95 85 88 125Z" fill={h} />}
      {hair % 4 === 2 && <g fill={h}><path d="M88 120 C80 52 120 40 150 44 C190 42 220 64 212 120 C200 88 180 78 150 78 C122 78 100 90 88 120Z" /><circle cx="108" cy="58" r="14" /><circle cx="135" cy="46" r="14" /><circle cx="168" cy="46" r="14" /><circle cx="194" cy="58" r="14" /></g>}
      {hair % 4 === 3 && <path d="M92 112 C96 62 128 52 152 52 C186 52 210 72 208 112 C196 96 176 90 150 90 C124 90 106 98 92 112Z" fill={h} />}
      {tennis && !coach && <path d="M94 100 Q150 80 206 100 L206 114 Q150 96 94 114Z" fill="#f8cb1a" />}
      {/* face */}
      <g fill="#1a1210"><ellipse cx="127" cy="138" rx="5.5" ry="6.5" /><ellipse cx="173" cy="138" rx="5.5" ry="6.5" /></g>
      <path d="M120 122 Q127 117 136 121 M164 121 Q173 117 180 122" stroke={h} strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M150 140 L146 162 Q150 165 154 162" stroke={shade} strokeWidth="3" fill="none" />
      <path d="M130 178 Q150 192 170 178" stroke="#7a3d2e" strokeWidth="4.5" fill="none" strokeLinecap="round" />
    </svg>
  )
}

/** Hero: full-body stylised player dribbling, rim-lit by stadium lights. */
export function HeroPlayer({ className = '' }: { className?: string }) {
  const t = useT()
  const skin = SKINS[1]
  const L = ({ d, w, c }: { d: string; w: string | number; c: string }) => <path d={d} stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" />
  return (
    <svg viewBox="0 0 460 640" className={className} role="img" aria-label={t('Young academy player dribbling a football')}>
      <defs>
        <linearGradient id="hj" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#173a85" /><stop offset="1" stopColor="#081633" /></linearGradient>
        <linearGradient id="hrim" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f8cb1a" stopOpacity=".0" /><stop offset=".5" stopColor="#f8cb1a" stopOpacity=".0" /><stop offset="1" stopColor="#f8cb1a" stopOpacity=".55" /></linearGradient>
        <linearGradient id="hshade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".55" /></linearGradient>
        <radialGradient id="hshadow"><stop offset="0" stopColor="#000" stopOpacity=".7" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
        <filter id="hglow"><feDropShadow dx="6" dy="0" stdDeviation="7" floodColor="#f8cb1a" floodOpacity=".28" /></filter>
      </defs>
      <ellipse cx="230" cy="612" rx="190" ry="20" fill="url(#hshadow)" />
      <g filter="url(#hglow)">
        {/* back arm */}
        <L d="M190 185 L130 245" w="30" c="#0c2152" /><L d="M130 245 L92 218" w="24" c={skin} />
        {/* back leg (planted) */}
        <L d="M205 325 L196 425" w="46" c={skin} /><L d="M205 325 L200 365" w="52" c="#0a1a40" />
        <L d="M196 425 L180 540" w="36" c="#10244d" /><L d="M194 436 L192 450" w="38" c="#f8cb1a" /><path d="M170 540 L222 546 Q232 566 214 576 L160 572 Q152 556 170 540Z" fill="#f4f7fb" /><path d="M165 566 L222 572" stroke="#f8cb1a" strokeWidth="5" />
        {/* torso */}
        <path d="M168 168 Q220 150 262 172 L276 330 Q232 346 190 330 Z" fill="url(#hj)" />
        <path d="M168 168 Q220 150 262 172 L276 330 Q232 346 190 330 Z" fill="url(#hrim)" />
        <path d="M200 164 Q222 190 248 166" fill="none" stroke="#f8cb1a" strokeWidth="8" strokeLinecap="round" />
        <text x="228" y="276" textAnchor="middle" fontFamily="Barlow Condensed" fontWeight="800" fontSize="86" fill="#fff" opacity=".95">10</text>
        <path d="M172 200 L270 190 M186 232 L272 222" stroke="#f8cb1a" strokeWidth="2" opacity=".35" />
        {/* shorts */}
        <path d="M188 322 Q232 340 280 326 L296 380 L246 396 L222 372 L196 392 L176 380Z" fill="#071634" />
        <path d="M188 330 Q232 346 284 332" stroke="#f8cb1a" strokeWidth="5" fill="none" />
        {/* front leg (kicking) */}
        <L d="M262 345 L318 410" w="46" c={skin} /><L d="M262 345 L290 378" w="52" c="#0a1a40" />
        <L d="M318 410 L356 498" w="34" c="#10244d" /><L d="M322 420 L328 432" w="36" c="#f8cb1a" /><path d="M342 492 L390 470 Q412 478 404 500 L360 524 Q338 520 342 492Z" fill="#f4f7fb" />
        {/* front arm */}
        <L d="M262 188 L318 232" w="30" c="#0c2152" /><L d="M318 232 L360 214" w="24" c={skin} />
        {/* neck + head */}
        <L d="M226 150 L232 178" w="34" c="#b88457" />
        <ellipse cx="240" cy="108" rx="42" ry="50" fill={skin} transform="rotate(8 240 108)" />
        <path d="M198 100 C196 52 240 44 266 54 C290 64 290 92 282 104 C268 80 238 74 214 86Z" fill="#14110f" />
        <path d="M205 120 Q214 116 222 120 M250 118 Q262 112 272 118" stroke="#14110f" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M292 100 Q300 120 290 138" stroke="#f8cb1a" strokeWidth="3" fill="none" opacity=".7" />
      </g>
    </svg>
  )
}
