import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import { routes as autoRoutes, handleHotUpdate } from 'vue-router/auto-routes'
import './style.css'
import App from './App.vue'

const manualRoutes = {
  path: '/workspace',
  name: '/workspace/',
  redirect: () => Math.random() > 0.5 ? '/workspace/tab-1' : '/workspace/tab-2',
  meta: {
    file: 'workspace/_index.vue',
  },
}



const router = createRouter({
  history: createWebHistory(),
  routes: [ manualRoutes, ...autoRoutes],
})

router.beforeEach((to) => {
  console.log('route file:', to.meta.file)
})

if (import.meta.hot) {
  handleHotUpdate(router)
}

createApp(App).use(router).mount('#app')
