// Shared by the app and the audio build script: maps a Slovak text to its sound file name.
export function ttsText(sk) {
  return sk.replace(/[…*]/g, '').replace(/\s+/g, ' ').trim()
}

export function audioId(sk) {
  const t = ttsText(sk)
  let h = 0x811c9dc5
  for (let i = 0; i < t.length; i++) {
    h ^= t.charCodeAt(i)
    h = Math.imul(h, 0x01000193) >>> 0
  }
  return h.toString(16).padStart(8, '0')
}
