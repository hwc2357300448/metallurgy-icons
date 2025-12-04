# 📦 NPM 发布和使用指南

## 🚀 快速安装

### 通过 npm 安装

```bash
npm install metallurgy-icons
```

### 通过 yarn 安装

```bash
yarn add metallurgy-icons
```

### 通过 pnpm 安装

```bash
pnpm add metallurgy-icons
```

---

## 📖 使用方法

### Vue 3 项目

#### 1. 全局注册

```javascript
// main.js
import { createApp } from 'vue'
import App from './App.vue'
import MetallurgyIcons from 'metallurgy-icons/vue'

const app = createApp(App)
app.use(MetallurgyIcons)
app.mount('#app')
```

#### 2. 组件中使用

```vue
<template>
  <div>
    <!-- 基础使用 -->
    <MetallurgyIcon name="闪速炉" />

    <!-- 自定义大小和颜色 -->
    <MetallurgyIcon
      name="转炉"
      :size="128"
      color="red"
    />

    <!-- 使用key -->
    <MetallurgyIcon
      name="flash-furnace"
      category="equipment"
    />
  </div>
</template>
```

#### 3. 局部引入

```vue
<script>
import { MetallurgyIcon } from 'metallurgy-icons/vue'

export default {
  components: {
    MetallurgyIcon
  }
}
</script>
```

#### 4. 使用工具函数

```javascript
import {
  getAllIcons,
  searchIcons,
  getIconsByCategory
} from 'metallurgy-icons/vue'

// 获取所有图标
const allIcons = getAllIcons()

// 搜索图标
const results = searchIcons('炉')

// 获取设备类图标
const equipmentIcons = getIconsByCategory('equipment')
```

### React 项目

#### 1. 导入组件

```jsx
import React from 'react'
import { MetallurgyIcon } from 'metallurgy-icons/react'

function App() {
  return (
    <div>
      {/* 基础使用 */}
      <MetallurgyIcon name="闪速炉" />

      {/* 自定义大小和颜色 */}
      <MetallurgyIcon
        name="转炉"
        size={128}
        color="red"
      />

      {/* 使用key */}
      <MetallurgyIcon
        name="flash-furnace"
        category="equipment"
      />
    </div>
  )
}

export default App
```

#### 2. 使用工具函数

```jsx
import {
  getAllIcons,
  searchIcons,
  getIconsByCategory
} from 'metallurgy-icons/react'

function IconGallery() {
  const allIcons = getAllIcons()
  const results = searchIcons('炉')
  const equipmentIcons = getIconsByCategory('equipment')

  return (
    <div>
      {/* 渲染图标 */}
    </div>
  )
}
```

### TypeScript 支持

包已内置完整的 TypeScript 类型定义：

```typescript
import { MetallurgyIcon } from 'metallurgy-icons/react'
import type { IconInfo, IconCategory } from 'metallurgy-icons'

interface Props {
  iconName: string
  category: IconCategory
}

const MyComponent: React.FC<Props> = ({ iconName, category }) => {
  return (
    <MetallurgyIcon
      name={iconName}
      category={category}
      size={64}
    />
  )
}
```

---

## 🎨 API 文档

### MetallurgyIcon 组件属性

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| name | `string` | - | 图标名称或key（必填） |
| category | `string` | `''` | 图标分类（可选） |
| size | `number \| string` | `64` | 图标大小 |
| color | `string` | `''` | 图标颜色 |
| basePath | `string` | `'/metallurgy-icons'` | 图标路径 |

**Vue 特有属性：**
- `customClass`: 自定义CSS类名

**React 特有属性：**
- `className`: 自定义CSS类名
- `style`: 自定义样式对象
- `onClick`: 点击事件回调
- `onError`: 加载错误回调

### 工具函数

```typescript
// 获取所有图标
getAllIcons(): IconInfo[]

// 根据分类获取图标
getIconsByCategory(category: IconCategory): IconInfo[]

// 搜索图标
searchIcons(keyword: string): IconInfo[]

// 获取所有分类
getCategories(): IconCategory[]

// 获取统计信息
getIconStats(): IconStats

// 查找图标
findIcon(nameOrKey: string, category?: IconCategory): IconInfo | null

// 获取图标路径
getIconPath(nameOrKey: string, category?: IconCategory, basePath?: string): string | null
```

