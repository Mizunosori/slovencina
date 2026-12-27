<script setup>
import { computed, ref, onBeforeUnmount } from 'vue'
import { showConfirmDialog } from 'vant'
import { completeLesson } from '../store.js'
import { stop } from '../audio.js'
import IntroStep from './lesson/IntroStep.vue'
import LearnStep from './lesson/LearnStep.vue'
import QuizStep from './lesson/QuizStep.vue'
import SpeakStep from './lesson/SpeakStep.vue'
import BuildStep, { canBuild } from './lesson/BuildStep.vue'
import DialogStep from './lesson/DialogStep.vue'
import TogetherStep from './lesson/TogetherStep.vue'
import ExplainStep from './lesson/ExplainStep.vue'
import DrillStep from './lesson/DrillStep.vue'

const props = defineProps({ unit: { type: Object, required: true } })
const emit = defineEmits(['close'])

const hard = ref(new Set())
const i = ref(0)

const LABELS = { intro: 'Overview', explain: 'Rules', learn: 'Learn', drill: 'Practice', quiz: 'Quiz', speak: 'Say it', build: 'Build', dialog: 'Conversation', together: 'Together' }
const DEFAULT = ['intro', 'learn', 'quiz', 'speak', 'build', 'dialog', 'together']
const steps = computed(() => {
  const ok = {
    build: canBuild(props.unit),
    dialog: !!props.unit.dialog,
    explain: !!props.unit.explain?.length,
    drill: !!props.unit.drills?.length,
  }
  return (props.unit.steps ?? DEFAULT)
    .filter(t => ok[t] ?? true)
    .map(t => ({ t, label: LABELS[t] }))
})
const cur = computed(() => steps.value[i.value])
const pct = computed(() => Math.round((i.value / steps.value.length) * 100))

function next() { i.value++; window.scrollTo(0, 0) }
function addHard(ids) { ids.forEach(x => hard.value.add(x)) }
function finish() {
  completeLesson(props.unit.id, props.unit.phrases.map(p => p.id), [...hard.value])
  emit('close')
}
async function quit() {
  try {
    await showConfirmDialog({ title: 'Leave this lesson?', message: 'Your progress in this lesson will not be saved.', confirmButtonText: 'Leave', cancelButtonText: 'Stay' })
    emit('close')
  } catch { /* stay */ }
}
onBeforeUnmount(stop)
</script>

<template>
  <div class="lesson">
    <header class="lesson-bar">
      <button class="icon-btn" aria-label="Close lesson" @click="quit"><van-icon name="cross" /></button>
      <div class="progress" role="progressbar" :aria-valuenow="pct" aria-valuemin="0" aria-valuemax="100">
        <div class="progress-fill" :style="{ width: pct + '%' }"></div>
      </div>
      <span class="step-label">{{ cur.label }}</span>
    </header>
    <main class="view lesson-body">
      <IntroStep v-if="cur.t === 'intro'" :unit="unit" @next="next" />
      <ExplainStep v-else-if="cur.t === 'explain'" :unit="unit" @next="next" />
      <DrillStep v-else-if="cur.t === 'drill'" :unit="unit" @next="next" />
      <LearnStep v-else-if="cur.t === 'learn'" :key="'l'" :unit="unit" @next="next" />
      <QuizStep v-else-if="cur.t === 'quiz'" :unit="unit" @hard="addHard" @next="next" />
      <SpeakStep v-else-if="cur.t === 'speak'" :unit="unit" @hard="addHard" @next="next" />
      <BuildStep v-else-if="cur.t === 'build'" :unit="unit" @next="next" />
      <DialogStep v-else-if="cur.t === 'dialog'" :unit="unit" @next="next" />
      <TogetherStep v-else :unit="unit" @finish="finish" />
    </main>
  </div>
</template>
