import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css' // 导入 Element Plus 样式

const app = createApp(App)

app.use(ElementPlus) // 使用 Element Plus 插件
app.use(createPinia())
app.use(router)

app.mount('#app')
