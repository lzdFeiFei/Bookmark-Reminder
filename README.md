# 📚 Bookmark Reminder

一个帮助您重新发现和管理长时间未访问书签的 Chrome 浏览器插件。

## ✨ 功能特性

- 📊 **自动追踪**：自动记录书签访问时间
- 🎨 **可视化提醒**：用颜色标识不同时间段未访问的书签
  - 🟢 0-7 天：最近访问
  - 🟡 8-30 天：普通
  - 🟠 31-90 天：较久
  - 🔴 90+ 天：很久未访问
- 🔍 **智能搜索**：快速查找书签
- 🔄 **多种排序**：按未访问时间、访问次数、标题排序
- 💾 **隐私保护**：所有数据仅存储在本地，不上传

## 📸 截图

_即将添加..._

## 🚀 安装方法

### 方法 1：从 Chrome Web Store 安装（推荐）

_即将发布到 Chrome Web Store..._

### 方法 2：开发者模式安装

1. 克隆或下载本项目
   ```bash
   git clone https://github.com/yourusername/Bookmark-Reminder.git
   cd Bookmark-Reminder
   ```

2. 打开 Chrome 浏览器，访问 `chrome://extensions/`

3. 启用右上角的"开发者模式"

4. 点击"加载已解压的扩展程序"

5. 选择本项目的根目录

6. 完成！插件图标将出现在浏览器工具栏

## 📖 使用说明

1. **首次使用**：安装插件后，插件会自动扫描您的所有书签

2. **查看提醒**：点击浏览器工具栏中的插件图标，查看书签列表

3. **搜索书签**：在搜索框中输入关键词，实时过滤书签

4. **排序书签**：使用排序下拉菜单，按不同方式排序

5. **打开书签**：点击任意书签项，在新标签页打开

6. **自动追踪**：当您访问书签页面时，插件会自动更新访问记录

## 🛠️ 技术栈

- **Chrome Extension Manifest V3**
- **Chrome Bookmarks API**
- **Chrome Storage API**
- **Chrome Tabs API**
- **Vanilla JavaScript (ES6 Modules)**
- **HTML5 + CSS3**

## 📂 项目结构

```
bookmark-reminder/
├── manifest.json              # 插件配置文件
├── background/                # 后台服务
│   ├── background.js         # Service Worker 主文件
│   ├── bookmarkTracker.js    # 书签追踪逻辑
│   └── storageManager.js     # 存储管理
├── popup/                     # 弹出窗口
│   ├── popup.html            # UI 结构
│   ├── popup.js              # UI 逻辑
│   └── popup.css             # 样式
├── utils/                     # 工具函数
│   ├── urlMatcher.js         # URL 匹配工具
│   └── dateUtils.js          # 日期处理工具
├── icons/                     # 插件图标
├── dev/                       # 开发文档
└── README.md
```

## 🔧 开发

### 前置要求

- Chrome 浏览器（最新版本）
- 代码编辑器（推荐 VS Code）
- Git

### 本地开发

1. 克隆项目
   ```bash
   git clone https://github.com/yourusername/Bookmark-Reminder.git
   cd Bookmark-Reminder
   ```

2. 在 Chrome 中加载插件（开发者模式）

3. 修改代码后，在 `chrome://extensions/` 页面点击"重新加载"图标

4. 调试方法：
   - **Service Worker 调试**：在扩展页面点击 "Service Worker" 链接
   - **Popup 调试**：右键点击插件图标 → 检查弹出内容
   - **查看存储**：DevTools → Application → Storage → Extension Storage

### 调试技巧

```javascript
// 在 Service Worker 中查看日志
console.log('Debug message');

// 查看存储数据
chrome.storage.local.get(null, (data) => {
  console.log('Storage data:', data);
});

// 清除所有数据（测试用）
chrome.storage.local.clear();
```

## 📝 待办事项

- [ ] 添加设置页面
- [ ] 实现通知功能
- [ ] 添加统计图表
- [ ] 支持数据导出/导入
- [ ] 多语言支持
- [ ] 暗色模式

## 🐛 已知问题

_当前无已知问题_

## 🤝 贡献

欢迎贡献代码、报告问题或提出新功能建议！

1. Fork 本项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

## 👤 作者

Your Name - [@yourusername](https://github.com/yourusername)

## 🙏 致谢

- 感谢所有贡献者
- 图标来源：[来源待补充]

## 📮 联系方式

- 项目地址：[https://github.com/yourusername/Bookmark-Reminder](https://github.com/yourusername/Bookmark-Reminder)
- 问题反馈：[Issues](https://github.com/yourusername/Bookmark-Reminder/issues)

---

如果这个项目对您有帮助，请给个 ⭐️ Star！
