import React, { useState, useEffect } from 'react'
import {
  MetallurgyIcon,
  getAllIcons,
  getIconsByCategory,
  searchIcons,
  getIconStats
} from '../../packages/react'
import './App.css'

function App() {
  const [allIcons, setAllIcons] = useState([])
  const [filteredIcons, setFilteredIcons] = useState([])
  const [searchKeyword, setSearchKeyword] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedColor, setSelectedColor] = useState('')
  const [selectedIcon, setSelectedIcon] = useState(null)
  const [iconSize, setIconSize] = useState(64)

  const categories = [
    { key: 'all', name: '全部', icon: '📦', count: 0 },
    { key: 'equipment', name: '核心设备', icon: '⚙️', count: 0 },
    { key: 'process', name: '工艺流程', icon: '🔄', count: 0 },
    { key: 'materials', name: '原料产品', icon: '📦', count: 0 },
    { key: 'monitoring', name: '监测控制', icon: '📊', count: 0 },
    { key: 'safety', name: '安全环保', icon: '🛡️', count: 0 }
  ]

  const colors = [
    { label: '默认', value: '', bg: '#fff' },
    { label: '红色', value: 'red', bg: '#f44336' },
    { label: '蓝色', value: 'blue', bg: '#2196f3' },
    { label: '绿色', value: 'green', bg: '#4caf50' },
    { label: '橙色', value: 'orange', bg: '#ff9800' },
    { label: '灰色', value: 'gray', bg: '#9e9e9e' }
  ]

  useEffect(() => {
    loadIcons()
  }, [])

  const loadIcons = () => {
    const icons = getAllIcons()
    setAllIcons(icons)
    setFilteredIcons(icons)

    // 更新分类计数
    const stats = getIconStats()
    categories[0].count = stats.total
  }

  const handleSearch = (keyword) => {
    setSearchKeyword(keyword)
    if (keyword.trim()) {
      let results = searchIcons(keyword)
      if (selectedCategory !== 'all') {
        results = results.filter(icon => icon.category === selectedCategory)
      }
      setFilteredIcons(results)
    } else {
      selectCategory(selectedCategory)
    }
  }

  const selectCategory = (category) => {
    setSelectedCategory(category)
    if (category === 'all') {
      setFilteredIcons(allIcons)
    } else {
      const icons = getIconsByCategory(category).map(icon => ({
        ...icon,
        category
      }))
      setFilteredIcons(icons)
    }

    if (searchKeyword.trim()) {
      handleSearch(searchKeyword)
    }
  }

  const showIconDetail = (icon) => {
    setSelectedIcon(icon)
  }

  const getCategoryName = (key) => {
    const category = categories.find(c => c.key === key)
    return category ? category.name : key
  }

  const handleError = (name) => {
    console.error('图标加载失败:', name)
  }

  return (
    <div id="app">
      <header className="header">
        <h1>🏭 冶炼行业图标库 - React 示例</h1>
        <p>Metallurgy Icons - React Demo</p>
      </header>

      <div className="container">
        {/* 搜索栏 */}
        <div className="search-section">
          <input
            value={searchKeyword}
            type="text"
            className="search-input"
            placeholder="🔍 搜索图标（如：炉、泵、监测）..."
            onChange={(e) => handleSearch(e.target.value)}
          />
          <div className="stats">
            <span>共 {filteredIcons.length} 个图标</span>
          </div>
        </div>

        {/* 分类筛选 */}
        <div className="category-filter">
          {categories.map(cat => (
            <button
              key={cat.key}
              className={`category-btn ${selectedCategory === cat.key ? 'active' : ''}`}
              onClick={() => selectCategory(cat.key)}
            >
              {cat.icon} {cat.name} ({cat.count})
            </button>
          ))}
        </div>

        {/* 尺寸控制 */}
        <div className="size-control">
          <label>图标大小：</label>
          <input
            value={iconSize}
            type="range"
            min="32"
            max="128"
            step="8"
            onChange={(e) => setIconSize(Number(e.target.value))}
          />
          <span>{iconSize}px</span>
        </div>

        {/* 颜色选择 */}
        <div className="color-control">
          <label>图标颜色：</label>
          {colors.map(c => (
            <button
              key={c.value}
              className={`color-btn ${selectedColor === c.value ? 'active' : ''}`}
              style={{ background: c.bg, color: c.bg === '#fff' ? '#333' : '#fff' }}
              onClick={() => setSelectedColor(c.value)}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* 图标网格 */}
        <div
          className="icon-grid"
          style={{ gridTemplateColumns: `repeat(auto-fill, minmax(${iconSize + 60}px, 1fr))` }}
        >
          {filteredIcons.map(icon => (
            <div
              key={icon.key}
              className="icon-card"
              onClick={() => showIconDetail(icon)}
            >
              <MetallurgyIcon
                name={icon.key}
                category={icon.category}
                size={iconSize}
                color={selectedColor}
                onError={handleError}
              />
              <div className="icon-name">{icon.name}</div>
              <div className="icon-key">{icon.key}</div>
            </div>
          ))}
        </div>

        {/* 空状态 */}
        {filteredIcons.length === 0 && (
          <div className="empty-state">
            <p>😕 没有找到匹配的图标</p>
            <p>试试其他关键词吧</p>
          </div>
        )}
      </div>

      {/* 图标详情弹窗 */}
      {selectedIcon && (
        <div className="modal" onClick={() => setSelectedIcon(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedIcon(null)}>×</button>
            <h2>{selectedIcon.name}</h2>
            <div className="modal-icon">
              <MetallurgyIcon
                name={selectedIcon.key}
                category={selectedIcon.category}
                size={200}
              />
            </div>
            <div className="icon-info">
              <p><strong>Key:</strong> {selectedIcon.key}</p>
              <p><strong>分类:</strong> {getCategoryName(selectedIcon.category)}</p>
              <p><strong>标签:</strong> {selectedIcon.tags.join(', ')}</p>
            </div>
            <div className="code-example">
              <h3>使用示例：</h3>
              <pre><code>{`<MetallurgyIcon name="${selectedIcon.key}" size={64} />`}</code></pre>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
