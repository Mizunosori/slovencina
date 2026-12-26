<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { play } from '../../audio.js'
import { shuffle } from '../../util.js'

const props = defineProps({ unit: { type: Object, required: true } })
const emit = defineEmits(['next', 'hard'])

const pool = props.unit.phrases
const questions = shuffle(pool).slice(0, 10).map((p, idx) => {
  const kind = idx % 2 === 0 ? 'listen' : 'read'
  const same = kind === 'listen' ? o => o.en === p.en : o => o.sk === p.sk
  const others = shuffle(pool.filter(o => o.id !== p.id && !same(o))).slice(0, 3)
  return { p, kind, options: shuffle([p, ...others]) }
})

const qi = ref(0)
const picked = ref(null)
const score = ref(0)
const wrong = []
const finished = computed(() => qi.value >= questions.length)
const q = computed(() => questions[qi.value])

function pick(o) {
  if (picked.value) return
  picked.value = o.id
  if (o.id === q.value.p.id) score.value++
  else wrong.push(q.value.p.id)
  play(q.value.p.sk)
}
function advance() {
  picked.value = null
  qi.value++
  if (finished.value) emit('hard', wrong)
}
watch(qi, () => { if (!finished.value && q.value.kind === 'listen') play(q.value.p.sk) })
onMounted(() => { if (q.value.kind === 'listen') play(q.value.p.sk) })

function cls(o) {
  if (!picked.value) return ''
  if (o.id === q.value.p.id) return 'right'
  if (o.id === picked.value) return 'wrong'
  return 'dim'
}
</script>

<template>
  <section v-if="!finished">
    <p class="eyebrow">Quiz · {{ qi + 1 }} of {{ questions.length }}</p>
    <div class="card quiz-prompt">
      <template v-if="q.kind === 'listen'">
        <p class="muted">What does this mean?</p>
        <van-button icon="volume-o" round type="primary" size="large" @click="play(q.p.sk)">Play again</van-button>
      </template>
      <template v-else>
        <p class="muted">How do you say…</p>
        <div class="phrase-en big">{{ q.p.en }}</div>
      </template>
    </div>
    <div class="options">
      <button v-for="o in q.options" :key="o.id" class="option" :class="cls(o)" :disabled="!!picked" @click="pick(o)">
        {{ q.kind === 'listen' ? o.en : o.sk }}
      </button>
    </div>
    <div v-if="picked" class="feedback" :class="picked === q.p.id ? 'ok' : 'bad'" aria-live="polite">
      <strong>{{ picked === q.p.id ? 'Correct' : 'Not quite' }}</strong>
      <span>{{ q.p.sk }} = {{ q.p.en }}</span>
      <span class="say">{{ q.p.say }}</span>
    </div>
    <van-button v-if="picked" type="primary" block round size="large" @click="advance">Continue</van-button>
  </section>
  <section v-else class="center">
    <p class="eyebrow">Quiz complete</p>
    <h1>{{ score }} of {{ questions.length }}</h1>
    <p class="lead">{{ score >= questions.length - 1 ? 'Excellent. Your ear is getting tuned.' : 'Good start. The tricky ones will come back in your reviews.' }}</p>
    <van-button type="primary" block round size="large" @click="emit('next')">Now say it out loud</van-button>
  </section>
</template>
