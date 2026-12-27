<script setup>
import { ref, computed } from 'vue'
import { play } from '../../audio.js'
import { shuffle } from '../../util.js'
import { drillSound } from '../../content/index.js'
import Marked from '../Marked.vue'

const props = defineProps({ unit: { type: Object, required: true } })
const emit = defineEmits(['next'])

const GENDERS = [
  { id: 'm', label: 'Masculine', word: 'ten' },
  { id: 'f', label: 'Feminine', word: 'tá' },
  { id: 'n', label: 'Neuter', word: 'to' },
]
const items = shuffle(props.unit.drills).slice(0, 12).map(d => (d.t === 'choose' ? { ...d, options: shuffle(d.options) } : d))
const i = ref(0)
const picked = ref(null)
const score = ref(0)
const finished = computed(() => i.value >= items.length)
const d = computed(() => items[i.value])
const right = computed(() => picked.value !== null && picked.value === d.value.answer)
const parts = computed(() => (d.value.t === 'choose' ? d.value.prompt.split('___') : []))

function pick(v) {
  if (picked.value !== null) return
  picked.value = v
  if (v === d.value.answer) score.value++
  play(drillSound(d.value))
}
function advance() { picked.value = null; i.value++ }
function cls(v) {
  if (picked.value === null) return ''
  if (v === d.value.answer) return 'right'
  if (v === picked.value) return 'wrong'
  return 'dim'
}
</script>

<template>
  <section v-if="!finished">
    <p class="eyebrow">Practice · {{ i + 1 }} of {{ items.length }}</p>

    <div v-if="d.t === 'sort'" class="card quiz-prompt">
      <p class="muted">What gender is this word?</p>
      <div class="phrase-sk">{{ d.word }}</div>
      <div class="phrase-en">{{ d.en }}</div>
    </div>
    <div v-else class="card quiz-prompt">
      <p class="muted">Pick the correct form</p>
      <div class="sentence">
        {{ parts[0] }}<span class="gap" :class="{ filled: picked !== null, bad: picked !== null && !right }">{{ picked !== null ? picked : '' }}</span>{{ parts[1] }}
      </div>
      <div class="phrase-en">{{ d.hint }}</div>
    </div>

    <div v-if="d.t === 'sort'" class="options">
      <button v-for="g in GENDERS" :key="g.id" class="option" :class="cls(g.id)" :disabled="picked !== null" @click="pick(g.id)">
        {{ g.label }} <small class="muted">{{ g.word }}</small>
      </button>
    </div>
    <div v-else class="options">
      <button v-for="o in d.options" :key="o" class="option" :class="cls(o)" :disabled="picked !== null" @click="pick(o)">{{ o }}</button>
    </div>

    <div v-if="picked !== null" class="feedback" :class="right ? 'ok' : 'bad'" aria-live="polite">
      <strong>{{ right ? 'Correct' : 'Not quite' }}</strong>
      <span><Marked :text="d.why" /></span>
    </div>
    <van-button v-if="picked !== null" type="primary" block round size="large" @click="advance">Continue</van-button>
  </section>

  <section v-else class="center">
    <p class="eyebrow">Practice complete</p>
    <h1>{{ score }} of {{ items.length }}</h1>
    <p class="lead">{{ score >= items.length - 1 ? 'Excellent. The endings are starting to feel natural.' : 'Good effort. Read the rules again and try another round later.' }}</p>
    <van-button type="primary" block round size="large" @click="emit('next')">Continue</van-button>
  </section>
</template>
