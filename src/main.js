import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
// 1. 引入 Element Plus 的核心 JS 代码
import ElementPlus from 'element-plus'
// 2. 引入 Element Plus 的 CSS 样式文件
import 'element-plus/dist/index.css'

// createApp(App).mount('#app')
const app = createApp(App)

// 3. 告诉 Vue：我要使用 Element Plus
app.use(ElementPlus)

app.mount('#app')
