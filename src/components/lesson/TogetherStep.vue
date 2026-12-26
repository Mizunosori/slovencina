<script setup>
defineProps({ unit: { type: Object, required: true } })
defineEmits(['finish'])
</script>

<template>
  <section>
    <p class="eyebrow">Try it together</p>
    <h1>Speak with a real person</h1>
    <p class="lead">The best practice is talking. Do these with a Slovak speaker, then finish the lesson.</p>
    <ol class="tasks">
      <li v-for="t in unit.together" :key="t" class="card">{{ t }}</li>
    </ol>
    <van-button type="primary" block round size="large" @click="$emit('finish')">Finish lesson</van-button>
    <p class="muted center">The words from this lesson will be added to your reviews.</p>
  </section>
</template>
