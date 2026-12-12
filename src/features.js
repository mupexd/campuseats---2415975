export function formatCountdown(seconds) {
    
  const safeSeconds = Math.max(0, Math.floor(seconds))

  const pad = (n) => String(n).padStart(2, '0')

  const h = Math.floor(safeSeconds / 3600)
  const m = Math.floor((safeSeconds % 3600) / 60)
  const s = safeSeconds % 60

  return `${pad(h)}:${pad(m)}:${pad(s)}`
}
