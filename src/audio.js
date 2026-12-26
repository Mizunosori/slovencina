import { audioId, ttsText } from './audioId.js'

// Sound files are decoded with Web Audio so they also play from the offline cache on iPhone.
let ctx = null
let current = null
const cache = new Map()

function getCtx() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext
    ctx = new AC()
  }
  return ctx
}

export function unlock() {
  try {
    // Lets sound play even when the iPhone silent switch is on.
    if (navigator.audioSession) navigator.audioSession.type = 'playback'
    const c = getCtx()
    if (c.state === 'suspended') c.resume()
  } catch { /* sound is optional */ }
}

function url(sk, slow) {
  return `${import.meta.env.BASE_URL}audio/${audioId(sk)}${slow ? '_s' : ''}.m4a`
}

function load(sk, slow) {
  const u = url(sk, slow)
  if (!cache.has(u)) {
    const p = fetch(u)
      .then(r => { if (!r.ok) throw new Error('missing ' + u); return r.arrayBuffer() })
      .then(buf => new Promise((res, rej) => getCtx().decodeAudioData(buf, res, rej)))
    p.catch(() => cache.delete(u))
    cache.set(u, p)
  }
  return cache.get(u)
}

export function stop() {
  try { current?.stop() } catch { /* already stopped */ }
  current = null
  window.speechSynthesis?.cancel()
}

// Plays a Slovak phrase. Resolves when finished. Falls back to the phone's voice.
export async function play(sk, { slow = false } = {}) {
  stop()
  try {
    unlock()
    const buffer = await load(sk, slow)
    const src = getCtx().createBufferSource()
    src.buffer = buffer
    src.connect(getCtx().destination)
    current = src
    await new Promise(res => { src.onended = res; src.start() })
    if (current === src) current = null
  } catch {
    speakFallback(sk, slow)
  }
}

function speakFallback(sk, slow) {
  const synth = window.speechSynthesis
  if (!synth) return
  const u = new SpeechSynthesisUtterance(ttsText(sk))
  u.lang = 'sk-SK'
  u.rate = slow ? 0.6 : 0.9
  synth.speak(u)
}

export function preload(list) {
  for (const sk of list) load(sk, false).catch(() => {})
}
