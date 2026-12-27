<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { play } from '../../audio.js'
import Marked from '../Marked.vue'

const props = defineProps({ unit: { type: Object, required: true } })
const emit = defineEmits(['next'])
const i = ref(0)
const p = computed(() => props.unit.phrases[i.value])
const last = computed(() => i.value === props.unit.phrases.length - 1)

watch(i, () => play(p.value.sk))
onMounted(() => play(p.value.sk))
</script>

<template>
  <section>
    <p class="eyebrow">Listen and learn · {{ i + 1 }} of {{ unit.phrases.length }}</p>
    <div class="card phrase-card">
      <div class="phrase-sk"><Marked :text="p.mark ?? p.sk" /></div>
      <div class="say" aria-label="Pronunciation">{{ p.say }}</div>
      <div class="phrase-en">{{ p.en }}</div>
      <p v-if="p.note" class="note">{{ p.note }}</p>
      <div class="audio-row">
        <van-button icon="volume-o" round type="primary" plain @click="play(p.sk)">Listen</van-button>
        <van-button icon="clock-o" round plain @click="play(p.sk, { slow: true })">Slowly</van-button>
      </div>
    </div>
    <div class="nav-row">
      <van-button round plain :disabled="i === 0" @click="i--">Back</van-button>
      <van-button v-if="!last" type="primary" round @click="i++">Next</van-button>
      <van-button v-else type="primary" round @click="emit('next')">Start quiz</van-button>
    </div>
  </section>
</template>
