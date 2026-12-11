import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { QueryClient, VueQueryPlugin } from '@tanstack/vue-query'
import '@/assets/styles/style.css'
import { initTheme } from '@/shared/composables/useTheme'
import 'vue-sonner/style.css'
import App from './App.vue'
import router from './router'

const app = createApp(App)
const queryClient = new QueryClient()

initTheme()

app.use(createPinia())
app.use(VueQueryPlugin, { queryClient })
app.use(router)
app.mount('#app')
