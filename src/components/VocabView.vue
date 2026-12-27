<script setup>
import { ref, computed } from 'vue'
import { units } from '../content/index.js'
import { state, status, trickyIds } from '../store.js'
import { play } from '../audio.js'

const emit = defineEmits(['practise'])

const q = ref('')
const filter = ref('all')
const upcoming = ref(false) // also list lessons the learner has not finished
const opened = ref({})

const filters = [
  { id: 'all', label: 'All' },
  { id: 'learning', label: 'Learning' },
  { id: 'known', label: 'Known' },
  { id: 'tricky', label: 'Tricky' },
]
const label = { new: 'New', learning: 'Learning', known: 'Known' }
const tricky = computed(() => new Set(trickyIds()))
const trickyCount = computed(() => tricky.value.size)

const searching = computed(() => q.value.trim() !== '' || filter.value !== 'all')

function matches(p) {
  const s = q.value.trim().toLowerCase()
  if (s && !p.sk.toLowerCase().includes(s) && !p.en.toLowerCase().includes(s)) return false
  if (filter.value === 'tricky') return tricky.value.has(p.id)
  if (filter.value === 'all') return true
  return status(p.id) === filter.value
}

const groups = computed(() =>
  units
    .filter(u => upcoming.value || state.done[u.id])
    .map(u => ({ ...u, list: u.phrases.filter(matches), finished: !!state.done[u.id] }))
    .filter(u => u.list.length))

const hiddenLessons = computed(() => units.filter(u => !state.done[u.id]).length)
const isOpen = g => (g.id in opened.value ? opened.value[g.id] : searching.value)
const toggle = g => { opened.value = { ...opened.value, [g.id]: !isOpen(g) } }
</script>

<template>
  <header class="page-head"><div><h1>Words</h1><p class="muted">Look up and hear anything you have learned</p></div></header>

  <van-search v-model="q" placeholder="Search Slovak or English" shape="round" background="transparent" />

  <div class="filters" role="group" aria-label="Filter words">
    <button v-for="f in filters" :key="f.id" class="filter" :class="{ on: filter === f.id }" :aria-pressed="filter === f.id" @click="filter = f.id">
      {{ f.label }}<span v-if="f.id === 'tricky' && trickyCount" class="filter-n">{{ trickyCount }}</span>
    </button>
  </div>

  <van-button v-if="trickyCount" type="primary" plain round block icon="replay" @click="emit('practise', trickyIds())">
    Practise {{ Math.min(trickyCount, 15) }} tricky {{ trickyCount === 1 ? 'word' : 'words' }}
  </van-button>

  <van-checkbox v-if="hiddenLessons" v-model="upcoming" class="toggle">Also show {{ hiddenLessons }} lessons I have not finished</van-checkbox>

  <section v-for="g in groups" :key="g.id" class="vocab-group">
    <button class="chapter-head" :aria-expanded="isOpen(g)" @click="toggle(g)">
      <span class="chapter-text">
        <strong>{{ g.title }}</strong>
        <span class="muted">{{ g.list.length }} {{ g.list.length === 1 ? 'item' : 'items' }}{{ g.finished ? '' : ' · not started' }}</span>
      </span>
      <van-icon name="arrow-down" class="chevron" :class="{ open: isOpen(g) }" />
    </button>
    <div v-show="isOpen(g)" class="card list">
      <button v-for="p in g.list" :key="p.id" class="vocab-row" @click="play(p.sk)">
        <span class="vocab-text">
          <strong>{{ p.sk }}</strong>
          <span class="muted">{{ p.en }}</span>
          <span class="say small">{{ p.say }}</span>
        </span>
        <span class="status" :class="status(p.id)">{{ label[status(p.id)] }}</span>
      </button>
    </div>
  </section>

  <section v-if="!groups.length" class="card center empty">
    <template v-if="!state.done || !Object.keys(state.done).length">
      <h2>No words yet</h2>
      <p>Finish a lesson and its words will appear here.</p>
    </template>
    <template v-else>
      <h2>No match</h2>
      <p>Try a different search or filter.</p>
    </template>
  </section>
</template>
