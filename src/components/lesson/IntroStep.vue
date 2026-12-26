<script setup>
defineProps({ unit: { type: Object, required: true } })
defineEmits(['next'])
</script>

<template>
  <section>
    <p class="eyebrow">Lesson goal</p>
    <h1>{{ unit.title }}</h1>
    <p class="lead">{{ unit.goal }}</p>
    <ul class="tips">
      <li v-for="t in unit.intro" :key="t">{{ t }}</li>
    </ul>
    <p class="muted">{{ unit.phrases.length }} items · about 10 to 15 minutes. Turn the sound on.</p>
    <van-button type="primary" block round size="large" @click="$emit('next')">Begin</van-button>
  </section>
</template>