---

## 📁 配置图标路径

### 方式一：组件属性配置

```vue
<!-- Vue -->
<MetallurgyIcon
  name="闪速炉"
  base-path="/assets/icons"
/>
```

```jsx
// React
<MetallurgyIcon
  name="闪速炉"
  basePath="/assets/icons"
/>
```

### 方式二：复制图标文件到 public 目录

```bash
# 复制图标文件到项目的 public 目录
cp -r node_modules/metallurgy-icons/equipment public/metallurgy-icons/
cp -r node_modules/metallurgy-icons/process public/metallurgy-icons/
cp -r node_modules/metallurgy-icons/materials public/metallurgy-icons/
cp -r node_modules/metallurgy-icons/monitoring public/metallurgy-icons/
cp -r node_modules/metallurgy-icons/safety public/metallurgy-icons/
```

### 方式三：Webpack/Vite 配置

#### Vite 配置

```javascript
// vite.config.js
import { defineConfig } from 'vite'
import { viteStaticCopy } from 'vite-plugin-static-copy'

export default defineConfig({
  plugins: [
    viteStaticCopy({
      targets: [
        {
          src: 'node_modules/metallurgy-icons/equipment',
          dest: 'metallurgy-icons'
        },
        {
          src: 'node_modules/metallurgy-icons/process',
          dest: 'metallurgy-icons'
        },
        {
          src: 'node_modules/metallurgy-icons/materials',
          dest: 'metallurgy-icons'
        },
        {
          src: 'node_modules/metallurgy-icons/monitoring',
          dest: 'metallurgy-icons'
        },
        {
          src: 'node_modules/metallurgy-icons/safety',
          dest: 'metallurgy-icons'
        }
      ]
    })
  ]
})
```

#### Webpack 配置

```javascript
// webpack.config.js
const CopyPlugin = require('copy-webpack-plugin')

module.exports = {
  plugins: [
    new CopyPlugin({
      patterns: [
        {
          from: 'node_modules/metallurgy-icons/equipment',
          to: 'metallurgy-icons/equipment'
        },
        {
          from: 'node_modules/metallurgy-icons/process',
          to: 'metallurgy-icons/process'
        },
        {
          from: 'node_modules/metallurgy-icons/materials',
          to: 'metallurgy-icons/materials'
        },
        {
          from: 'node_modules/metallurgy-icons/monitoring',
          to: 'metallurgy-icons/monitoring'
        },
        {
          from: 'node_modules/metallurgy-icons/safety',
          to: 'metallurgy-icons/safety'
        }
      ]
    })
  ]
}
```

---

## 🎯 完整示例

### Vue 3 完整示例

```vue
<template>
  <div class="icon-showcase">
    <!-- 搜索框 -->
    <input
      v-model="searchKeyword"
      placeholder="搜索图标..."
      @input="handleSearch"
    />

    <!-- 分类筛选 -->
    <div class="categories">
      <button
        v-for="cat in categories"
        :key="cat"
        @click="filterByCategory(cat)"
      >
        {{ cat }}
      </button>
    </div>

    <!-- 图标网格 -->
    <div class="icon-grid">
      <div
        v-for="icon in filteredIcons"
        :key="icon.key"
        class="icon-item"
      >
        <MetallurgyIcon
          :name="icon.key"
          :category="icon.category"
          :size="iconSize"
          @click="handleIconClick(icon)"
        />
        <span>{{ icon.name }}</span>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import {
  MetallurgyIcon,
  getAllIcons,
  searchIcons,
  getCategories,
  getIconsByCategory
} from 'metallurgy-icons/vue'

export default {
  components: {
    MetallurgyIcon
  },
  setup() {
    const searchKeyword = ref('')
    const filteredIcons = ref([])
    const categories = ref([])
    const iconSize = ref(64)

    onMounted(() => {
      filteredIcons.value = getAllIcons()
      categories.value = getCategories()
    })

    const handleSearch = () => {
      if (searchKeyword.value.trim()) {
        filteredIcons.value = searchIcons(searchKeyword.value)
      } else {
        filteredIcons.value = getAllIcons()
      }
    }

    const filterByCategory = (category) => {
      filteredIcons.value = getIconsByCategory(category).map(icon => ({
        ...icon,
        category
      }))
    }

    const handleIconClick = (icon) => {
      console.log('Selected icon:', icon)
    }

    return {
      searchKeyword,
      filteredIcons,
      categories,
      iconSize,
      handleSearch,
      filterByCategory,
      handleIconClick
    }
  }
}
</script>

<style scoped>
.icon-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 20px;
}

.icon-item {
  text-align: center;
  cursor: pointer;
}
</style>
```

