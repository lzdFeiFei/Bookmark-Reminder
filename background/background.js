/**
 * Bookmark Reminder - Background Service Worker
 *
 * 主要职责：
 * - 监听插件安装和启动事件
 * - 监听标签页活动（访问追踪）
 * - 监听书签变更事件
 * - 协调书签追踪和存储管理
 */

import { initStorage } from './storageManager.js';
import { initBookmarkTracker, trackVisit } from './bookmarkTracker.js';

console.log('Bookmark Reminder: Service Worker started');

// 插件安装或更新时触发
chrome.runtime.onInstalled.addListener(async (details) => {
  console.log('Bookmark Reminder: onInstalled', details.reason);

  if (details.reason === 'install') {
    // 首次安装：初始化存储和同步书签
    await initStorage();
    await initBookmarkTracker();
    console.log('Bookmark Reminder: Initial setup completed');
  } else if (details.reason === 'update') {
    // 更新：可能需要数据迁移
    console.log('Bookmark Reminder: Extension updated');
  }
});

// 监听标签页更新（页面加载完成）
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url) {
    // 追踪访问
    trackVisit(tab.url);
  }
});

// 监听标签页激活
chrome.tabs.onActivated.addListener(async (activeInfo) => {
  const tab = await chrome.tabs.get(activeInfo.tabId);
  if (tab.url) {
    trackVisit(tab.url);
  }
});

// 监听书签创建
chrome.bookmarks.onCreated.addListener((id, bookmark) => {
  console.log('Bookmark created:', bookmark);
  // TODO: 添加新书签到追踪系统
});

// 监听书签删除
chrome.bookmarks.onRemoved.addListener((id, removeInfo) => {
  console.log('Bookmark removed:', id);
  // TODO: 清理已删除书签的访问数据
});

// 监听书签修改
chrome.bookmarks.onChanged.addListener((id, changeInfo) => {
  console.log('Bookmark changed:', id, changeInfo);
  // TODO: 更新书签信息
});
