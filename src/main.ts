import lightsoftWeb from '@lightsoft/web-components-vue3'
import { setupI18n } from '@packages/locales'
import { createPinia } from 'pinia'
import { createApp } from 'vue'

import App from './App.vue'
import getLocale from './locales'
import router from './router'

import 'virtual:uno.css'
import '@lightsoft/web-components-vue3/dist/style.css'

const app = createApp(App)

async function mountApp(nodeName: string) {
    await setupI18n(app, await getLocale())
    lightsoftWeb(app, 'zs', 'zh-cn')

    app.use(createPinia())
    app.use(router)
    app.mount(nodeName)
}
mountApp('#app')
