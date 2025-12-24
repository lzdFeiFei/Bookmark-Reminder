/**
 * Date Utilities - 日期处理工具
 *
 * 提供日期计算和格式化功能
 */

/**
 * 计算距离现在的天数
 * @param {number} timestamp - 时间戳（毫秒）
 * @returns {number} 天数
 */
export function getDaysSince(timestamp) {
  if (!timestamp) {
    return Infinity;  // 从未访问
  }

  const now = Date.now();
  const diffMs = now - timestamp;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  return diffDays;
}

/**
 * 格式化时间戳为可读字符串
 * @param {number} timestamp - 时间戳（毫秒）
 * @returns {string} 格式化的日期字符串
 */
export function formatDate(timestamp) {
  if (!timestamp) {
    return '从未访问';
  }

  const date = new Date(timestamp);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

/**
 * 格式化为相对时间描述
 * @param {number} timestamp - 时间戳（毫秒）
 * @returns {string} 相对时间描述
 */
export function formatRelativeTime(timestamp) {
  if (!timestamp) {
    return '从未访问';
  }

  const days = getDaysSince(timestamp);

  if (days === 0) {
    return '今天';
  } else if (days === 1) {
    return '昨天';
  } else if (days < 7) {
    return `${days} 天前`;
  } else if (days < 30) {
    const weeks = Math.floor(days / 7);
    return `${weeks} 周前`;
  } else if (days < 365) {
    const months = Math.floor(days / 30);
    return `${months} 个月前`;
  } else {
    const years = Math.floor(days / 365);
    return `${years} 年前`;
  }
}

/**
 * 根据天数获取颜色类名
 * @param {number} days - 天数
 * @returns {string} 颜色类名
 */
export function getColorClass(days) {
  if (days <= 7) {
    return 'status-recent';      // 绿色
  } else if (days <= 30) {
    return 'status-moderate';    // 黄色
  } else if (days <= 90) {
    return 'status-old';         // 橙色
  } else {
    return 'status-very-old';    // 红色
  }
}
