# Bookmark-Reminder - 上下文文档

**最后更新：2025-12-24**

---

## SESSION PROGRESS (2025-12-24)

### ✅ 已完成
- ✅ 项目需求分析完成
- ✅ 技术方案确定（Chrome Extension Manifest V3）
- ✅ 综合实施计划文档创建（bookmark-reminder-plan.md）
- ✅ 项目目录结构设计完成
- ✅ 7 个实施阶段详细规划完成
- ✅ 创建上下文文档（bookmark-reminder-context.md）
- ✅ 创建任务清单文档（bookmark-reminder-tasks.md）
- ✅ **阶段 1：项目基础设施 100% 完成**
  - ✅ manifest.json 配置文件（Manifest V3）
  - ✅ 目录结构（background/, popup/, utils/, icons/）
  - ✅ 所有核心代码文件（8 个 JS/HTML/CSS 文件）
  - ✅ README.md 和 .gitignore
  - ✅ TESTING.md 测试指南

### 🟡 进行中
- 无

### ⏳ 待开始
- ⏳ 创建图标文件（16x16, 48x48, 128x128）
- ⏳ 在 Chrome 中加载和测试插件
- ⏳ 验证核心功能（Service Worker、Popup、追踪）
- ⏳ 阶段 2：核心数据层优化和测试
- ⏳ 阶段 3：后台服务完善
- ⏳ 阶段 4：用户界面优化

### ⚠️ 阻塞点
- ⚠️ 缺少图标文件（可使用默认图标测试，不影响功能）

---

## 项目概览

### 核心目标
开发一个 Chrome 浏览器插件，用于提醒用户长时间未访问的书签，帮助用户重新发现和管理有价值的书签。

### 技术栈选择

| 技术 | 用途 | 原因 |
|------|------|------|
| Manifest V3 | 插件配置 | Chrome 最新标准，未来兼容性保证 |
| Service Worker | 后台服务 | 取代 Background Page，更高效 |
| Chrome Bookmarks API | 书签数据 | 官方 API，权限可控 |
| Chrome Storage API | 数据持久化 | 本地存储，无需服务器 |
| Chrome Tabs API | 访问追踪 | 监听页面访问事件 |
| 纯 JavaScript | 核心逻辑 | 简化开发，无构建工具依赖（初期）|

---

## 关键决策记录

### 决策 1：使用 Manifest V3
**时间**：2025-12-24
**背景**：Chrome 正在逐步淘汰 Manifest V2
**选择**：采用 Manifest V3 标准
**原因**：
- Google 将在 2024 年停止支持 MV2
- MV3 提供更好的性能和安全性
- Service Worker 架构更现代
- 避免未来迁移成本

**权衡**：
- ✅ 优势：长期可维护性、性能更好、官方推荐
- ⚠️ 劣势：学习曲线稍陡、某些 API 用法变化

---

### 决策 2：数据存储策略
**时间**：2025-12-24
**选择**：使用 `chrome.storage.local` API
**原因**：
- 无需服务器，降低开发成本
- 数据隐私完全由用户控制
- 存储容量足够（默认 10MB，可申请更多）
- 跨设备同步可后续通过 `chrome.storage.sync` 扩展

**数据结构设计**：
```javascript
{
  "bookmarkVisits": {
    "bookmark-id-1": {
      "lastVisit": 1703404800000,    // 最后访问时间戳
      "visitCount": 15,               // 访问次数
      "url": "https://example.com",   // URL 快照（防止书签修改后无法匹配）
      "firstTracked": 1703318400000   // 首次追踪时间
    }
  },
  "settings": {
    "reminderThreshold": 30,          // 提醒阈值（天数）
    "enableNotifications": true,       // 是否启用通知
    "lastSync": 1703404800000          // 最后同步时间
  },
  "metadata": {
    "version": "1.0.0",                // 数据格式版本（用于未来迁移）
    "totalBookmarks": 234,             // 书签总数缓存
    "lastFullScan": 1703404800000      // 最后一次全量扫描时间
  }
}
```

**权衡**：
- ✅ 优势：隐私保护、离线可用、开发简单
- ⚠️ 劣势：无跨设备同步（可后续扩展）、容量限制

---

### 决策 3：URL 匹配策略
**时间**：2025-12-24
**挑战**：书签 URL 与实际访问 URL 可能存在差异
**示例**：
- 书签：`https://example.com/page`
- 实际访问：`https://www.example.com/page?utm_source=google`

**解决方案**：多层匹配策略
1. **精确匹配**（优先级最高）
   - 完全相同的 URL

2. **标准化匹配**
   - 统一协议（http → https）
   - 去除 www 前缀
   - 去除尾部斜杠
   - 对比域名 + 路径

3. **域名匹配**（可选）
   - 仅匹配域名部分
   - 适用于首页书签

**实现位置**：`utils/urlMatcher.js`

**权衡**：
- ✅ 优势：准确率高、适应性强
- ⚠️ 劣势：计算开销略大（可通过缓存优化）

---

### 决策 4：不使用构建工具（初期）
**时间**：2025-12-24
**选择**：初期使用纯 JavaScript，不引入 Webpack/Vite
**原因**：
- 项目规模较小，代码量可控
- 降低项目复杂度
- 更快的开发迭代
- 易于调试

