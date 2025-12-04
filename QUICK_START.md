# ⚡ 快速开始指南

5分钟快速上手 metallurgy-icons！

---

## 📦 安装

```bash
npm install metallurgy-icons
```

---

## 🚀 Vue 3 快速开始

### 1. 全局注册（推荐）

```javascript
// main.js
import { createApp } from 'vue'
import App from './App.vue'
import MetallurgyIcons from 'metallurgy-icons/vue'

const app = createApp(App)
app.use(MetallurgyIcons)
app.mount('#app')
```

### 2. 使用组件

```vue
<template>
  <div>
    <MetallurgyIcon name="闪速炉" :size="64" />
  </div>
</template>
```

### 3. 配置图标路径

将图标文件复制到 public 目录：

```bash
# 在项目根目录执行
mkdir -p public/metallurgy-icons
cp -r node_modules/metallurgy-icons/equipment public/metallurgy-icons/
cp -r node_modules/metallurgy-icons/process public/metallurgy-icons/
cp -r node_modules/metallurgy-icons/materials public/metallurgy-icons/
cp -r node_modules/metallurgy-icons/monitoring public/metallurgy-icons/
cp -r node_modules/metallurgy-icons/safety public/metallurgy-icons/
```

**完成！** 现在可以在任何组件中使用图标了。

---

## ⚛️ React 快速开始

### 1. 导入组件

```jsx
import React from 'react'
import { MetallurgyIcon } from 'metallurgy-icons/react'

function App() {
  return (
    <div>
      <MetallurgyIcon name="闪速炉" size={64} />
    </div>
  )
}

export default App
```

### 2. 配置图标路径

将图标文件复制到 public 目录：

```bash
# 在项目根目录执行
mkdir -p public/metallurgy-icons
cp -r node_modules/metallurgy-icons/equipment public/metallurgy-icons/
cp -r node_modules/metallurgy-icons/process public/metallurgy-icons/
cp -r node_modules/metallurgy-icons/materials public/metallurgy-icons/
cp -r node_modules/metallurgy-icons/monitoring public/metallurgy-icons/
cp -r node_modules/metallurgy-icons/safety public/metallurgy-icons/
```

**完成！** 现在可以在任何组件中使用图标了。

---

## 🎨 常用示例

### 自定义大小

```vue
<!-- Vue -->
<MetallurgyIcon name="转炉" :size="128" />
```

```jsx
// React
<MetallurgyIcon name="转炉" size={128} />
```

### 自定义颜色

```vue
<!-- Vue -->
<MetallurgyIcon name="冷却塔" color="blue" />
```

```jsx
// React
<MetallurgyIcon name="冷却塔" color="blue" />
```

### 搜索图标

```javascript
import { searchIcons } from 'metallurgy-icons/vue' // 或 'metallurgy-icons/react'

const results = searchIcons('炉')
console.log(results) // 返回所有包含"炉"的图标
```

### 获取所有图标

```javascript
import { getAllIcons } from 'metallurgy-icons/vue' // 或 'metallurgy-icons/react'

const allIcons = getAllIcons()
console.log('图标总数:', allIcons.length) // 103+
```

---

## 📚 更多资源

- **完整文档**: 查看 [README.md](./README.md)
- **集成指南**: 查看 [INTEGRATION_GUIDE.md](./INTEGRATION_GUIDE.md)
- **发布指南**: 查看 [NPM_PUBLISH_GUIDE.md](./NPM_PUBLISH_GUIDE.md)
- **示例项目**: 查看 `examples/` 目录

---

## 🆘 遇到问题？

1. 确保已安装包：`npm list metallurgy-icons`
2. 确保图标文件已复制到 public 目录
3. 检查浏览器控制台是否有错误
4. 查看 [常见问题](./README.md#常见问题)

---

**开始使用吧！🎉**
