<template>
  <div id="app">
    <header class="header">
      <h1>🏭 冶炼行业图标库 - Vue 示例</h1>
      <p>Metallurgy Icons - Vue Demo</p>
    </header>

    <div class="container">
      <!-- 搜索栏 -->
      <div class="search-section">
        <input
          v-model="searchKeyword"
          type="text"
          class="search-input"
          placeholder="🔍 搜索图标（如：炉、泵、监测）..."
          @input="handleSearch"
        />
        <div class="stats">
          <span>共 {{ filteredIcons.length }} 个图标</span>
        </div>
      </div>

      <!-- 分类筛选 -->
      <div class="category-filter">
        <button
          v-for="cat in categories"
          :key="cat.key"
          :class="['category-btn', { active: selectedCategory === cat.key }]"
          @click="selectCategory(cat.key)"
        >
          {{ cat.icon }} {{ cat.name }} ({{ cat.count }})
        </button>
      </div>

      <!-- 尺寸控制 -->
      <div class="size-control">
        <label>图标大小：</label>
        <input
          v-model.number="iconSize"
          type="range"
          min="32"
          max="128"
          step="8"
        />
        <span>{{ iconSize }}px</span>
      </div>

      <!-- 颜色选择 -->
      <div class="color-control">
        <label>图标颜色：</label>
        <button
          v-for="c in colors"
          :key="c.value"
          :class="['color-btn', { active: selectedColor === c.value }]"
          :style="{ background: c.bg }"
          @click="selectedColor = c.value"
        >
          {{ c.label }}
        </button>
      </div>

      <!-- 图标网格 -->
      <div class="icon-grid" :style="{ gridTemplateColumns: `repeat(auto-fill, minmax(${iconSize + 60}px, 1fr))` }">
        <div
          v-for="icon in filteredIcons"
          :key="icon.key"
          class="icon-card"
          @click="showIconDetail(icon)"
        >
          <MetallurgyIcon
            :name="icon.key"
            :category="icon.category"
            :size="iconSize"
            :color="selectedColor"
            @error="handleError"
          />
          <div class="icon-name">{{ icon.name }}</div>
          <div class="icon-key">{{ icon.key }}</div>
        </div>
      </div>

      <!-- 空状态 -->
      <div v-if="filteredIcons.length === 0" class="empty-state">
        <p>😕 没有找到匹配的图标</p>
        <p>试试其他关键词吧</p>
      </div>
    </div>

    <!-- 图标详情弹窗 -->
    <div v-if="selectedIcon" class="modal" @click="selectedIcon = null">
      <div class="modal-content" @click.stop>
        <button class="close-btn" @click="selectedIcon = null">×</button>
        <h2>{{ selectedIcon.name }}</h2>
        <MetallurgyIcon
          :name="selectedIcon.key"
          :category="selectedIcon.category"
          :size="200"
          class="modal-icon"
        />
        <div class="icon-info">
          <p><strong>Key:</strong> {{ selectedIcon.key }}</p>
          <p><strong>分类:</strong> {{ getCategoryName(selectedIcon.category) }}</p>
          <p><strong>标签:</strong> {{ selectedIcon.tags.join(', ') }}</p>
        </div>
        <div class="code-example">
          <h3>使用示例：</h3>
          <pre><code>&lt;MetallurgyIcon name="{{ selectedIcon.key }}" :size="64" /&gt;</code></pre>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { MetallurgyIcon, getAllIcons, getIconsByCategory, searchIcons, getIconStats } from '../../packages/vue'

export default {
  name: 'App',
  components: {
    MetallurgyIcon
  },
  data() {
    return {
      allIcons: [],
      filteredIcons: [],
      searchKeyword: '',
      selectedCategory: 'all',
      selectedColor: '',
      selectedIcon: null,
      iconSize: 64,
      categories: [
        { key: 'all', name: '全部', icon: '📦', count: 0 },
        { key: 'equipment', name: '核心设备', icon: '⚙️', count: 0 },
        { key: 'process', name: '工艺流程', icon: '🔄', count: 0 },
        { key: 'materials', name: '原料产品', icon: '📦', count: 0 },
        { key: 'monitoring', name: '监测控制', icon: '📊', count: 0 },
        { key: 'safety', name: '安全环保', icon: '🛡️', count: 0 }
      ],
      colors: [
        { label: '默认', value: '', bg: '#fff' },
        { label: '红色', value: 'red', bg: '#f44336' },
        { label: '蓝色', value: 'blue', bg: '#2196f3' },
        { label: '绿色', value: 'green', bg: '#4caf50' },
        { label: '橙色', value: 'orange', bg: '#ff9800' },
        { label: '灰色', value: 'gray', bg: '#9e9e9e' }
      ]
    }
  },
  mounted() {
    this.loadIcons()
  },
  methods: {
    loadIcons() {
      this.allIcons = getAllIcons()
      this.filteredIcons = this.allIcons

      // 更新分类计数
      const stats = getIconStats()
      this.categories[0].count = stats.total
      Object.keys(stats.byCategory).forEach(cat => {
        const category = this.categories.find(c => c.key === cat)
        if (category) {
          category.count = stats.byCategory[cat]
        }
      })
    },
    handleSearch() {
      if (this.searchKeyword.trim()) {
        this.filteredIcons = searchIcons(this.searchKeyword)
        if (this.selectedCategory !== 'all') {
          this.filteredIcons = this.filteredIcons.filter(
            icon => icon.category === this.selectedCategory
          )
        }
      } else {
        this.selectCategory(this.selectedCategory)
      }
    },
    selectCategory(category) {
      this.selectedCategory = category
      if (category === 'all') {
        this.filteredIcons = this.allIcons
      } else {
        this.filteredIcons = getIconsByCategory(category).map(icon => ({
          ...icon,
          category
        }))
      }

      if (this.searchKeyword.trim()) {
        this.handleSearch()
      }
    },
    showIconDetail(icon) {
      this.selectedIcon = icon
    },
    getCategoryName(key) {
      const category = this.categories.find(c => c.key === key)
      return category ? category.name : key
    },
    handleError(name) {
      console.error('图标加载失败:', name)
    }
  }
}
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

