import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

import { useThemeStore } from '@/stores/theme.store'
import { useAuthStore } from '@/stores/auth.store'

import '@fontsource-variable/inter'
import '@/styles/main.css'

const app = createApp(App)

app.use(createPinia())

// Restore Theme

const themeStore = useThemeStore()

themeStore.restoreTheme()

// Restore Authentication

const authStore = useAuthStore()

authStore.restoreAuth()

// Router

app.use(router)

app.mount('#app')