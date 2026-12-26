<script setup>
import { ref, computed, nextTick, onMounted } from 'vue'
import { play } from '../../audio.js'
import { shuffle } from '../../util.js'

const props = defineProps({ unit: { type: Object, required: true } })
const emit = defineEmits(['next'])

const dialog = props.unit.dialog
const steps = dialog.steps
const bubbles = ref([])
const idx = ref(0)
const choices = ref([])
const tried = ref(new Set())
const why = ref('')
const showEn = ref(true)
const end = ref(null)

const finished = computed(() => idx.value >= steps.length)
const hint = computed(() => (finished.value ? '' : steps[idx.value].hint))

function advance() {
  while (idx.value < steps.length && steps[idx.value].npc) {
    const s = steps[idx.value]
    bubbles.value.push({ who: 'npc', sk: s.npc, en: s.en })
    play(s.npc)
    idx.value++
  }
  tried.value = new Set()
  why.value = ''
  choices.value = finished.value ? [] : shuffle(steps[idx.value].choices)
  nextTick(() => end.value?.scrollIntoView({ behavior: 'smooth', block: 'end' }))
}

function choose(c) {
  if (c.ok) {
    bubbles.value.push({ who: 'you', sk: c.sk, en: c.en })
    play(c.sk)
    idx.value++
    advance()
  } else {
    tried.value = new Set([...tried.value, c.sk])
    why.value = c.why || 'Not quite. Try another.'
  }
}
onMounted(advance)
</script>

<template>
  <section class="dialog">
    <p class="eyebrow">Conversation</p>
    <h1>{{ dialog.title }}</h1>
    <p class="lead">{{ dialog.scene }}</p>
    <van-checkbox v-model="showEn" class="toggle">Show English</van-checkbox>

    <div class="chat">
      <div v-for="(b, k) in bubbles" :key="k" class="bubble" :class="b.who">
        <button class="bubble-text" :aria-label="'Play: ' + b.sk" @click="play(b.sk)">
          <span class="bubble-sk">{{ b.sk }}</span>
          <span v-if="showEn" class="bubble-en">{{ b.en }}</span>
        </button>
      </div>
      <div ref="end"></div>
    </div>

    <template v-if="!finished">
      <p class="hint"><van-icon name="chat-o" /> {{ hint }}</p>
      <div class="options">
        <button v-for="c in choices" :key="c.sk" class="option" :class="{ wrong: tried.has(c.sk) }" :disabled="tried.has(c.sk)" @click="choose(c)">
          <span>{{ c.sk }}</span>
          <small v-if="showEn" class="muted">{{ c.en }}</small>
        </button>
      </div>
      <div v-if="why" class="feedback bad" aria-live="polite"><span>{{ why }}</span></div>
    </template>
    <template v-else>
      <div class="feedback ok"><strong>Conversation complete</strong><span>Tap any line to hear it again.</span></div>
      <van-button type="primary" block round size="large" @click="emit('next')">Continue</van-button>
    </template>
  </section>
</template>
