<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { phraseById } from '../content/index.js'
import { state, dueIds, rate, nextDue } from '../store.js'
import { play, stop } from '../audio.js'
import { formatDay } from '../util.js'

const props = defineProps({ ids: { type: Array, default: null } })
const emit = defineEmits(['learn'])
const queue = ref([])
const i = ref(0)
const revealed = ref(false)
const total = ref(0)
const hasCards = computed(() => Object.keys(state.cards).length > 0)
const finished = computed(() => i.value >= queue.value.length)
const item = computed(() => queue.value[i.value])
const card = computed(() => (item.value ? phraseById[item.value.id] : null))

function start() {
  const ids = props.ids?.length ? props.ids.slice(0, 15) : dueIds(20)
  total.value = ids.length
  queue.value = ids.map(id => ({ id, dir: Math.random() < 0.5 ? 'listen' : 'read', again: false }))
  i.value = 0
  revealed.value = false
}
function show() { revealed.value = true; if (item.value.dir === 'read') play(card.value.sk) }
function answer(good) {
  const it = item.value
  if (!it.again) rate(it.id, good)
  if (!good && !it.again) queue.value.push({ id: it.id, dir: it.dir, again: true })
  revealed.value = false
  i.value++
}
watch(i, () => { if (!finished.value && item.value.dir === 'listen') play(card.value.sk) })
onMounted(() => { start(); if (item.value?.dir === 'listen') play(card.value.sk) })
onBeforeUnmount(stop)
</script>

<template>
  <header class="page-head"><div><h1>{{ ids?.length ? 'Practise' : 'Review' }}</h1><p class="muted">{{ ids?.length ? 'Your trickiest words' : 'Words come back just before you forget them' }}</p></div></header>

  <section v-if="!hasCards" class="card center empty">
    <h2>Nothing to review yet</h2>
    <p>Finish your first lesson and its words will show up here.</p>
    <van-button type="primary" round @click="emit('learn')">Go to lessons</van-button>
  </section>

  <section v-else-if="total === 0" class="card center empty">
    <h2>You are all caught up</h2>
    <p v-if="nextDue()">Next review: {{ formatDay(nextDue()) }}.</p>
    <van-button type="primary" round @click="emit('learn')">Back to lessons</van-button>
  </section>

  <section v-else-if="!finished" class="flow">
    <p class="eyebrow">Card {{ Math.min(i + 1, queue.length) }} of {{ queue.length }}</p>
    <div class="card quiz-prompt">
      <template v-if="item.dir === 'listen'">
        <p class="muted">What does this mean?</p>
        <van-button icon="volume-o" round type="primary" size="large" @click="play(card.sk)">Play again</van-button>
      </template>
      <template v-else>
        <p class="muted">How do you say…</p>
        <div class="phrase-en big">{{ card.en }}</div>
      </template>
      <div v-if="revealed" class="answer-reveal">
        <div class="phrase-sk">{{ card.sk }}</div>
        <div class="say">{{ card.say }}</div>
        <div class="phrase-en">{{ card.en }}</div>
        <van-button icon="volume-o" size="small" round plain @click="play(card.sk)">Listen</van-button>
      </div>
    </div>
    <van-button v-if="!revealed" type="primary" block round size="large" @click="show">Show answer</van-button>
    <div v-else class="nav-row">
      <van-button round plain @click="answer(false)">Not yet</van-button>
      <van-button type="primary" round @click="answer(true)">Got it</van-button>
    </div>
  </section>

  <section v-else class="card center empty">
    <h2>Review done</h2>
    <p>{{ total }} {{ total === 1 ? 'word' : 'words' }} practised.</p>
    <p v-if="nextDue()" class="muted">Next review: {{ formatDay(nextDue()) }}.</p>
    <van-button type="primary" round @click="emit('learn')">Back to lessons</van-button>
  </section>
</template>
