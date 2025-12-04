const fs = require('fs')
const path = require('path')

// 创建dist目录
const distDir = path.join(__dirname, '../dist')
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true })
}

// 复制icons.json到dist目录
const iconsJsonSrc = path.join(__dirname, '../packages/core/icons.json')
const iconsJsonDest = path.join(distDir, 'icons.json')
fs.copyFileSync(iconsJsonSrc, iconsJsonDest)

console.log('✅ Assets copied successfully!')
console.log('  - icons.json -> dist/icons.json')
