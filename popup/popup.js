/**
 * Popup JavaScript - UI 逻辑
 *
 * 负责：
 * - 加载书签和访问数据
 * - 渲染书签列表
 * - 处理搜索和排序
 * - 处理用户交互
 */

import { getDaysSince, formatRelativeTime, getColorClass } from '../utils/dateUtils.js';

// DOM 元素
const bookmarkListEl = document.getElementById('bookmarkList');
const searchInputEl = document.getElementById('searchInput');
const sortSelectEl = document.getElementById('sortSelect');
const totalCountEl = document.getElementById('totalCount');
const unvisitedCountEl = document.getElementById('unvisitedCount');
const loadingStateEl = document.getElementById('loadingState');
const emptyStateEl = document.getElementById('emptyState');
const errorStateEl = document.getElementById('errorState');
const retryButtonEl = document.getElementById('retryButton');
const settingsButtonEl = document.getElementById('settingsButton');

// 数据
let allBookmarks = [];
let bookmarkVisits = {};
let currentQuery = '';
let currentSort = 'days-desc';

/**
 * 初始化 Popup
 */
async function init() {
  console.log('Popup: Initializing...');

  // 显示加载状态
  showLoading();

  try {
    // 加载数据
    await loadData();

    // 渲染列表
    renderBookmarkList();

    // 绑定事件监听器
    bindEventListeners();

    console.log('Popup: Initialization completed');
  } catch (error) {
    console.error('Popup: Initialization failed', error);
    showError();
  }
}

/**
 * 加载数据
 */
async function loadData() {
  console.log('Popup: Loading data...');

  // 获取所有书签
  const bookmarkTreeNodes = await chrome.bookmarks.getTree();
  allBookmarks = extractBookmarks(bookmarkTreeNodes);

  // 获取访问记录
  const data = await chrome.storage.local.get('bookmarkVisits');
  bookmarkVisits = data.bookmarkVisits || {};

  console.log(`Popup: Loaded ${allBookmarks.length} bookmarks`);
}

/**
 * 递归提取所有书签
 */
function extractBookmarks(nodes) {
  const bookmarks = [];

  function traverse(nodes) {
    for (const node of nodes) {
      if (node.url) {
        bookmarks.push(node);
      }
      if (node.children) {
        traverse(node.children);
      }
    }
  }

  traverse(nodes);
  return bookmarks;
}

/**
 * 渲染书签列表
 */
function renderBookmarkList() {
  // 过滤和排序
  let filteredBookmarks = filterBookmarks(allBookmarks, currentQuery);
  filteredBookmarks = sortBookmarks(filteredBookmarks, currentSort);

  // 更新统计
  updateStats(allBookmarks.length, filteredBookmarks.length);

  // 清空列表
  bookmarkListEl.innerHTML = '';

  if (filteredBookmarks.length === 0) {
    showEmpty();
    return;
  }

  // 渲染书签项
  filteredBookmarks.forEach(bookmark => {
    const bookmarkItem = createBookmarkItem(bookmark);
    bookmarkListEl.appendChild(bookmarkItem);
  });

  showList();
}

/**
 * 创建书签项 DOM 元素
 */
function createBookmarkItem(bookmark) {
  const visit = bookmarkVisits[bookmark.id];
  const days = getDaysSince(visit?.lastVisit);
  const relativeTime = formatRelativeTime(visit?.lastVisit);
  const colorClass = getColorClass(days);
  const visitCount = visit?.visitCount || 0;

  const item = document.createElement('div');
  item.className = 'bookmark-item';
  item.dataset.bookmarkId = bookmark.id;

  item.innerHTML = `
    <div class="bookmark-icon">
      <img src="chrome://favicon/${bookmark.url}" alt="" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22><text y=%2212%22 font-size=%2212%22>🔖</text></svg>'">
    </div>
    <div class="bookmark-content">
      <div class="bookmark-title" title="${escapeHtml(bookmark.title)}">
        ${escapeHtml(bookmark.title) || '无标题'}
      </div>
      <div class="bookmark-url" title="${escapeHtml(bookmark.url)}">
        ${escapeHtml(bookmark.url)}
      </div>
      <div class="bookmark-meta">
        <span class="visit-time">最后访问：${relativeTime}</span>
        <span class="visit-count">访问 ${visitCount} 次</span>
      </div>
    </div>
    <div class="bookmark-badge ${colorClass}">
      ${days === Infinity ? '从未' : days + '天'}
    </div>
  `;

  // 点击打开书签
  item.addEventListener('click', () => {
    chrome.tabs.create({ url: bookmark.url });
  });

  return item;
}

