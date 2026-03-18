/**
 * 网页长截图插件 - Background Service Worker
 * 负责处理长截图的核心逻辑
 * 支持 Chrome / Edge / Firefox
 */

// 浏览器API兼容层
const browserAPI = typeof browser !== 'undefined' ? browser : chrome;

// 监听来自popup的消息
browserAPI.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'captureFullPage') {
    captureFullPage(message.tabId)
      .then(result => sendResponse(result))
      .catch(error => sendResponse({ success: false, error: error.message }));
    return true; // 保持消息通道开放
  }
});

/**
 * 执行全页面长截图
 */
async function captureFullPage(tabId) {
  try {
    // 先注入content script获取页面尺寸
    const [{ result: pageInfo }] = await browserAPI.scripting.executeScript({
      target: { tabId },
      func: getPageInfo
    });
    
    if (!pageInfo) {
      throw new Error('无法获取页面信息');
    }
    
    const { scrollWidth, scrollHeight, viewportWidth, viewportHeight, devicePixelRatio } = pageInfo;
    
    // 计算需要截取的次数
    const totalHeight = scrollHeight;
    const captureHeight = viewportHeight;
    const captures = Math.ceil(totalHeight / captureHeight);
    
    // 存储所有截图
    const screenshots = [];
    
    // 通知popup进度
    notifyProgress(tabId, 30, `准备截取 ${captures} 张图片...`);
    
    // 保存原始滚动位置
    await browserAPI.scripting.executeScript({
      target: { tabId },
      func: () => {
        window.__originalScrollY = window.scrollY;
      }
    });
    
    // 逐段截图
    for (let i = 0; i < captures; i++) {
      const scrollY = i * captureHeight;
      const isLast = i === captures - 1;
      
      // 滚动到指定位置
      await browserAPI.scripting.executeScript({
        target: { tabId },
        func: (y) => window.scrollTo(0, y),
        args: [scrollY]
      });
      
      // 等待页面渲染
      await sleep(150);
      
      // 截取当前视口
      const dataUrl = await browserAPI.tabs.captureVisibleTab(null, { format: 'png' });
      
      // 计算实际高度（最后一张可能不满）
      let height = captureHeight;
      if (isLast) {
        height = totalHeight - scrollY;
      }
      
      screenshots.push({
        dataUrl,
        y: scrollY,
        height,
        viewportHeight: captureHeight
      });
      
      // 更新进度
      const progress = 30 + Math.floor((i + 1) / captures * 50);
      notifyProgress(tabId, progress, `截取中 ${i + 1}/${captures}...`);
    }
    
    // 恢复原始滚动位置
    await browserAPI.scripting.executeScript({
      target: { tabId },
      func: () => {
        window.scrollTo(0, window.__originalScrollY || 0);
      }
    });
    
    notifyProgress(tabId, 85, '正在拼接图片...');
    
    // 使用OffscreenDocument拼接图片
    const finalImage = await stitchImages(screenshots, scrollWidth, totalHeight, devicePixelRatio);
    
    notifyProgress(tabId, 95, '正在保存...');
    
    // 下载最终图片
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
    await browserAPI.downloads.download({
      url: finalImage,
      filename: `fullpage_screenshot_${timestamp}.png`,
      saveAs: true
    });
    
    notifyProgress(tabId, 100, '完成！');
    
    return { success: true };
    
  } catch (error) {
    console.error('长截图失败:', error);
    return { success: false, error: error.message };
  }
}

/**
 * 获取页面信息的函数（在页面上下文执行）
 */
function getPageInfo() {
  return {
    scrollWidth: Math.max(
      document.body.scrollWidth,
      document.documentElement.scrollWidth
    ),
    scrollHeight: Math.max(
      document.body.scrollHeight,
      document.documentElement.scrollHeight
    ),
    viewportWidth: window.innerWidth,
    viewportHeight: window.innerHeight,
    devicePixelRatio: window.devicePixelRatio || 1
  };
}

/**
 * 拼接图片
 */
async function stitchImages(screenshots, width, height, dpr) {
  // 创建一个离屏canvas来拼接图片
  const canvas = new OffscreenCanvas(width * dpr, height * dpr);
  const ctx = canvas.getContext('2d');
  
  // 设置白色背景
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // 逐张绘制
  for (const shot of screenshots) {
    const img = await loadImage(shot.dataUrl);
    
    // 计算绘制位置
    const drawY = shot.y * dpr;
    
    // 如果是最后一张，可能需要裁剪
    const sourceHeight = shot.height * dpr;
    const drawHeight = shot.height * dpr;
    
    // 从图片底部开始裁剪（如果需要）
    const sourceY = (shot.viewportHeight - shot.height) * dpr;
    
    if (shot.height < shot.viewportHeight) {
      // 最后一张不完整的，从底部裁剪
      ctx.drawImage(
        img,
        0, sourceY, img.width, sourceHeight,
        0, drawY, img.width, drawHeight
      );
    } else {
      ctx.drawImage(img, 0, drawY);
    }
  }
  
  // 转换为blob
  const blob = await canvas.convertToBlob({ type: 'image/png' });
  
  // 转换为data URL
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.readAsDataURL(blob);
  });
}

/**
 * 加载图片
 */
function loadImage(dataUrl) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = dataUrl;
  });
}

/**
 * 通知popup进度更新
 */
function notifyProgress(tabId, progress, status) {
  browserAPI.runtime.sendMessage({
    action: 'updateProgress',
    progress,
    status
  }).catch(() => {
    // popup可能已关闭，忽略错误
  });
}

/**
 * 延迟函数
 */
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
