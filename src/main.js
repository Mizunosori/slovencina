import { createApp } from 'vue'
import Vant from 'vant'
import 'vant/lib/index.css'
import './style.css'
import App from './App.vue'
import { registerSW } from 'virtual:pwa-register'
import { unlock } from './audio.js'

registerSW({ immediate: true })

// Follow the phone's light or dark setting.
const dark = window.matchMedia('(prefers-color-scheme: dark)')
const applyTheme = () => document.documentElement.classList.toggle('van-theme-dark', dark.matches)
applyTheme()
dark.addEventListener?.('change', applyTheme)

// Browsers only allow sound after a tap.
window.addEventListener('pointerdown', unlock, { passive: true })

createApp(App).use(Vant).mount('#app')
