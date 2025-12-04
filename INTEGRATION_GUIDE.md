# 🚀 集成指南 - Integration Guide

本指南将帮助你快速将冶炼行业图标库集成到你的Vue或React项目中。

## 📋 目录

- [Vue 3 集成](#vue-3-集成)
- [React 集成](#react-集成)
- [高级用法](#高级用法)
- [常见问题](#常见问题)

---

## Vue 3 集成

### 方式一：直接复制文件（推荐）

#### 1. 复制必要文件

将以下文件复制到你的项目中：

```
your-project/
├── src/
│   ├── components/
│   │   └── MetallurgyIcon/
│   │       ├── MetallurgyIcon.vue
│   │       ├── index.js
│   │       └── icons.json
│   └── assets/
│       └── metallurgy-icons/
│           ├── equipment/
│           ├── process/
│           ├── materials/
│           ├── monitoring/
│           └── safety/
```

#### 2. 全局注册组件

在 `main.js` 中：

```javascript
import { createApp } from 'vue'
import App from './App.vue'
import MetallurgyIcons from './components/MetallurgyIcon'

const app = createApp(App)
app.use(MetallurgyIcons)
app.mount('#app')
```

#### 3. 使用组件

```vue
<template>
  <div>
    <MetallurgyIcon name="闪速炉" :size="64" />
  </div>
</template>
```

### 方式二：局部引入

```vue
<template>
  <div>
    <MetallurgyIcon name="转炉" :size="80" color="red" />
  </div>
</template>

<script>
import { MetallurgyIcon } from '@/components/MetallurgyIcon'

export default {
  components: {
    MetallurgyIcon
  }
}
</script>
```

### 完整示例

```vue
<template>
  <div class="icon-showcase">
    <!-- 基础用法 -->
    <MetallurgyIcon name="闪速炉" />

    <!-- 自定义大小 -->
    <MetallurgyIcon name="转炉" :size="128" />

    <!-- 自定义颜色 -->
    <MetallurgyIcon name="冷却塔" color="blue" />

    <!-- 指定分类（提高查找效率） -->
    <MetallurgyIcon
      name="flash-furnace"
      category="equipment"
      :size="96"
    />

    <!-- 监听事件 -->
    <MetallurgyIcon
      name="报警器"
      @click="handleIconClick"
      @error="handleIconError"
    />

    <!-- 自定义样式 -->
    <MetallurgyIcon
      name="泵"
      custom-class="my-custom-icon"
      :size="80"
    />
  </div>
</template>

<script>
import { MetallurgyIcon, getAllIcons, searchIcons } from '@/components/MetallurgyIcon'

export default {
  components: {
    MetallurgyIcon
  },
  data() {
    return {
      allIcons: [],
      searchResults: []
    }
  },
  mounted() {
    // 获取所有图标
    this.allIcons = getAllIcons()
    console.log('图标总数:', this.allIcons.length)

    // 搜索图标
    this.searchResults = searchIcons('炉')
    console.log('搜索结果:', this.searchResults)
  },
  methods: {
    handleIconClick(event, iconInfo) {
      console.log('点击了图标:', iconInfo)
    },
    handleIconError(name) {
      console.error('图标加载失败:', name)
    }
  }
}
</script>

<style scoped>
.icon-showcase {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  padding: 20px;
}

.my-custom-icon {
  border: 2px solid #ff6b35;
  border-radius: 10px;
  padding: 10px;
  background: #f5f5f5;
}
</style>
```

---

## React 集成

### 方式一：直接复制文件（推荐）

#### 1. 复制必要文件

```
your-project/
├── src/
│   ├── components/
│   │   └── MetallurgyIcon/
│   │       ├── MetallurgyIcon.jsx
│   │       ├── index.js
│   │       └── icons.json
│   └── assets/
│       └── metallurgy-icons/
│           ├── equipment/
│           ├── process/
│           ├── materials/
│           ├── monitoring/
│           └── safety/
```

#### 2. 安装依赖

```bash
npm install prop-types
```

#### 3. 使用组件

```jsx
import React from 'react'
import { MetallurgyIcon } from './components/MetallurgyIcon'

function App() {
  return (
    <div>
      <MetallurgyIcon name="闪速炉" size={64} />
    </div>
  )
}

export default App
```

### 完整示例

```jsx
import React, { useState, useEffect } from 'react'
import {
  MetallurgyIcon,
  getAllIcons,
  searchIcons,
  getIconsByCategory
} from './components/MetallurgyIcon'

function IconShowcase() {
  const [allIcons, setAllIcons] = useState([])
  const [searchResults, setSearchResults] = useState([])
  const [selectedIcon, setSelectedIcon] = useState(null)

  useEffect(() => {
    // 获取所有图标
    const icons = getAllIcons()
    setAllIcons(icons)
    console.log('图标总数:', icons.length)

    // 获取设备类图标
    const equipmentIcons = getIconsByCategory('equipment')
    console.log('设备类图标:', equipmentIcons.length)
  }, [])

  const handleSearch = (keyword) => {
    const results = searchIcons(keyword)
    setSearchResults(results)
  }

  const handleIconClick = (event, iconInfo) => {
    console.log('点击了图标:', iconInfo)
    setSelectedIcon(iconInfo)
  }

  const handleIconError = (name) => {
    console.error('图标加载失败:', name)
  }

  return (
    <div className="icon-showcase">
      {/* 基础用法 */}
      <MetallurgyIcon name="闪速炉" />

      {/* 自定义大小 */}
      <MetallurgyIcon name="转炉" size={128} />

      {/* 自定义颜色 */}
      <MetallurgyIcon name="冷却塔" color="blue" />

      {/* 指定分类 */}
      <MetallurgyIcon
        name="flash-furnace"
        category="equipment"
        size={96}
      />

      {/* 监听事件 */}
      <MetallurgyIcon
        name="报警器"
        onClick={handleIconClick}
        onError={handleIconError}
      />

      {/* 自定义样式 */}
      <MetallurgyIcon
        name="泵"
        className="my-custom-icon"
        style={{
          border: '2px solid #ff6b35',
          borderRadius: '10px',
          padding: '10px',
          background: '#f5f5f5'
        }}
        size={80}
      />

      {/* 搜索功能 */}
      <div>
        <input
          type="text"
          placeholder="搜索图标..."
          onChange={(e) => handleSearch(e.target.value)}
        />
        <div className="search-results">
          {searchResults.map(icon => (
            <MetallurgyIcon
              key={icon.key}
              name={icon.key}
              category={icon.category}
              size={48}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default IconShowcase
```

---

## 高级用法

### 1. 动态图标列表

#### Vue

```vue
<template>
  <div class="icon-list">
    <div
      v-for="icon in icons"
      :key="icon.key"
      class="icon-item"
    >
      <MetallurgyIcon
        :name="icon.key"
        :category="icon.category"
        :size="iconSize"
        @click="selectIcon(icon)"
      />
      <span>{{ icon.name }}</span>
    </div>
  </div>
</template>

<script>
import { MetallurgyIcon, getIconsByCategory } from '@/components/MetallurgyIcon'

export default {
  components: { MetallurgyIcon },
  data() {
    return {
      icons: [],
      iconSize: 64
    }
  },
  mounted() {
    this.icons = getIconsByCategory('equipment')
  },
  methods: {
    selectIcon(icon) {
      this.$emit('icon-selected', icon)
    }
  }
}
</script>
```

#### React

```jsx
import React, { useState, useEffect } from 'react'
import { MetallurgyIcon, getIconsByCategory } from './components/MetallurgyIcon'

function IconList({ onIconSelect }) {
  const [icons, setIcons] = useState([])
  const [iconSize, setIconSize] = useState(64)

  useEffect(() => {
    const equipmentIcons = getIconsByCategory('equipment')
    setIcons(equipmentIcons)
  }, [])

  return (
    <div className="icon-list">
      {icons.map(icon => (
        <div key={icon.key} className="icon-item">
          <MetallurgyIcon
            name={icon.key}
            category="equipment"
            size={iconSize}
            onClick={() => onIconSelect(icon)}
          />
          <span>{icon.name}</span>
        </div>
      ))}
    </div>
  )
}

export default IconList
```

### 2. 图标选择器组件

#### Vue

```vue
<template>
  <div class="icon-picker">
    <button @click="showPicker = true">选择图标</button>

    <div v-if="showPicker" class="picker-modal">
      <div class="picker-content">
        <input
          v-model="searchKeyword"
          placeholder="搜索图标..."
          @input="handleSearch"
        />
        <div class="icon-grid">
          <MetallurgyIcon
            v-for="icon in filteredIcons"
            :key="icon.key"
            :name="icon.key"
            :category="icon.category"
            :size="48"
            @click="selectIcon(icon)"
          />
        </div>
      </div>
    </div>

    <div v-if="selectedIcon" class="selected-icon">
      <MetallurgyIcon
        :name="selectedIcon.key"
        :category="selectedIcon.category"
        :size="64"
      />
      <span>{{ selectedIcon.name }}</span>
    </div>
  </div>
</template>

<script>
import { MetallurgyIcon, getAllIcons, searchIcons } from '@/components/MetallurgyIcon'

export default {
  components: { MetallurgyIcon },
  data() {
    return {
      showPicker: false,
      searchKeyword: '',
      filteredIcons: [],
      selectedIcon: null
    }
  },
  mounted() {
    this.filteredIcons = getAllIcons()
  },
  methods: {
    handleSearch() {
      if (this.searchKeyword.trim()) {
        this.filteredIcons = searchIcons(this.searchKeyword)
      } else {
        this.filteredIcons = getAllIcons()
      }
    },
    selectIcon(icon) {
      this.selectedIcon = icon
      this.showPicker = false
      this.$emit('change', icon)
    }
  }
}
</script>
```

### 3. 配置图标路径

如果你的图标文件放在不同的位置，可以通过 `basePath` 属性配置：

```vue
<!-- Vue -->
<MetallurgyIcon
  name="闪速炉"
  base-path="/static/icons"
/>
```

```jsx
// React
<MetallurgyIcon
  name="闪速炉"
  basePath="/static/icons"
/>
```

### 4. 批量导入图标

如果你想在构建时将所有SVG文件打包进项目：

```javascript
// webpack配置
module.exports = {
  module: {
    rules: [
      {
        test: /\.svg$/,
        use: ['@svgr/webpack']
      }
    ]
  }
}
```

---

## 常见问题

### Q1: 图标显示不出来？

**A:** 检查以下几点：
1. 确认图标文件路径是否正确
2. 检查 `basePath` 配置是否正确
3. 确认图标名称或key是否正确
4. 查看浏览器控制台是否有错误信息

### Q2: 如何自定义图标颜色？

**A:** 使用 `color` 属性：

```vue
<MetallurgyIcon name="泵" color="blue" />
```

支持的颜色：red, blue, green, orange, gray, black, white

### Q3: 如何修改图标大小？

**A:** 使用 `size` 属性：

```vue
<!-- 数字（像素） -->
<MetallurgyIcon name="炉" :size="128" />

<!-- 字符串 -->
<MetallurgyIcon name="炉" size="10rem" />
```

### Q4: 如何搜索图标？

**A:** 使用 `searchIcons` 函数：

```javascript
import { searchIcons } from '@/components/MetallurgyIcon'

const results = searchIcons('炉')
// 返回所有名称、key或标签包含"炉"的图标
```

### Q5: 如何获取某个分类的所有图标？

**A:** 使用 `getIconsByCategory` 函数：

```javascript
import { getIconsByCategory } from '@/components/MetallurgyIcon'

const equipmentIcons = getIconsByCategory('equipment')
```

### Q6: 图标加载失败如何处理？

**A:** 监听 `error` 事件：

```vue
<!-- Vue -->
<MetallurgyIcon
  name="test"
  @error="handleError"
/>

<script>
methods: {
  handleError(name) {
    console.error('图标加载失败:', name)
    // 显示默认图标或提示
  }
}
</script>
```

```jsx
// React
<MetallurgyIcon
  name="test"
  onError={(name) => {
    console.error('图标加载失败:', name)
  }}
/>
```

### Q7: 如何在TypeScript项目中使用？

**A:** 创建类型声明文件：

```typescript
// metallurgy-icon.d.ts
declare module '@/components/MetallurgyIcon' {
  import { DefineComponent } from 'vue'

  export interface IconInfo {
    name: string
    key: string
    category: string
    tags: string[]
  }

  export const MetallurgyIcon: DefineComponent<{
    name: string
    category?: string
    size?: number | string
    color?: string
    customClass?: string
    basePath?: string
  }>

  export function getAllIcons(): IconInfo[]
  export function getIconsByCategory(category: string): IconInfo[]
  export function searchIcons(keyword: string): IconInfo[]
}
```

### Q8: 如何优化性能？

**A:** 几个优化建议：

1. **指定分类**：提高查找效率
```vue
<MetallurgyIcon name="flash-furnace" category="equipment" />
```

2. **按需加载**：只导入需要的图标
```javascript
import { getIconsByCategory } from '@/components/MetallurgyIcon'
const icons = getIconsByCategory('equipment')
```

3. **使用key而非name**：key查找更快
```vue
<MetallurgyIcon name="flash-furnace" />  <!-- 推荐 -->
<MetallurgyIcon name="闪速炉" />  <!-- 需要遍历查找 -->
```

---

## 📞 技术支持

如果遇到问题，请：
1. 查看本文档的常见问题部分
2. 查看 README.md 中的API文档
3. 查看示例项目代码
4. 提交 Issue

---

**祝你使用愉快！🎉**
