# Bookmark-Reminder - 任务清单

**最后更新：2025-12-24**

---

## 📋 总体进度概览

- **总阶段**：7 个
- **总任务**：34+ 个
- **当前阶段**：阶段 0（规划）
- **完成率**：3% (规划文档完成)

---

## 🎯 阶段 0：项目规划 ✅ 完成

- [x] 需求分析和技术选型
- [x] 创建综合实施计划（plan.md）
- [x] 创建上下文文档（context.md）
- [x] 创建任务清单（tasks.md）

**验收标准**：
- ✅ 技术栈确定（Manifest V3 + Chrome APIs）
- ✅ 7 个实施阶段详细规划完成
- ✅ 风险评估和缓解策略已制定
- ✅ 开发文档结构已建立

---

## 🏗️ 阶段 1：项目基础设施 ✅ 完成

**预计工作量**：1-2 小时
**实际工作量**：1 小时
**完成时间**：2025-12-24

### 1.1 创建 Manifest V3 配置文件
- [x] 创建 `manifest.json` 文件
- [x] 配置基本信息（name, version, description）
- [x] 声明权限（bookmarks, storage, tabs）
- [x] 配置 Service Worker（background.js）
- [x] 配置 Popup（popup.html）
- [x] 添加图标引用

**验收标准**：
- ✅ JSON 格式正确，无语法错误
- ✅ 所有必需字段已填写
- ✅ 权限声明完整且最小化
- ⚠️ 可在 chrome://extensions/ 加载（需要测试）

**关键文件**：`manifest.json`

---

### 1.2 创建目录结构
- [x] 创建 `background/` 目录
- [x] 创建 `popup/` 目录
- [x] 创建 `utils/` 目录
- [x] 创建 `icons/` 目录
- [x] 创建文件：background.js（完整实现）
- [x] 创建文件：bookmarkTracker.js（完整实现）
- [x] 创建文件：storageManager.js（完整实现）
- [x] 创建文件：popup.html（完整实现）
- [x] 创建文件：popup.js（完整实现）
- [x] 创建文件：popup.css（完整实现）
- [x] 创建文件：urlMatcher.js（完整实现）
- [x] 创建文件：dateUtils.js（完整实现）

**验收标准**：
- ✅ 所有目录已创建
- ✅ 核心文件已创建（带完整代码实现）
- ✅ 目录结构符合计划设计

**已创建文件列表**：
```
bookmark-reminder/
├── manifest.json                 ✅
├── background/
│   ├── background.js            ✅ (Service Worker 主文件)
│   ├── bookmarkTracker.js       ✅ (书签追踪逻辑)
│   └── storageManager.js        ✅ (存储管理)
├── popup/
│   ├── popup.html               ✅ (UI 结构)
│   ├── popup.js                 ✅ (UI 逻辑，含搜索排序)
│   └── popup.css                ✅ (样式，含响应式)
├── utils/
│   ├── urlMatcher.js            ✅ (URL 匹配算法)
│   └── dateUtils.js             ✅ (日期处理工具)
├── icons/
│   └── README.md                ✅ (图标说明)
├── README.md                     ✅
├── .gitignore                    ✅
└── TESTING.md                    ✅ (测试指南)
```

---

### 1.3 设置开发环境
- [x] 创建 README.md（项目介绍）
- [x] 创建 .gitignore
- [x] 创建 TESTING.md（测试指南）
- [ ] 测试插件加载（chrome://extensions/）- 待用户执行
- [ ] 验证无加载错误 - 待用户执行

**验收标准**：
- ✅ README.md 已创建（包含功能、安装、使用说明）
- ✅ .gitignore 已创建
- ✅ TESTING.md 已创建（详细测试步骤）
- ⚠️ 插件加载测试 - 需要用户在 Chrome 中操作
- ⚠️ Service Worker 注册 - 需要用户验证

---

## 💾 阶段 2：核心数据层 ⏳ 未开始

**预计工作量**：2-3 小时

