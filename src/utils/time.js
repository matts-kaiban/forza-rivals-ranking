// Formato mm:ss.mmm — único campo livre do formulário (tempo é contínuo).
const TIME_PATTERN = /^(\d{1,2}):([0-5]\d)\.(\d{1,3})$/

export function parseTimeToMs(input) {
  const match = TIME_PATTERN.exec(String(input).trim())
  if (!match) return null
  const [, minutes, seconds, msRaw] = match
  const ms = msRaw.padEnd(3, '0')
  return (Number(minutes) * 60 + Number(seconds)) * 1000 + Number(ms)
}

export function isValidTimeInput(input) {
  return parseTimeToMs(input) !== null
}

export function formatMsToTime(totalMs) {
  const minutes = Math.floor(totalMs / 60000)
  const seconds = Math.floor((totalMs % 60000) / 1000)
  const ms = totalMs % 1000
  return `${minutes}:${String(seconds).padStart(2, '0')}.${String(ms).padStart(3, '0')}`
}
