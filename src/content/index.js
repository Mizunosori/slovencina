import { units, chapters } from './units.js'

export { units, chapters }
export const allPhrases = units.flatMap(u => u.phrases.map(p => ({ ...p, unit: u.id })))
export const phraseById = Object.fromEntries(allPhrases.map(p => [p.id, p]))
export const unitById = Object.fromEntries(units.map(u => [u.id, u]))

// Every Slovak string that needs a sound file.
export function allSoundTexts() {
  const set = new Set()
  for (const u of units) {
    for (const p of u.phrases) set.add(p.sk)
    for (const s of u.dialog?.steps ?? []) {
      if (s.npc) set.add(s.npc)
      for (const c of s.choices ?? []) set.add(c.sk)
    }
  }
  return [...set]
}