### 2.1 实现存储管理器
- [ ] 创建 `storageManager.js` 文件
- [ ] 实现 `initStorage()` - 初始化存储结构
- [ ] 实现 `saveVisit(bookmarkId, url)` - 保存访问记录
- [ ] 实现 `getVisit(bookmarkId)` - 读取访问记录
- [ ] 实现 `getAllVisits()` - 获取所有访问记录
- [ ] 实现 `updateVisit(bookmarkId, data)` - 更新访问记录
- [ ] 实现 `deleteVisit(bookmarkId)` - 删除访问记录
- [ ] 实现 `getSettings()` - 读取设置
- [ ] 实现 `updateSettings(settings)` - 更新设置
- [ ] 添加错误处理（损坏数据、空数据）
- [ ] 编写单元测试

**验收标准**：
- 所有 CRUD 操作正常工作
- 数据持久化验证通过
- 边界情况处理正确（空数据、损坏数据）
- 单元测试通过率 100%

**关键文件**：`background/storageManager.js`

**数据结构**：参考 context.md 中的"决策 2：数据存储策略"

---

### 2.2 实现 URL 匹配工具
- [ ] 创建 `urlMatcher.js` 文件
- [ ] 实现 `normalizeUrl(url)` - URL 标准化
  - [ ] 统一协议（http → https）
  - [ ] 去除 www 前缀
  - [ ] 去除尾部斜杠
  - [ ] 处理查询参数
- [ ] 实现 `exactMatch(url1, url2)` - 精确匹配
- [ ] 实现 `standardMatch(url1, url2)` - 标准化匹配
- [ ] 实现 `domainMatch(url1, url2)` - 域名匹配
- [ ] 实现 `matchUrl(bookmarkUrl, visitUrl)` - 主匹配函数
- [ ] 编写测试用例（20+ 种 URL 格式）
- [ ] 测试边界情况（无效 URL、特殊字符）

**验收标准**：
- 通过所有单元测试
- 匹配准确率 > 95%
- 处理边界情况（带/不带 www、http/https、查询参数）

**关键文件**：`utils/urlMatcher.js`

**测试用例示例**：
```javascript
// 应该匹配
"https://example.com" === "http://www.example.com/"
"https://example.com/page" === "https://example.com/page?utm=test"

// 不应该匹配
"https://example.com" !== "https://example.org"
"https://example.com/page1" !== "https://example.com/page2"
```

---

### 2.3 实现书签追踪器
- [ ] 创建 `bookmarkTracker.js` 文件
- [ ] 实现 `getAllBookmarks()` - 递归获取所有书签
- [ ] 实现 `buildBookmarkIndex()` - 构建书签索引（URL → ID）
- [ ] 实现 `findBookmarkByUrl(url)` - 根据 URL 查找书签
- [ ] 实现 `trackVisit(url)` - 记录访问
- [ ] 实现 `syncBookmarks()` - 同步书签列表
- [ ] 添加性能优化（缓存索引）
- [ ] 测试功能

**验收标准**：
- 可正确获取所有书签（包括子文件夹）
- URL 匹配准确率 > 95%
- 性能：处理 1000 书签 < 100ms

**关键文件**：`background/bookmarkTracker.js`

---

## ⚙️ 阶段 3：后台服务 ⏳ 未开始

**预计工作量**：1-2 小时

### 3.1 实现 Service Worker
- [ ] 编辑 `background/background.js`
- [ ] 监听 `chrome.runtime.onInstalled` - 初始化
- [ ] 监听 `chrome.tabs.onUpdated` - 标签页更新
- [ ] 监听 `chrome.tabs.onActivated` - 标签页激活
- [ ] 监听 `chrome.bookmarks.onCreated` - 书签创建
- [ ] 监听 `chrome.bookmarks.onRemoved` - 书签删除
- [ ] 监听 `chrome.bookmarks.onChanged` - 书签修改
- [ ] 实现事件处理函数
- [ ] 测试 Service Worker 生命周期

