# 📸 网页长截图 - 浏览器扩展

<p align="center">
  <img src="icons/icon128.png" alt="Logo" width="80" height="80">
</p>

<p align="center">
  <strong>一键截取完整网页长图</strong><br>
  支持 Chrome / Edge / Firefox 及所有 Chromium 内核浏览器
</p>

<p align="center">
  <a href="#功能特点">功能特点</a> •
  <a href="#安装方法">安装方法</a> •
  <a href="#使用说明">使用说明</a> •
  <a href="#浏览器兼容性">兼容性</a>
</p>

---

## ✨ 功能特点

| 功能 | 说明 |
|------|------|
| 📜 **全页面长截图** | 自动滚动截取整个网页并拼接成长图 |
| 🖼️ **可视区域截图** | 快速截取当前可见区域 |
| 🔒 **隐私安全** | 纯本地处理，图片不上传服务器 |
| 🌐 **跨浏览器** | 支持所有主流浏览器 |
| 🎨 **中文界面** | 原生中文UI设计 |

## 📦 安装方法

### Chrome / Edge / 360 / 夸克 / QQ浏览器

1. 下载本项目并解压
2. 打开浏览器扩展页面：
   - Chrome: `chrome://extensions`
   - Edge: `edge://extensions`
3. 开启右上角 **"开发者模式"**
4. 点击 **"加载已解压的扩展程序"**
5. 选择本项目文件夹
6. 完成！工具栏会出现插件图标

### Firefox

1. 打开 `about:debugging#/runtime/this-firefox`
2. 点击 **"临时载入附加组件"**
3. 选择 `manifest.json` 文件

## 🚀 使用说明

1. 打开任意网页
2. 点击工具栏的插件图标
3. 选择截图模式：
   - **📜 全页面长截图** - 截取整个网页
   - **🖼️ 仅可视区域** - 只截当前屏幕
4. 等待处理完成
5. 选择保存位置

## 🌍 浏览器兼容性

| 浏览器 | 状态 | 备注 |
|--------|------|------|
| Chrome 88+ | ✅ 完全支持 | 推荐 |
| Edge 88+ | ✅ 完全支持 | 推荐 |
| Firefox 109+ | ✅ 完全支持 | |
| Opera | ✅ 支持 | Chromium内核 |
| Brave | ✅ 支持 | Chromium内核 |
| 夸克浏览器 | ✅ 支持 | Chromium内核 |
| 360浏览器 | ✅ 支持 | Chromium内核 |
| QQ浏览器 | ✅ 支持 | Chromium内核 |
| 搜狗浏览器 | ✅ 支持 | Chromium内核 |

## 📁 项目结构

```
webpage-screenshot-extension/
├── manifest.json      # 扩展配置文件 (Manifest V3)
├── popup.html         # 弹窗界面
├── popup.js           # 弹窗逻辑
├── background.js      # 截图核心处理
├── icons/             # 图标资源
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
├── SKILL.md           # Agent Skill 描述
└── README.md          # 说明文档
```

## 🔧 技术细节

- **Manifest 版本**: V3 (最新标准)
- **权限**: activeTab, scripting, downloads
- **截图格式**: PNG
- **拼接方式**: Canvas 图像合成

## 🤖 Agent Skill 集成

本扩展已适配 AI Agent 调用，详见 [SKILL.md](SKILL.md)。

**触发关键词**:
- 中文: 截图、长截图、网页截图、全页面截图
- English: screenshot, full page capture, webpage screenshot

## 📄 开源协议

MIT License - 自由使用和修改

## 🙏 致谢

感谢所有使用和反馈的用户！

---

<p align="center">
  Made with ❤️ for better web experience
</p>
