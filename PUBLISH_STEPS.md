# 📦 NPM 包发布步骤指南

本文档详细说明如何将 `metallurgy-icons` 发布到 npm 仓库。

---

## 🔧 发布前准备

### 1. 安装依赖

```bash
npm install
```

### 2. 构建项目

```bash
npm run build
```

这将执行以下操作：
- 构建核心工具函数
- 构建 Vue 组件
- 构建 React 组件
- 复制必要的资源文件

构建完成后，`dist/` 目录将包含：
```
dist/
├── index.cjs.js       # CommonJS 格式的核心库
├── index.esm.js       # ES Module 格式的核心库
├── index.d.ts         # TypeScript 类型定义
├── vue.cjs.js         # Vue 组件 CommonJS
├── vue.esm.js         # Vue 组件 ES Module
├── vue.d.ts           # Vue TypeScript 类型
├── react.cjs.js       # React 组件 CommonJS
├── react.esm.js       # React 组件 ES Module
├── react.d.ts         # React TypeScript 类型
└── icons.json         # 图标数据
```

### 3. 测试构建产物

在发布前，建议在本地项目中测试构建产物：

```bash
# 在包目录中创建链接
npm link

# 在测试项目中使用链接
cd /path/to/test-project
npm link metallurgy-icons
```

---

## 📝 发布到 npm

### 方式一：首次发布

#### 1. 注册 npm 账号

如果还没有 npm 账号，访问 [npmjs.com](https://www.npmjs.com/) 注册。

#### 2. 登录 npm

```bash
npm login
```

输入用户名、密码和邮箱。

#### 3. 检查包名是否可用

```bash
npm search metallurgy-icons
```

如果包名已被占用，需要修改 `package.json` 中的 `name` 字段。

#### 4. 发布包

```bash
npm publish
```

如果包名带有作用域（如 `@your-org/metallurgy-icons`），首次发布需要：

```bash
npm publish --access public
```

### 方式二：更新版本发布

#### 1. 更新版本号

使用 npm 的版本管理命令：

```bash
# 补丁版本（bug修复）：1.0.0 -> 1.0.1
npm version patch

# 次版本（新功能）：1.0.0 -> 1.1.0
npm version minor

# 主版本（破坏性更新）：1.0.0 -> 2.0.0
npm version major
```

或手动修改 `package.json` 中的 `version` 字段。

#### 2. 提交更改

```bash
git add .
git commit -m "chore: bump version to x.x.x"
git push
```

#### 3. 创建 Git 标签（可选）

```bash
git tag v1.0.0
git push --tags
```

#### 4. 发布新版本

```bash
npm publish
```

---

## 🔐 使用 npm 作用域（推荐）

如果你有组织账号，建议使用作用域包名：

### 1. 修改 package.json

```json
{
  "name": "@your-org/metallurgy-icons",
  ...
}
```

### 2. 发布作用域包

```bash
npm publish --access public
```

---

## 🚀 自动化发布（GitHub Actions）

创建 `.github/workflows/publish.yml`：

```yaml
name: Publish to npm

on:
  release:
    types: [created]

jobs:
  publish:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          registry-url: 'https://registry.npmjs.org'

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Publish to npm
        run: npm publish
        env:
          NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}
```

### 配置 NPM_TOKEN

1. 在 npm 网站生成访问令牌：
   - 登录 npmjs.com
   - 点击头像 -> Access Tokens
   - Generate New Token -> Automation
   - 复制生成的令牌

2. 在 GitHub 仓库添加 Secret：
   - Settings -> Secrets and variables -> Actions
   - New repository secret
   - Name: `NPM_TOKEN`
   - Value: 粘贴 npm 令牌

---

## ✅ 发布检查清单

发布前请确认：

- [ ] 所有测试通过
- [ ] 构建成功（`npm run build`）
- [ ] 版本号已更新
- [ ] README.md 文档完整
- [ ] LICENSE 文件存在
- [ ] .npmignore 配置正确
- [ ] package.json 信息完整：
  - [ ] name
  - [ ] version
  - [ ] description
  - [ ] keywords
  - [ ] author
  - [ ] license
  - [ ] repository
  - [ ] bugs
  - [ ] homepage
- [ ] 在本地测试过包的安装和使用
- [ ] Git 仓库已推送到远程

---

## 📊 发布后验证

### 1. 检查包是否发布成功

```bash
npm view metallurgy-icons
```

### 2. 在新项目中测试安装

```bash
mkdir test-install
cd test-install
npm init -y
npm install metallurgy-icons
```

### 3. 测试导入

```javascript
// test.js
const { getAllIcons } = require('metallurgy-icons')
console.log('图标总数:', getAllIcons().length)
```

```bash
node test.js
```

### 4. 检查 npm 网站

访问 `https://www.npmjs.com/package/metallurgy-icons` 查看包页面。

---

## 🔄 版本管理策略

遵循 [语义化版本](https://semver.org/lang/zh-CN/) 规范：

- **主版本号（Major）**：不兼容的 API 修改
  - 例如：删除或重命名组件属性
  - 1.0.0 -> 2.0.0

- **次版本号（Minor）**：向下兼容的功能性新增
  - 例如：添加新图标、新工具函数
  - 1.0.0 -> 1.1.0

- **修订号（Patch）**：向下兼容的问题修正
  - 例如：修复 bug、更新文档
  - 1.0.0 -> 1.0.1

---

## 🚫 撤销发布

如果发布后发现严重问题，可以撤销发布（仅限发布后 72 小时内）：

```bash
npm unpublish metallurgy-icons@1.0.0
```

**注意**：
- 撤销发布会影响已经使用该版本的用户
- 建议使用 `npm deprecate` 标记废弃，而不是撤销

```bash
npm deprecate metallurgy-icons@1.0.0 "此版本存在问题，请升级到 1.0.1"
```

---

## 📈 发布后的维护

### 1. 监控下载量

访问 npm 包页面查看下载统计。

### 2. 处理 Issues

及时回复 GitHub Issues 中的问题和建议。

### 3. 定期更新

- 修复发现的 bug
- 添加新图标
- 更新依赖包
- 改进文档

### 4. 发布更新日志

在 GitHub Releases 中发布详细的更新日志。

---

## 🔗 相关资源

- [npm 官方文档](https://docs.npmjs.com/)
- [语义化版本规范](https://semver.org/lang/zh-CN/)
- [npm 包发布最佳实践](https://docs.npmjs.com/packages-and-modules/contributing-packages-to-the-registry)

---

## 💡 常见问题

### Q: 如何更新包的 README？

A: 修改 README.md 后重新发布即可，npm 会自动更新包页面。

### Q: 如何添加协作者？

A: 使用命令：
```bash
npm owner add <username> metallurgy-icons
```

### Q: 如何设置包为私有？

A: 在 package.json 中添加：
```json
{
  "private": true
}
```

### Q: 发布失败怎么办？

A: 常见原因：
1. 未登录 npm：运行 `npm login`
2. 包名已存在：修改包名或使用作用域
3. 版本号重复：更新版本号
4. 网络问题：检查网络连接或使用代理

---

**祝发布顺利！🎉**
