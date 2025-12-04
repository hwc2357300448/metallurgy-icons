import MetallurgyIcon from './MetallurgyIcon.jsx'
import iconsData from '../core/icons.json'

// 导出组件
export { MetallurgyIcon }

// 导出图标数据
export { iconsData }

// 导出所有图标列表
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

// 根据分类获取图标
export const getIconsByCategory = (category) => {
  return iconsData[category] || []
}

// 搜索图标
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

// 获取分类列表
export const getCategories = () => {
  return Object.keys(iconsData)
}

// 获取图标统计信息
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

export default MetallurgyIcon
