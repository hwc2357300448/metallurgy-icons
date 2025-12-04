import MetallurgyIcon from './MetallurgyIcon.vue'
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

// Vue插件安装方法
export default {
  install(app) {
    app.component('MetallurgyIcon', MetallurgyIcon)
  }
}
