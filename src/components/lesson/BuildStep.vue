<script>
// Phrases with three or more words that the learner can build from tiles.
export function buildable(unit) {
  return unit.phrases.filter(p => !/[…\/]/.test(p.sk) && p.sk.split(' ').length >= 3)
}
export function canBuild(unit) { return buildable(unit).length > 0 }
</script>

<script setup>
import { ref, computed, watch } from 'vue'
import { play } from '../../audio.js'
import { shuffle } from '../../util.js'

const props = defineProps({ unit: { type: Object, required: true } })
const emit = defineEmits(['next'])

const items = shuffle(buildable(props.unit)).slice(0, 5)
const i = ref(0)
const p = computed(() => items[i.value])
const tiles = ref([])
const picked = ref([])
const state = ref('idle') // idle | right | wrong

function setup() {
  tiles.value = shuffle(p.value.sk.split(' ').map((t, id) => ({ t, id })))
  picked.value = []
  state.value = 'idle'
}
setup()
watch(i, setup)

const free = computed(() => tiles.value.filter(t => !picked.value.includes(t.id)))
const answer = computed(() => picked.value.map(id => tiles.value.find(t => t.id === id)))

function add(t) {
  if (state.value === 'right') return
  picked.value.push(t.id)
  if (picked.value.length === tiles.value.length) {
    const ok = answer.value.map(a => a.t).join(' ') === p.value.sk
    state.value = ok ? 'right' : 'wrong'
    if (ok) play(p.value.sk)
  }
}
function remove(t) {
  if (state.value === 'right') return
  picked.value = picked.value.filter(id => id !== t.id)
  state.value = 'idle'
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
      <p class="muted">Say this in Slovak</p>
      <div class="phrase-en big">{{ p.en }}</div>
    </div>
    <div class="answer-line" :class="state" aria-live="polite">
      <button v-for="a in answer" :key="a.id" class="tile placed" @click="remove(a)">{{ a.t }}</button>
      <span v-if="!answer.length" class="muted">Tap the words in order</span>
    </div>
    <div class="bank">
      <button v-for="t in free" :key="t.id" class="tile" @click="add(t)">{{ t.t }}</button>
    </div>
    <div v-if="state === 'right'" class="feedback ok"><strong>Correct</strong><span class="say">{{ p.say }}</span></div>
    <div v-if="state === 'wrong'" class="feedback bad">
      <strong>Not quite</strong><span>Tap a word to take it back and try a different order.</span>
    </div>
    <van-button v-if="state === 'right'" type="primary" block round size="large" @click="nextItem">
      {{ i === items.length - 1 ? 'Continue' : 'Next sentence' }}
    </van-button>
  </section>
</template>
