# 🏭 有色金属冶炼行业图标库

专为铜冶炼行业设计的专业图标库，包含213个精心设计的SVG矢量图标。

## 📦 包含内容

### 冶金行业专业图标
- **核心设备类** (47个): 闪速炉、转炉、电解槽、冷却塔、天车、叉车、变压器等
- **工艺流程类** (35个): 熔炼、精炼、电解、质检、取样、化验、维修保养等
- **原料产品类** (28个): 铜精矿、铜锭、电解铜、硫酸、铜板、铜管、铜线等
- **监测控制类** (23个): 温度计、压力表、DCS系统、PLC控制、能耗表、振动传感器等
- **安全环保类** (20个): 安全帽、灭火器、环保监测、防护眼镜、防护手套、呼吸器等

### 企业系统通用图标
- **企业系统类** (20个): ERP、MES、OA、WMS、SCM、CRM、HRM、财务系统等
- **界面功能类** (20个): 首页、用户、设置、搜索、刷新、下载、上传、编辑等
- **数据展示类** (10个): 图表、表格、列表、卡片、树形结构、时间轴、进度条等
- **状态指示类** (10个): 成功、失败、警告、信息、运行中、已停止、在线、离线等

## 🚀 快速开始

### Vue 3 项目使用

#### 1. 安装

```bash
# 将 packages/vue 文件夹复制到你的项目中
# 或者直接引用组件文件
```

#### 2. 全局注册

```javascript
// main.js
import { createApp } from 'vue'
import App from './App.vue'
import MetallurgyIcons from './packages/vue'

const app = createApp(App)
app.use(MetallurgyIcons)
app.mount('#app')
```

#### 3. 使用组件

```vue
<template>
  <div>
    <!-- 基础使用 -->
    <MetallurgyIcon name="闪速炉" />

    <!-- 使用key -->
    <MetallurgyIcon name="flash-furnace" />

    <!-- 指定分类 -->
    <MetallurgyIcon name="flash-furnace" category="equipment" />

    <!-- 自定义大小 -->
    <MetallurgyIcon name="转炉" :size="128" />
    <MetallurgyIcon name="电解槽" size="10rem" />

    <!-- 自定义颜色 -->
    <MetallurgyIcon name="冷却塔" color="blue" />

    <!-- 自定义类名 -->
    <MetallurgyIcon name="泵" custom-class="my-icon" />

    <!-- 监听点击事件 -->
    <MetallurgyIcon
      name="报警器"
      @click="handleClick"
      @error="handleError"
    />
  </div>
</template>

<script>
export default {
  methods: {
    handleClick(event, iconInfo) {
      console.log('图标被点击:', iconInfo)
    },
    handleError(name) {
      console.error('图标加载失败:', name)
    }
  }
}
</script>
```

#### 4. 使用工具函数

```vue
<script>
import { getAllIcons, getIconsByCategory, searchIcons } from './packages/vue'

export default {
  data() {
    return {
      allIcons: [],
      equipmentIcons: [],
      searchResults: []
    }
  },
  mounted() {
    // 获取所有图标
    this.allIcons = getAllIcons()

    // 获取设备类图标
    this.equipmentIcons = getIconsByCategory('equipment')

    // 搜索图标
    this.searchResults = searchIcons('炉')
  }
}
</script>
```

### React 项目使用

#### 1. 安装

```bash
# 将 packages/react 文件夹复制到你的项目中
# 确保安装了 prop-types
npm install prop-types
```

#### 2. 导入使用

```jsx
import React from 'react'
import { MetallurgyIcon } from './packages/react'

function App() {
  const handleClick = (event, iconInfo) => {
    console.log('图标被点击:', iconInfo)
  }

  const handleError = (name) => {
    console.error('图标加载失败:', name)
  }

  return (
    <div>
      {/* 基础使用 */}
      <MetallurgyIcon name="闪速炉" />

      {/* 使用key */}
      <MetallurgyIcon name="flash-furnace" />

      {/* 指定分类 */}
      <MetallurgyIcon name="flash-furnace" category="equipment" />

      {/* 自定义大小 */}
      <MetallurgyIcon name="转炉" size={128} />
      <MetallurgyIcon name="电解槽" size="10rem" />

      {/* 自定义颜色 */}
      <MetallurgyIcon name="冷却塔" color="blue" />

      {/* 自定义类名和样式 */}
      <MetallurgyIcon
        name="泵"
        className="my-icon"
        style={{ margin: '10px' }}
      />

      {/* 监听事件 */}
      <MetallurgyIcon
        name="报警器"
        onClick={handleClick}
        onError={handleError}
      />
    </div>
  )
}

export default App
```

#### 3. 使用工具函数

