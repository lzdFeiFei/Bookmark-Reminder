# 🧪 测试指南

## 在 Chrome 中加载插件

### 步骤 1：打开扩展管理页面

在 Chrome 浏览器地址栏输入：
```
chrome://extensions/
```

### 步骤 2：启用开发者模式

在页面右上角找到"开发者模式"开关，并启用它。

### 步骤 3：加载插件

1. 点击左上角的"加载已解压的扩展程序"按钮
2. 选择项目根目录：`D:\my-project\Bookmark-Reminder`
3. 点击"选择文件夹"

### 步骤 4：处理图标警告

**⚠️ 重要提示**：由于我们还没有创建图标文件，您会看到以下警告：

```
以下图标无效：
icons/icon16.png
icons/icon48.png
icons/icon128.png
```

**这是正常的！** 插件仍然可以正常工作，只是会显示默认的占位符图标。

### 步骤 5：验证插件加载

如果加载成功，您应该看到：

✅ 插件卡片显示"Bookmark Reminder"
✅ 状态为"已启用"
✅ 有一个默认图标（拼图形状）
✅ 在浏览器工具栏看到插件图标（可能需要点击扩展图标才能看到）

## 🔍 测试核心功能

### 测试 1：检查 Service Worker

1. 在扩展卡片上，找到"Service Worker"链接
2. 点击它会打开 DevTools
3. 查看控制台，应该看到：
   ```
   Bookmark Reminder: Service Worker started
   ```

### 测试 2：打开 Popup

1. 点击浏览器工具栏中的插件图标
2. 应该弹出一个 400x600 的窗口
3. 查看是否显示：
   - 头部（紫色渐变背景）
   - 搜索框和排序下拉菜单
   - 书签列表（如果有书签）
   - 底部设置按钮

### 测试 3：检查书签加载

1. 打开 Popup
2. 右键点击 Popup 窗口 → "检查"
3. 在 DevTools 控制台查看日志：
   ```
   Popup: Initializing...
   Popup: Loading data...
   Popup: Loaded X bookmarks
   ```

### 测试 4：测试访问追踪

1. 确保您有一些书签
2. 访问其中一个书签的页面
3. 在扩展管理页面点击 Service Worker 查看日志
4. 应该看到类似：
   ```
   BookmarkTracker: Bookmark visited - https://example.com
   StorageManager: Visit saved for bookmark xxx
   ```

### 测试 5：检查存储数据

1. 打开 DevTools（F12）
2. 切换到"Application"标签
3. 左侧菜单：Storage → Extension Storage → chrome-extension://[插件ID]
4. 查看存储的数据结构

## 🐛 常见问题排查

### 问题 1：Service Worker 没有启动

**症状**：在扩展页面看不到"Service Worker"链接

**解决方案**：
1. 检查 `manifest.json` 是否正确
2. 检查 `background/background.js` 是否有语法错误
3. 点击"重新加载"图标（🔄）

### 问题 2：Popup 不显示

**症状**：点击图标没有反应

**解决方案**：
1. 检查 `popup/popup.html` 文件路径是否正确
2. 检查浏览器控制台是否有错误
3. 尝试重新加载插件

### 问题 3：书签列表为空

**症状**：Popup 显示"没有找到书签"

**可能原因**：
1. 您确实没有书签
2. 权限问题
3. 代码错误

**解决方案**：
1. 在 Chrome 中添加一些测试书签
2. 检查 DevTools 控制台是否有错误
3. 验证权限是否正确授予

### 问题 4：访问追踪不工作

**症状**：访问书签页面后，访问时间没有更新

**排查步骤**：
1. 确认 Service Worker 正在运行
2. 检查 Service Worker 日志
3. 验证 URL 匹配逻辑是否正确

## 📊 检查数据结构

在 DevTools Console 中运行：

```javascript
// 查看所有存储数据
chrome.storage.local.get(null, (data) => {
  console.log('Storage data:', data);
});

// 查看书签访问记录
chrome.storage.local.get('bookmarkVisits', (data) => {
  console.log('Bookmark visits:', data.bookmarkVisits);
});

// 查看设置
chrome.storage.local.get('settings', (data) => {
  console.log('Settings:', data.settings);
});

// 清除所有数据（测试用）
// chrome.storage.local.clear(() => {
//   console.log('Storage cleared');
// });
```

## ✅ 验收清单

- [ ] 插件在 Chrome 扩展页面成功加载
- [ ] Service Worker 正常启动（查看日志）
- [ ] Popup 可以打开并显示正确的 UI
- [ ] 书签列表正确显示（如果有书签）
- [ ] 搜索功能正常工作
- [ ] 排序功能正常工作
- [ ] 访问书签页面后，访问记录被更新
- [ ] 存储数据结构正确

## 🎯 下一步

如果所有测试都通过：

1. ✅ **更新任务文档**：标记阶段 1 任务为完成
2. 🎨 **添加图标**：创建或下载图标文件
3. 🧪 **深度测试**：测试边界情况和错误处理
4. 🚀 **继续开发**：进入阶段 2 或优化现有功能

## 📝 测试日志模板

```
测试时间：YYYY-MM-DD HH:MM
Chrome 版本：
操作系统：

[ ] 插件加载成功
[ ] Service Worker 启动
[ ] Popup 显示正常
[ ] 书签数量：X
[ ] 访问追踪工作
[ ] 搜索功能正常
[ ] 排序功能正常

问题：
-

建议：
-
```

---

**准备好开始测试了吗？** 按照上述步骤操作，并记录任何问题！