**验收标准**：
- Service Worker 正常注册和启动
- 所有事件监听器正常工作
- 无性能问题（CPU/内存占用正常）
- Service Worker 重启后状态正确恢复

**关键文件**：`background/background.js`

---

### 3.2 实现书签同步逻辑
- [ ] 实现 `initialSync()` - 首次安装扫描
- [ ] 实现 `incrementalSync()` - 增量更新
- [ ] 实现 `cleanupDeletedBookmarks()` - 清理已删除书签数据
- [ ] 使用 `chrome.alarms` 实现定期同步（每小时）
- [ ] 测试同步逻辑

**验收标准**：
- 首次安装成功初始化所有书签
- 书签变更实时同步
- 已删除书签的访问数据被清理
- 定期同步正常运行

**关键文件**：`background/background.js`, `background/bookmarkTracker.js`

---

## 🎨 阶段 4：用户界面 ⏳ 未开始

**预计工作量**：3-4 小时

### 4.1 设计 Popup HTML 结构
- [ ] 编辑 `popup/popup.html`
- [ ] 创建头部区域（标题 + 统计）
- [ ] 创建筛选栏（搜索框 + 排序选项）
- [ ] 创建书签列表容器
- [ ] 设计书签条目模板
  - [ ] 书签图标（favicon）
  - [ ] 书签标题
  - [ ] 未访问天数徽章
  - [ ] 操作按钮（打开、删除）
- [ ] 创建底部区域（设置入口）
- [ ] 添加加载状态 UI
- [ ] 添加空状态 UI（无书签）
- [ ] 添加 ARIA 标签（可访问性）

**验收标准**：
- 语义化 HTML 结构
- 布局响应式（300-500px 宽度）
- 可访问性标签完整
- 在 Chrome 中正确渲染

**关键文件**：`popup/popup.html`

---

### 4.2 实现 Popup CSS 样式
- [ ] 编辑 `popup/popup.css`
- [ ] 设置基础样式（字体、颜色、间距）
- [ ] 实现头部样式
- [ ] 实现筛选栏样式
- [ ] 实现书签列表样式
  - [ ] 书签条目布局
  - [ ] 未访问天数颜色编码（绿/黄/红）
  - [ ] 悬停/焦点状态
- [ ] 实现底部样式
- [ ] 实现加载/空状态样式
- [ ] 添加响应式设计
- [ ] 测试颜色对比度（WCAG AA）

**验收标准**：
- 视觉美观，符合现代设计风格
- 颜色对比度符合 WCAG AA 标准
- 悬停/焦点状态清晰
- 响应式布局正常工作

**关键文件**：`popup/popup.css`

**颜色编码建议**：
- 🟢 0-7 天：绿色（#4CAF50）
- 🟡 8-30 天：黄色（#FFC107）
- 🟠 31-90 天：橙色（#FF9800）
- 🔴 90+ 天：红色（#F44336）

---

### 4.3 实现 Popup JavaScript 逻辑
- [ ] 编辑 `popup/popup.js`
- [ ] 实现 `loadData()` - 加载书签和访问数据
- [ ] 实现 `renderBookmarkList(bookmarks)` - 渲染列表
- [ ] 实现 `calculateDaysSinceVisit(lastVisit)` - 计算天数
- [ ] 实现 `getColorByDays(days)` - 获取颜色编码
- [ ] 实现搜索功能
  - [ ] 监听输入事件
  - [ ] 实现防抖（300ms）
  - [ ] 过滤书签列表
- [ ] 实现排序功能
  - [ ] 按未访问时间排序
  - [ ] 按访问次数排序
  - [ ] 按标题排序
- [ ] 实现点击事件处理
  - [ ] 打开书签
  - [ ] 删除书签（可选）
- [ ] 显示加载/错误状态
- [ ] 性能优化（虚拟滚动，如需要）

