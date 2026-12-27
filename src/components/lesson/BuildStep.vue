<script>
// Sentences the learner can build from tiles. Short phrases only count when they come with
// hand-picked wrong words (`distract`), because those make a two-word sentence a real test.
export function buildable(unit) {
  return unit.phrases.filter(p => {
    if (/[…\/]/.test(p.sk)) return false
    const n = p.sk.split(' ').length
    return p.distract?.length ? n >= 2 : n >= 3
  })
}
export function canBuild(unit) { return buildable(unit).length > 0 }
</script>

<script setup>
import { ref, computed, watch } from 'vue'
import { play } from '../../audio.js'
import { shuffle } from '../../util.js'

const props = defineProps({ unit: { type: Object, required: true } })
const emit = defineEmits(['next'])

const strip = w => w.replace(/[?!.,]/g, '').toLowerCase()

// Words that do not belong in the sentence. Hand-picked ones come first, otherwise
// two words from other phrases of the same lesson are used.
function distractorsFor(p) {
  if (p.distract?.length) return p.distract.slice(0, 3)
  const target = new Set(p.sk.split(' ').map(strip))
  const pool = new Set()
  for (const o of props.unit.phrases) {
    if (o.id === p.id) continue
    for (const w of o.sk.split(' ')) {
      const t = strip(w)
      if (t && !/[…\/]/.test(w) && !target.has(t)) pool.add(t)
    }
  }
  return shuffle([...pool]).slice(0, 2)
}

const items = shuffle(buildable(props.unit)).slice(0, 6)
const i = ref(0)
const p = computed(() => items[i.value])
const target = computed(() => p.value.sk.split(' '))
const tiles = ref([])
const picked = ref([])
const state = ref('idle') // idle | right | wrong | shown
const marks = ref([])
const attempts = ref(0)

function setup() {
  const real = target.value.map((t, id) => ({ t, id }))
  const extra = distractorsFor(p.value).map((t, k) => ({ t, id: 100 + k }))
  tiles.value = shuffle([...real, ...extra])
  picked.value = []
  state.value = 'idle'
  marks.value = []
  attempts.value = 0
}
setup()
watch(i, setup)

const free = computed(() => tiles.value.filter(t => !picked.value.includes(t.id)))
const answer = computed(() => picked.value.map(id => tiles.value.find(t => t.id === id)))
const locked = computed(() => state.value === 'right' || state.value === 'shown')

function add(t) {
  if (locked.value) return
  picked.value.push(t.id)
  state.value = 'idle'
  marks.value = []
}
function remove(t) {
  if (locked.value) return
  picked.value = picked.value.filter(id => id !== t.id)
  state.value = 'idle'
  marks.value = []
}
function reset() {
  if (locked.value) return
  picked.value = []
  state.value = 'idle'
  marks.value = []
}
function check() {
  const words = answer.value.map(a => a.t)
  const ok = words.length === target.value.length && words.every((w, k) => w === target.value[k])
  if (ok) {
    state.value = 'right'
    play(p.value.sk)
  } else {
    state.value = 'wrong'
    attempts.value++
    marks.value = words.map((w, k) => w === target.value[k])
  }
}
function showAnswer() {
  state.value = 'shown'
  play(p.value.sk)
}
function nextItem() {
  if (i.value === items.length - 1) emit('next')
  else i.value++
}
</script>

<template>
  <section>
    <p class="eyebrow">Build the sentence · {{ i + 1 }} of {{ items.length }}</p>
    <div class="card quiz-prompt">
      <p class="muted">Say this in Slovak. Some words do not belong.</p>
      <div class="phrase-en big">{{ p.en }}</div>
    </div>

    <div class="answer-line" :class="state" aria-live="polite">
      <button
        v-for="(a, k) in answer"
        :key="a.id"
        class="tile placed"
        :class="{ ok: marks[k] === true, bad: marks[k] === false }"
        @click="remove(a)"
      >{{ a.t }}</button>
      <span v-if="!answer.length" class="muted">Tap the words in order</span>
    </div>

    <div class="bank">
      <button v-for="t in free" :key="t.id" class="tile" :disabled="locked" @click="add(t)">{{ t.t }}</button>
    </div>

    <div v-if="state === 'right'" class="feedback ok"><strong>Correct</strong><span class="say">{{ p.say }}</span></div>
    <div v-if="state === 'shown'" class="feedback bad">
      <strong>The answer</strong><span>{{ p.sk }}</span><span class="say">{{ p.say }}</span>
    </div>
    <div v-if="state === 'wrong'" class="feedback bad">
      <strong>Not quite</strong>
      <span>Red words are in the wrong place or do not belong. Tap a word to take it back.</span>
    </div>

    <div v-if="state === 'right' || state === 'shown'">
      <van-button type="primary" block round size="large" @click="nextItem">
        {{ i === items.length - 1 ? 'Continue' : 'Next sentence' }}
      </van-button>
    </div>
    <div v-else class="nav-row">
      <van-button round plain :disabled="!picked.length" @click="reset">Clear</van-button>
      <van-button v-if="attempts >= 2" round plain @click="showAnswer">Show answer</van-button>
      <van-button type="primary" round :disabled="!picked.length" @click="check">Check</van-button>
    </div>
  </section>
</template>
