/**
 * Bookmark Tracker - 书签追踪器
 *
 * 负责：
 * - 获取和索引所有书签
 * - 匹配访问 URL 与书签
 * - 触发访问记录保存
 */

import { matchUrl } from '../utils/urlMatcher.js';
import { saveVisit } from './storageManager.js';

// 书签索引：URL -> Bookmark ID
let bookmarkIndex = new Map();

/**
 * 初始化书签追踪器
 * 扫描所有书签并建立索引
 */
export async function initBookmarkTracker() {
  console.log('BookmarkTracker: Initializing...');

  const bookmarks = await getAllBookmarks();
  buildBookmarkIndex(bookmarks);

  console.log(`BookmarkTracker: Indexed ${bookmarkIndex.size} bookmarks`);
}

/**
 * 递归获取所有书签
 * @returns {Array} 书签数组
 */
export async function getAllBookmarks() {
  const bookmarkTreeNodes = await chrome.bookmarks.getTree();
  const bookmarks = [];

  function traverse(nodes) {
    for (const node of nodes) {
      if (node.url) {
        // 这是一个书签（而不是文件夹）
        bookmarks.push(node);
      }
      if (node.children) {
        traverse(node.children);
      }
    }
  }

  traverse(bookmarkTreeNodes);
  return bookmarks;
}

/**
 * 构建书签索引
 * @param {Array} bookmarks - 书签数组
 */
function buildBookmarkIndex(bookmarks) {
  bookmarkIndex.clear();

  for (const bookmark of bookmarks) {
    if (bookmark.url) {
      bookmarkIndex.set(bookmark.url, bookmark.id);
    }
  }
}

/**
 * 根据 URL 查找书签
 * @param {string} url - 访问的 URL
 * @returns {string|null} 书签 ID 或 null
 */
export function findBookmarkByUrl(url) {
  // 首先尝试精确匹配
  if (bookmarkIndex.has(url)) {
    return bookmarkIndex.get(url);
  }

  // 尝试使用 URL 匹配器进行模糊匹配
  for (const [bookmarkUrl, bookmarkId] of bookmarkIndex.entries()) {
    if (matchUrl(bookmarkUrl, url)) {
      return bookmarkId;
    }
  }

  return null;
}

/**
 * 追踪 URL 访问
 * @param {string} url - 访问的 URL
 */
export async function trackVisit(url) {
  // 过滤掉特殊页面
  if (!url || url.startsWith('chrome://') || url.startsWith('chrome-extension://')) {
    return;
  }

  const bookmarkId = findBookmarkByUrl(url);

  if (bookmarkId) {
    console.log(`BookmarkTracker: Bookmark visited - ${url}`);
    await saveVisit(bookmarkId, url);
  }
}

/**
 * 重新同步书签
 * 在书签变更时调用
 */
export async function syncBookmarks() {
  console.log('BookmarkTracker: Syncing bookmarks...');
  const bookmarks = await getAllBookmarks();
  buildBookmarkIndex(bookmarks);
  console.log(`BookmarkTracker: Sync completed, ${bookmarkIndex.size} bookmarks indexed`);
}