/**
 * 过滤书签
 */
function filterBookmarks(bookmarks, query) {
  if (!query) {
    return bookmarks;
  }

  const lowerQuery = query.toLowerCase();

  return bookmarks.filter(bookmark => {
    const titleMatch = bookmark.title?.toLowerCase().includes(lowerQuery);
    const urlMatch = bookmark.url?.toLowerCase().includes(lowerQuery);
    return titleMatch || urlMatch;
  });
}

/**
 * 排序书签
 */
function sortBookmarks(bookmarks, sortType) {
  const sorted = [...bookmarks];

  switch (sortType) {
    case 'days-desc':
      // 未访问时间降序（最久未访问在前）
      sorted.sort((a, b) => {
        const daysA = getDaysSince(bookmarkVisits[a.id]?.lastVisit);
        const daysB = getDaysSince(bookmarkVisits[b.id]?.lastVisit);
        return daysB - daysA;
      });
      break;

    case 'days-asc':
      // 未访问时间升序（最近访问在前）
      sorted.sort((a, b) => {
        const daysA = getDaysSince(bookmarkVisits[a.id]?.lastVisit);
        const daysB = getDaysSince(bookmarkVisits[b.id]?.lastVisit);
        return daysA - daysB;
      });
      break;

    case 'visits-desc':
      // 访问次数降序
      sorted.sort((a, b) => {
        const countA = bookmarkVisits[a.id]?.visitCount || 0;
        const countB = bookmarkVisits[b.id]?.visitCount || 0;
        return countB - countA;
      });
      break;

    case 'visits-asc':
      // 访问次数升序
      sorted.sort((a, b) => {
        const countA = bookmarkVisits[a.id]?.visitCount || 0;
        const countB = bookmarkVisits[b.id]?.visitCount || 0;
        return countA - countB;
      });
      break;

    case 'title-asc':
      // 标题升序 A-Z
      sorted.sort((a, b) => {
        return (a.title || '').localeCompare(b.title || '');
      });
      break;

    case 'title-desc':
      // 标题降序 Z-A
      sorted.sort((a, b) => {
        return (b.title || '').localeCompare(a.title || '');
      });
      break;
  }

  return sorted;
}

/**
 * 更新统计信息
 */
function updateStats(total, filtered) {
  totalCountEl.textContent = total;

  // 计算未访问书签数（30天以上未访问）
  const threshold = 30;
  const unvisitedCount = allBookmarks.filter(bookmark => {
    const days = getDaysSince(bookmarkVisits[bookmark.id]?.lastVisit);
    return days >= threshold;
  }).length;

  unvisitedCountEl.textContent = unvisitedCount;
}

/**
 * 绑定事件监听器
 */
function bindEventListeners() {
  // 搜索输入（防抖）
  let searchTimeout;
  searchInputEl.addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      currentQuery = e.target.value.trim();
      renderBookmarkList();
    }, 300);
  });

  // 排序选择
  sortSelectEl.addEventListener('change', (e) => {
    currentSort = e.target.value;
    renderBookmarkList();
  });

  // 重试按钮
  retryButtonEl.addEventListener('click', () => {
    init();
  });

  // 设置按钮
  settingsButtonEl.addEventListener('click', () => {
    // TODO: 打开设置页面
    alert('设置功能即将推出！');
  });
}

/**
 * 显示状态切换
 */
function showLoading() {
  loadingStateEl.style.display = 'flex';
  bookmarkListEl.style.display = 'none';
  emptyStateEl.style.display = 'none';
  errorStateEl.style.display = 'none';
}

function showList() {
  loadingStateEl.style.display = 'none';
  bookmarkListEl.style.display = 'block';
  emptyStateEl.style.display = 'none';
  errorStateEl.style.display = 'none';
}

function showEmpty() {
  loadingStateEl.style.display = 'none';
  bookmarkListEl.style.display = 'none';
  emptyStateEl.style.display = 'flex';
  errorStateEl.style.display = 'none';
}

function showError() {
  loadingStateEl.style.display = 'none';
  bookmarkListEl.style.display = 'none';
  emptyStateEl.style.display = 'none';
  errorStateEl.style.display = 'flex';
}

/**
 * HTML 转义
 */
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// 初始化
init();
