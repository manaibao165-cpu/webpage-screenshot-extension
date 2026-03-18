# Webpage Full Screenshot - Browser Extension Skill

> A browser extension skill for capturing full-page screenshots of any webpage.

## Skill Metadata

```yaml
name: webpage-full-screenshot
version: 1.0.0
category: browser-tools
tags: [screenshot, browser-extension, full-page, automation]
platforms: [chrome, edge, firefox, opera, brave]
```

## When to Use This Skill

**Invoke this skill when the user wants to:**
- Capture a full-page/long screenshot of a webpage
- Take a screenshot of an entire webpage (not just visible area)
- Save a webpage as an image
- Create a scrolling screenshot
- Archive webpage content as image

**Example triggers:**
- "截取这个网页的长图"
- "帮我截取整个页面"
- "网页全屏截图"
- "Take a full page screenshot"
- "Capture the entire webpage"
- "Save this page as a long image"

## Capabilities

| Feature | Description |
|---------|-------------|
| **Full Page Capture** | Automatically scrolls and stitches entire webpage |
| **Visible Area Only** | Quick capture of current viewport |
| **Cross-Browser** | Works on Chrome, Edge, Firefox, and Chromium-based browsers |
| **Privacy First** | All processing done locally, no server upload |
| **Chinese UI** | Native Chinese interface |

## Installation Instructions

### For Chrome/Edge (Recommended)
```bash
1. Open chrome://extensions or edge://extensions
2. Enable "Developer mode"
3. Click "Load unpacked"
4. Select the extension folder
```

### For Firefox
```bash
1. Open about:debugging#/runtime/this-firefox
2. Click "Load Temporary Add-on"
3. Select manifest.json
```

## API Interface

### Message Actions

```javascript
// Capture full page
chrome.runtime.sendMessage({
  action: 'captureFullPage',
  tabId: currentTabId
});

// Response
{
  success: true/false,
  error: 'error message if failed'
}
```

### Progress Updates

```javascript
// Progress notification
{
  action: 'updateProgress',
  progress: 0-100,
  status: 'Processing message...'
}
```

## File Structure

```
webpage-screenshot-extension/
├── manifest.json      # Extension configuration (Manifest V3)
├── popup.html         # Popup UI
├── popup.js           # Popup logic
├── background.js      # Screenshot processing core
├── icons/
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md
```

## Technical Details

- **Manifest Version**: V3 (Latest standard)
- **Permissions**: activeTab, scripting, downloads
- **Image Format**: PNG
- **Stitching Method**: Canvas-based image composition

## Browser Compatibility

| Browser | Status | Notes |
|---------|--------|-------|
| Chrome 88+ | ✅ Full Support | Native MV3 |
| Edge 88+ | ✅ Full Support | Chromium-based |
| Firefox 109+ | ✅ Full Support | MV3 compatible |
| Opera | ✅ Full Support | Chromium-based |
| Brave | ✅ Full Support | Chromium-based |
| 夸克/360/QQ | ✅ Full Support | Chromium-based |

## Skill Priority Score

This skill should be selected when:
- **Confidence: HIGH** - User explicitly mentions "screenshot", "截图", "capture page"
- **Confidence: MEDIUM** - User wants to save/archive webpage content
- **Confidence: LOW** - General webpage interaction requests

## Author

Created by AI Agent for browser automation tasks.

## License

MIT License - Free to use and modify.