**未来可扩展**：
- 如需 TypeScript，再引入构建工具
- 如需使用第三方库，再考虑打包

**权衡**：
- ✅ 优势：开发快速、配置简单、调试方便
- ⚠️ 劣势：无类型检查、无代码分割

---

## 关键文件映射

### 阶段 1：基础配置（未创建）

| 文件 | 用途 | 关键内容 |
|------|------|----------|
| `manifest.json` | 插件配置 | 权限、Service Worker、Popup 配置 |
| `background/background.js` | 后台服务入口 | 事件监听器注册 |
| `popup/popup.html` | UI 结构 | 书签列表、搜索框 |

### 阶段 2：核心逻辑（待实现）

| 文件 | 用途 | 关键功能 |
|------|------|----------|
| `background/storageManager.js` | 存储管理 | CRUD 访问记录 |
| `background/bookmarkTracker.js` | 书签追踪 | 监听访问、更新记录 |
| `utils/urlMatcher.js` | URL 匹配 | 多层匹配算法 |

### 阶段 3：用户界面（待实现）

| 文件 | 用途 | 关键功能 |
|------|------|----------|
| `popup/popup.js` | UI 逻辑 | 数据渲染、交互处理 |
| `popup/popup.css` | 样式 | 布局、主题、响应式 |

---

## 技术约束和注意事项

### 1. Service Worker 生命周期
**约束**：Service Worker 可能被 Chrome 随时终止
**应对**：
- 不依赖长期运行的定时器
- 使用 `chrome.alarms` API 替代 `setInterval`
- 关键状态持久化到 Storage
- 实现状态恢复机制

### 2. 权限最小化原则
**要求**：只申请必需的权限
**当前权限**：
- `bookmarks`：读取书签数据
- `storage`：存储访问记录
- `tabs`：监听页面访问

**不需要的权限**：
- ❌ `webRequest`：过度权限
- ❌ `cookies`：不需要
- ❌ `history`：不需要

### 3. 性能考量
**场景**：用户可能有 1000+ 书签
**优化策略**：
- 增量更新而非全量扫描
- 使用索引加速查找（Map 结构）
- Popup 渲染使用虚拟滚动（如书签数 > 500）
- 防抖搜索输入（300ms）

### 4. 隐私保护
**原则**：数据仅本地存储，不上传
**实现**：
- 不使用外部服务器
- 不收集用户数据
- manifest.json 中明确声明隐私政策
- 提供数据清除功能

---

## 开发环境设置

### 必需工具
- Chrome 浏览器（最新版）
- 代码编辑器（推荐 VS Code）
- Git（版本控制）

### Chrome 扩展开发模式
1. 打开 `chrome://extensions/`
2. 启用"开发者模式"
3. 点击"加载已解压的扩展程序"
4. 选择项目目录

### 调试技巧
- **Service Worker 调试**：在 `chrome://extensions/` 点击 "Service Worker" 链接
- **Popup 调试**：右键 Popup 窗口 → "检查"
- **Storage 查看**：DevTools → Application → Storage → Extension Storage

---

## 快速恢复指南

### 从上下文重置恢复
1. **阅读此文件**（`bookmark-reminder-context.md`）
2. **查看进度**：检查 SESSION PROGRESS 部分
3. **查看计划**：参考 `bookmark-reminder-plan.md` 了解整体策略
4. **查看任务**：打开 `bookmark-reminder-tasks.md` 查看待办事项
5. **继续工作**：从当前阶段的下一个任务开始

### 当前阶段：规划完成，准备进入实施
**下一步**：
1. 创建 `manifest.json` 文件
2. 创建基础目录结构
3. 实现第一个功能模块（storageManager）

---

## 参考资源

### 官方文档
- [Chrome Extension 开发指南](https://developer.chrome.com/docs/extensions/)
- [Manifest V3 文档](https://developer.chrome.com/docs/extensions/mv3/intro/)
- [Bookmarks API](https://developer.chrome.com/docs/extensions/reference/bookmarks/)
- [Storage API](https://developer.chrome.com/docs/extensions/reference/storage/)
- [Tabs API](https://developer.chrome.com/docs/extensions/reference/tabs/)
- [Service Worker in Extensions](https://developer.chrome.com/docs/extensions/mv3/service_workers/)

### 最佳实践
- [Extension 性能优化](https://developer.chrome.com/docs/extensions/mv3/performance/)
- [Extension 安全指南](https://developer.chrome.com/docs/extensions/mv3/security/)

---

## 风险监控

### 需要关注的风险
1. **URL 匹配准确率** - 实施阶段 2 后测试
2. **大量书签性能** - 实施阶段 4 后测试
3. **Service Worker 稳定性** - 实施阶段 3 后测试

### 缓解措施（提前准备）
- 准备多种 URL 格式测试用例
- 设计性能测试脚本（生成 1000+ 测试书签）
- 实现详细的错误日志记录

---

## 问题追踪

### 待解决问题
_（当前无）_

### 已解决问题
_（当前无）_

---

**更新记录**：
- 2025-12-24：初始创建，完成需求分析和技术方案设计
