import iconsData from './icons.json'

/**
 * 获取所有图标列表
 * @returns {Array} 所有图标数组
 */
export const getAllIcons = () => {
  const allIcons = []
  Object.entries(iconsData).forEach(([category, icons]) => {
    icons.forEach(icon => {
      allIcons.push({
        ...icon,
        category
      })
    })
  })
  return allIcons
}

/**
 * 根据分类获取图标
 * @param {string} category - 图标分类
 * @returns {Array} 该分类的图标数组
 */
export const getIconsByCategory = (category) => {
  return iconsData[category] || []
}

/**
 * 搜索图标
 * @param {string} keyword - 搜索关键词
 * @returns {Array} 匹配的图标数组
 */
export const searchIcons = (keyword) => {
  const allIcons = getAllIcons()
  const lowerKeyword = keyword.toLowerCase()

  return allIcons.filter(icon => {
    return (
      icon.name.toLowerCase().includes(lowerKeyword) ||
      icon.key.toLowerCase().includes(lowerKeyword) ||
      icon.tags.some(tag => tag.toLowerCase().includes(lowerKeyword))
    )
  })
}

/**
 * 获取所有分类列表
 * @returns {Array} 分类数组
 */
export const getCategories = () => {
  return Object.keys(iconsData)
}

/**
 * 获取图标统计信息
 * @returns {Object} 统计信息对象
 */
export const getIconStats = () => {
  const stats = {}
  let total = 0

  Object.entries(iconsData).forEach(([category, icons]) => {
    stats[category] = icons.length
    total += icons.length
  })

  return {
    total,
    byCategory: stats
  }
}

/**
 * 根据名称或key查找图标
 * @param {string} nameOrKey - 图标名称或key
 * @param {string} category - 可选的分类，提供后可提高查找效率
 * @returns {Object|null} 图标信息对象或null
 */
export const findIcon = (nameOrKey, category = null) => {
  if (category) {
    const categoryIcons = iconsData[category] || []
    return categoryIcons.find(icon =>
      icon.key === nameOrKey || icon.name === nameOrKey
    ) || null
  }

  for (const [cat, icons] of Object.entries(iconsData)) {
    const found = icons.find(icon =>
      icon.key === nameOrKey || icon.name === nameOrKey
    )
    if (found) {
      return { ...found, category: cat }
    }
  }

  return null
}

/**
 * 获取图标路径
 * @param {string} nameOrKey - 图标名称或key
 * @param {string} category - 可选的分类
 * @param {string} basePath - 基础路径，默认为 '/metallurgy-icons'
 * @returns {string|null} 图标路径或null
 */
export const getIconPath = (nameOrKey, category = null, basePath = '/metallurgy-icons') => {
  const icon = findIcon(nameOrKey, category)
  if (!icon) return null

  const cat = category || icon.category
  return `${basePath}/${cat}/${icon.key}.svg`
}

// 导出图标数据
export { iconsData }

// 默认导出
export default {
  getAllIcons,
  getIconsByCategory,
  searchIcons,
  getCategories,
  getIconStats,
  findIcon,
  getIconPath,
  iconsData
}
