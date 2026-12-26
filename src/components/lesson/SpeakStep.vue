<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { play } from '../../audio.js'
import { shuffle } from '../../util.js'

const props = defineProps({ unit: { type: Object, required: true } })
const emit = defineEmits(['next', 'hard'])

const items = shuffle(props.unit.phrases).slice(0, 8)
const i = ref(0)
const wrong = []
const finished = computed(() => i.value >= items.length)
const p = computed(() => items[i.value])

function rate(good) {
  if (!good) wrong.push(p.value.id)
  i.value++
  if (finished.value) emit('hard', wrong)
}
watch(i, () => { if (!finished.value) play(p.value.sk) })
onMounted(() => play(p.value.sk))
</script>

<template>
  <section v-if="!finished">
    <p class="eyebrow">Say it out loud · {{ i + 1 }} of {{ items.length }}</p>
    <div class="card phrase-card">
      <div class="phrase-sk">{{ p.sk }}</div>
      <div class="say">{{ p.say }}</div>
      <div class="phrase-en">{{ p.en }}</div>
      <div class="audio-row">
        <van-button icon="volume-o" round type="primary" plain @click="play(p.sk)">Listen</van-button>
        <van-button icon="clock-o" round plain @click="play(p.sk, { slow: true })">Slowly</van-button>
      </div>
    </div>
    <p class="muted center">Listen, then say it aloud twice. Be honest about how it went.</p>
    <div class="nav-row">
      <van-button round plain @click="rate(false)">Still tricky</van-button>
      <van-button type="primary" round @click="rate(true)">Got it</van-button>
    </div>
  </section>
  <section v-else class="center">
    <p class="eyebrow">Speaking practice done</p>
    <h1>{{ items.length - wrong.length }} of {{ items.length }} felt good</h1>
    <p class="lead">Tricky ones come back sooner in your reviews.</p>
    <van-button type="primary" block round size="large" @click="emit('next')">Continue</van-button>
  </section>
</template>
