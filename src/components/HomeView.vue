<script setup>
import { computed } from 'vue'
import { units } from '../content/index.js'
import { state, streak, dueCount } from '../store.js'

const emit = defineEmits(['start', 'review'])
const next = computed(() => units.find(u => !state.done[u.id]) ?? null)
const days = computed(() => streak())
const due = computed(() => dueCount())
const doneCount = computed(() => units.filter(u => state.done[u.id]).length)
</script>

<template>
  <header class="page-head">
    <div>
      <h1>Hovor</h1>
      <p class="muted">Speak Slovak from day one</p>
    </div>
    <div class="chip" :class="{ on: days > 0 }" :title="days + ' day streak'">
      <van-icon name="fire-o" /> {{ days }} {{ days === 1 ? 'day' : 'days' }}
    </div>
  </header>

  <section v-if="next" class="card hero">
    <p class="eyebrow">{{ doneCount === 0 ? 'Start here' : 'Next lesson' }}</p>
    <h2>{{ next.title }}</h2>
    <p>{{ next.goal }}</p>
    <van-button type="primary" block round size="large" @click="emit('start', next)">
      {{ doneCount === 0 ? 'Start your first lesson' : 'Continue' }}
    </van-button>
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

  <h3 class="section-title">All lessons</h3>
  <button v-for="(u, i) in units" :key="u.id" class="card unit" @click="emit('start', u)">
    <span class="unit-no" :class="{ done: state.done[u.id] }">
      <van-icon v-if="state.done[u.id]" name="success" />
      <template v-else>{{ i === 0 ? 'Aa' : i }}</template>
    </span>
    <span class="unit-text">
      <strong>{{ u.title }}</strong>
      <span class="muted">{{ u.subtitle }} · {{ u.phrases.length }} {{ u.id === 'numbers' ? 'numbers' : 'items' }}</span>
    </span>
    <van-icon name="arrow" class="muted" />
  </button>
</template>
