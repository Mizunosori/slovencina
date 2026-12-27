import { reactive, watch } from 'vue'

const KEY = 'hovor.v1'
const DAY = 86400000
const STEPS = [0, 1, 3, 7, 14, 30] // days until the next review, by box

export const dayStart = (t = Date.now()) => {
  const d = new Date(t)
  d.setHours(0, 0, 0, 0)
  return d.getTime()
}
const dayKey = (t = Date.now()) => {
  const d = new Date(t)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function fresh() {
  return { v: 1, cards: {}, done: {}, days: [] }
}

function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY))
    if (s && s.v === 1) return { ...fresh(), ...s }
  } catch { /* first run or storage blocked */ }
  return fresh()
}

export const state = reactive(load())

watch(state, () => {
  try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* storage blocked */ }
}, { deep: true })

export function markDay() {
  const k = dayKey()
  if (!state.days.includes(k)) state.days.push(k)
}

export function streak() {
  const set = new Set(state.days)
  let n = 0
  let t = Date.now()
  if (!set.has(dayKey(t))) t -= DAY // today not practised yet: count back from yesterday
  while (set.has(dayKey(t))) { n++; t -= DAY }
  return n
}

export function completeLesson(unitId, phraseIds, hardIds = []) {
  const today = dayStart()
  for (const id of phraseIds) {
    if (state.cards[id]) continue
    const hard = hardIds.includes(id)
    state.cards[id] = { box: 0, due: hard ? today : today + DAY }
  }
  for (const id of hardIds) if (state.cards[id]) state.cards[id].due = Math.min(state.cards[id].due, today)
  state.done[unitId] = Date.now()
  markDay()
}

export function dueIds(limit = 20) {
  const today = dayStart()
  return Object.entries(state.cards)
    .filter(([, c]) => c.due <= today)
    .sort((a, b) => a[1].due - b[1].due)
    .slice(0, limit)
    .map(([id]) => id)
}

export function dueCount() {
  const today = dayStart()
  return Object.values(state.cards).filter(c => c.due <= today).length
}

export function nextDue() {
  const times = Object.values(state.cards).map(c => c.due).filter(d => d > dayStart())
  return times.length ? Math.min(...times) : null
}

export function rate(id, good) {
  const c = state.cards[id]
  if (!c) return
  c.box = good ? Math.min(c.box + 1, STEPS.length - 1) : 0
  c.due = dayStart() + (good ? STEPS[c.box] : 0) * DAY
  markDay()
}

export function trickyIds() {
  return Object.entries(state.cards)
    .filter(([, c]) => c.box <= 1)
    .sort((a, b) => a[1].box - b[1].box)
    .map(([id]) => id)
}

export function status(id) {
  const c = state.cards[id]
  if (!c) return 'new'
  return c.box >= 4 ? 'known' : 'learning'
}

export function exportData() {
  return JSON.stringify({ app: 'hovor', ...state })
}

export function importData(text) {
  const s = JSON.parse(text)
  if (!s || s.v !== 1 || typeof s.cards !== 'object' || typeof s.done !== 'object') {
    throw new Error('This is not a SlowLingo backup.')
  }
  const { app, ...rest } = s
  void app
  Object.assign(state, fresh(), rest)
}

export function resetAll() {
  Object.assign(state, fresh())
}
