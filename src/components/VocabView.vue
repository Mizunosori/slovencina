<script setup>
import { ref, computed } from 'vue'
import { units } from '../content/index.js'
import { status } from '../store.js'
import { play } from '../audio.js'

const q = ref('')
const groups = computed(() => {
  const s = q.value.trim().toLowerCase()
  return units
    .map(u => ({ ...u, list: u.phrases.filter(p => !s || p.sk.toLowerCase().includes(s) || p.en.toLowerCase().includes(s)) }))
    .filter(u => u.list.length)
})
const label = { new: 'New', learning: 'Learning', known: 'Known' }
</script>

<template>
  <header class="page-head"><div><h1>Words</h1><p class="muted">Tap any line to hear it</p></div></header>
  <van-search v-model="q" placeholder="Search Slovak or English" shape="round" background="transparent" />
  <section v-for="g in groups" :key="g.id" class="vocab-group">
    <h3 class="section-title">{{ g.title }}</h3>
    <div class="card list">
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
  <p v-if="!groups.length" class="muted center">No match.</p>
</template>