```jsx
import React, { useState, useEffect } from 'react'
import {
  MetallurgyIcon,
  getAllIcons,
  getIconsByCategory,
  searchIcons,
  getIconStats
} from './packages/react'

function IconGallery() {
  const [allIcons, setAllIcons] = useState([])
  const [searchResults, setSearchResults] = useState([])
  const [stats, setStats] = useState({})

  useEffect(() => {
    // 获取所有图标
    setAllIcons(getAllIcons())

    // 获取统计信息
    setStats(getIconStats())
  }, [])

  const handleSearch = (keyword) => {
    setSearchResults(searchIcons(keyword))
  }

  return (
    <div>
      <h2>图标总数: {stats.total}</h2>

      <input
        type="text"
        placeholder="搜索图标..."
        onChange={(e) => handleSearch(e.target.value)}
      />

      <div className="icon-grid">
        {searchResults.map(icon => (
          <MetallurgyIcon
            key={icon.key}
            name={icon.key}
            category={icon.category}
            size={64}
          />
        ))}
      </div>
    </div>
  )
}

export default IconGallery
```

## 📖 API 文档

### MetallurgyIcon 组件属性

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| name | String | - | 图标名称或key（必填） |
| category | String | '' | 图标分类（可选，不指定则自动查找） |
| size | Number/String | 64 | 图标大小，可以是数字(px)或字符串 |
| color | String | '' | 图标颜色（预设：red, blue, green, orange, gray, black, white） |
| customClass/className | String | '' | 自定义CSS类名 |
| basePath | String | '/metallurgy-icons' | 图标文件基础路径 |
| onClick | Function | - | 点击事件回调 |
| onError | Function | - | 加载错误回调 |
| style | Object | {} | 自定义样式（仅React） |

### 工具函数

#### getAllIcons()
获取所有图标列表

```javascript
const icons = getAllIcons()
// 返回: [{ name, key, category, tags }, ...]
```

#### getIconsByCategory(category)
根据分类获取图标

```javascript
const equipmentIcons = getIconsByCategory('equipment')
```

#### searchIcons(keyword)
搜索图标（支持名称、key、标签搜索）

```javascript
const results = searchIcons('炉')
```

#### getCategories()
获取所有分类列表

```javascript
const categories = getCategories()
// 返回: ['equipment', 'process', 'materials', 'monitoring', 'safety', 'system', 'ui', 'data', 'status']
```

#### getIconStats()
获取图标统计信息

```javascript
const stats = getIconStats()
// 返回: { total: 213, byCategory: { equipment: 47, process: 35, ... } }
```

## 🎨 图标分类

### equipment (核心设备类) - 47个
闪速炉、转炉、阳极炉、反射炉、电解槽、熔炼炉、精炼炉、烘干炉、焙烧炉、回转窑、鼓风炉、冷却塔、烟囱、换热器、冷凝器、除尘器、脱硫塔、储罐、反应釜、加热炉、造粒机、破碎机、研磨机、输送带、提升机、搅拌器、泵、风机、压缩机、阀门、筛分机、浇铸机、天车、叉车、变压器、发电机、配电柜、空压机、过滤器、分离器、干燥机、冷水机、蒸汽锅炉、水泵站、管道、料仓、称重设备

### process (工艺流程类) - 35个
原料接收、配料、混合、破碎、筛分、烘干、焙烧、熔炼、吹炼、精炼、浇铸、电解、冷却、除渣、烟气处理、废水处理、余热回收、物料输送、渣处理、尾气净化、产品包装、质检、入库、出库、运输、取样、化验、维修保养、设备巡检、应急处理、生产调度、能耗监控、排放监控、库存管理、生产报表

### materials (原料产品类) - 28个
铜精矿、铜矿石、铜锭、电解铜、阳极铜、阴极铜、铜粉、铜液、铜渣、硫酸、氧气瓶、燃料、助剂、耐火材料、焦炭、石灰石、铁精矿、金银、硫精矿、废铜、铜板、铜管、铜线、合金铜、冰铜、粗铜、水、电力

### monitoring (监测控制类) - 23个
温度计、压力表、流量计、液位计、分析仪、控制柜、传感器、摄像头、报警器、仪表盘、数据采集、PLC控制、DCS系统、监控屏、手持终端、能耗表、振动传感器、气体检测仪、红外测温仪、电流表、电压表、计量表、工业平板

### safety (安全环保类) - 20个
安全帽、防护服、灭火器、紧急停止、烟气监测、废水监测、粉尘监测、噪音监测、环保标识、危险警告、辐射警告、防护眼镜、防护手套、防护鞋、呼吸器、急救箱、消防栓、安全出口、禁止标识、高温警告

