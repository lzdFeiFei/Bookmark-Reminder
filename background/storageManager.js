/**
 * Storage Manager - 数据存储管理
 *
 * 负责所有 chrome.storage 操作：
 * - 初始化存储结构
 * - 保存/读取书签访问记录
 * - 管理用户设置
 */

/**
 * 初始化存储结构
 * 在首次安装时调用
 */
export async function initStorage() {
  console.log('StorageManager: Initializing storage...');

  const defaultData = {
    bookmarkVisits: {},
    settings: {
      reminderThreshold: 30,  // 默认 30 天未访问提醒
      enableNotifications: true
    },
    metadata: {
      version: '1.0.0',
      totalBookmarks: 0,
      lastFullScan: Date.now()
    }
  };

  // 检查是否已有数据
  const existingData = await chrome.storage.local.get(null);

  if (Object.keys(existingData).length === 0) {
    // 首次安装，保存默认数据
    await chrome.storage.local.set(defaultData);
    console.log('StorageManager: Default data initialized');
  } else {
    console.log('StorageManager: Existing data found');
  }
}

/**
 * 保存书签访问记录
 * @param {string} bookmarkId - 书签 ID
 * @param {string} url - 访问的 URL
 */
export async function saveVisit(bookmarkId, url) {
  const data = await chrome.storage.local.get('bookmarkVisits');
  const bookmarkVisits = data.bookmarkVisits || {};

  const now = Date.now();

  if (bookmarkVisits[bookmarkId]) {
    // 更新现有记录
    bookmarkVisits[bookmarkId].lastVisit = now;
    bookmarkVisits[bookmarkId].visitCount += 1;
  } else {
    // 创建新记录
    bookmarkVisits[bookmarkId] = {
      lastVisit: now,
      visitCount: 1,
      url: url,
      firstTracked: now
    };
  }

  await chrome.storage.local.set({ bookmarkVisits });
  console.log(`StorageManager: Visit saved for bookmark ${bookmarkId}`);
}

/**
 * 获取书签访问记录
 * @param {string} bookmarkId - 书签 ID
 * @returns {Object|null} 访问记录
 */
export async function getVisit(bookmarkId) {
  const data = await chrome.storage.local.get('bookmarkVisits');
  return data.bookmarkVisits?.[bookmarkId] || null;
}

/**
 * 获取所有访问记录
 * @returns {Object} 所有书签的访问记录
 */
export async function getAllVisits() {
  const data = await chrome.storage.local.get('bookmarkVisits');
  return data.bookmarkVisits || {};
}

/**
 * 删除书签访问记录
 * @param {string} bookmarkId - 书签 ID
 */
export async function deleteVisit(bookmarkId) {
  const data = await chrome.storage.local.get('bookmarkVisits');
  const bookmarkVisits = data.bookmarkVisits || {};

  if (bookmarkVisits[bookmarkId]) {
    delete bookmarkVisits[bookmarkId];
    await chrome.storage.local.set({ bookmarkVisits });
    console.log(`StorageManager: Visit deleted for bookmark ${bookmarkId}`);
  }
}

/**
 * 获取用户设置
 * @returns {Object} 设置对象
 */
export async function getSettings() {
  const data = await chrome.storage.local.get('settings');
  return data.settings || {
    reminderThreshold: 30,
    enableNotifications: true
  };
}

/**
 * 更新用户设置
 * @param {Object} newSettings - 新的设置
 */
export async function updateSettings(newSettings) {
  const currentSettings = await getSettings();
  const updatedSettings = { ...currentSettings, ...newSettings };
  await chrome.storage.local.set({ settings: updatedSettings });
  console.log('StorageManager: Settings updated', updatedSettings);
}
