import { units as baseUnits, chapters } from './units.js'
import { grammarUnits } from './grammar.js'

// In content, *…* marks an ending to highlight (káv*u*). The plain text has no stars.
export const plain = s => s.replace(/\*/g, '')

const rawUnits = [...baseUnits, ...grammarUnits].map(u => ({
  ...u,
  phrases: u.phrases.map(p => ({ ...p, mark: p.sk.includes('*') ? p.sk : null, sk: plain(p.sk) })),
}))
const byId = Object.fromEntries(rawUnits.map(u => [u.id, u]))

// Lesson order follows the chapters; any lesson missing from a chapter goes last.
const listed = chapters.flatMap(c => c.units)
export const units = [...listed.map(id => byId[id]).filter(Boolean), ...rawUnits.filter(u => !listed.includes(u.id))]
export { chapters }

export const allPhrases = units.flatMap(u => u.phrases.map(p => ({ ...p, unit: u.id })))
export const phraseById = Object.fromEntries(allPhrases.map(p => [p.id, p]))
export const unitById = Object.fromEntries(units.map(u => [u.id, u]))

const ARTICLE = { m: 'ten', f: 'tá', n: 'to' }

// The Slovak sentence that is read aloud after a drill item is answered.
export function drillSound(d) {
  if (d.t === 'sort') return `${ARTICLE[d.answer]} ${d.word}`
  return d.prompt.replace('___', d.answer)
}

// Every Slovak string that needs a sound file.
export function allSoundTexts() {
  const set = new Set()
  for (const u of units) {
    for (const p of u.phrases) set.add(p.sk)
    for (const s of u.dialog?.steps ?? []) {
      if (s.npc) set.add(s.npc)
      for (const c of s.choices ?? []) set.add(c.sk)
    }
    for (const d of u.drills ?? []) set.add(drillSound(d))
    for (const card of u.explain ?? []) for (const e of card.examples ?? []) if (e.audio) set.add(e.audio)
  }
  return [...set]
}