**验收标准**：
- 数据加载速度 < 1 秒
- 搜索实时响应（防抖正常工作）
- 排序功能正常工作
- 点击书签正确打开页面
- 无 JavaScript 错误

**关键文件**：`popup/popup.js`

---

## 🚀 阶段 5：高级功能 ⏳ 未开始（可选）

**预计工作量**：2-3 小时

### 5.1 实现设置页面
- [ ] 创建 `options/options.html`
- [ ] 创建 `options/options.js`
- [ ] 创建 `options/options.css`
- [ ] 添加提醒阈值设置
- [ ] 添加通知开关
- [ ] 添加数据导出功能
- [ ] 添加数据导入功能
- [ ] 添加清除所有数据功能
- [ ] 在 manifest.json 中注册 options 页面

**验收标准**：
- 设置保存成功
- 设置实时生效
- 数据导出/导入正常工作

**关键文件**：`options/options.html`, `options/options.js`

---

### 5.2 实现统计功能
- [ ] 创建统计数据计算函数
- [ ] 实现访问频率分布
- [ ] 实现按文件夹统计
- [ ] 创建简单图表（可选：使用 Chart.js）
- [ ] 添加到 Popup 或 Options 页面

**验收标准**：
- 数据统计准确
- 可视化清晰易懂

---

### 5.3 实现通知功能
- [ ] 申请 `notifications` 权限
- [ ] 实现通知创建函数
- [ ] 使用 `chrome.alarms` 定期检查
- [ ] 创建通知点击处理
- [ ] 测试通知功能

**验收标准**：
- 通知正常显示
- 点击通知跳转到对应书签
- 通知频率可控（避免骚扰）

---

## 🧪 阶段 6：测试和优化 ⏳ 未开始

**预计工作量**：2-3 小时

### 6.1 功能测试
- [ ] 测试：新安装插件（首次同步）
- [ ] 测试：访问书签页面（记录更新）
- [ ] 测试：添加新书签
- [ ] 测试：删除书签（数据清理）
- [ ] 测试：修改书签 URL
- [ ] 测试：大量书签（生成 1000+ 测试数据）
- [ ] 测试：搜索功能
- [ ] 测试：排序功能
- [ ] 测试：设置保存
- [ ] 记录所有发现的 bug
- [ ] 修复所有阻塞性 bug

**验收标准**：
- 所有核心功能正常工作
- 无阻塞性 bug
- 边界情况正确处理

---

### 6.2 兼容性测试
- [ ] 测试：Chrome 最新版本
- [ ] 测试：Chrome 稳定版（前 2 个版本）
- [ ] 测试：Edge（Chromium 版）
- [ ] 记录兼容性问题
- [ ] 修复兼容性问题

**验收标准**：
- 在所有测试环境正常运行
- 无兼容性错误

---

### 6.3 性能优化
- [ ] 测试内存占用（chrome://extensions/ → "详细信息"）
- [ ] 测试 Popup 打开时间
- [ ] 优化书签索引构建（如需要）
- [ ] 优化列表渲染（虚拟滚动，如需要）
- [ ] 压缩图标文件
- [ ] 减少存储读写频率

**验收标准**：
- 内存占用 < 50MB
- Popup 打开时间 < 500ms
- 无明显卡顿

**性能测试工具**：
- Chrome Task Manager
- Chrome DevTools Performance 面板

---

### 6.4 安全审查
- [ ] 检查 Content Security Policy
- [ ] 验证权限最小化
- [ ] 检查 XSS 防护（如有用户输入）
- [ ] 检查数据加密（如需要）
- [ ] 审查第三方依赖（如有）

**验收标准**：
- 通过 Chrome Web Store 安全审查标准
- 无安全漏洞

---

## 📦 阶段 7：发布准备 ⏳ 未开始

**预计工作量**：1-2 小时

### 7.1 完善文档
- [ ] 更新 README.md
  - [ ] 项目介绍
  - [ ] 功能列表
  - [ ] 安装方法
  - [ ] 使用说明
  - [ ] 截图
