export const cn = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(' ')
let dateLocale = 'en-GB'
/** Set by LangProvider so every date/time on the site follows the active language. */
export const setDateLocale = (l: string) => { dateLocale = l }
export const fmtDate = (iso: string, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' }) =>
  new Date(iso).toLocaleDateString(dateLocale, opts)
export const fmtTime = (iso: string) => new Date(iso).toLocaleTimeString(dateLocale, { hour: '2-digit', minute: '2-digit' })
export const overall = (s: { pace: number; shooting: number; passing: number; dribbling: number; defending: number; physical: number }) =>
  Math.round((s.pace + s.shooting + s.passing + s.dribbling + s.defending + s.physical) / 6)

/** Downscale an image file to a small JPEG data URL so it fits in localStorage. */
export function fileToDataUrl(file: File, max = 480): Promise<string> {
  return new Promise((resolve, reject) => {
    const fr = new FileReader()
    fr.onerror = () => reject(new Error('Could not read file'))
    fr.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('Not a valid image'))
      img.onload = () => {
        const k = Math.min(1, max / Math.max(img.width, img.height))
        const c = document.createElement('canvas')
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k)
        c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height)
        resolve(c.toDataURL('image/jpeg', 0.82))
      }
      img.src = fr.result as string
    }
    fr.readAsDataURL(file)
  })
}
