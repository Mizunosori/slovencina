<script setup>
import { ref, computed } from 'vue'
import { play } from '../../audio.js'
import Marked from '../Marked.vue'

const props = defineProps({ unit: { type: Object, required: true } })
const emit = defineEmits(['next'])
const i = ref(0)
const card = computed(() => props.unit.explain[i.value])
const last = computed(() => i.value === props.unit.explain.length - 1)
</script>

<template>
  <section>
    <p class="eyebrow">The rule · {{ i + 1 }} of {{ unit.explain.length }}</p>
    <div class="card rule">
      <h2>{{ card.title }}</h2>
      <p v-for="t in card.body" :key="t">{{ t }}</p>
      <div v-if="card.table" class="table-wrap">
        <table class="rule-table">
          <thead><tr><th v-for="h in card.table.head" :key="h">{{ h }}</th></tr></thead>
          <tbody>
            <tr v-for="(r, k) in card.table.rows" :key="k">
              <td v-for="(c, j) in r" :key="j"><Marked :text="c" /></td>
            </tr>
          </tbody>
        </table>
      </div>
      <ul v-if="card.examples" class="examples">
        <li v-for="e in card.examples" :key="e.sk">
          <span><strong><Marked :text="e.sk" /></strong> <span class="muted">{{ e.en }}</span></span>
          <button v-if="e.audio" class="icon-btn small" :aria-label="'Play ' + e.audio" @click="play(e.audio)"><van-icon name="volume-o" /></button>
        </li>
      </ul>
      <p v-for="t in card.after" :key="t">{{ t }}</p>
    </div>
    <div class="nav-row">
      <van-button round plain :disabled="i === 0" @click="i--">Back</van-button>
      <van-button v-if="!last" type="primary" round @click="i++">Next</van-button>
      <van-button v-else type="primary" round @click="emit('next')">Got it</van-button>
    </div>
  </section>
</template>
