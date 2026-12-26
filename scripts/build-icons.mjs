// Draws the app icon (speech bubble on blue) as PNG files, no dependencies.
import { deflateSync, crc32 } from 'node:zlib'
import { mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const out = fileURLToPath(new URL('../public/icons/', import.meta.url))
mkdirSync(out, { recursive: true })

const BLUE = [11, 78, 162], WHITE = [255, 255, 255], RED = [230, 57, 70]

function sdRoundRect(x, y, cx, cy, hw, hh, r) {
  const qx = Math.abs(x - cx) - hw + r, qy = Math.abs(y - cy) - hh + r
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r
}
function sdTriangle(px, py, a, b, c) {
  const v = [a, b, c]
  let d = Infinity
  for (let i = 0; i < 3; i++) {
    const p = v[i], q = v[(i + 1) % 3]
    const ex = q[0] - p[0], ey = q[1] - p[1]
    const wx = px - p[0], wy = py - p[1]
    const t = Math.max(0, Math.min(1, (wx * ex + wy * ey) / (ex * ex + ey * ey)))
    d = Math.min(d, Math.hypot(wx - ex * t, wy - ey * t))
  }
  const side = (p, q) => Math.sign((q[0] - p[0]) * (py - p[1]) - (q[1] - p[1]) * (px - p[0]))
  const inside = Math.abs(side(a, b) + side(b, c) + side(c, a)) === 3
  return inside ? -d : d
}
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t)
const cover = d => Math.max(0, Math.min(1, 0.5 - d))

function render(size) {
  const u = size / 100
  const px = Buffer.alloc(size * size * 3)
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const X = x / u, Y = y / u
      let c = BLUE
      const bubble = Math.min(
        sdRoundRect(X, Y, 50, 46, 26, 19, 11),
        sdTriangle(X, Y, [36, 60], [50, 60], [34, 74]),
      )
      c = mix(c, WHITE, cover(bubble * u))
      const dots = [[38, RED], [50, BLUE], [62, BLUE]]
      for (const [dx, col] of dots) {
        const d = Math.hypot(X - dx, Y - 46) - 4.2
        c = mix(c, col, cover(d * u))
      }
      const i = (y * size + x) * 3
      px[i] = c[0]; px[i + 1] = c[1]; px[i + 2] = c[2]
    }
  }
  return px
}

function png(size) {
  const px = render(size)
  const raw = Buffer.alloc((size * 3 + 1) * size)
  for (let y = 0; y < size; y++) {
    raw[y * (size * 3 + 1)] = 0
    px.copy(raw, y * (size * 3 + 1) + 1, y * size * 3, (y + 1) * size * 3)
  }
  const chunk = (type, data) => {
    const len = Buffer.alloc(4); len.writeUInt32BE(data.length)
    const body = Buffer.concat([Buffer.from(type), data])
    const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(body) >>> 0)
    return Buffer.concat([len, body, crc])
  }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4)
  ihdr[8] = 8; ihdr[9] = 2
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0)),
  ])
}

for (const [name, size] of [['icon-192.png', 192], ['icon-512.png', 512], ['apple-touch-icon.png', 180]]) {
  writeFileSync(out + name, png(size))
}
console.log('Icons written')
