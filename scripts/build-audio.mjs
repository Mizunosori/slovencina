// Generates offline sound files with the macOS "Laura" Slovak voice.
// Run: npm run audio   (macOS only; existing files are skipped)
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { allSoundTexts } from '../src/content/index.js'
import { audioId, ttsText } from '../src/audioId.js'

const out = fileURLToPath(new URL('../public/audio/', import.meta.url))
mkdirSync(out, { recursive: true })
const tmp = join(tmpdir(), 'hovor-audio')
mkdirSync(tmp, { recursive: true })

const variants = [{ suffix: '', rate: 150 }, { suffix: '_s', rate: 105 }]
let made = 0
for (const sk of allSoundTexts()) {
  const text = ttsText(sk)
  for (const v of variants) {
    const dest = join(out, `${audioId(sk)}${v.suffix}.m4a`)
    if (existsSync(dest)) continue
    const aiff = join(tmp, 'x.aiff')
    execFileSync('say', ['-v', 'Laura', '-r', String(v.rate), '-o', aiff, text])
    execFileSync('afconvert', ['-f', 'm4af', '-d', 'aac', '-b', '48000', aiff, dest])
    made++
  }
}
rmSync(tmp, { recursive: true, force: true })
console.log(`Audio ready. New files: ${made}`)