### system (企业系统类) - 20个
ERP系统、MES系统、OA系统、WMS系统、SCM系统、CRM系统、HRM系统、财务系统、采购系统、销售系统、质量管理、设备管理、能源管理、环保系统、安全管理、生产调度、数据分析、视频监控、门禁系统、巡检系统

### ui (界面功能类) - 20个
首页、用户、设置、搜索、刷新、下载、上传、导出、导入、打印、保存、编辑、删除、添加、关闭、返回、前进、帮助、通知、消息

### data (数据展示类) - 10个
图表、表格、列表、卡片、树形结构、时间轴、进度条、统计、趋势、对比

### status (状态指示类) - 10个
成功、失败、警告、信息、运行中、已停止、待处理、已完成、在线、离线

## 📁 项目结构

```
metallurgy-icons/
├── equipment/              # 核心设备类图标 (47个)
├── process/                # 工艺流程类图标 (35个)
├── materials/              # 原料产品类图标 (28个)
├── monitoring/             # 监测控制类图标 (23个)
├── safety/                 # 安全环保类图标 (20个)
├── system/                 # 企业系统类图标 (20个)
├── ui/                     # 界面功能类图标 (20个)
├── data/                   # 数据展示类图标 (10个)
├── status/                 # 状态指示类图标 (10个)
├── packages/
│   ├── core/
│   │   ├── icons.json     # 图标索引数据
│   │   └── index.js       # 核心工具函数
│   ├── vue/
│   │   ├── MetallurgyIcon.vue
│   │   └── index.js
│   └── react/
│       ├── MetallurgyIcon.jsx
│       └── index.js
├── dist/                   # 构建产物
│   ├── index.cjs.js       # CommonJS格式
│   ├── index.esm.js       # ES Module格式
│   ├── index.d.ts         # TypeScript类型定义
│   ├── vue/               # Vue组件
│   └── react/             # React组件
├── index.html             # 在线预览页面
├── package.json
└── README.md
```

## 💡 使用场景

- 🏭 工业流程图设计
- 📊 监控系统界面开发
- 📚 培训教材制作
- 📱 移动应用开发
- 🖥️ 企业管理系统
- 📄 技术文档编写
- 🎨 数据可视化大屏

## 🔧 自定义配置

### 修改图标路径

如果你的图标文件不在默认路径，可以通过 `basePath` 属性指定：

```vue
<!-- Vue -->
<MetallurgyIcon name="闪速炉" base-path="/assets/icons" />
```

```jsx
// React
<MetallurgyIcon name="闪速炉" basePath="/assets/icons" />
```

### 自定义样式

```vue
<!-- Vue -->
<MetallurgyIcon
  name="转炉"
  custom-class="my-custom-icon"
/>

<style>
.my-custom-icon {
  border: 2px solid #ff6b35;
  border-radius: 8px;
  padding: 10px;
  background: #f5f5f5;
}
</style>
```

```jsx
// React
<MetallurgyIcon
  name="转炉"
  className="my-custom-icon"
  style={{
    border: '2px solid #ff6b35',
    borderRadius: '8px',
    padding: '10px',
    background: '#f5f5f5'
  }}
/>
```

## 🌟 特性

- ✅ **213个专业图标** - 覆盖冶金行业和企业系统的各个方面
- ✅ **9大分类** - 设备、流程、物料、监控、安全、系统、界面、数据、状态
- ✅ **SVG矢量格式** - 无损缩放，适配任何尺寸
- ✅ **Vue 3 和 React 组件** - 开箱即用
- ✅ **TypeScript 类型支持** - 完整的类型定义
- ✅ **按需加载** - 优化性能
- ✅ **自定义样式** - 支持颜色、大小、类名等
- ✅ **完善的搜索功能** - 按名称、标签快速查找
- ✅ **响应式设计** - 适配各种屏幕尺寸
- ✅ **零依赖** - 核心库无依赖（React组件需要prop-types）
- ✅ **npm包支持** - 可通过npm安装使用

## 📝 更新日志

### v1.1.0 (2024-12-05)
- 🎉 **重大更新：图标数量翻倍**
- ✨ 新增110个图标，总数达到213个
- ✨ 新增4大分类：企业系统、界面功能、数据展示、状态指示
- ✨ 扩充现有分类：设备类+15、流程类+10、物料类+8、监控类+8、安全类+9
- 🔧 更新HTML预览页面，支持9个分类筛选
- 📦 重新构建npm包
- 📚 更新完整文档

### v1.0.0 (2024-12-04)
- 🎉 首次发布
- ✨ 包含103个专业图标
- ✨ 支持Vue 3和React
- ✨ 提供完整的工具函数
- ✨ 在线预览页面

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📧 联系方式

如有问题或建议，请通过以下方式联系：
- 提交 Issue
- 发送邮件

---

**Made with ❤️ for Metallurgy Industry**
