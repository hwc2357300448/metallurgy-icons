# 📦 安装测试指南

## 本地测试 npm 包

在发布到 npm 之前，建议先在本地测试包的安装和使用。

### 方式一：使用 npm link（推荐）

#### 1. 在包目录创建链接

```bash
cd /path/to/metallurgy-icons
npm link
```

#### 2. 在测试项目中使用链接

```bash
cd /path/to/your-test-project
npm link metallurgy-icons
```

#### 3. 测试使用

**Vue 3 项目：**
```javascript
// main.js
import MetallurgyIcons from 'metallurgy-icons/vue'
app.use(MetallurgyIcons)
```

**React 项目：**
```javascript
import { MetallurgyIcon } from 'metallurgy-icons/react'
```

#### 4. 取消链接

```bash
# 在测试项目中
npm unlink metallurgy-icons

# 在包目录中
npm unlink
```

### 方式二：使用 npm pack

#### 1. 打包

```bash
cd /path/to/metallurgy-icons
npm pack
```

这会生成一个 `.tgz` 文件，如：`metallurgy-icons-1.0.0.tgz`

#### 2. 在测试项目中安装

```bash
cd /path/to/your-test-project
npm install /path/to/metallurgy-icons/metallurgy-icons-1.0.0.tgz
```

#### 3. 测试使用

与方式一相同。

### 方式三：直接使用文件路径

```bash
cd /path/to/your-test-project
npm install /path/to/metallurgy-icons
```

## 测试清单

- [ ] 包能正常安装
- [ ] Vue 组件能正常导入和使用
- [ ] React 组件能正常导入和使用
- [ ] 工具函数能正常使用
- [ ] TypeScript 类型提示正常
- [ ] 图标能正常显示
- [ ] 搜索功能正常
- [ ] 无控制台错误

## 快速测试脚本

创建 `test-install.js`：

```javascript
// test-install.js
const { getAllIcons, searchIcons, getIconStats } = require('metallurgy-icons')

console.log('🧪 测试 metallurgy-icons 包...\n')

// 测试获取所有图标
const allIcons = getAllIcons()
console.log('✅ getAllIcons():', allIcons.length, '个图标')

// 测试搜索
const results = searchIcons('炉')
console.log('✅ searchIcons("炉"):', results.length, '个结果')

// 测试统计
const stats = getIconStats()
console.log('✅ getIconStats():', stats)

console.log('\n🎉 所有测试通过！')
```

运行测试：

```bash
node test-install.js
```

## 发布前最终检查

```bash
# 1. 清理并重新构建
rm -rf dist node_modules
npm install
npm run build

# 2. 检查包内容
npm pack --dry-run

# 3. 本地测试
npm link
cd /path/to/test-project
npm link metallurgy-icons

# 4. 测试通过后发布
npm publish
```

## 常见问题

### Q: npm link 后找不到模块？

A: 确保已经运行了 `npm run build`，并且 dist 目录存在。

### Q: TypeScript 类型提示不工作？

A: 检查 `dist/` 目录中是否有 `.d.ts` 文件。

### Q: 图标显示不出来？

A: 确保已将图标文件复制到项目的 public 目录。

---

**测试通过后即可发布到 npm！**
