import { createApp } from 'vue'
import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura'
import ToastService from 'primevue/toastservice'
import { QueryClient, VueQueryPlugin } from '@tanstack/vue-query'
import 'primeicons/primeicons.css'
import 'primeflex/primeflex.css'
import './style.css'
import App from './App.vue'
import router from './router'

const app = createApp(App)
const queryClient = new QueryClient()

app.use(PrimeVue, {
  theme: {
    preset: Aura,
  },
})
app.use(ToastService)
app.use(VueQueryPlugin, { queryClient })
app.use(router)
app.mount('#app')
