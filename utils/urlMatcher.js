/**
 * URL Matcher - URL 匹配工具
 *
 * 提供多层 URL 匹配策略：
 * 1. 精确匹配
 * 2. 标准化匹配（去除协议差异、www、尾部斜杠）
 * 3. 域名匹配
 */

/**
 * 标准化 URL
 * @param {string} url - 原始 URL
 * @returns {string} 标准化后的 URL
 */
export function normalizeUrl(url) {
  try {
    const urlObj = new URL(url);

    // 统一使用 https
    urlObj.protocol = 'https:';

    // 去除 www 前缀
    if (urlObj.hostname.startsWith('www.')) {
      urlObj.hostname = urlObj.hostname.substring(4);
    }

    // 去除尾部斜杠
    let pathname = urlObj.pathname;
    if (pathname.endsWith('/') && pathname.length > 1) {
      pathname = pathname.slice(0, -1);
    }
    urlObj.pathname = pathname;

    // 去除查询参数和片段（可选，根据需求调整）
    // urlObj.search = '';
    // urlObj.hash = '';

    return urlObj.href;
  } catch (error) {
    console.warn('URLMatcher: Invalid URL', url, error);
    return url;
  }
}

/**
 * 精确匹配
 * @param {string} url1 - URL 1
 * @param {string} url2 - URL 2
 * @returns {boolean} 是否匹配
 */
export function exactMatch(url1, url2) {
  return url1 === url2;
}

/**
 * 标准化匹配
 * @param {string} url1 - URL 1
 * @param {string} url2 - URL 2
 * @returns {boolean} 是否匹配
 */
export function standardMatch(url1, url2) {
  const normalized1 = normalizeUrl(url1);
  const normalized2 = normalizeUrl(url2);

  // 完全匹配
  if (normalized1 === normalized2) {
    return true;
  }

  // 忽略查询参数的匹配
  try {
    const urlObj1 = new URL(normalized1);
    const urlObj2 = new URL(normalized2);

    urlObj1.search = '';
    urlObj1.hash = '';
    urlObj2.search = '';
    urlObj2.hash = '';

    return urlObj1.href === urlObj2.href;
  } catch (error) {
    return false;
  }
}

/**
 * 域名匹配
 * @param {string} url1 - URL 1
 * @param {string} url2 - URL 2
 * @returns {boolean} 是否匹配
 */
export function domainMatch(url1, url2) {
  try {
    const urlObj1 = new URL(url1);
    const urlObj2 = new URL(url2);

    // 去除 www 前缀后比较
    const hostname1 = urlObj1.hostname.replace(/^www\./, '');
    const hostname2 = urlObj2.hostname.replace(/^www\./, '');

    return hostname1 === hostname2;
  } catch (error) {
    return false;
  }
}

/**
 * 主匹配函数
 * 按优先级尝试多种匹配策略
 * @param {string} bookmarkUrl - 书签 URL
 * @param {string} visitUrl - 访问的 URL
 * @returns {boolean} 是否匹配
 */
export function matchUrl(bookmarkUrl, visitUrl) {
  // 1. 精确匹配（最高优先级）
  if (exactMatch(bookmarkUrl, visitUrl)) {
    return true;
  }

  // 2. 标准化匹配
  if (standardMatch(bookmarkUrl, visitUrl)) {
    return true;
  }

  // 3. 域名匹配（可选，较宽松）
  // 注释掉以提高准确性，如需启用可以打开
  // if (domainMatch(bookmarkUrl, visitUrl)) {
  //   return true;
  // }

  return false;
}
