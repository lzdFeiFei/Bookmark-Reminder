# 图标文件说明

此目录需要包含以下图标文件：

- `icon16.png` - 16x16 像素（工具栏图标）
- `icon48.png` - 48x48 像素（扩展管理页面）
- `icon128.png` - 128x128 像素（Chrome Web Store）

## 临时解决方案

在开发阶段，如果没有图标文件，Chrome 会显示默认占位符图标。

## 创建图标

您可以使用以下工具创建图标：

1. **在线工具**：
   - [Favicon Generator](https://favicon.io/)
   - [RealFaviconGenerator](https://realfavicongenerator.net/)

2. **设计工具**：
   - Figma
   - Canva
   - Adobe Illustrator

3. **图标建议**：
   - 使用书签相关的图标（📚、🔖）
   - 简洁明了，易于识别
   - 在小尺寸下仍清晰可见

## 快速创建占位符图标（命令行）

如果您的系统安装了 ImageMagick，可以使用以下命令创建简单的占位符图标：

```bash
# 创建纯色占位符
convert -size 16x16 xc:#667eea icon16.png
convert -size 48x48 xc:#667eea icon48.png
convert -size 128x128 xc:#667eea icon128.png
```

## 注意事项

- 图标文件必须是 PNG 格式
- 确保图标背景透明
- 图标应该在浅色和深色背景下都清晰可见