#app {
  font-family: 'Microsoft YaHei', 'SimHei', Arial, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  padding: 20px;
}

.header {
  text-align: center;
  color: white;
  margin-bottom: 30px;
}

.header h1 {
  font-size: 2.5em;
  margin-bottom: 10px;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.2);
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  background: white;
  border-radius: 20px;
  padding: 30px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.3);
}

.search-section {
  margin-bottom: 20px;
}

.search-input {
  width: 100%;
  padding: 15px 25px;
  font-size: 1.1em;
  border: 2px solid #ddd;
  border-radius: 30px;
  outline: none;
  transition: all 0.3s;
}

.search-input:focus {
  border-color: #ff6b35;
  box-shadow: 0 0 15px rgba(255,107,53,0.2);
}

.stats {
  text-align: center;
  margin-top: 10px;
  color: #666;
  font-size: 0.9em;
}

.category-filter {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  flex-wrap: wrap;
  justify-content: center;
}

.category-btn {
  padding: 10px 20px;
  background: white;
  border: 2px solid #ff6b35;
  color: #ff6b35;
  border-radius: 25px;
  cursor: pointer;
  font-size: 0.95em;
  font-weight: bold;
  transition: all 0.3s;
}

.category-btn:hover,
.category-btn.active {
  background: #ff6b35;
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(255,107,53,0.3);
}

.size-control,
.color-control {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
  padding: 15px;
  background: #f5f5f5;
  border-radius: 10px;
}

.size-control label,
.color-control label {
  font-weight: bold;
  color: #333;
}

.size-control input[type="range"] {
  flex: 1;
  max-width: 300px;
}

.color-btn {
  padding: 8px 16px;
  border: 2px solid #ddd;
  border-radius: 20px;
  cursor: pointer;
  font-size: 0.9em;
  color: white;
  font-weight: bold;
  transition: all 0.3s;
}

.color-btn:hover,
.color-btn.active {
  transform: scale(1.1);
  box-shadow: 0 3px 10px rgba(0,0,0,0.2);
}

.icon-grid {
  display: grid;
  gap: 20px;
  margin-top: 30px;
}

.icon-card {
  background: #f9f9f9;
  border: 2px solid #e0e0e0;
  border-radius: 15px;
  padding: 20px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s;
}

.icon-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0,0,0,0.1);
  border-color: #ff6b35;
  background: white;
}

.icon-name {
  margin-top: 10px;
  font-weight: bold;
  color: #333;
  font-size: 0.95em;
}

.icon-key {
  margin-top: 5px;
  font-size: 0.8em;
  color: #999;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #999;
}

.empty-state p {
  font-size: 1.2em;
  margin: 10px 0;
}

.modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  padding: 40px;
  border-radius: 20px;
  max-width: 600px;
  width: 90%;
  position: relative;
}

.close-btn {
  position: absolute;
  top: 15px;
  right: 15px;
  background: #ff6b35;
  color: white;
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  font-size: 24px;
  cursor: pointer;
  line-height: 1;
}

.close-btn:hover {
  background: #e55a2b;
}

.modal-content h2 {
  text-align: center;
  color: #333;
  margin-bottom: 20px;
}

.modal-icon {
  display: flex;
  justify-content: center;
  margin: 20px 0;
}

.icon-info {
  background: #f5f5f5;
  padding: 20px;
  border-radius: 10px;
  margin: 20px 0;
}

.icon-info p {
  margin: 10px 0;
  color: #666;
}

.code-example {
  margin-top: 20px;
}

.code-example h3 {
  color: #333;
  margin-bottom: 10px;
}

.code-example pre {
  background: #2d2d2d;
  color: #f8f8f2;
  padding: 15px;
  border-radius: 8px;
  overflow-x: auto;
}

.code-example code {
  font-family: 'Courier New', monospace;
  font-size: 0.9em;
}
</style>
