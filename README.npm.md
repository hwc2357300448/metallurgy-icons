# 🏭 Metallurgy Icons

> 专为有色金属冶炼行业（铜冶炼）设计的专业图标库，支持 Vue 3 和 React

[![npm version](https://img.shields.io/npm/v/metallurgy-icons.svg)](https://www.npmjs.com/package/metallurgy-icons)
[![npm downloads](https://img.shields.io/npm/dm/metallurgy-icons.svg)](https://www.npmjs.com/package/metallurgy-icons)
[![license](https://img.shields.io/npm/l/metallurgy-icons.svg)](https://github.com/your-username/metallurgy-icons/blob/main/LICENSE)

## ✨ 特性

- 🎨 **103+ 专业图标** - 覆盖铜冶炼全流程
- 🖼️ **SVG 矢量格式** - 无损缩放，完美适配任何尺寸
- ⚡ **Vue 3 & React** - 双框架组件支持
- 📦 **开箱即用** - npm 安装即可使用
- 🔍 **强大搜索** - 支持名称、key、标签搜索
- 🎯 **TypeScript** - 完整的类型定义
- 🚀 **零依赖** - Vue 版本无依赖，React 仅需 prop-types
- 📱 **响应式** - 适配各种屏幕尺寸

## 📦 安装

```bash
npm install metallurgy-icons
```

或使用 yarn：

```bash
yarn add metallurgy-icons
```

或使用 pnpm：

```bash
pnpm add metallurgy-icons
```

## 🚀 快速开始

### Vue 3

```javascript
// main.js
import { createApp } from 'vue'
import App from './App.vue'
import MetallurgyIcons from 'metallurgy-icons/vue'

const app = createApp(App)
app.use(MetallurgyIcons)
app.mount('#app')
```

```vue
<template>
  <div>
    <MetallurgyIcon name="闪速炉" :size="64" />
    <MetallurgyIcon name="转炉" :size="128" color="red" />
  </div>
</template>
```

### React

```jsx
import React from 'react'
import { MetallurgyIcon } from 'metallurgy-icons/react'

function App() {
  return (
    <div>
      <MetallurgyIcon name="闪速炉" size={64} />
      <MetallurgyIcon name="转炉" size={128} color="red" />
    </div>
  )
}
```

## 📖 图标分类

### ⚙️ 核心设备类 (32个)
闪速炉、转炉、阳极炉、反射炉、电解槽、熔炼炉、精炼炉、烘干炉、焙烧炉、回转窑、鼓风炉、冷却塔、烟囱、换热器、冷凝器、除尘器、脱硫塔、储罐、反应釜、加热炉、造粒机、破碎机、研磨机、输送带、提升机、搅拌器、泵、风机、压缩机、阀门、筛分机、浇铸机

### 🔄 工艺流程类 (25个)
原料接收、配料、混合、破碎、筛分、烘干、焙烧、熔炼、吹炼、精炼、浇铸、电解、冷却、除渣、烟气处理、废水处理、余热回收、物料输送、渣处理、尾气净化、产品包装、质检、入库、出库、运输

### 📦 原料产品类 (20个)
铜精矿、铜矿石、铜锭、电解铜、阳极铜、阴极铜、铜粉、铜液、铜渣、硫酸、氧气瓶、燃料、助剂、耐火材料、焦炭、石灰石、铁精矿、金银、硫精矿、废铜

### 📊 监测控制类 (15个)
温度计、压力表、流量计、液位计、分析仪、控制柜、传感器、摄像头、报警器、仪表盘、数据采集、PLC控制、DCS系统、监控屏、手持终端

### 🛡️ 安全环保类 (11个)
安全帽、防护服、灭火器、紧急停止、烟气监测、废水监测、粉尘监测、噪音监测、环保标识、危险警告、辐射警告

## 🎨 API

### 组件属性

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| name | `string` | - | 图标名称或key（必填） |
| category | `string` | `''` | 图标分类 |
| size | `number \| string` | `64` | 图标大小 |
| color | `string` | `''` | 图标颜色 |
| basePath | `string` | `'/metallurgy-icons'` | 图标路径 |

### 工具函数

```typescript
// 获取所有图标
getAllIcons(): IconInfo[]

// 根据分类获取
getIconsByCategory(category: string): IconInfo[]

// 搜索图标
searchIcons(keyword: string): IconInfo[]

// 获取统计信息
getIconStats(): IconStats
```

## 📝 使用示例

### 搜索图标

```javascript
import { searchIcons } from 'metallurgy-icons/vue' // 或 /react

const results = searchIcons('炉')
// 返回所有包含"炉"的图标
```

### 动态图标列表

```vue
<template>
  <div v-for="icon in icons" :key="icon.key">
    <MetallurgyIcon
      :name="icon.key"
      :category="icon.category"
      :size="64"
    />
    <span>{{ icon.name }}</span>
  </div>
</template>

<script>
import { getAllIcons } from 'metallurgy-icons/vue'

export default {
  data() {
    return {
      icons: getAllIcons()
    }
  }
}
</script>
```

## 🔧 配置图标路径

将图标文件复制到项目的 public 目录：

```bash
mkdir -p public/metallurgy-icons
cp -r node_modules/metallurgy-icons/equipment public/metallurgy-icons/
cp -r node_modules/metallurgy-icons/process public/metallurgy-icons/
cp -r node_modules/metallurgy-icons/materials public/metallurgy-icons/
cp -r node_modules/metallurgy-icons/monitoring public/metallurgy-icons/
cp -r node_modules/metallurgy-icons/safety public/metallurgy-icons/
```

或在组件中自定义路径：

```vue
<MetallurgyIcon name="闪速炉" base-path="/assets/icons" />
```

## 💡 应用场景

- 🏭 工业流程图设计
- 📊 监控系统界面
- 📱 移动应用开发
- 🖥️ 企业管理系统
- 📚 培训教材制作
- 🎨 数据可视化大屏

## 📚 文档

- [快速开始](./QUICK_START.md)
- [完整文档](./README.md)
- [集成指南](./INTEGRATION_GUIDE.md)
- [发布指南](./NPM_PUBLISH_GUIDE.md)

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

[MIT](./LICENSE)

## 🔗 链接

- [GitHub](https://github.com/your-username/metallurgy-icons)
- [npm](https://www.npmjs.com/package/metallurgy-icons)
- [问题反馈](https://github.com/your-username/metallurgy-icons/issues)

---

**Made with ❤️ for Metallurgy Industry**