- [ ] 创建 CHANGELOG.md
- [ ] 创建用户使用指南
- [ ] 创建开发者文档（如需开源）
- [ ] 创建隐私政策文档

**验收标准**：
- 文档完整清晰
- 包含截图和示例
- 无拼写/语法错误

---

### 7.2 准备商店资源
- [ ] 设计宣传图片（1280x800）
- [ ] 设计宣传图片（640x400）
- [ ] 截取应用截图（至少 3 张）
- [ ] 编写详细描述（中文）
- [ ] 编写详细描述（英文，可选）
- [ ] 准备隐私政策（必需）

**验收标准**：
- 所有资源符合 Chrome Web Store 要求
- 图片清晰美观
- 描述准确吸引人

**参考**：[Chrome Web Store 要求](https://developer.chrome.com/docs/webstore/images/)

---

### 7.3 打包和发布
- [ ] 移除开发工具代码/注释
- [ ] 创建 .zip 包
- [ ] 注册 Chrome Web Store 开发者账号（$5）
- [ ] 上传插件包
- [ ] 填写商店信息
- [ ] 提交审核
- [ ] 监控审核状态

**验收标准**：
- 打包文件 < 5MB
- 成功提交审核
- 审核通过后发布

---

## 📊 整体进度追踪

| 阶段 | 任务数 | 已完成 | 进行中 | 未开始 | 完成率 |
|------|--------|--------|--------|--------|--------|
| 阶段 0：规划 | 4 | 4 | 0 | 0 | 100% ✅ |
| 阶段 1：基础设施 | 21 | 19 | 0 | 2 | 90% ✅ |
| 阶段 2：数据层 | 31 | 0 | 0 | 31 | 0% ⏳ |
| 阶段 3：后台服务 | 14 | 0 | 0 | 14 | 0% ⏳ |
| 阶段 4：用户界面 | 29 | 0 | 0 | 29 | 0% ⏳ |
| 阶段 5：高级功能 | 18 | 0 | 0 | 18 | 0% ⏳ |
| 阶段 6：测试优化 | 20 | 0 | 0 | 20 | 0% ⏳ |
| 阶段 7：发布准备 | 15 | 0 | 0 | 15 | 0% ⏳ |
| **总计** | **152** | **23** | **0** | **129** | **15%** |

---

## 🎯 下一步行动

### 立即开始（用户操作）
1. ✅ 阅读完整计划和上下文文档
2. ✅ 代码文件已全部创建
3. ⏭️ **在 Chrome 中加载插件** - 参考 TESTING.md
4. ⏭️ **测试核心功能** - Service Worker、Popup、追踪
5. ⏭️ **（可选）创建图标文件** - 或使用默认图标

### 下一阶段（代码层面已完成，需测试验证）
- 阶段 2：核心数据层的代码已实现（storageManager.js, bookmarkTracker.js, urlMatcher.js）
- 阶段 3：后台服务的代码已实现（background.js）
- 阶段 4：用户界面的代码已实现（popup.html/js/css）

**注意**：所有核心功能的代码已编写完成！接下来需要：
1. 在浏览器中测试
2. 修复发现的 bug
3. 优化性能和用户体验

### 本周目标
- 完成插件测试和调试
- 修复所有发现的问题
- 预计完成率：60%

### 本月目标
- 完成所有功能和优化
- 发布 MVP 版本到 Chrome Web Store

---

## 📝 更新日志

- **2025-12-24 17:30**：✅ 阶段 1 完成 - 项目基础设施（19/21 任务，90%）
  - 创建了所有核心代码文件（8 个 JS/HTML/CSS）
  - 实现了完整的功能代码（非占位符）
  - 创建了完整的文档（README, TESTING）
  - 待用户测试：插件加载和功能验证
- **2025-12-24 16:55**：初始创建，完成规划阶段（阶段 0）

---

**提示**：每完成一个任务，立即勾选对应的复选框，并更新"整体进度追踪"表格！
