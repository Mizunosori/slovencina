<script setup>
import { computed } from 'vue'

// Shows text where *this part* is highlighted, used for word endings.
const props = defineProps({ text: { type: String, required: true } })
const segs = computed(() => props.text.split('*').map((t, i) => ({ t, m: i % 2 === 1 })).filter(s => s.t !== ''))
</script>

<template>
  <span class="marked"><span v-for="(s, i) in segs" :key="i" :class="{ end: s.m }">{{ s.t }}</span></span>
</template>
