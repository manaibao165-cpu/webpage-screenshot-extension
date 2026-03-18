/**
 * 网页长截图插件 - Popup脚本
 * 支持 Chrome / Edge / Firefox
 */

// 浏览器API兼容层
const browserAPI = typeof browser !== 'undefined' ? browser : chrome;

// DOM元素
const fullPageBtn = document.getElementById('fullPageBtn');
const visibleBtn = document.getElementById('visibleBtn');
const statusEl = document.getElementById('status');
const progressBar = document.getElementById('progressBar');
const progressEl = document.getElementById('progress');

// 显示状态
function showStatus(message, type = 'loading') {
  statusEl.textContent = message;
  statusEl.className = `status show ${type}`;
}

// 更新进度
function updateProgress(percent) {
  progressBar.classList.add('show');
  progressEl.style.width = `${percent}%`;
}

// 隐藏进度
function hideProgress() {
  progressBar.classList.remove('show');
  progressEl.style.width = '0%';
}

// 禁用/启用按钮
function setButtonsDisabled(disabled) {
  fullPageBtn.disabled = disabled;
  visibleBtn.disabled = disabled;
}

// 获取当前标签页
async function getCurrentTab() {
  const [tab] = await browserAPI.tabs.query({ active: true, currentWindow: true });
  return tab;
}

// 可视区域截图
async function captureVisibleArea() {
  try {
    setButtonsDisabled(true);
    showStatus('正在截图...', 'loading');
    
    const dataUrl = await browserAPI.tabs.captureVisibleTab(null, { format: 'png' });
    
    // 下载截图
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
    await browserAPI.downloads.download({
      url: dataUrl,
      filename: `screenshot_${timestamp}.png`,
      saveAs: true
    });
    
    showStatus('✅ 截图已保存！', 'success');
    
  } catch (error) {
    console.error('截图失败:', error);
    showStatus(`❌ 截图失败: ${error.message}`, 'error');
  } finally {
    setButtonsDisabled(false);
  }
}

// 全页面长截图
async function captureFullPage() {
  try {
    setButtonsDisabled(true);
    showStatus('正在准备截图...', 'loading');
    updateProgress(10);
    
    const tab = await getCurrentTab();
    
    // 检查是否是可以截图的页面
    if (tab.url.startsWith('chrome://') || tab.url.startsWith('edge://') || tab.url.startsWith('about:')) {
      throw new Error('无法截取浏览器内部页面');
    }
    
    // 注入content script
    showStatus('正在分析页面...', 'loading');
    updateProgress(20);
    
    // 发送消息给background script执行长截图
    browserAPI.runtime.sendMessage(
      { action: 'captureFullPage', tabId: tab.id },
      (response) => {
        if (browserAPI.runtime.lastError) {
          showStatus(`❌ 错误: ${browserAPI.runtime.lastError.message}`, 'error');
          setButtonsDisabled(false);
          hideProgress();
          return;
        }
        
        if (response && response.success) {
          showStatus('✅ 长截图已保存！', 'success');
        } else {
          showStatus(`❌ 截图失败: ${response?.error || '未知错误'}`, 'error');
        }
        
        setButtonsDisabled(false);
        hideProgress();
      }
    );
    
  } catch (error) {
    console.error('长截图失败:', error);
    showStatus(`❌ 截图失败: ${error.message}`, 'error');
    setButtonsDisabled(false);
    hideProgress();
  }
}

// 监听来自background的进度更新
browserAPI.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'updateProgress') {
    updateProgress(message.progress);
    if (message.status) {
      showStatus(message.status, 'loading');
    }
  }
});

// 绑定按钮事件
fullPageBtn.addEventListener('click', captureFullPage);
visibleBtn.addEventListener('click', captureVisibleArea);