### React 完整示例

```jsx
import React, { useState, useEffect } from 'react'
import {
  MetallurgyIcon,
  getAllIcons,
  searchIcons,
  getCategories,
  getIconsByCategory
} from 'metallurgy-icons/react'

function IconShowcase() {
  const [searchKeyword, setSearchKeyword] = useState('')
  const [filteredIcons, setFilteredIcons] = useState([])
  const [categories, setCategories] = useState([])
  const [iconSize, setIconSize] = useState(64)

  useEffect(() => {
    setFilteredIcons(getAllIcons())
    setCategories(getCategories())
  }, [])

  const handleSearch = (keyword) => {
    setSearchKeyword(keyword)
    if (keyword.trim()) {
      setFilteredIcons(searchIcons(keyword))
    } else {
      setFilteredIcons(getAllIcons())
    }
  }

  const filterByCategory = (category) => {
    const icons = getIconsByCategory(category).map(icon => ({
      ...icon,
      category
    }))
    setFilteredIcons(icons)
  }

  const handleIconClick = (event, icon) => {
    console.log('Selected icon:', icon)
  }

  return (
    <div className="icon-showcase">
      {/* 搜索框 */}
      <input
        value={searchKeyword}
        placeholder="搜索图标..."
        onChange={(e) => handleSearch(e.target.value)}
      />

      {/* 分类筛选 */}
      <div className="categories">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => filterByCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 图标网格 */}
      <div className="icon-grid">
        {filteredIcons.map(icon => (
          <div key={icon.key} className="icon-item">
            <MetallurgyIcon
              name={icon.key}
              category={icon.category}
              size={iconSize}
              onClick={(e) => handleIconClick(e, icon)}
            />
            <span>{icon.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default IconShowcase
```

---

## 🔧 常见问题

### Q1: 图标显示不出来？

**A:** 确保图标文件已正确复制到 public 目录，或配置了正确的 `basePath`。

### Q2: TypeScript 类型提示不工作？

**A:** 确保安装了最新版本，类型定义文件会自动包含在包中。

### Q3: 如何自定义图标样式？

**A:** 使用 `className` 或 `customClass` 属性添加自定义样式。

### Q4: 支持按需加载吗？

**A:** 是的，可以只导入需要的工具函数和组件。

---

## 📊 包信息

- **包名**: `metallurgy-icons`
- **版本**: 1.0.0
- **大小**: ~2MB (包含所有图标)
- **图标数量**: 103+
- **支持框架**: Vue 3, React 16.8+
- **TypeScript**: ✅ 完整支持
- **许可证**: MIT

---

## 🔗 相关链接

- [GitHub 仓库](https://github.com/your-username/metallurgy-icons)
- [问题反馈](https://github.com/your-username/metallurgy-icons/issues)
- [更新日志](https://github.com/your-username/metallurgy-icons/releases)

---

## 📝 更新日志

### v1.0.0 (2024-12-04)
- 🎉 首次发布
- ✨ 103+ 专业图标
- ✨ Vue 3 和 React 组件支持
- ✨ 完整 TypeScript 类型定义
- ✨ 丰富的工具函数

---

**Made with ❤️ for Metallurgy Industry**
