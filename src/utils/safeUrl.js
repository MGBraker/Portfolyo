/**
 * Validates external URLs strictly against https:// protocol
 * to prevent javascript:, data:, or vbscript: URI injection.
 */
export function getSafeExternalUrl(rawUrl) {
  if (typeof rawUrl !== 'string') return ''
  const trimmed = rawUrl.trim()
  if (!trimmed) return ''
  try {
    const parsed = new URL(trimmed)
    return parsed.protocol === 'https:' ? parsed.toString() : ''
  } catch {
    return ''
  }
}

/**
 * Strips CR/LF and control characters from single-line fields (e.g. email subject/name).
 */
export function sanitizeSingleLine(value, maxLen = 150) {
  if (typeof value !== 'string') return ''
  return value.replace(/[\r\n\t\x00-\x1F\x7F]+/g, ' ').trim().slice(0, maxLen)
}
