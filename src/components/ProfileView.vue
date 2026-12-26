<script setup>
import { ref, computed } from 'vue'
import { showConfirmDialog, showToast } from 'vant'
import { units, allPhrases } from '../content/index.js'
import { state, streak, status, exportData, importData, resetAll } from '../store.js'

const importText = ref('')
const lessons = computed(() => units.filter(u => state.done[u.id]).length)
const known = computed(() => allPhrases.filter(p => status(p.id) === 'known').length)
const learning = computed(() => allPhrases.filter(p => status(p.id) === 'learning').length)

async function copy() {
  try {
    await navigator.clipboard.writeText(exportData())
    showToast('Backup copied. Paste it into a note or message to yourself.')
  } catch {
    showToast('Could not copy. Use Save as file instead.')
  }
}
function save() {
  const blob = new Blob([exportData()], { type: 'application/json' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = 'hovor-backup.json'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 2000)
}
function restore() {
  try {
    importData(importText.value.trim())
    importText.value = ''
    showToast('Progress restored.')
  } catch (e) {
    showToast(e.message || 'That backup could not be read.')
  }
}
async function reset() {
  try {
    await showConfirmDialog({ title: 'Erase all progress?', message: 'Lessons and review history on this phone will be deleted. This cannot be undone.', confirmButtonText: 'Erase', confirmButtonColor: '#c0392b' })
    resetAll()
  } catch { /* cancelled */ }
}
</script>

<template>
  <header class="page-head"><div><h1>Progress</h1><p class="muted">Saved on this phone</p></div></header>

  <section class="stats">
    <div class="card stat"><strong>{{ streak() }}</strong><span>day streak</span></div>
    <div class="card stat"><strong>{{ lessons }}/{{ units.length }}</strong><span>lessons</span></div>
    <div class="card stat"><strong>{{ known }}</strong><span>words known</span></div>
    <div class="card stat"><strong>{{ learning }}</strong><span>in learning</span></div>
  </section>

  <h3 class="section-title">Back up your progress</h3>
  <section class="card stack">
    <p class="muted">Clearing browser data or deleting the app erases progress. A backup lets you restore it.</p>
    <div class="nav-row">
      <van-button round plain @click="copy">Copy backup</van-button>
      <van-button round plain @click="save">Save as file</van-button>
    </div>
    <van-field v-model="importText" type="textarea" rows="2" autosize placeholder="Paste a backup here to restore it" class="field" />
    <van-button round type="primary" :disabled="!importText.trim()" @click="restore">Restore</van-button>
  </section>

  <h3 class="section-title">Use it offline</h3>
  <section class="card stack">
    <p><strong>iPhone:</strong> open this page in Safari, tap Share, then Add to Home Screen. Open it from the new icon once with internet. After that it works without a connection.</p>
    <p><strong>Android:</strong> in Chrome, open the menu and choose Install app.</p>
    <p class="muted">Turn the silent switch off or keep the volume up to hear the audio.</p>
  </section>

  <van-button class="reset" round plain type="danger" block @click="reset">Erase all progress</van-button>
</template>
