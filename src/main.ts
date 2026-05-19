import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router'
import { VueQueryPlugin } from '@tanstack/vue-query'
import { createHead } from '@vueuse/head'
import { initAuth } from './stores/auth'

import './style.css'

const app = createApp(App)

app.use(router)
app.use(VueQueryPlugin)
app.use(createHead())

void initAuth()

app.mount('#app')

