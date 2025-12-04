const fs = require('fs')
const path = require('path')

// 创建dist目录
const distDir = path.join(__dirname, '../dist')
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true })
}

// 复制icons.json
const iconsJsonSrc = path.join(__dirname, '../packages/core/icons.json')
const iconsJsonDest = path.join(distDir, 'icons.json')
fs.copyFileSync(iconsJsonSrc, iconsJsonDest)
console.log('✅ icons.json copied')

// 复制Vue组件文件
const vueDir = path.join(distDir, 'vue')
if (!fs.existsSync(vueDir)) {
  fs.mkdirSync(vueDir, { recursive: true })
}
fs.copyFileSync(
  path.join(__dirname, '../packages/vue/MetallurgyIcon.vue'),
  path.join(vueDir, 'MetallurgyIcon.vue')
)
fs.copyFileSync(
  path.join(__dirname, '../packages/vue/index.js'),
  path.join(vueDir, 'index.js')
)
console.log('✅ Vue components copied')

// 复制React组件文件
const reactDir = path.join(distDir, 'react')
if (!fs.existsSync(reactDir)) {
  fs.mkdirSync(reactDir, { recursive: true })
}
fs.copyFileSync(
  path.join(__dirname, '../packages/react/MetallurgyIcon.jsx'),
  path.join(reactDir, 'MetallurgyIcon.jsx')
)
fs.copyFileSync(
  path.join(__dirname, '../packages/react/index.js'),
  path.join(reactDir, 'index.js')
)
console.log('✅ React components copied')

console.log('\n🎉 Build completed successfully!')
