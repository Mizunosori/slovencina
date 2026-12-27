<script setup>
import { computed, ref } from 'vue'
import { units, chapters, unitById } from '../content/index.js'
import { state, streak, dueCount } from '../store.js'

const emit = defineEmits(['start', 'review'])

const days = computed(() => streak())
const due = computed(() => dueCount())
const doneCount = computed(() => units.filter(u => state.done[u.id]).length)
const next = computed(() => units.find(u => !state.done[u.id]) ?? null)
const nextNo = computed(() => (next.value ? units.indexOf(next.value) + 1 : 0))
const nextChapter = computed(() => (next.value ? chapters.find(c => c.units.includes(next.value.id)) : null))
const overall = computed(() => Math.round((doneCount.value / units.length) * 100))

const groups = computed(() => {
  let n = 0
  return chapters.map(c => {
    const list = c.units.map(id => ({ unit: unitById[id], no: ++n }))
    const done = list.filter(x => state.done[x.unit.id]).length
    return { ...c, list, done }
  })
})

// The chapter holding the next lesson starts open; the learner can open or close any chapter.
const toggled = ref({})
const isOpen = c => (c.id in toggled.value ? toggled.value[c.id] : nextChapter.value?.id === c.id || (!next.value && c === groups.value[0]))
const toggle = c => { toggled.value = { ...toggled.value, [c.id]: !isOpen(c) } }
</script>

<template>
  <header class="page-head">
    <div>
      <h1>SlowLingo</h1>
      <p class="muted">Speak Slovak from day one</p>
    </div>
    <div class="chip" :class="{ on: days > 0 }" :title="days + ' day streak'">
      <van-icon name="fire-o" /> {{ days }} {{ days === 1 ? 'day' : 'days' }}
    </div>
  </header>

  <section v-if="next" class="card hero">
    <p class="eyebrow">
      {{ doneCount === 0 ? 'Start here' : 'Up next' }}
      <span class="muted"> · {{ nextChapter?.title }} · lesson {{ nextNo }} of {{ units.length }}</span>
    </p>
    <h2>{{ next.title }}</h2>
    <p>{{ next.goal }}</p>
    <p class="muted">{{ next.phrases.length }} items · about 10 to 15 minutes</p>
    <van-button type="primary" block round size="large" @click="emit('start', next)">
      {{ doneCount === 0 ? 'Start your first lesson' : 'Continue' }}
    </van-button>
    <div class="course-progress" role="progressbar" :aria-valuenow="overall" aria-valuemin="0" aria-valuemax="100" aria-label="Course progress">
      <div class="progress"><div class="progress-fill" :style="{ width: overall + '%' }"></div></div>
      <span class="muted">{{ doneCount }} of {{ units.length }} lessons done</span>
    </div>
  </section>
  <section v-else class="card hero">
    <p class="eyebrow">All lessons complete</p>
    <h2>Nice work</h2>
    <p>Keep your words fresh with a daily review.</p>
  </section>

  <button v-if="due" class="card review-card" @click="emit('review')">
    <span>
      <strong>{{ due }} {{ due === 1 ? 'word' : 'words' }} to review</strong>
      <span class="muted"> · about {{ Math.max(1, Math.round(due / 4)) }} min</span>
    </span>
    <van-icon name="arrow" />
  </button>

  <h3 class="section-title">Course</h3>
  <section v-for="c in groups" :key="c.id" class="chapter">
    <button class="chapter-head" :aria-expanded="isOpen(c)" :aria-controls="'ch-' + c.id" @click="toggle(c)">
      <span class="chapter-text">
        <strong>{{ c.title }}</strong>
        <span class="muted">{{ c.subtitle }}</span>
      </span>
      <span class="chapter-count" :class="{ complete: c.done === c.list.length }">
        <van-icon v-if="c.done === c.list.length" name="success" /> {{ c.done }}/{{ c.list.length }}
      </span>
      <van-icon name="arrow-down" class="chevron" :class="{ open: isOpen(c) }" />
    </button>
    <div v-show="isOpen(c)" :id="'ch-' + c.id" class="chapter-body">
      <button v-for="x in c.list" :key="x.unit.id" class="card unit" :class="{ current: next && next.id === x.unit.id }" @click="emit('start', x.unit)">
        <span class="unit-no" :class="{ done: state.done[x.unit.id] }">
          <van-icon v-if="state.done[x.unit.id]" name="success" />
          <template v-else>{{ x.unit.id === 'sounds' ? 'Aa' : x.no }}</template>
        </span>
        <span class="unit-text">
          <strong>{{ x.unit.title }}</strong>
          <span class="muted">{{ x.unit.subtitle }} · {{ x.unit.phrases.length }} {{ x.unit.id === 'numbers' ? 'numbers' : 'items' }}</span>
        </span>
        <van-icon name="arrow" class="muted" />
      </button>
    </div>
  </section>
</template>
