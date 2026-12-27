<script setup>
import { ref, computed, watch } from 'vue'
import HomeView from './components/HomeView.vue'
import ReviewView from './components/ReviewView.vue'
import VocabView from './components/VocabView.vue'
import ProfileView from './components/ProfileView.vue'
import LessonView from './components/LessonView.vue'
import { dueCount } from './store.js'

const tab = ref('learn')
const lesson = ref(null)
const practice = ref(null)
const due = computed(() => dueCount())

function practise(ids) { practice.value = ids; tab.value = 'review' }
watch(tab, t => { if (t !== 'review') practice.value = null })

function open(unit) { lesson.value = unit; window.scrollTo(0, 0) }
function close() { lesson.value = null; window.scrollTo(0, 0) }
</script>

<template>
  <div class="app">
    <LessonView v-if="lesson" :key="lesson.id" :unit="lesson" @close="close" />
    <template v-else>
      <main class="view">
        <HomeView v-if="tab === 'learn'" @start="open" @review="tab = 'review'" />
        <ReviewView v-else-if="tab === 'review'" :ids="practice" @learn="tab = 'learn'" />
        <VocabView v-else-if="tab === 'words'" @practise="practise" />
        <ProfileView v-else />
      </main>
      <van-tabbar v-model="tab" fixed placeholder safe-area-inset-bottom>
        <van-tabbar-item name="learn" icon="home-o">Learn</van-tabbar-item>
        <van-tabbar-item name="review" icon="replay" :badge="due || ''">Review</van-tabbar-item>
        <van-tabbar-item name="words" icon="label-o">Words</van-tabbar-item>
        <van-tabbar-item name="me" icon="user-o">Progress</van-tabbar-item>
      </van-tabbar>
    </template>
  </div>
</template>
