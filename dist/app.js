Warning: truncated output (original token count: 341190)
... 316183 bytes omitted ...

/* OneBox 2.0 — dependency-free, mobile-first PWA application layer. */
/* Pages deployment marker: stable startup surface during app refresh. */
const APP_VERSION = '2.18.1271';
// The OAuth secret stays in the Cloudflare Worker. The browser only knows the
// public client id and receives the authorization result in the URL fragment,
// which is consumed immediately and never sent to a server.
const GITHUB_CLIENT_ID = 'Ov23ctkkhpGrGvqFTNhn';
const GITHUB_OAUTH_PROXY = 'https://onebox-github-oauth.secoder.workers.dev';
// Authentication providers stay separate from OneBox data ownership. Future
// providers can be added here and routed to their own identity adapters.
const ACCOUNT_LOGIN_PROVIDERS = Object.freeze([
  Object.freeze({ id: 'github', name: 'GitHub', detailKey: 'githubProviderBackupHint', enabled: true, connect: () => githubLogin() }),
  Object.freeze({ id: 'wechat', name: '微信', detailKey: 'accountProviderComingSoon', enabled: false }),
  Object.freeze({ id: 'apple', name: 'Apple', detailKey: 'accountProviderComingSoon', enabled: false }),
]);
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const LUCIDE_X_MARKUP = '<svg class="lucide lucide-x" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
const LUCIDE_LOADER_CIRCLE_MARKUP = '<svg class="lucide lucide-loader-circle" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>';
const TicketWalletLayout = window.OneBoxTicketWalletLayout;
const DeveloperJsonEditor = window.OneBoxDeveloperJsonEditor;
const uid = () => Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
const pad = (value) => String(value).padStart(2, '0');
const today = new Date();
const STORAGE = {
  theme: 'onebox.theme',
  language: 'onebox.language',
  toolOrder: 'onebox.tool-order',
  calculator: 'onebox.calculator',
  devTools: 'onebox.dev-tools',
  translationHistoryOpen: 'onebox.translation-history-open',
  events: 'onebox.events',
  holidays: 'onebox.holidays',
  weatherCards: 'onebox.weather-cards',
  legacyWeather: 'onebox.weather',
  translationHistory: 'onebox.translation-history',
  notifications: 'onebox.notifications',
  dismissedMessages: 'onebox.dismissed-messages',
  library: 'onebox.library',
  readerDeleted: 'onebox.reader-deleted',
  readerProgress: 'onebox.reader-progress',
  readerPreferences: 'onebox.reader-preferences',
  readerLayout: 'onebox.reader-layout',
  homeFeeds: 'onebox.home-feeds',
  homeFeedRead: 'onebox.home-feed-read',
  homeFeedActivity: 'onebox.home-feed-activity',
  homeFeedActive: 'onebox.home-feed-active',
  homeFeedOrder: 'onebox.home-feed-order',
  homeFeedVisibility: 'onebox.home-feed-visibility',
  homeFeedVisibilityMigration: 'onebox.home-feed-visibility-migration',
  toolActive: 'onebox.tool-active',
  notificationPreference: 'onebox.notification-preference',
  color: 'onebox.color',
  colorExplicit: 'onebox.color-explicit',
  footprint: 'onebox.footprint',
  openMode: 'onebox.open-mode',
  github: 'onebox.github',
  githubAgreement: 'onebox.github-agreement',
  githubSyncSelection: 'onebox.github-sync-selection',
  readerCloudAgreement: 'onebox.reader-cloud-agreement',
  navigation: 'onebox.navigation',
  navigationLocation: 'onebox.navigation-location',
  mascotPosition: 'onebox.mascot-position',
  mascotVisible: 'onebox.mascot-visible',
  mascotDisplayMode: 'onebox.mascot-display-mode',
  petProfile: 'onebox.pet-profile',
  ticketWallet: 'onebox.ticket-wallet',
  ticketWalletDisplayOrder: 'onebox.ticket-wallet-display-order',
  ticketWalletCardLayout: 'onebox.ticket-wallet-card-layout',
  ticketWalletTypeFilter: 'onebox.ticket-wallet-type-filter',
  ticketWalletMemories: 'onebox.ticket-wallet-memories',
  ticketWalletMapCache: 'onebox.ticket-wallet-map-cache',
  ticketWalletDeleted: 'onebox.ticket-wallet-deleted',
};
const TOOL_DEFS = {
  calculator: { icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="3"/><path d="M8 7h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 18h8"/></svg>', key: 'calculator' },
  dev: { icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 8-4 4 4 4M16 8l4 4-4 4M13 5l-2 14"/></svg>', key: 'development' },
  calendar: { icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="16" rx="3"/><path d="M8 3v4M16 3v4M4 9h16M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01M16 17h.01"/></svg>', key: 'calendar' },
  weather: { icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>', key: 'weather' },
  translate: { icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 18 8 6l4 12M5.5 14h5M14 8h6M17 5v3M14 16h6M17 13v3"/></svg>', key: 'convert' },
  reader: { icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 5.5c2.2-.9 4.6-.4 7.5 1.4v12.2c-2.9-1.8-5.3-2.3-7.5-1.4z"/><path d="M19.5 5.5c-2.2-.9-4.6-.4-7.5 1.4v12.2c2.9-1.8 5.3-2.3 7.5-1.4z"/><path d="M12 6.9v12.2"/></svg>', key: 'reader' },
  track: { icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12Z"/><circle cx="12" cy="9" r="2.2"/></svg>', key: 'track' },
  navigation: { icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2.1 5-4.9 2 2-4.9 5-2.1Z"/></svg>', activeIcon: '<svg class="filled-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 12 2.5Zm4.55 6.32-2.19 5.47-5.36 2.2a.9.9 0 0 1-1.18-1.17l2.15-5.34 5.41-2.27a.9.9 0 0 1 1.17 1.11Z"/></svg>', key: 'navigation' },
};
// Homepage subscriptions live in one registry. Set enabled:false to retire a
// source without touching rendering, ordering, cache or interaction code.
// The fetchers are intentionally source-specific: using one RSS aggregator for
// every site was the reason several feeds lagged by hours and hit rate limits.
const FEED_SOURCE_REGISTRY = [
  { id: 'ithome', name: '之家', badge: 'IT', icon: 'icons/ithome.svg?v=2.18.170', className: 'ithome', mobileHost: 'm.ithome.com', visibleByDefault: true, siteUrl: 'https://www.ithome.com/', fetchers: [{ kind: 'rss', url: 'https://www.ithome.com/rss/', timeoutMs: 15000, deadlineMs: 16000 }] },
  { id: 'huxiu', name: '虎嗅', badge: '虎', icon: 'https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/be/4c/7f/be4c7f2c-0ebc-7ba8-a60e-c5707c67b0ee/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/128x128bb.png', className: 'huxiu', defaultCategory: '资讯', mobileHost: 'm.huxiu.com', visibleByDefault: true, siteUrl: 'https://www.huxiu.com/', fetchers: [{ kind: 'rss', url: 'https://www.huxiu.com/rss/0.xml' }, { kind: 'rss', url: 'https://rsshub.rssforever.com/huxiu/article' }, { kind: 'rss', url: 'https://rsshub.app/huxiu/article' }] },
  { id: 'zhihu', name: '知乎', badge: '知', icon: 'https://www.zhihu.com/favicon.ico', className: 'zhihu', defaultCategory: '热榜', mobileHost: 'www.zhihu.com', visibleByDefault: true, siteUrl: 'https://www.zhihu.com/hot', fetchers: [{ kind: 'zhihu-hot', url: 'https://www.zhihu.com/api/v4/search/hot_search' }, { kind: 'zhihu-hot', url: 'https://www.zhihu.com/api/v4/search/hot_search?limit=50' }] },
  { id: 'v2ex', name: 'V站', badge: 'V', icon: 'https://www.v2ex.com/favicon.ico', className: 'v2ex', defaultCategory: '社区', visibleByDefault: false, siteUrl: 'https://www.v2ex.com/?tab=all', fetchers: [{ kind: 'v2ex-latest', url: 'https://www.v2ex.com/api/topics/latest.json' }, { kind: 'rss', url: 'https://www.v2ex.com/index.xml' }] },
  { id: 'weibo', name: '微博', badge: '博', icon: 'icons/weibo.png?v=2.18.105', className: 'weibo', defaultCategory: '热搜', mobileHost: 'm.weibo.cn', visibleByDefault: false, siteUrl: 'https://s.weibo.com/top/summary?cate=realtimehot', fetchers: [{ kind: 'weibo-hot', url: 'https://baiapi.cn/api/weibo?type=json' }, { kind: 'weibo-hot-v2', url: 'https://weibo.com/ajax/side/hotSearch' }] },
  { id: 'bilibili', name: 'B站', badge: 'B', icon: 'icons/bilibili.ico?v=2.18.124', className: 'bilibili', defaultCategory: '热搜', mobileHost: 'm.bilibili.com', visibleByDefault: false, siteUrl: 'https://search.bilibili.com/all', fetchers: [{ kind: 'bilibili-hot', url: 'https://api.bilibili.com/x/web-interface/search/square?limit=30&platform=web' }, { kind: 'bilibili-hotword', url: 'https://s.search.bilibili.com/main/hotword' }] },
  // Guancha and Hupu currently need the reader proxy to bypass cross-origin and anti-bot responses.
  // Keep their longer source-specific budget so a healthy fallback is not discarded at 4.5 seconds.
  { id: 'guancha', name: '风闻', badge: '风', icon: 'icons/guancha.png?v=2.18.124', className: 'guancha', defaultCategory: '风闻', mobileHost: 'user.guancha.cn', visibleByDefault: true, siteUrl: 'https://user.guancha.cn/main/index?s=fwdhsy', fetchers: [{ kind: 'guancha-fengwen', url: 'https://user.guancha.cn/main/index-list.json?page=1&order=1', noCache: true, timeoutMs: 20000, deadlineMs: 24000 }, { kind: 'guancha-fengwen', url: 'https://rsshub.app/guancha/topic/0/1', noCache: true, timeoutMs: 20000, deadlineMs: 24000 }] },
  { id: 'hupu', name: '虎扑', badge: '虎', icon: 'icons/hupu.ico?v=2.18.124', className: 'hupu', defaultCategory: '步行街', mobileHost: 'm.hupu.com', visibleByDefault: true, siteUrl: 'https://bbs.hupu.com/bxj', fetchers: [{ kind: 'hupu-bbs', url: 'https://bbs.hupu.com/bxj', noCache: true, timeoutMs: 20000, deadlineMs: 24000 }, { kind: 'hupu-bbs', url: 'https://bbs.hupu.com/topic-daily', noCache: true, timeoutMs: 20000, deadlineMs: 24000 }] },
  { id: 'xiaohongshu', name: '红书', badge: '红', icon: 'https://www.xiaohongshu.com/favicon.ico?v=2.18.264', className: 'xiaohongshu', defaultCategory: '发现', visibleByDefault: true, siteUrl: 'https://www.xiaohongshu.com/explore', fetchers: [{ kind: 'xiaohongshu-explore', url: 'https://www.xiaohongshu.com/explore' }, { kind: 'xiaohongshu-hotboard', url: 'https://uapis.cn/api/v1/misc/hotboard?type=xiaohongshu&limit=30', direct: true }] },
  { id: 'douyin', name: '抖音', badge: '音', icon: 'https://www.douyin.com/favicon.ico?v=2.18.264', className: 'douyin', defaultCategory: '热榜', visibleByDefault: true, siteUrl: 'https://www.douyin.com/jingxuan', fetchers: [{ kind: 'douyin-hotboard', url: 'https://uapis.cn/api/v1/misc/hotboard?type=douyin&limit=30', direct: true }, { kind: 'douyin-jingxuan', url: 'https://www.douyin.com/jingxuan' }] },
  { id: 'thepaper', name: '澎湃', badge: '澎', icon: 'https://m.thepaper.cn/_next/static/media/logo.8d76cf45.png?v=2.18.334', className: 'thepaper', defaultCategory: '要闻', mobileHost: 'm.thepaper.cn', visibleByDefault: true, siteUrl: 'https://m.thepaper.cn/', fetchers: [{ kind: 'thepaper-channel', url: 'https://www.thepaper.cn/channel_25950', timeoutMs: 15000, deadlineMs: 18000 }] },
  { id: 'jiemian', name: '界面', badge: '面', icon: 'https://www.jiemian.com/favicon.ico?v=2.18.334', className: 'jiemian', defaultCategory: '快报', mobileHost: 'www.jiemian.com', visibleByDefault: true, siteUrl: 'https://www.jiemian.com/lists/4.html', fetchers: [{ kind: 'jiemian-newsflash', url: 'https://www.jiemian.com/lists/1323kb.html', timeoutMs: 15000, deadlineMs: 18000 }] },
];
const RSS_SOURCES = FEED_SOURCE_REGISTRY.filter((source) => source.enabled !== false);
const RSS_REFRESH_INTERVAL = 2 * 60 * 1000;
const ITHOME_CATEGORIES = [
  { id: 'latest', label: '最新', tag: 'newsm' },
  { id: 'rank', label: '热榜', tag: 'rankm', pageOnly: true },
  { id: 'deep-read', label: '精读', tag: 'jingdum' },
  { id: 'original', label: '原创', tag: 'originalm' },
  { id: 'review', label: '评测', tag: 'labsm' },
  { id: 'harmony', label: '鸿蒙', tag: 'harmonyos' },
  { id: 'live', label: '直播', tag: 'livem' },
  { id: 'it-account', label: 'IT号', tag: 'itaccountm' },
  { id: '5g', label: '5G', tag: '5gm' },
  { id: 'special', label: '专题', tag: 'specialm', pageOnly: true },
  { id: 'balcony', label: '阳台', tag: 'balconym' },
  { id: 'vote', label: '投票', tag: 'votenews' },
  { id: 'phone', label: '手机', tag: 'phonem' },
  { id: 'digital', label: '数码', tag: 'digim' },
  { id: 'academy', label: '学院', tag: 'geekm' },
  { id: 'vr', label: 'VR', tag: 'vrm' },
  { id: 'automotive', label: '智能汽车', tag: 'autom' },
  { id: 'computer', label: '电脑', tag: 'pcm' },
  { id: 'jd-picks', label: '京东精选', tag: 'jdm' },
  { id: 'android', label: '安卓', tag: 'androidm' },
  { id: 'apple', label: '苹果', tag: 'iosm' },
  { id: 'network', label: '网络焦点', tag: 'internetm' },
  { id: 'frontier', label: '前沿', tag: 'itm' },
  { id: 'gaming', label: '游戏电竞', tag: 'gamem' },
  { id: 'windows', label: 'Windows', tag: 'windowsm' },
  { id: 'linux', label: 'Linux', tag: 'linuxsm' },
  { id: 'science', label: '科普', tag: 'discoverym' },
];
const ITHOME_CATEGORY_FETCH_CONCURRENCY = 5;
const ITHOME_CATEGORY_ITEM_LIMIT = 12;
const ITHOME_MAX_ITEMS = ITHOME_CATEGORIES.length * ITHOME_CATEGORY_ITEM_LIMIT;
const HOME_FEED_PENDING_LIMIT = 30;
// Keep the feed deadline long enough for the reader proxy to return fresh
// content. The former 2.6/3 second cut-off made the active source look stale
// even when its fallback was healthy, especially on mobile Safari.
const HOME_FEED_REQUEST_TIMEOUT_MS = 12000;
const HOME_FEED_SOURCE_DEADLINE_MS = 13000;
const HOME_FEED_CONCURRENCY = 6;
const HOME_FEED_FOREGROUND_TIMEOUT_MS = 4500;
const HOME_FEED_CACHE_SCHEMA_VERSION = 1;
const HOME_FEED_PREFETCH_DELAY_MS = 700;
const HOME_FEED_PREFETCH_CONCURRENCY = 1;
const HOME_FEED_RENDER_LIMIT = 80;
const RSS_RETENTION_MS = 7 * 24 * 60 * 60 * 1000;
const RSS_MAX_ITEMS_PER_SOURCE = 120;
function boundedHomeFeedIdMap(value, limit = HOME_FEED_PENDING_LIMIT) {
  if (!value || typeof value !== 'object') return {};
  return Object.fromEntries(Object.entries(value).map(([sourceId, ids]) => [sourceId, Array.isArray(ids) ? [...new Set(ids)].slice(-limit) : []]));
}
// Keep the source picker and the home navigation in a stable initial order.
// User drag reordering is persisted separately in STORAGE.homeFeedOrder.
const DEFAULT_HOME_FEED_ORDER = ['ithome', 'v2ex', 'thepaper', 'guancha', 'huxiu', 'weibo', 'xiaohongshu', 'jiemian', 'bilibili', 'zhihu', 'douyin'];
const DEFAULT_HOME_FEED_VISIBLE = RSS_SOURCES.filter((source) => source.visibleByDefault !== false).map((source) => source.id);
const NAVIGATION_SESSION_KEY = 'onebox-navigation-position';
const HIDDEN_TOOL_TABS = new Set(['translate']);
const DEFAULT_TOOL_ORDER = Object.keys(TOOL_DEFS).filter((id) => id !== 'navigation' && id !== 'track' && !HIDDEN_TOOL_TABS.has(id));
const nav = $('#toolNav');
const desktopPageTabs = $('#desktopPageTabs');
const toolNavPlaceholder = document.createComment('tool navigation position');
nav.parentNode.insertBefore(toolNavPlaceholder, nav);
const workspace = $('#workspace');
const appHeader = document.querySelector('.app-header');
function syncMineTopSpacing() {
  const pageMain = workspace.closest('main');
  if (!pageMain) return;
  if (state.section !== 'mine') {
    pageMain.style.removeProperty('padding-top');
    return;
  }
  const headerHeight = appHeader?.getBoundingClientRect().height;
  if (!Number.isFinite(headerHeight) || headerHeight <= 0) return;
  pageMain.style.setProperty('padding-top', `${headerHeight}px`, 'important');
}
window.addEventListener('resize', syncMineTopSpacing, { passive: true });
window.visualViewport?.addEventListener('resize', syncMineTopSpacing, { passive: true });
if (appHeader && typeof ResizeObserver === 'function') {
  new ResizeObserver(syncMineTopSpacing).observe(appHeader);
}
const pageSwipeStage = document.createElement('div');
pageSwipeStage.id = 'pageSwipeStage';
pageSwipeStage.className = 'page-swipe-stage';
workspace.parentNode.insertBefore(pageSwipeStage, workspace);
pageSwipeStage.appendChild(workspace);
const homeSourceNav = document.createElement('nav');
homeSourceNav.id = 'homeSourceNav';
homeSourceNav.setAttribute('aria-label', '首页来源切换');
const homeSourceNavPlaceholder = document.createComment('home source navigation position');
pageSwipeStage.parentNode.insertBefore(homeSourceNavPlaceholder, pageSwipeStage);
pageSwipeStage.parentNode.insertBefore(homeSourceNav, pageSwipeStage);
const homeCategoryNav = document.createElement('div');
homeCategoryNav.id = 'homeCategoryNav';
homeCategoryNav.hidden = true;
document.body.appendChild(homeCategoryNav);
const homeSourceAddFloatingButton = document.createElement('button');
homeSourceAddFloatingButton.id = 'homeSourceAddFloatingButton';
homeSourceAddFloatingButton.className = 'home-source-floating-add';
homeSourceAddFloatingButton.type = 'button';
homeSourceAddFloatingButton.hidden = true;
homeSourceAddFloatingButton.setAttribute('aria-label', '添加信息源');
homeSourceAddFloatingButton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a1.99 1.99 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.831z"/><path d="M16 17h6M19 14v6M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 .825.178M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l2.116-.962"/></svg>';
document.body.appendChild(homeSourceAddFloatingButton);
const homeSourceRefreshFloatingButton = document.createElement('button');
homeSourceRefreshFloatingButton.id = 'homeSourceRefreshFloatingButton';
homeSourceRefreshFloatingButton.className = 'home-source-floating-add home-source-floating-refresh';
homeSourceRefreshFloatingButton.type = 'button';
homeSourceRefreshFloatingButton.hidden = true;
homeSourceRefreshFloatingButton.setAttribute('aria-label', '刷新首页信息');
homeSourceRefreshFloatingButton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.65 6.35A7.95 7.95 0 0 0 12 4a8 8 0 1 0 7.93 9"/><path d="M20 4v5h-5"/></svg>';
document.body.appendChild(homeSourceRefreshFloatingButton);
const homeSourceTopFloatingButton = document.createElement('button');
homeSourceTopFloatingButton.id = 'homeSourceTopFloatingButton';
homeSourceTopFloatingButton.className = 'home-source-floating-add home-source-floating-top';
homeSourceTopFloatingButton.type = 'button';
homeSourceTopFloatingButton.hidden = true;
homeSourceTopFloatingButton.setAttribute('aria-label', '返回顶部');
homeSourceTopFloatingButton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 11 7-7 7 7M12 4v16"/></svg>';
document.body.appendChild(homeSourceTopFloatingButton);
function syncModalPageScrollLock() {
  const candidates = document.querySelectorAll('.dialog:not([hidden]), [aria-modal="true"]');
  const hasOpenModal = [...candidates].some((modal) => {
    if (!modal.isConnected) return false;
    for (let node = modal; node && node !== document.body; node = node.parentElement) {
      if (node.hidden || node.getAttribute('aria-hidden') === 'true') return false;
    }
    return true;
  });
  document.body.classList.toggle('has-open-modal', hasOpenModal);
}
const modalPageScrollObserver = new MutationObserver(syncModalPageScrollLock);
modalPageScrollObserver.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['hidden', 'aria-modal', 'aria-hidden'] });
syncModalPageScrollLock();
function syncDesktopPageTabs() {
  if (!desktopPageTabs) return;
  if (window.matchMedia('(min-width: 761px)').matches) {
    if (homeSourceNav.parentNode !== desktopPageTabs) desktopPageTabs.appendChild(homeSourceNav);
    if (nav.parentNode !== desktopPageTabs) desktopPageTabs.appendChild(nav);
    return;
  }
  // Keep the fixed source/category rail outside <main>. On iOS, a fixed
  // descendant of main's overflow scroller can still move or get clipped.
  if (homeSourceNav.parentNode !== document.body) document.body.appendChild(homeSourceNav);
  if (toolNavPlaceholder.parentNode && nav.parentNode !== toolNavPlaceholder.parentNode) {
    toolNavPlaceholder.parentNode.insertBefore(nav, toolNavPlaceholder.nextSibling);
  }
}
syncDesktopPageTabs();
window.addEventListener('resize', syncDesktopPageTabs, { passive: true });
const parseStored = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};
const HOME_SOURCE_FLOATING_POSITION_KEY = 'onebox-home-source-floating-position';
let homeSourceFloatingDrag = null;
let suppressHomeSourceFloatingClick = false;
function setHomeSourceFloatingPosition(left, top) {
  const button = homeSourceAddFloatingButton;
  const rect = button.getBoundingClientRect();
  const refreshRect = homeSourceRefreshFloatingButton.getBoundingClientRect();
  const refreshHeight = Number.parseFloat(getComputedStyle(homeSourceRefreshFloatingButton).height) || refreshRect.height || rect.height;
  const topButtonHeight = Number.parseFloat(getComputedStyle(homeSourceTopFloatingButton).height) || rect.height;
  const gap = 8;
  const minLeft = 18;
  const maxLeft = Math.max(minLeft, window.innerWidth - rect.width - 18);
  const minTop = 12 + topButtonHeight + gap + refreshHeight + gap;
  const maxTop = Math.max(minTop, window.innerHeight - rect.height - 24);
  const nextLeft = Math.min(maxLeft, Math.max(minLeft, left));
  const nextTop = Math.min(maxTop, Math.max(minTop, top));
  button.style.left = nextLeft + 'px';
  button.style.top = nextTop + 'px';
  button.style.right = 'auto';
  button.style.bottom = 'auto';
  homeSourceRefreshFloatingButton.style.left = nextLeft + 'px';
  homeSourceRefreshFloatingButton.style.top = (nextTop - refreshHeight - gap) + 'px';
  homeSourceRefreshFloatingButton.style.right = 'auto';
  homeSourceRefreshFloatingButton.style.bottom = 'auto';
  homeSourceTopFloatingButton.style.left = nextLeft + 'px';
  homeSourceTopFloatingButton.style.top = (nextTop - refreshHeight - gap - topButtonHeight - gap) + 'px';
  homeSourceTopFloatingButton.style.right = 'auto';
  homeSourceTopFloatingButton.style.bottom = 'auto';
}
function restoreHomeSourceFloatingPosition() {
  const saved = parseStored(HOME_SOURCE_FLOATING_POSITION_KEY, null);
  if (!saved || !Number.isFinite(Number(saved.x)) || !Number.isFinite(Number(saved.y))) return;
  const rect = homeSourceAddFloatingButton.getBoundingClientRect();
  const refreshHeight = Number.parseFloat(getComputedStyle(homeSourceRefreshFloatingButton).height) || rect.height;
  const topButtonHeight = Number.parseFloat(getComputedStyle(homeSourceTopFloatingButton).height) || rect.height;
  const maxLeft = Math.max(18, window.innerWidth - rect.width - 18);
  const minTop = 12 + topButtonHeight + 8 + refreshHeight + 8;
  const maxTop = Math.max(minTop, window.innerHeight - rect.height - 24);
  const left = 18 + Number(saved.x) * Math.max(0, maxLeft - 18);
  const top = minTop + Number(saved.y) * Math.max(0, maxTop - minTop);
  homeSourceAddFloatingButton.dataset.edge = '';
  setHomeSourceFloatingPosition(left, top);
  homeSourceAddFloatingButton.classList.remove('is-edge-hidden');
}
function saveHomeSourceFloatingPosition() {
  const rect = homeSourceAddFloatingButton.getBoundingClientRect();
  const refreshHeight = Number.parseFloat(getComputedStyle(homeSourceRefreshFloatingButton).height) || rect.height;
  const topButtonHeight = Number.parseFloat(getComputedStyle(homeSourceTopFloatingButton).height) || rect.height;
  const maxLeft = Math.max(18, window.innerWidth - rect.width - 18);
  const minTop = 12 + topButtonHeight + 8 + refreshHeight + 8;
  const maxTop = Math.max(minTop, window.innerHeight - rect.height - 24);
  const left = Math.min(maxLeft, Math.max(18, rect.left));
  const top = Math.min(maxTop, Math.max(minTop, rect.top));
  try {
    localStorage.setItem(HOME_SOURCE_FLOATING_POSITION_KEY, JSON.stringify({
      x: maxLeft === 18 ? 0 : (left - 18) / (maxLeft - 18),
      y: maxTop === minTop ? 0 : (top - minTop) / (maxTop - minTop),
      edge: homeSourceAddFloatingButton.dataset.edge || '',
      hidden: homeSourceAddFloatingButton.classList.contains('is-edge-hidden'),
    }));
  } catch {}
}
const DEV_TOOL_FLOATING_POSITION_KEY = 'onebox-dev-tools-floating-position';
const DEV_TOOL_ORDER_KEY = 'onebox-dev-tools-floating-order';
let devToolFloatingDrag = null;
let devToolFloatingSyncFrame = 0;
let suppressDevToolFloatingClick = false;
function getVisibleDevToolOrder() {
  const defaults = DEV_TOOL_IDS.filter((id) => id !== 'unit-convert');
  const saved = parseStored(DEV_TOOL_ORDER_KEY, []);
  if (!Array.isArray(saved)) return defaults;
  const order = [...new Set(saved.filter((id) => defaults.includes(id)))];
  return [...order, ...defaults.filter((id) => !order.includes(id))];
}
function getDevToolFloatingBounds(size, safeInsets = {}) {
  const viewport = window.visualViewport;
  const viewportLeft = viewport ? Number(viewport.offsetLeft) || 0 : 0;
  const viewportTop = viewport ? Number(viewport.offsetTop) || 0 : 0;
  const viewportWidth = viewport ? Number(viewport.width) || window.innerWidth : window.innerWidth;
  const viewportHeight = viewport ? Number(viewport.height) || window.innerHeight : window.innerHeight;
  const viewportRight = viewportLeft + viewportWidth;
  const viewportBottom = viewportTop + viewportHeight;
  const page = document.querySelector('#workspace[data-tool="dev"] .dev-tools-page.dev-is-fullscreen');
  const pageRect = page?.getBoundingClientRect();
  const pageIsVisible = pageRect && pageRect.width > 0 && pageRect.height > 0
    && pageRect.right > viewportLeft && pageRect.left < viewportRight
    && pageRect.bottom > viewportTop && pageRect.top < viewportBottom;
  const leftEdge = pageIsVisible ? Math.max(viewportLeft, pageRect.left) : viewportLeft;
  const rightEdge = pageIsVisible ? Math.min(viewportRight, pageRect.right) : viewportRight;
  const bottomEdge = pageIsVisible ? Math.min(viewportBottom, pageRect.bottom) : viewportBottom;
  const safeTop = viewportTop + (Number(safeInsets.top) || 0);
  const safeBottom = Number(safeInsets.bottom) || 0;
  const headerRect = document.querySelector('.app-header')?.getBoundingClientRect();
  const headerBottom = headerRect && headerRect.bottom > viewportTop && headerRect.top < viewportBottom
    ? Math.min(viewportBottom, headerRect.bottom)
    : safeTop;
  const toolNav = document.querySelector('#toolNav');
  const toolNavRect = toolNav && !toolNav.hidden ? toolNav.getBoundingClientRect() : null;
  const toolNavVisible = toolNavRect && toolNavRect.width > 0 && toolNavRect.height > 0
    && toolNavRect.bottom > viewportTop && toolNavRect.top < viewportBottom;
  const toolNavBottom = toolNavVisible ? Math.min(viewportBottom, toolNavRect.bottom) : headerBottom;
  const pageTop = pageIsVisible ? Math.max(viewportTop, pageRect.top) : viewportTop;
  const topEdge = Math.max(pageTop, safeTop, headerBottom, toolNavBottom);
  const mobile = Boolean(window.matchMedia?.('(max-width: 760px)').matches);
  const horizontalGap = mobile ? 14 : 18;
  const bottomGap = 24;
  const minLeft = leftEdge + (Number(safeInsets.left) || 0) + horizontalGap;
  const maxLeft = Math.max(minLeft, rightEdge - (Number(safeInsets.right) || 0) - horizontalGap - size.width);
  const minTop = topEdge + 12;
  const maxTop = Math.max(minTop, bottomEdge - safeBottom - bottomGap - size.height);
  return { minLeft, maxLeft, minTop, maxTop };
}
function clampDevToolFloatingPosition(left, top, bounds) {
  return {
    left: Math.min(bounds.maxLeft, Math.max(bounds.minLeft, left)),
    top: Math.min(bounds.maxTop, Math.max(bounds.minTop, top)),
  };
}
function readDevToolFloatingSafeInsets() {
  const probe = document.createElement('div');
  probe.setAttribute('aria-hidden', 'true');
  probe.style.cssText = 'position:fixed;top:0;left:0;width:0;height:0;box-sizing:content-box;visibility:hidden;pointer-events:none;overflow:hidden;padding:env(safe-area-inset-top, 0px) env(safe-area-inset-right, 0px) env(safe-area-inset-bottom, 0px) env(safe-area-inset-left, 0px);';
  document.body.appendChild(probe);
  const computed = getComputedStyle(probe);
  const insets = {
    top: Number.parseFloat(computed.paddingTop) || 0,
    right: Number.parseFloat(computed.paddingRight) || 0,
    bottom: Number.parseFloat(computed.paddingBottom) || 0,
    left: Number.parseFloat(computed.paddingLeft) || 0,
  };
  probe.remove();
  return insets;
}
function setDevToolFloatingPosition(nav, left, top, bounds = null) {
  const limits = bounds || getDevToolFloatingBounds(nav.getBoundingClientRect(), readDevToolFloatingSafeInsets());
  const position = clampDevToolFloatingPosition(left, top, limits);
  nav.style.left = position.left + 'px';
  nav.style.top = position.top + 'px';
  nav.style.right = 'auto';
  nav.style.bottom = 'auto';
  nav.classList.add('has-custom-position');
  return position;
}
function restoreDevToolFloatingPosition(nav) {
  if (!nav) return;
  const saved = parseStored(DEV_TOOL_FLOATING_POSITION_KEY, null);
  if (!saved || !Number.isFinite(Number(saved.x)) || !Number.isFinite(Number(saved.y))) return;
  const rect = nav.getBoundingClientRect();
  const bounds = getDevToolFloatingBounds(rect, readDevToolFloatingSafeInsets());
  const x = Math.min(1, Math.max(0, Number(saved.x)));
  const y = Math.min(1, Math.max(0, Number(saved.y)));
  const left = bounds.minLeft + x * (bounds.maxLeft - bounds.minLeft);
  const top = bounds.minTop + y * (bounds.maxTop - bounds.minTop);
  nav.dataset.edge = '';
  nav.classList.remove('is-edge-hidden');
  setDevToolFloatingPosition(nav, left, top, bounds);
}
function syncDevToolFloatingNavLocation(nav = document.querySelector('.dev-mode-floating-nav')) {
  if (!nav) return;
  if (nav.parentElement !== document.body) document.body.appendChild(nav);
  const saved = parseStored(DEV_TOOL_FLOATING_POSITION_KEY, null);
  if (saved && Number.isFinite(Number(saved.x)) && Number.isFinite(Number(saved.y))) {
    restoreDevToolFloatingPosition(nav);
    return;
  }
  const rect = nav.getBoundingClientRect();
  const bounds = getDevToolFloatingBounds(rect, readDevToolFloatingSafeInsets());
  const position = clampDevToolFloatingPosition(rect.left, rect.top, bounds);
  if (Math.abs(position.left - rect.left) > 0.5 || Math.abs(position.top - rect.top) > 0.5) {
    setDevToolFloatingPosition(nav, position.left, position.top, bounds);
  }
}
function saveDevToolFloatingPosition(nav) {
  const rect = nav.getBoundingClientRect();
  const bounds = getDevToolFloatingBounds(rect, readDevToolFloatingSafeInsets());
  const position = clampDevToolFloatingPosition(rect.left, rect.top, bounds);
  const width = bounds.maxLeft - bounds.minLeft;
  const height = bounds.maxTop - bounds.minTop;
  try {
    localStorage.setItem(DEV_TOOL_FLOATING_POSITION_KEY, JSON.stringify({
      x: width <= 0 ? 0 : (position.left - bounds.minLeft) / width,
      y: height <= 0 ? 0 : (position.top - bounds.minTop) / height,
    }));
  } catch {}
}
function applyDevToolFloatingDragPosition(drag) {
  if (devToolFloatingDrag !== drag) return;
  const bounds = getDevToolFloatingBounds(drag.size, drag.safeInsets);
  drag.lastPosition = setDevToolFloatingPosition(drag.nav, drag.pendingLeft, drag.pendingTop, bounds);
}
function scheduleDevToolFloatingDragPosition(drag) {
  if (drag.frame) return;
  drag.frame = requestAnimationFrame(() => {
    drag.frame = 0;
    applyDevToolFloatingDragPosition(drag);
  });
}
document.addEventListener('pointerdown', (event) => {
  const nav = event.target.closest?.('.dev-mode-floating-nav');
  if (!nav || event.button !== 0) return;
  const rect = nav.getBoundingClientRect();
  const captureTarget = event.target.closest?.('button') || nav;
  devToolFloatingDrag = { nav, captureTarget, pointerId: event.pointerId, x: event.clientX, y: event.clientY, left: rect.left, top: rect.top, size: { width: rect.width, height: rect.height }, safeInsets: readDevToolFloatingSafeInsets(), pendingLeft: rect.left, pendingTop: rect.top, frame: 0, moved: false };
  try { captureTarget.setPointerCapture(event.pointerId); } catch {}
});
document.addEventListener('pointermove', (event) => {
  const drag = devToolFloatingDrag;
  if (!drag || drag.pointerId !== event.pointerId) return;
  const dx = event.clientX - drag.x;
  const dy = event.clientY - drag.y;
  if (!drag.moved && Math.hypot(dx, dy) < 6) return;
  drag.moved = true;
  drag.nav.classList.add('is-dragging');
  drag.pendingLeft = drag.left + dx;
  drag.pendingTop = drag.top + dy;
  scheduleDevToolFloatingDragPosition(drag);
  event.preventDefault();
});
function finishDevToolFloatingDrag(event) {
  const drag = devToolFloatingDrag;
  if (!drag || drag.pointerId !== event.pointerId) return;
  if (drag.frame) cancelAnimationFrame(drag.frame);
  drag.frame = 0;
  if (drag.moved) applyDevToolFloatingDragPosition(drag);
  devToolFloatingDrag = null;
  drag.nav.classList.remove('is-dragging');
  if (!drag.moved) return;
  saveDevToolFloatingPosition(drag.nav);
  suppressDevToolFloatingClick = true;
  window.setTimeout(() => { suppressDevToolFloatingClick = false; }, 500);
}
document.addEventListener('pointerup', finishDevToolFloatingDrag);
document.addEventListener('pointercancel', finishDevToolFloatingDrag);
document.addEventListener('click', (event) => {
  const nav = event.target.closest?.('.dev-mode-floating-nav');
  if (!nav) return;
  if (suppressDevToolFloatingClick) {
    event.preventDefault();
    event.stopImmediatePropagation();
    suppressDevToolFloatingClick = false;
    return;
  }
  if (!document.body.classList.contains('dev-tools-fullscreen')) return;
  const button = event.target.closest('.dev-mode-option[data-dev-mode]');
  if (!button) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  state.devTools.active = DEV_TOOL_IDS.includes(button.dataset.devMode) ? button.dataset.devMode : DEV_TOOL_IDS[0];
  state.devTools.historyOpen = false;
  devModeTransitionPending = true;
  saveDevTools();
  render();
  devModeTransitionPending = false;
  requestAnimationFrame(() => {
    const currentNav = document.querySelector('.dev-mode-floating-nav');
    if (currentNav) restoreDevToolFloatingPosition(currentNav);
    workspace.querySelector('.dev-current-tool.dev-mode-enter')?.classList.remove('dev-mode-enter');
  });
}, true);
function scheduleDevToolFloatingNavSync() {
  if (devToolFloatingSyncFrame) return;
  devToolFloatingSyncFrame = requestAnimationFrame(() => {
    devToolFloatingSyncFrame = 0;
    if (!devToolFloatingDrag) syncDevToolFloatingNavLocation();
  });
}
window.addEventListener('resize', scheduleDevToolFloatingNavSync, { passive: true });
window.addEventListener('orientationchange', scheduleDevToolFloatingNavSync, { passive: true });
window.visualViewport?.addEventListener('resize', scheduleDevToolFloatingNavSync, { passive: true });
window.visualViewport?.addEventListener('scroll', scheduleDevToolFloatingNavSync, { passive: true });
homeSourceAddFloatingButton.addEventListener('pointerdown', (event) => {
  if (event.button !== 0) return;
  const rect = homeSourceAddFloatingButton.getBoundingClientRect();
  homeSourceFloatingDrag = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, left: rect.left, top: rect.top, moved: false };
  homeSourceAddFloatingButton.setPointerCapture(event.pointerId);
});
homeSourceAddFloatingButton.addEventListener('pointermove', (event) => {
  const drag = homeSourceFloatingDrag;
  if (!drag || drag.pointerId !== event.pointerId) return;
  const dx = event.clientX - drag.x;
  const dy = event.clientY - drag.y;
  if (!drag.moved && Math.hypot(dx, dy) < 5) return;
  drag.moved = true;
  homeSourceAddFloatingButton.classList.add('is-dragging');
  setHomeSourceFloatingPosition(drag.left + dx, drag.top + dy);
  event.preventDefault();
});
function finishHomeSourceFloatingDrag(event) {
  const drag = homeSourceFloatingDrag;
  if (!drag || drag.pointerId !== event.pointerId) return;
  homeSourceFloatingDrag = null;
  homeSourceAddFloatingButton.classList.remove('is-dragging');
  if (!drag.moved) return;
  homeSourceAddFloatingButton.dataset.edge = '';
  saveHomeSourceFloatingPosition();
  suppressHomeSourceFloatingClick = true;
  window.setTimeout(() => { suppressHomeSourceFloatingClick = false; }, 500);
}
homeSourceAddFloatingButton.addEventListener('pointerup', finishHomeSourceFloatingDrag);
homeSourceAddFloatingButton.addEventListener('pointercancel', finishHomeSourceFloatingDrag);
homeSourceAddFloatingButton.addEventListener('click', (event) => {
  if (suppressHomeSourceFloatingClick) {
    event.preventDefault();
    event.stopPropagation();
    suppressHomeSourceFloatingClick = false;
    return;
  }
  if (isTicketWalletListPage()) return openTicketWalletEditor();
  openHomeSourceDialog();
});
homeSourceRefreshFloatingButton.addEventListener('click', () => {
  if (state.section !== 'home') return;
  loadHomeFeeds(true);
});
homeSourceTopFloatingButton.addEventListener('click', () => {
  if (state.section !== 'home') return;
  scrollAppTo(0, 'smooth');
});
window.addEventListener('resize', restoreHomeSourceFloatingPosition, { passive: true });
function readOpenModePreference() {
  const raw = localStorage.getItem(STORAGE.openMode);
  if (raw === null) return 'current';
  try {
    const value = JSON.parse(raw);
    return value === 'new-tab' ? 'new-tab' : 'current';
  } catch {
    // Older builds may have written the plain string without JSON quotes.
    return raw === 'new-tab' ? 'new-tab' : 'current';
  }
}
const GITHUB_CUSTOM_SYNC_DEFAULTS = Object.freeze({ settings: true, navigation: true, reading: true, messages: true, calendar: true, weather: true, translation: true, calculator: true, ticketWallet: true });
function normalizeGithubSyncSelection() {
  return Object.fromEntries(Object.keys(GITHUB_CUSTOM_SYNC_DEFAULTS).map((key) => [key, true]));
}
function readGithubSyncSelection() { return normalizeGithubSyncSelection(parseStored(STORAGE.githubSyncSelection, GITHUB_CUSTOM_SYNC_DEFAULTS)); }
function saveGithubSyncSelection() { saveStored(STORAGE.githubSyncSelection, state.githubSyncSelection); }
const GITHUB_CUSTOM_SYNC_STORAGE_KEYS = Object.freeze({
  settings: new Set([STORAGE.theme, STORAGE.language, STORAGE.color, STORAGE.colorExplicit, STORAGE.footprint, STORAGE.mascotVisible, STORAGE.mascotDisplayMode, STORAGE.mascotPosition, STORAGE.petProfile]),
  navigation: new Set([STORAGE.toolOrder, STORAGE.navigation, STORAGE.navigationLocation, STORAGE.openMode, STORAGE.homeFeedOrder, STORAGE.homeFeedVisibility]),
  reading: new Set([STORAGE.readerProgress, STORAGE.readerPreferences, STORAGE.readerLayout, STORAGE.readerDeleted, STORAGE.homeFeedRead, STORAGE.homeFeedActivity]),
  messages: new Set([STORAGE.notifications, STORAGE.notificationPreference, STORAGE.dismissedMessages]),
  calendar: new Set([STORAGE.events]),
  weather: new Set([STORAGE.weatherCards, STORAGE.legacyWeather]),
  translation: new Set([STORAGE.translationHistory, STORAGE.translationHistoryOpen]),
  calculator: new Set([STORAGE.calculator]),
  ticketWallet: new Set([STORAGE.ticketWallet, STORAGE.ticketWalletDisplayOrder, STORAGE.ticketWalletTypeFilter, STORAGE.ticketWalletMemories, STORAGE.ticketWalletMapCache, STORAGE.ticketWalletDeleted]),
});
const GITHUB_SYNC_GROUP_FIELDS = Object.freeze({
  settings: ['theme', 'color', 'languageMode', 'language', 'footprint', 'mascotVisible', 'mascotDisplayMode', 'mascotPosition', 'petProfile'],
  navigation: ['toolOrder', 'homeFeedOrder', 'homeFeedVisibility', 'navigation', 'navigationLocation', 'openMode'],
  reading: ['library', 'readerPreferences', 'readerLayout', 'homeFeedRead', 'homeFeedActivity', 'readerFiles'],
  messages: ['notifications', 'notificationPreference', 'dismissedMessages'],
  calendar: ['events'],
  weather: ['weatherCards'],
  translation: ['translationHistory', 'translationHistoryOpen'],
  calculator: ['calculator'],
  ticketWallet: ['ticketWalletFiles'],
});
function githubSyncCustomGroupForStorageKey(key) {
  return Object.entries(GITHUB_CUSTOM_SYNC_STORAGE_KEYS).find(([, keys]) => keys.has(key))?.[0] || '';
}
function githubSyncCustomGroupEnabled(group) { return Object.prototype.hasOwnProperty.call(GITHUB_CUSTOM_SYNC_DEFAULTS, group); }
function githubSyncStorageKeyEnabled(key) { return githubSyncCustomGroupEnabled(githubSyncCustomGroupForStorageKey(key)); }
let persistenceTimer = null;
let persistentRecovery = null;
let oneBoxDbPromise = null;
function openOneBoxDb() {
  if (oneBoxDbPromise || !window.indexedDB) return oneBoxDbPromise;
  oneBoxDbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open('onebox-local-data', 3);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains('snapshot')) db.createObjectStore('snapshot');
      if (!db.objectStoreNames.contains('books')) db.createObjectStore('books');
      if (!db.objectStoreNames.contains('book-covers')) db.createObjectStore('book-covers');
      if (!db.objectStoreNames.contains('ticket-images')) db.createObjectStore('ticket-images');
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || Error('IndexedDB unavailable'));
  }).catch(() => null);
  return oneBoxDbPromise;
}
async function oneBoxDbGet(storeName, key) {
  const db = await openOneBoxDb();
  if (!db) return null;
  return new Promise((resolve) => {
    const request = db.transaction(storeName, 'readonly').objectStore(storeName).get(key);
    request.onsuccess = () => resolve(request.result ?? null);
    request.onerror = () => resolve(null);
  });
}
async function oneBoxDbPut(storeName, key, value) {
  if (window.OneBoxCloudSync?.accountScopeMatches && !window.OneBoxCloudSync.accountScopeMatches()) return false;
  const db = await openOneBoxDb();
  if (!db) return false;
  return new Promise((resolve) => {
    let transaction;
    try {
      transaction = db.transaction(storeName, 'readwrite');
      transaction.objectStore(storeName).put(value, key);
    } catch { resolve(false); return; }
    transaction.oncomplete = () => { if (storeName !== 'snapshot') window.dispatchEvent(new CustomEvent('onebox:indexeddb-changed', { detail: { store: storeName, key, operation: 'put', value } })); resolve(true); };
    transaction.onerror = transaction.onabort = () => resolve(false);
  });
}
async function oneBoxDbPutBatch(entriesByStore) {
  if (window.OneBoxCloudSync?.accountScopeMatches && !window.OneBoxCloudSync.accountScopeMatches()) return false;
  const db = await openOneBoxDb();
  if (!db) return false;
  const stores = Object.keys(entriesByStore || {}).filter((name) => db.objectStoreNames.contains(name));
  if (!stores.length) return false;
  return new Promise((resolve) => {
    let transaction;
    try {
      transaction = db.transaction(stores, 'readwrite');
      stores.forEach((name) => {
        const store = transaction.objectStore(name);
        (entriesByStore[name] || []).forEach(([key, value]) => store.put(value, key));
      });
    } catch { resolve(false); return; }
    transaction.oncomplete = () => { stores.forEach((name) => (entriesByStore[name] || []).forEach(([key, value]) => window.dispatchEvent(new CustomEvent('onebox:indexeddb-changed', { detail: { store: name, key, operation: 'put', value } })))); resolve(true); };
    transaction.onerror = transaction.onabort = () => resolve(false);
  });
}
async function oneBoxDbDelete(storeName, key) {
  if (window.OneBoxCloudSync?.accountScopeMatches && !window.OneBoxCloudSync.accountScopeMatches()) return false;
  const db = await openOneBoxDb();
  if (!db) return false;
  return new Promise((resolve) => {
    let transaction;
    try {
      transaction = db.transaction(storeName, 'readwrite');
      transaction.objectStore(storeName).delete(key);
    } catch { resolve(false); return; }
    transaction.oncomplete = () => { if (storeName !== 'snapshot') window.dispatchEvent(new CustomEvent('onebox:indexeddb-changed', { detail: { store: storeName, key, operation: 'delete' } })); resolve(true); };
    transaction.onerror = transaction.onabort = () => resolve(false);
  });
}
const ticketWalletImageCache = new Map();
async function ticketWalletImagePut(id, file) {
  if (!id || !file) return false;
  const saved = await oneBoxDbPut('ticket-images', id, { blob: file, name: file.name || '', type: file.type || 'application/octet-stream', savedAt: Date.now() });
  if (saved) {
    const old = ticketWalletImageCache.get(id);
    if (old?.src) URL.revokeObjectURL(old.src);
    ticketWalletImageCache.delete(id);
    const src = file.type?.startsWith('image/') ? URL.createObjectURL(file) : '';
    ticketWalletImageCache.set(id, { src, name: file.name || '', type: file.type || '' });
  }
  return saved;
}
async function ticketWalletImageGet(id) {
  if (!id) return null;
  const cached = ticketWalletImageCache.get(id);
  if (cached) return cached;
  const value = await oneBoxDbGet('ticket-images', id);
  if (!value?.blob) return null;
  const result = { src: value.type?.startsWith('image/') ? URL.createObjectURL(value.blob) : '', name: value.name || '', type: value.type || '' };
  ticketWalletImageCache.set(id, result);
  return result;
}
async function ticketWalletImageDelete(id) {
  if (!id) return;
  const cached = ticketWalletImageCache.get(id);
  if (cached?.src) URL.revokeObjectURL(cached.src);
  ticketWalletImageCache.delete(id);
  await oneBoxDbDelete('ticket-images', id);
}
async function writePersistentSnapshot() {
  if (persistentRecovery) await persistentRecovery;
  const values = {};
  Object.values(STORAGE).forEach((key) => {
    const value = localStorage.getItem(key);
    if (value !== null) values[key] = value;
  });
  await oneBoxDbPut('snapshot', 'app', { version: 1, savedAt: Date.now(), values });
}
function queuePersistentSnapshot() {
  clearTimeout(persistenceTimer);
  persistenceTimer = setTimeout(() => { writePersistentSnapshot(); }, 180);
}
const saveStored = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)); queuePersistentSnapshot(); } catch { /* private mode can deny storage */ }
};
async function restorePersistentSnapshot() {
  const snapshot = await oneBoxDbGet('snapshot', 'app');
  const auth = await oneBoxDbGet('snapshot', 'github-auth');
  const readerBackup = await oneBoxDbGet('snapshot', 'reader-library');
  const readerCheckpoints = await oneBoxDbGet('snapshot', 'reader-progress');
  const values = { ...(snapshot?.values || {}) };
  // An explicit signed-out record also overrides an older full snapshot.
  if (auth?.value) values[STORAGE.github] = auth.value;
  if (readerBackup?.value) values[STORAGE.library] = readerBackup.value;
  if (readerCheckpoints?.value) values[STORAGE.readerProgress] = readerCheckpoints.value;
  let restored = false;
  Object.entries(values).forEach(([key, value]) => {
    if (localStorage.getItem(key) === null) {
      try { localStorage.setItem(key, value); restored = true; } catch { /* private mode can deny storage */ }
    }
  });
  return restored;
}
const escapeHtml = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const dateKey = (date) => {
  const value = new Date(date);
  return String(value.getFullYear()) + '-' + pad(value.getMonth() + 1) + '-' + pad(value.getDate());
};
const dateFromKey = (key) => new Date(String(key) + 'T12:00:00');
const localDateTimeValue = (date) => { const value = new Date(date); return dateKey(value) + 'T' + pad(value.getHours()) + ':' + pad(value.getMinutes()) + ':' + pad(value.getSeconds()); };
const sleep = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));
const toast = (message, kind = 'info', options = {}) => {
  let node = $('#toast');
  if (!node) {
    node = document.createElement('div');
    node.id = 'toast';
    node.setAttribute('role', 'status');
    document.body.append(node);
  }
  node.innerHTML = '<span class="toast-copy">' + escapeHtml(message) + '</span><button type="button" class="toast-close" aria-label="' + escapeHtml(t('close')) + '">' + LUCIDE_X_MARKUP + '</button>';
  node.dataset.kind = kind;
  node.classList.add('visible');
  node.onclick = (event) => { if (event.target.closest('.toast-close')) node.classList.remove('visible'); };
  clearTimeout(toast.timer);
  if (!options.persistent) toast.timer = setTimeout(() => node.classList.remove('visible'), 4200);
};

const DICT = {
  zh: {
    calculator: '计算', development: '开发', calendar: '日历', weather: '天气', convert: '转换', unitConvert: '换算', translate: '翻译', translateConvert: '转换', reader: '阅读', track: '轨迹',
    online: '在线', offline: '离线', install: '安装应用', settings: '设置', notifications: '消息提示',
    heroSubtitle: '快速、清爽、可离线。你的数据优先保存在当前设备。',
    calculatorDesc: '支持括号、百分比、科学函数和键盘输入，并自动保留最近计算记录。',
    calendarDesc: '公历、农历、节气、节假日、补班和个人日程集中查看。',
    weatherDesc: '搜索区县，查看实时、小时级和未来 15 天天气趋势。',
    convertDesc: '常用单位换算',
    developmentDesc: 'JSON、文本和时间工具，记录保存在本机。', devJsonFormat: 'JSON 格式化', devJsonCompare: 'JSON 对比', devTextStats: '文本统计', devTimestamp: '时间', devInput: '输入', devOutput: '输出', devFormat: '格式化', devMinify: '压缩', devCompare: '开始对比', devAnalyze: '统计文本', devConvert: '转换时间', devSaveRecord: '保存记录', devClear: '清空', devCopy: '复制结果', devExample: '示例', devRecords: '历史记录', devNoRecords: '还没有记录', devReuseHint: '点击记录即可复用', devJsonA: 'JSON A', devJsonB: 'JSON B', devValid: 'JSON 有效', devInvalid: 'JSON 格式有误', devSame: '两份 JSON 相同', devDifferent: '发现 {count} 处差异', devCharacters: '字符', devNonSpace: '非空格字符', devLines: '行数', devChinese: '中文字符', devWords: '单词', devParagraphs: '段落', devTimestampToDate: '时间戳 → 日期', devDateToTimestamp: '日期 → 时间戳', devSeconds: '秒', devMilliseconds: '毫秒', devNow: '当前时间', devUnescape: '去转义', devExpandAll: '全部展开', devCollapseAll: '全部折叠', devFullscreen: '全屏', devExitFullscreen: '退出全屏',
    translateDesc: '快速翻译，结果保存在本机',
    recentCalculations: '最近计算', clear: '清除', ready: '完成的计算会显示在这里。',
    scientific: '科学计算', collapse: '收起', expand: '展开', degree: '度', radian: '弧度',
    keyboard: '键盘：数字、+ − × ÷、括号、Enter 等号、Esc 清空',
    today: '今天', off: '休', work: '补班', normalCalendar: '工作日历',
    legalHoliday: '法定休息', makeUpWorkday: '补班', solarTerm: '节气', selectedDay: '选中日期',
    noAgenda: '这一天还没有安排。', agenda: '日程', addAgenda: '新增日程', newReminder: '新增', eventContent: '日程内容', eventPlaceholder: '请输入日程内容', selectPlease: '请选择', addEvent: '添加日程', addToDay: '添加日程', eventDate: '日期', eventTime: '时间', eventDateTime: '选择提醒时间', reminderSchedule: '提醒日程', eventRepeat: '重复',
    noteOptional: '备注（可选）', weatherSearch: '搜索', currentLocation: '当前位置',
    refresh: '刷新', searchPlace: '搜索城市或区县',
    noWeather: '天气需要联网，搜索一个城市或区县开始。', weatherLoading: '正在获取天气…', weatherLoadFailed: '天气获取失败，点击卡片重试。',
    weatherData: '数据来自 Open-Meteo，最近更新 {time}，离线可查看。', weatherHourlyRepairing: '逐小时预报数据不完整，正在重新获取…',
    sortWeather: '', hourly: '48 小时', daily: '前 3 天 · 今天 · 未来 15 天', advice: '天气建议',
    commute: '出行', sport: '运动', clothing: '穿衣', sunscreen: '防晒', hiking: '爬山', windAdvice: '风力建议', windLevel: '风力', elevation: '海拔',
    addCard: '添加', noResults: '没有找到匹配地点，请换个关键词。',
    home: '首页', tools: '工具', navigation: '导航', messages: '消息', mine: '我的', quickTools: '常用工具', openSettings: '打开设置', noMessages: '还没有消息。', homeTabs: '首页', homeTabsSelected: '已选择 {count} 项', homeSourceManage: '首页配置', homeSourceManageHint: '选择要显示在首页导航中的来源', homeSourceAdd: '添加', homeSourceRemove: '移除', homeSourceEmpty: '暂时没有其他来源',
    ticketWallet: '旅记', ticketWalletDescription: '票据与旅程记录', ticketWalletTickets: '票据', ticketWalletJourneys: '轨迹', journeyTrack: '轨迹', journey: '旅迹', version: '版本', about: '关于', ticketWalletAdd: '手动添加', ticketWalletAddTicket: '添加票据', ticketWalletAddShort: '添加', ticketWalletImport: '导入票据', ticketWalletImportImage: '导入截图 / 扫描件', ticketWalletImportJson: '导入票据数据', ticketWalletEmpty: '把第一张票放进来，旅程会从这里开始。', ticketWalletCount: '票据', ticketWalletUpcoming: '待出行', ticketWalletJourneyCount: '旅程', ticketWalletEditor: '票据详情', ticketWalletSave: '保存票据', ticketWalletCancel: '取消', ticketWalletType: '票种', ticketWalletTrain: '火车票', ticketWalletFlight: '机票', ticketWalletFerry: '船票', ticketWalletOther: '其他票据', ticketWalletTitle: '票据名称', ticketWalletCarrier: '承运方', ticketWalletFrom: '出发地', ticketWalletTo: '目的地', ticketWalletDepart: '出发时间', ticketWalletArrive: '到达时间', ticketWalletTicketNo: '票号 / 订单号', ticketWalletTrainNo: '车次', ticketWalletSerial: '票号', ticketWalletPrice: '票价', ticketWalletSeatClass: '席别', ticketWalletPassengerInfo: '乘客信息', ticketWalletPassengerName: '乘车人姓名', ticketWalletPassengerId: '证件号码', ticketWalletCode: '票据编码', ticketWalletSeat: '座位 / 舱位', ticketWalletPassenger: '乘客', ticketWalletJourney: '旅程名称', ticketWalletNotes: '备注', ticketWalletOriginal: '原始票据', ticketWalletRecognizeAgain: '重新识别', ticketWalletEdit: '编辑', ticketWalletDelete: '删除', ticketWalletDeleteConfirm: '确定删除这张票据吗？', ticketWalletMemory: '旅行回忆', ticketWalletAddMemory: '添加回忆', ticketWalletEditMemory: '编辑回忆', ticketWalletMemoryTitle: '回忆标题', ticketWalletMemoryDescription: '写下这段旅程', ticketWalletMemorySave: '保存回忆', ticketWalletShare: '分享旅程', ticketWalletApple: '导入 Apple 钱包', ticketWalletAppleHint: '普通截图不能直接导入 Apple 钱包；需要有效的 .pkpass 票券。', ticketWalletNoJourney: '还没有可展示的旅程。', ticketWalletSourceReady: '已保留原图', ticketWalletSourceMissing: '原图未加载', ticketWalletAdded: '票据已加入卡包', ticketWalletSaved: '票据已保存', ticketWalletDeleted: '票据已删除', ticketWalletMemorySaved: '回忆已保存', ticketWalletNeedRoute: '请至少填写出发地和目的地', ticketWalletAppleDownloaded: '原始 Apple 票券已下载',
    navigationTitle: '网站导航', navigationHint: '点击卡片显示操作，长按可以拖动排序或聚合文件夹。', navigationToolbarHint: '长按编辑 · 拖动聚合', navigationAdd: '添加网站', navigationEmpty: '还没有网站，先添加一个常用网址吧。', navigationUrl: '网站地址', navigationUrlPlaceholder: '粘贴或输入网址', navigationName: '网站名称', navigationNamePlaceholder: '可选，默认使用网站名称', navigationIcon: '网站图标', navigationIconHint: '输入网址后自动获取', navigationSave: '保存网站', navigationEdit: '编辑网站', navigationEditSave: '保存修改', navigationActionEdit: '编辑', navigationActionDelete: '删除', navigationActionCancel: '取消', navigationFolderEdit: '编辑文件夹', navigationNameShort: '名称', navigationSaveShort: '保存', navigationFolderAddShort: '添加', navigationFolderDeleteShort: '解散', navigationAddToFolder: '添加到文件夹', navigationFolder: '文件夹', navigationFolderName: '文件夹名称', navigationFolderPlaceholder: '例如：工作、阅读', navigationCreateFolder: '新建文件夹', navigationSaveFolder: '保存文件夹', navigationFolderAdd: '添加网站', navigationFolderDelete: '解散文件夹', navigationFolderDeleteConfirm: '解散文件夹后，里面的网站会保留在导航中，确定解散文件夹吗？', navigationFolderDissolved: '文件夹已解散', navigationFolderEmpty: '文件夹还是空的，添加几个网站吧。', navigationRemove: '删除', navigationOpen: '打开网站', navigationSettings: '导航设置', navigationOpenModeHint: '网站打开方式', navigationOpenModeCurrent: '当前页', navigationOpenModeNewTab: '新标签页', navigationAlreadyExists: '这个网站已经添加过了', navigationInvalidUrl: '请输入有效的 http 或 https 地址', navigationDropHint: '松开后聚合为文件夹', navigationFolderCreated: '文件夹已创建', navigationAdded: '网站已添加', navigationDeleted: '网站已删除', navigationMoved: '网站已移入文件夹', navigationOrderSaved: '导航顺序已保存', navigationSiteCount: '{count} 个网站',
    feedArticleFeedback: '文章评价', feedLike: '喜欢', feedDislike: '不喜欢', feedFootprintRead: '看过', feedFootprintLike: '喜欢', feedFootprintDislike: '不喜欢', feedFootprintEmptyRead: '还没有看过文章。', feedFootprintEmptyLike: '还没有喜欢的文章。', feedFootprintEmptyDislike: '还没有标记不喜欢的文章。',
    allFeeds: '全部', feedRefresh: '刷新', feedLoading: '正在加载信息流…', feedEmpty: '暂时没有可显示的内容。', feedUpdated: '更新于', feedLastRefresh: '上次成功刷新', feedNewItems: '刷新后新增', feedShowNew: '只看新增', feedShowAll: '显示全部', feedTabNew: '新增', feedOpen: '打开原文', feedPartial: '部分订阅源暂时不可用', feedProxyHint: 'RSS 每来源保留 120 条或 7 天；足迹记录保存在本机，开启 OneBox 云端同步后可跨设备同步。', feedLoadMore: '查看更早内容', feedTabPrevious: '查看前面的首页 Tab', feedTabNext: '查看后面的首页 Tab',
    converterType: '换算类型', from: '从', to: '到', result: '结果', swap: '交换单位', copyResult: '复制结果',
    copied: '已复制', translationInput: '输入待翻译内容', translateNow: '开始翻译', saveTranslation: '保存到本机',
    source: '源语言', target: '目标语言', translationResult: '翻译结果', translationHistory: '最近翻译',
    noTranslation: '翻译结果会显示在这里。', noHistory: '还没有保存翻译。',
    githubSync: 'GitHub 云同步', githubDialogSubtitle: '跨设备同步', githubDescription: '账号数据和卡包图片同步到 OneBox 云端；书籍原件与封面保存在个人 GitHub 秘密 Gist。', githubNotConnectedHint: '连接 GitHub 账号以启用 OneBox 云同步和个人书籍 Gist。', githubConnectedHint: '账号数据同步到 OneBox 云端，书籍原件保存在个人 Gist', githubCustomSync: '自定义同步内容', githubCustomSyncHint: '选择要在设备间同步的数据模块', githubAutoSyncLabel: '自动同步书籍原件到个人 GitHub Gist', githubAutoSyncEnabled: '书籍自动同步已开启', githubAutoSyncPaused: '书籍自动同步已暂停', githubAutoSyncSyncing: '正在同步书籍到你的 GitHub Gist…', githubAutoSyncSuccess: '书籍已同步到你的 GitHub Gist', githubAutoSyncRetrying: '另一标签页正在同步，稍后会重试', githubAutoSyncFailed: 'GitHub Gist 同步失败', githubOptionSettings: '设置', githubOptionNavigation: '导航', githubOptionReading: '阅读', githubOptionMessages: '消息', githubOptionCalendar: '日程', githubOptionWeather: '天气', githubOptionTranslation: '翻译', githubOptionCalculator: '计算器', githubOptionTicketWallet: '卡包', githubAgreementCheck: '我已阅读并同意', githubAgreementRequired: '请先阅读并同意用户协议后再登录 GitHub。',
    githubClientId: 'GitHub OAuth Client ID', githubClientHint: 'OneBox 已内置公开的授权标识，不需要手动配置。', githubDeveloperSettings: '打开 OAuth Apps 设置',
    githubBrowserFlowError: '无法打开 GitHub 授权页，请检查网络后重试。', githubNetworkError: '无法连接 GitHub API，请检查网络或稍后重试。', githubAccessToken: 'GitHub 访问令牌', githubTokenHint: '令牌只保存在当前设备，需要 gist 权限。', githubUseToken: '使用访问令牌连接', githubTokenMissing: '请先填写 GitHub 访问令牌。', githubTokenInvalid: '访问令牌无效或没有可用权限。', githubTokenConnected: 'GitHub 已连接', githubWaiting: '等待 GitHub 授权…', githubCancel: '取消授权',
    githubSyncScopeTitle: '同步内容', githubSyncScope: '设置、导航、阅读、书籍和卡包（含原件）。', githubSyncPrivacy: '令牌和首页网络缓存不会同步。', githubAuthHint: '授权后会自动返回 OneBox。', githubUploadHint: '保存本机最新数据', githubDownloadHint: '恢复最近备份', githubConnectHint: '授权后开启同步', githubLogoutHint: '仅断开本机连接', githubBackgroundHint: '关闭窗口也会继续。',
    githubLogin: '连接 GitHub', githubLogout: '退出登录', githubBackup: '备份到云端', githubRestore: '恢复到本地', upload: '上传到 GitHub', download: '从 GitHub 恢复', githubAuthExpired: 'GitHub 授权已失效，请重新连接 GitHub。', githubSyncNotFound: '当前 GitHub 账号中没有找到 OneBox 同步数据，请先在另一台设备上传。', githubSyncReadFailed: 'GitHub 中的 OneBox 同步文件无法读取，请检查 Gist 权限或内容。', githubSyncMalformed: 'GitHub 中的 OneBox 同步文件不是有效的 JSON。', githubSyncInvalidData: 'GitHub 中的 OneBox 同步数据格式错误或已损坏。',
    githubConnected: '已连接', githubNotConnected: '尚未连接', openDevice: '打开验证页面',
    appUpdate: '应用更新', checkUpdate: '更新', updateAvailable: '发现有新版本', upToDate: '已是最新版', updating: '检查中', updateApplying: '更新中', updateCheckFailed: '检查失败，可重试', applyUpdate: '更新',
    notificationsPermission: '消息通知', enableNotifications: '允许通知', disableNotifications: '不允许通知', notificationDescription: 'iPhone 需要先将 OneBox 添加到主屏幕并允许消息通知；应用关闭后的后台提醒仍需要 Push 服务端。',
    userAgreement: '用户协议', viewAgreement: '查看协议', agreementTitle: 'OneBox 用户协议', agreementIntro: 'OneBox 是一款本地优先的日常工具应用，主要功能在当前设备上运行。', agreementLocal: '本地数据：未启用同步时，计算历史、日程、天气卡片、翻译历史、通知记录、阅读书架和进度等默认保存在当前设备。', agreementNetwork: '网络服务：首页订阅源、天气和翻译会请求对应的第三方或开源服务；首页文章来自公开订阅源，内容、时效和可用性由来源网站决定。点击文章会打开来源网站，OneBox 不控制第三方页面的登录、广告或隐私规则。', agreementGithub: '云端同步：经你授权后，设置、导航、日程、消息、足迹、书架信息、阅读进度和卡包记录存入 OneBox Cloudflare D1，卡包图片存入 R2；书籍原件和封面保存在你自己的 GitHub 秘密 Gist。管理员可能按其角色权限查看或管理云端个人数据。秘密 Gist 是不公开列出的链接，但不是真正的私有仓库；任何拿到链接的人都可能访问。GitHub 令牌只保存在当前设备，并经 HTTPS 发给 OneBox Worker 验证，不保存在云端数据库。', agreementPermissions: '权限说明：定位仅用于查找当前位置天气；通知仅用于提醒日程和消息；文件选择仅用于导入本地阅读文档。未授权时，相应功能不会正常工作，但不影响其他功能。', agreementDisclaimer: '使用提示：天气、翻译、订阅源和第三方网页可能因网络、服务策略或接口变化而暂时不可用。不要将敏感书籍原件放入秘密 Gist；持有 Gist 链接的人都可能访问。', agreementUpdated: '最后更新',
    addReminder: '添加提醒', reminderText: '提醒内容', remindAt: '提醒时间', noNotifications: '还没有提醒。', once: '单次', everyDay: '每天', workdays: '工作日', restdays: '非工作日', weekly: '每周', weekdays: '重复星期',
    markRead: '全部已读', close: '关闭', system: '跟随系统', light: '浅色', dark: '深色', darkGray: '黑灰',
    navigationLocation: '导航位置', navigationLocationMain: '主导航', navigationLocationTools: '工具 Tab', openMode: '打开方式', openCurrent: '当前页打开', openNewTab: '新标签页打开', language: '语言', theme: '主题', color: '颜色', blackWhite: '黑白配', noblePurple: '贵族紫', skyBlue: '天空蓝', notBananaGreen: '不蕉绿', meituanYellow: '美团黄', footprint: '足迹', showFootprint: '在首页显示', hideFootprint: '不在首页显示', mascot: '宠物', petAccount: '账号', petDescription: '等级、积分与奖励', petSettings: '账号设置', showMascot: '显示宠物', hideMascot: '隐藏宠物', mascotDisplay: '宠物显示', mascotHidden: '隐藏', mascotFull: '全身', mascotHalf: '半身', mascotFullBody: '显示全身', mascotHalfBody: '显示半身', petSocialTitle: '社交宠物', petLevel: 'Lv.{level} · {name}', petPoints: '{points} 积分', petNextLevel: '距离下一级还差 {points} 积分', petMaxLevel: '已达到最高等级', petOwner: '绑定：{owner}', petLocalOwner: '当前设备', petGithubOwner: 'GitHub · {owner}', petEarnHint: '阅读文章、读书和使用工具都能获得积分', petArticlePoints: '阅读文章 +3', petBookPoints: '打开书籍 +5', petToolPoints: '使用工具 +2', petOutfits: '服饰兑换', petOutfitLocked: '达到 Lv.{level} 解锁', petOutfitUse: '穿上', petOutfitWearing: '当前穿着', petUnlocked: '已解锁', petInteractions: '技能', petLevelBenefits: '等级权益', petInteractionLocked: 'Lv.{level} 解锁', petPointsEarned: '获得 {points} 积分', petLevelUp: '账号等级提升至 Lv.{level}！', reorderHint: '长按工具标签可以调整顺序',
    languagePending: '日语、韩语语言包已预留，当前版本先提供中文和英文。',
    bookshelf: '书架', addBook: '添加文档', noBooks: '还没有本地文档。', readerHint: '支持 Markdown、TXT、PDF、EPUB、FB2、MOBI、AZW3；书籍文件走个人 GitHub Gist，同步进度与笔记走 OneBox 云端。', readerMissingSource: '原文件未备份', readerFileMissing: '这份备份没有包含原书文件。请在仍保存原书的设备重新上传，或重新导入同名文件。', openBook: '打开阅读', deleteBook: '删除文档', annotations: '笔记', readerComments: '笔记', readerNotesHint: '已保存的阅读笔记', addAnnotation: '笔记', annotationPlaceholder: '添加你的感受…', saveAnnotation: '保存', annotationHint: '选择文字后长按或点击笔记按钮。', noAnnotations: '还没有笔记。', reading: '正在阅读', closeReader: '关闭阅读', unsupportedFile: '请选择 .md、.markdown、.txt、.pdf、.epub、.fb2、.mobi 或 .azw3 文件。', importFailed: '文档读取失败，请重试。', deleteConfirm: '确定删除这本文档吗？', pdfHint: 'PDF 使用浏览器原生阅读器打开。', epubHint: 'EPUB 已转换为适合 OneBox 的阅读视图。', readerContents: '目录', readerSettings: '阅读设置', readerReadingMethod: '阅读方式', readerTheme: '阅读背景', readerThemePaper: '纸张', readerThemeSepia: '墨水屏', readerThemeGreen: '护眼绿', readerThemeDark: '夜间', readerFontSize: '字号', readerFontFamily: '字体', readerLineHeight: '行距', readerParagraphSpacing: '段落间距', readerLetterSpacing: '字间距', readerAnimation: '翻页动画', readerAnimationSlide: '滑动', readerAnimationCover: '覆盖', readerAnimationNone: '无', readerScroll: '上下滚动', readerPages: '模拟翻页', readerProgress: '进度', readerFullscreen: '全屏', readerExitFullscreen: '退出全屏', readerFullscreenOnOpen: '是否全屏', readerFullscreenOnOpenHint: '下次打开文档时按此设置进入', readerNoContents: '暂无章节目录。', readerSettingsHint: '设置仅作用于当前设备上的阅读内容。', readerTocHint: '选择章节后跳转到对应位置。',
  },
  en: {
    calculator: 'Calculator', development: 'Dev', calendar: 'Calendar', weather: 'Weather', convert: 'Convert', unitConvert: 'Convert', translate: 'Translate', translateConvert: 'Convert', reader: 'Reader', track: 'Track',
    online: 'Online', offline: 'Offline', install: 'Install', settings: 'Settings', notifications: 'Notifications',
    heroSubtitle: 'Fast, calm and offline-ready. Your data stays on this device first.',
    calculatorDesc: 'Parentheses, percentages, scientific functions, keyboard input and history.',
    calendarDesc: 'Gregorian, lunar, solar terms, holidays, make-up workdays and personal events.',
    weatherDesc: 'Search cities and districts for current, hourly and 15-day forecasts.',
    convertDesc: 'Common unit conversion',
    developmentDesc: 'JSON, text and time tools with local history.', devJsonFormat: 'JSON format', devJsonCompare: 'JSON compare', devTextStats: 'Text stats', devTimestamp: 'Timestamp', devInput: 'Input', devOutput: 'Output', devFormat: 'Format', devMinify: 'Minify', devCompare: 'Compare', devAnalyze: 'Analyze text', devConvert: 'Convert', devSaveRecord: 'Save record', devClear: 'Clear', devCopy: 'Copy result', devExample: 'Example', devRecords: 'History', devNoRecords: 'No records yet', devReuseHint: 'Click a record to reuse it', devJsonA: 'JSON A', devJsonB: 'JSON B', devValid: 'Valid JSON', devInvalid: 'Invalid JSON', devSame: 'The two JSON values are identical', devDifferent: '{count} differences found', devCharacters: 'Characters', devNonSpace: 'Non-space', devLines: 'Lines', devChinese: 'Chinese', devWords: 'Words', devParagraphs: 'Paragraphs', devTimestampToDate: 'Timestamp → date', devDateToTimestamp: 'Date → timestamp', devSeconds: 'Seconds', devMilliseconds: 'Milliseconds', devNow: 'Now', devUnescape: 'Unescape', devExpandAll: 'Expand all', devCollapseAll: 'Collapse all', devFullscreen: 'Fullscreen', devExitFullscreen: 'Exit fullscreen',
    translateDesc: 'Fast translation, saved locally',
    recentCalculations: 'Recent calculations', clear: 'Clear', ready: 'Completed calculations appear here.',
    scientific: 'Scientific', collapse: 'Hide', expand: 'Show', degree: 'DEG', radian: 'RAD',
    keyboard: 'Keyboard: numbers, + − × ÷, parentheses, Enter and Escape',
    today: 'Today', off: 'Off', work: 'Make-up workday', normalCalendar: 'Work calendar',
    legalHoliday: 'Public holiday', makeUpWorkday: 'Make-up workday', solarTerm: 'Solar term', selectedDay: 'Selected day',
    noAgenda: 'Nothing planned for this day.', agenda: 'Events', addAgenda: 'New event', newReminder: 'New', eventContent: 'Event details', eventPlaceholder: 'Enter event details', selectPlease: 'Select', addEvent: 'Add event', addToDay: 'Add event', eventDate: 'Date', eventTime: 'Time', eventDateTime: 'Date and time', reminderSchedule: 'Reminder time', eventRepeat: 'Repeat',
    noteOptional: 'Note (optional)', weatherSearch: 'Search', currentLocation: 'Current location',
    refresh: 'Refresh', searchPlace: 'Search city or district',
    noWeather: 'Search a city or district to get weather.', weatherLoading: 'Loading weather…', weatherLoadFailed: 'Weather failed to load. Click the card to retry.',
    weatherData: 'Weather data from Open-Meteo · updated {time} · saved locally for offline viewing.', weatherHourlyRepairing: 'Hourly forecast is incomplete. Refreshing…',
    sortWeather: '', hourly: '48 hours', daily: '3 days before · today · next 15 days', advice: 'Advice',
    commute: 'Travel', sport: 'Sport', clothing: 'Clothing', sunscreen: 'Sun care', hiking: 'Hiking', windAdvice: 'Wind advice', windLevel: 'Wind', elevation: 'Elevation',
    addCard: 'Add', noResults: 'No matching place. Try another query.',
    home: 'Home', tools: 'Tools', navigation: 'Navigation', messages: 'Messages', mine: 'Me', quickTools: 'Quick tools', openSettings: 'Open settings', noMessages: 'No messages yet.', homeTabs: 'Home', homeTabsSelected: '{count} selected',
    ticketWallet: 'Journal', ticketWalletDescription: 'Tickets and journey records', ticketWalletTickets: 'Tickets', ticketWalletJourneys: 'Track', journeyTrack: 'Track', journey: 'Journal', version: 'Version', about: 'About', ticketWalletAdd: 'Add manually', ticketWalletAddTicket: 'Add ticket', ticketWalletAddShort: 'Add', ticketWalletImport: 'Import ticket', ticketWalletImportImage: 'Import image', ticketWalletImportJson: 'Import ticket data', ticketWalletEmpty: 'Add your first ticket and start a journey.', ticketWalletCount: 'Tickets', ticketWalletUpcoming: 'Upcoming', ticketWalletJourneyCount: 'Journeys', ticketWalletEditor: 'Ticket details', ticketWalletSave: 'Save ticket', ticketWalletCancel: 'Cancel', ticketWalletType: 'Type', ticketWalletTrain: 'Train', ticketWalletFlight: 'Flight', ticketWalletFerry: 'Ferry', ticketWalletOther: 'Other', ticketWalletTitle: 'Ticket name', ticketWalletCarrier: 'Carrier', ticketWalletFrom: 'From', ticketWalletTo: 'To', ticketWalletDepart: 'Departure', ticketWalletArrive: 'Arrival', ticketWalletTicketNo: 'Ticket / order no.', ticketWalletTrainNo: 'Train no.', ticketWalletSerial: 'Ticket serial', ticketWalletPrice: 'Fare', ticketWalletSeatClass: 'Seat class', ticketWalletPassengerInfo: 'Passenger details', ticketWalletPassengerName: 'Passenger name', ticketWalletPassengerId: 'Document number', ticketWalletCode: 'Ticket code', ticketWalletSeat: 'Seat / cabin', ticketWalletPassenger: 'Passenger', ticketWalletJourney: 'Journey name', ticketWalletNotes: 'Notes', ticketWalletOriginal: 'Original ticket', ticketWalletRecognizeAgain: 'Recognize again', ticketWalletEdit: 'Edit', ticketWalletDelete: 'Delete', ticketWalletDeleteConfirm: 'Delete this ticket?', ticketWalletMemory: 'Travel memory', ticketWalletAddMemory: 'Add memory', ticketWalletEditMemory: 'Edit memory', ticketWalletMemoryTitle: 'Memory title', ticketWalletMemoryDescription: 'Write about this journey', ticketWalletMemorySave: 'Save memory', ticketWalletShare: 'Share journey', ticketWalletApple: 'Add to Apple Wallet', ticketWalletAppleHint: 'An image cannot be added directly to Apple Wallet; a valid signed .pkpass file is required.', ticketWalletNoJourney: 'No journeys yet.', ticketWalletSourceReady: 'Original kept', ticketWalletSourceMissing: 'Original unavailable', ticketWalletAdded: 'Ticket added', ticketWalletSaved: 'Ticket saved', ticketWalletDeleted: 'Ticket deleted', ticketWalletMemorySaved: 'Memory saved', ticketWalletNeedRoute: 'Add a departure and destination first', ticketWalletAppleDownloaded: 'Original Apple pass downloaded',
    navigationTitle: 'Web navigation', navigationHint: 'Tap a card for actions; long-press to reorder or create a folder.', navigationToolbarHint: 'Long-press to edit · drag to group', navigationAdd: 'Add website', navigationEmpty: 'No websites yet. Add a favorite site to get started.', navigationUrl: 'Website URL', navigationUrlPlaceholder: 'https://example.com', navigationName: 'Website name', navigationNamePlaceholder: 'Optional; defaults to the site name', navigationIcon: 'Website icon', navigationIconHint: 'Fetched automatically from the URL', navigationSave: 'Save website', navigationAddToFolder: 'Add to folder', navigationEdit: 'Edit website', navigationEditSave: 'Save changes', navigationActionEdit: 'Edit', navigationActionDelete: 'Delete', navigationActionCancel: 'Cancel', navigationFolderEdit: 'Edit folder', navigationNameShort: 'Name', navigationSaveShort: 'Save', navigationFolderAddShort: 'Add', navigationFolderDeleteShort: 'Dissolve', navigationFolder: 'Folder', navigationFolderName: 'Folder name', navigationFolderPlaceholder: 'For example: Work, Reading', navigationCreateFolder: 'New folder', navigationSaveFolder: 'Save folder', navigationFolderAdd: 'Add website', navigationFolderDelete: 'Dissolve folder', navigationFolderDeleteConfirm: 'Dissolving the folder will keep its websites in navigation. Continue?', navigationFolderDissolved: 'Folder dissolved', navigationFolderEmpty: 'This folder is empty. Add some websites.', navigationRemove: 'Delete', navigationOpen: 'Open website', navigationSettings: 'Navigation settings', navigationOpenModeHint: 'Open websites in', navigationOpenModeCurrent: 'Current page', navigationOpenModeNewTab: 'New tab', navigationAlreadyExists: 'This website has already been added', navigationInvalidUrl: 'Enter a valid http or https URL', navigationDropHint: 'Release to create a folder', navigationFolderCreated: 'Folder created', navigationAdded: 'Website added', navigationDeleted: 'Website deleted', navigationMoved: 'Website moved into folder', navigationOrderSaved: 'Navigation order saved', navigationSiteCount: '{count} sites',
    feedArticleFeedback: 'Article feedback', feedLike: 'Like', feedDislike: 'Dislike', feedFootprintRead: 'Seen', feedFootprintLike: 'Liked', feedFootprintDislike: 'Disliked', feedFootprintEmptyRead: 'No articles viewed yet.', feedFootprintEmptyLike: 'No liked articles yet.', feedFootprintEmptyDislike: 'No disliked articles yet.',
    allFeeds: 'All', feedRefresh: 'Refresh', feedLoading: 'Loading feeds…', feedEmpty: 'No items to show yet.', feedUpdated: 'Updated', feedLastRefresh: 'Last successful refresh', feedNewItems: 'New since refresh', feedShowNew: 'Only new', feedShowAll: 'Show all', feedTabNew: 'new', feedOpen: 'Open original', feedPartial: 'Some feeds are temporarily unavailable', feedProxyHint: 'RSS keeps up to 120 items or 7 days per source. Footprints stay on this device and sync across devices after OneBox cloud sync is enabled.', feedLoadMore: 'Show older items', feedTabPrevious: 'Show previous home tabs', feedTabNext: 'Show more home tabs',
    converterType: 'Conversion', from: 'From', to: 'To', result: 'Result', swap: 'Swap units', copyResult: 'Copy result',
    copied: 'Copied', translationInput: 'Text to translate', translateNow: 'Translate', saveTranslation: 'Save locally',
    source: 'Source', target: 'Target', translationResult: 'Translation', translationHistory: 'Recent translations',
    noTranslation: 'Your translation will appear here.', noHistory: 'No saved translations yet.',
    githubSync: 'GitHub cloud sync', githubDialogSubtitle: 'Cross-device sync', githubDescription: 'Account data and wallet images sync to OneBox Cloud; book originals and covers stay in your personal GitHub secret Gist.', githubNotConnectedHint: 'Connect GitHub to enable OneBox cloud sync and your personal book Gist.', githubConnectedHint: 'Account data syncs to OneBox Cloud; book originals stay in your personal Gist', githubCustomSync: 'Custom sync content', githubCustomSyncHint: 'Choose which data groups to sync across devices', githubAutoSyncLabel: 'Automatically sync book originals to your GitHub Gist', githubAutoSyncEnabled: 'Book auto sync is on', githubAutoSyncPaused: 'Book auto sync is paused', githubAutoSyncSyncing: 'Syncing books to your GitHub Gist…', githubAutoSyncSuccess: 'Books synced to your GitHub Gist', githubAutoSyncRetrying: 'Another tab is syncing; this will retry shortly', githubAutoSyncFailed: 'GitHub Gist sync failed', githubOptionSettings: 'Settings', githubOptionNavigation: 'Navigation', githubOptionReading: 'Reading', githubOptionMessages: 'Messages', githubOptionCalendar: 'Calendar', githubOptionWeather: 'Weather', githubOptionTranslation: 'Translation', githubOptionCalculator: 'Calculator', githubOptionTicketWallet: 'Wallet', githubAgreementCheck: 'I have read and agree', githubAgreementRequired: 'Please read and agree to the User Agreement before signing in to GitHub.',
    githubClientId: 'GitHub OAuth Client ID', githubClientHint: 'OneBox includes its public authorization identifier; no manual setup is required.', githubDeveloperSettings: 'Open OAuth Apps settings',
    githubBrowserFlowError: 'GitHub authorization could not be opened. Check your network and try again.', githubNetworkError: 'Could not connect to the GitHub API. Check your network and try again.', githubAccessToken: 'GitHub access token', githubTokenHint: 'Stored only on this device; gist permission is required.', githubUseToken: 'Connect with access token', githubTokenMissing: 'Enter a GitHub access token first.', githubTokenInvalid: 'The access token is invalid or lacks the required permission.', githubTokenConnected: 'GitHub connected', githubWaiting: 'Waiting for GitHub authorization…', githubCancel: 'Cancel authorization',
    githubSyncScopeTitle: 'Sync content', githubSyncScope: 'Settings, navigation, reading, books and wallet originals.', githubSyncPrivacy: 'Tokens and home network caches are not synced.', githubAuthHint: 'You will return to OneBox after authorization.', githubUploadHint: 'Save the latest device data', githubDownloadHint: 'Restore the latest backup', githubConnectHint: 'Authorize to enable sync', githubLogoutHint: 'Disconnect this device only', githubBackgroundHint: 'Closing the window will not stop it.',
    githubLogin: 'Connect GitHub', githubLogout: 'Sign out', githubBackup: 'Back up to cloud', githubRestore: 'Restore to device', upload: 'Upload to GitHub', download: 'Restore from GitHub', githubAuthExpired: 'GitHub authorization expired. Please reconnect GitHub.', githubSyncNotFound: 'No OneBox sync data was found in this GitHub account. Upload from another device first.', githubSyncReadFailed: 'The OneBox sync file in GitHub could not be read. Check the Gist permission or content.', githubSyncMalformed: 'The OneBox sync file in GitHub is not valid JSON.', githubSyncInvalidData: 'The OneBox sync data in GitHub is malformed or damaged.',
    githubConnected: 'Connected', githubNotConnected: 'Not connected', openDevice: 'Open verification page',
    appUpdate: 'App update', checkUpdate: 'Update', updateAvailable: 'A new version is available', upToDate: 'Latest version', updating: 'Checking', updateApplying: 'Updating', updateCheckFailed: 'Check failed. Try again.', applyUpdate: 'Update',
    notificationsPermission: 'Message notifications', enableNotifications: 'Allow notifications', disableNotifications: 'Do not allow notifications', notificationDescription: 'On iPhone, add OneBox to the Home Screen and allow notifications first; background alerts after the app is closed still require a Push server.',
    userAgreement: 'User agreement', viewAgreement: 'View agreement', agreementTitle: 'OneBox user agreement', agreementIntro: 'OneBox is a local-first daily tools app. Most features run on this device.', agreementLocal: 'Local data: until sync is enabled, calculator history, events, weather cards, translation history, notifications, the reading shelf and reading progress stay on this device by default.', agreementNetwork: 'Network services: Home subscriptions, weather and translation may request third-party or open-source services. Home articles come from public feeds; their freshness and availability depend on the source site. Opening an article takes you to that site, whose login, advertising and privacy rules are outside OneBox.', agreementGithub: 'Cloud sync: after you authorize it, settings, navigation, events, messages, activity, shelf metadata, reading progress and wallet records are stored in OneBox Cloudflare D1; wallet images are stored in R2. Book originals and covers remain in your personal GitHub secret Gist. Administrators may access personal cloud data according to their assigned roles. A secret Gist is unlisted but not private; anyone with its link may access it. Your GitHub token stays on this device and is sent over HTTPS to the OneBox Worker for identity verification; it is not stored in the cloud database.', agreementPermissions: 'Permissions: location is used only to find weather for your current place; notifications are used for event and message reminders; file access is used to import local reading documents. Other features remain available when these permissions are denied.', agreementDisclaimer: 'Use note: weather, translation, feeds and third-party pages may be temporarily unavailable because of network conditions, service policies or API changes. Do not put sensitive book originals in a secret Gist; anyone with its link may access them.', agreementUpdated: 'Last updated',
    addReminder: 'Add reminder', reminderText: 'Reminder', remindAt: 'When', noNotifications: 'No reminders yet.', once: 'Once', everyDay: 'Every day', workdays: 'Workdays', restdays: 'Rest days', weekly: 'Weekly', weekdays: 'Weekdays',
    markRead: 'Mark all read', close: 'Close', system: 'System', light: 'Light', dark: 'Dark', darkGray: 'Black gray',
    openMode: 'Open links', openCurrent: 'Current page', openNewTab: 'New tab', theme: 'Theme', language: 'Language', color: 'Color', blackWhite: 'Black and white', noblePurple: 'Noble purple', skyBlue: 'Sky blue', notBananaGreen: 'WeChat green', meituanYellow: 'Meituan yellow', footprint: 'Footprints', showFootprint: 'Show on Home', hideFootprint: 'Hide from Home', mascot: 'Pet', petAccount: 'Account', petDescription: 'Level, points and rewards', petSettings: 'Account settings', showMascot: 'Show pet', hideMascot: 'Hide pet', mascotDisplay: 'Pet display', mascotHidden: 'Hidden', mascotFull: 'Full body', mascotHalf: 'Half body', mascotFullBody: 'Full body', mascotHalfBody: 'Half body', petSocialTitle: 'Social pet', petLevel: 'Lv.{level} · {name}', petPoints: '{points} points', petNextLevel: '{points} points to the next level', petMaxLevel: 'Highest level reached', petOwner: 'Bound to: {owner}', petLocalOwner: 'This device', petGithubOwner: 'GitHub · {owner}', petEarnHint: 'Read articles, books and use tools to earn points', petArticlePoints: 'Read an article +3', petBookPoints: 'Open a book +5', petToolPoints: 'Use a tool +2', petOutfits: 'Outfit exchange', petOutfitLocked: 'Unlocks at Lv.{level}', petOutfitUse: 'Wear', petOutfitWearing: 'Wearing', petUnlocked: 'Unlocked', petInteractions: 'Skills', petLevelBenefits: 'Level benefits', petInteractionLocked: 'Unlocks at Lv.{level}', petPointsEarned: 'Earned {points} points', petLevelUp: 'Account level increased to Lv.{level}!', homeSourceManage: 'Home settings', homeSourceManageHint: 'Choose sources to show in the home navigation', homeSourceAdd: 'Add', homeSourceRemove: 'Remove', homeSourceEmpty: 'No other sources available', reorderHint: 'Long-press a tool tab to reorder',
    navigationLocation: 'Navigation location', navigationLocationMain: 'Main navigation', navigationLocationTools: 'Tool tabs',
    languagePending: 'Japanese and Korean are reserved for a future language pack. Chinese and English are available now.',
    bookshelf: 'Bookshelf', addBook: 'Add document', noBooks: 'No local documents yet.', readerHint: 'Supports Markdown, TXT, PDF, EPUB, FB2, MOBI and AZW3. Book files use your GitHub Gist; progress and notes sync through OneBox Cloud.', readerMissingSource: 'Original file not backed up', readerFileMissing: 'This backup does not include the original book file. Upload again from the device that still has it, or import a matching file here.', openBook: 'Open', deleteBook: 'Delete', annotations: 'Notes', readerComments: 'Notes', readerNotesHint: 'Saved reading notes', addAnnotation: 'Note', annotationPlaceholder: 'Add your thoughts…', saveAnnotation: 'Save', annotationHint: 'Select text, long-press or use the notes button.', noAnnotations: 'No notes yet.', reading: 'Reading', closeReader: 'Close reader', unsupportedFile: 'Choose .md, .markdown, .txt, .pdf, .epub, .fb2, .mobi or .azw3 files.', importFailed: 'Could not read this document.', deleteConfirm: 'Delete this document?', pdfHint: 'PDF opens in the browser native reader.', epubHint: 'EPUB is converted into an adaptive OneBox reading view.', readerContents: 'Contents', readerSettings: 'Reading settings', readerReadingMethod: 'Reading mode', readerTheme: 'Reading background', readerThemePaper: 'Paper', readerThemeSepia: 'E-ink', readerThemeGreen: 'Green', readerThemeDark: 'Night', readerFontSize: 'Font size', readerFontFamily: 'Font', readerLineHeight: 'Line height', readerParagraphSpacing: 'Paragraph spacing', readerLetterSpacing: 'Letter spacing', readerAnimation: 'Page animation', readerAnimationSlide: 'Slide', readerAnimationCover: 'Cover', readerAnimationNone: 'None', readerScroll: 'Vertical scroll', readerPages: 'Page turn', readerProgress: 'Progress', readerFullscreen: 'Fullscreen', readerExitFullscreen: 'Exit fullscreen', readerFullscreenOnOpen: 'Open in fullscreen', readerFullscreenOnOpenHint: 'Apply this choice the next time a document opens', readerNoContents: 'No chapter contents.', readerSettingsHint: 'These settings apply only to reading on this device.', readerTocHint: 'Choose a chapter to jump to it.',
  },
};
const t = (key) => DICT[state.language]?.[key] || DICT.zh[key] || key;
DICT.zh.readerHint = '支持 md、txt、pdf、epub；同步状态见下方';
DICT.en.readerHint = 'Read md, txt, pdf and epub; sync status below.';
DICT.zh.readerBackupTitle = 'iCloud Drive 书籍备份';
DICT.zh.readerBackupHint = '手动导出书籍原文件、阅读进度和笔记。iPhone 分享时选择“存储到文件 → iCloud Drive”，其他设备从 iCloud Drive 导入。';
DICT.zh.readerBackupExport = '导出备份';
DICT.zh.readerBackupImport = '导入备份';
DICT.zh.readerBackupBuilding = '正在整理书籍…';
DICT.zh.readerBackupReady = '备份文件已生成，请在分享菜单选择“存储到文件 → iCloud Drive”。';
DICT.zh.readerBackupExported = '备份文件已下载，可将它保存到 iCloud Drive。';
DICT.zh.readerBackupImported = '书籍、阅读进度和笔记已恢复';
DICT.zh.readerBackupEmpty = '书架为空，没有可导出的书籍。';
DICT.zh.readerBackupMissingSource = '有书籍原文件缺失，请先在仍保存原书的设备恢复文件，再创建完整备份。';
DICT.zh.readerBackupTooLarge = '备份超过 256 MB。请分批备份书籍后再导入。';
DICT.zh.readerBackupInvalid = '备份文件无效或已损坏，没有更改本机书架。';
DICT.zh.readerBackupLimit = '恢复后书籍数量会超过 80 本，请先整理当前书架。';
DICT.zh.readerBackupFailed = '备份处理失败，请检查设备可用空间后重试。';
DICT.en.readerBackupTitle = 'iCloud Drive book backup';
DICT.en.readerBackupHint = 'Export original books, reading progress and notes. On iPhone, choose “Save to Files → iCloud Drive” in the share sheet; import it on another device.';
DICT.en.readerBackupExport = 'Export backup';
DICT.en.readerBackupImport = 'Import backup';
DICT.en.readerBackupBuilding = 'Preparing books…';
DICT.en.readerBackupReady = 'Backup created. Choose “Save to Files → iCloud Drive” in the share sheet.';
DICT.en.readerBackupExported = 'Backup downloaded. You can save it to iCloud Drive.';
DICT.en.readerBackupImported = 'Books, progress and notes restored';
DICT.en.readerBackupEmpty = 'The shelf is empty; there are no books to export.';
DICT.en.readerBackupMissingSource = 'A book file is missing. Restore it on the device that still has the original, then create a complete backup.';
DICT.en.readerBackupTooLarge = 'The backup is larger than 256 MB. Back up smaller groups of books.';
DICT.en.readerBackupInvalid = 'The backup is invalid or damaged. The local shelf was not changed.';
DICT.en.readerBackupLimit = 'Restore would exceed the 80-book limit. Remove books from the current shelf first.';
DICT.en.readerBackupFailed = 'Backup processing failed. Check available device storage and try again.';
DICT.zh.accountLogin = '登录账号';
DICT.en.accountLogin = 'Sign in';
DICT.zh.accountEmail = '邮箱';
DICT.en.accountEmail = 'Email';
DICT.zh.accountVerificationCode = '验证码';
DICT.en.accountVerificationCode = 'Verification code';
DICT.zh.accountSendCode = '获取验证码';
DICT.en.accountSendCode = 'Send code';
DICT.zh.accountLoginAction = '登录';
DICT.en.accountLoginAction = 'Sign in';
DICT.zh.accountEmailRequired = '请填写有效的邮箱地址。';
DICT.en.accountEmailRequired = 'Enter a valid email address.';
DICT.zh.accountCodeRequired = '请填写验证码。';
DICT.en.accountCodeRequired = 'Enter the verification code.';
DICT.zh.accountEmailUnavailable = '邮箱验证码登录接口尚未接入，请先使用 GitHub 登录。';
DICT.en.accountEmailUnavailable = 'Email verification sign-in is not connected yet. Please use GitHub for now.';
DICT.zh.accountAgreementRequired = '请先阅读并同意用户协议后再登录。';
DICT.en.accountAgreementRequired = 'Please read and agree to the User Agreement before signing in.';
DICT.zh.oneboxAccountTitle = 'OneBox 账户';
DICT.en.oneboxAccountTitle = 'OneBox account';
DICT.zh.githubLoginTitle = '选择登录方式';
DICT.en.githubLoginTitle = 'Choose a sign-in method';
DICT.zh.githubProviderBackupHint = 'GitHub 秘密 Gist 备份';
DICT.en.githubProviderBackupHint = 'Private Gist backup';
DICT.zh.accountProviderComingSoon = '即将开放';
DICT.en.accountProviderComingSoon = 'Coming soon';
// Keep the cloud-sync summary short; the action labels explain upload versus restore.
const toolName = (id) => t(TOOL_DEFS[id]?.key || id);
const storedTheme = localStorage.getItem(STORAGE.theme);
const storedLanguage = localStorage.getItem(STORAGE.language) || 'system';
const storedColor = localStorage.getItem(STORAGE.color);
const storedColorExplicit = localStorage.getItem(STORAGE.colorExplicit) === 'true';
const resolveLanguageMode = (mode) => mode === 'en' || mode === 'zh' ? mode : ((navigator.language || '').toLowerCase().startsWith('en') ? 'en' : 'zh');
const storedCalculator = parseStored(STORAGE.calculator, { expr: '', history: [], historyOpen: false });
const storedDevTools = parseStored(STORAGE.devTools, {}) || {};
const storedTranslationHistoryOpen = parseStored(STORAGE.translationHistoryOpen, false) === true;
const storedLibrary = parseStored(STORAGE.library, []);
const storedReaderPreferences = parseStored(STORAGE.readerPreferences, {}) || {};
const storedReaderLayout = localStorage.getItem(STORAGE.readerLayout) || 'grid';
const storedHomeFeeds = parseStored(STORAGE.homeFeeds, {}) || {};
const storedHomeFeedRead = parseStored(STORAGE.homeFeedRead, {}) || {};
const storedHomeFeedActivity = parseStored(STORAGE.homeFeedActivity, {}) || {};
const HOME_FEED_CATEGORY_TAGS_VISIBLE_KEY = 'onebox.home-feed-category-tags-visible';
const storedHomeFeedCategoryTagsVisible = parseStored(HOME_FEED_CATEGORY_TAGS_VISIBLE_KEY, {}) || {};
const storedHomeFeedActivityFiltersVisible = localStorage.getItem('onebox.home-feed-activity-filters-visible') === 'true';
const storedHomeFeedOrder = parseStored(STORAGE.homeFeedOrder, DEFAULT_HOME_FEED_ORDER);
const storedHomeFeedVisibility = parseStored(STORAGE.homeFeedVisibility, null);
const storedHomeFeedActive = localStorage.getItem(STORAGE.homeFeedActive) || '';
const storedNavigation = parseStored(STORAGE.navigation, null);
const storedNavigationShowNames = localStorage.getItem('onebox.navigation.showNames') !== 'false';
const storedNavigationLocation = localStorage.getItem(STORAGE.navigationLocation) === 'tools' ? 'tools' : 'main';
const storedNotificationPreference = parseStored(STORAGE.notificationPreference, 'allow');
const storedFootprint = parseStored(STORAGE.footprint, true) !== false;
const storedOpenMode = readOpenModePreference();
const storedMascotVisible = localStorage.getItem(STORAGE.mascotVisible) !== 'false';
const storedMascotDisplayMode = localStorage.getItem(STORAGE.mascotDisplayMode) === 'full' ? 'full' : 'half';
const DEV_TOOL_IDS = ['json-format', 'json-compare', 'text-stats', 'timestamp', 'unit-convert'];
const DEV_TIMESTAMP_COUNTRIES = Object.freeze([
  { key: 'China', zh: '中国', en: 'China' },
  { key: 'United States', zh: '美国', en: 'United States' },
  { key: 'United Kingdom', zh: '英国', en: 'United Kingdom' },
  { key: 'Germany', zh: '德国', en: 'Germany' },
  { key: 'Canada', zh: '加拿大', en: 'Canada' },
  { key: 'Japan', zh: '日本', en: 'Japan' },
  { key: 'Vietnam', zh: '越南', en: 'Vietnam' },
]);
function validDeveloperTimeZone(value) {
  const timeZone = String(value || '').trim();
  if (!timeZone || timeZone.length > 100) return false;
  try { new Intl.DateTimeFormat('en-US', { timeZone }).format(new Date(0)); return true; } catch { return false; }
}
function normalizeDevTools(value) {
  const source = value && typeof value === 'object' ? value : {};
  const sourceRecords = source.records && typeof source.records === 'object' ? source.records : {};
  const records = Object.fromEntries(DEV_TOOL_IDS.filter((id) => id !== 'timestamp').map((id) => [id, Array.isArray(sourceRecords[id]) ? sourceRecords[id].filter((item) => item && item.id).slice(0, 24) : []]));
  const countryKeys = new Set(DEV_TIMESTAMP_COUNTRIES.map((item) => item.key));
  const timestampCustomCities = (Array.isArray(source.timestampCustomCities) ? source.timestampCustomCities : []).map((item) => ({ id: String(item?.id || '').trim().slice(0, 80), countryKey: String(item?.countryKey || ''), name: String(item?.name || '').trim().slice(0, 60), timeZone: String(item?.timeZone || '').trim().slice(0, 100) })).filter((item) => /^[a-zA-Z0-9_-]{1,80}$/.test(item.id) && countryKeys.has(item.countryKey) && item.name && validDeveloperTimeZone(item.timeZone)).slice(0, 100);
  const timestampCityOrder = Object.fromEntries(DEV_TIMESTAMP_COUNTRIES.map((country) => [country.key, Array.isArray(source.timestampCityOrder?.[country.key]) ? [...new Set(source.timestampCityOrder[country.key].map((key) => String(key).slice(0, 120)))].slice(0, 120) : []]));
  const timestampExpandedCountries = Array.isArray(source.timestampExpandedCountries) ? [...new Set(source.timestampExpandedCountries.map(String).filter((key) => countryKeys.has(key)))] : [];
  const timestampCollapsedCountries = Array.isArray(source.timestampCollapsedCountries) ? [...new Set(source.timestampCollapsedCountries.map(String).filter((key) => countryKeys.has(key)))] : [];
  const legacyTimestampCountryOrder = ['United States', 'Japan', 'United Kingdom', 'Germany', 'Canada', 'China', 'Vietnam'];
  const preferredTimestampCountryOrder = DEV_TIMESTAMP_COUNTRIES.map((country) => country.key);
  const storedTimestampCountryOrder = Array.isArray(source.timestampCountryOrder) ? [...new Set(source.timestampCountryOrder.map(String).filter((key) => countryKeys.has(key)))].slice(0, DEV_TIMESTAMP_COUNTRIES.length) : [];
  const isLegacyDefaultCountryOrder = storedTimestampCountryOrder.length === legacyTimestampCountryOrder.length && storedTimestampCountryOrder.every((key, index) => key === legacyTimestampCountryOrder[index]);
  const timestampCountryOrder = isLegacyDefaultCountryOrder ? preferredTimestampCountryOrder : storedTimestampCountryOrder;
  return {
    active: DEV_TOOL_IDS.includes(source.active) ? source.active : DEV_TOOL_IDS[0],
    fullscreen: source.fullscreen === true, formatInput: String(source.formatInput || ''), formatOutput: String(source.formatOutput || ''), formatStatus: String(source.formatStatus || ''), formatCompact: source.formatCompact === true, formatUnescape: source.formatUnescape !== false, formatCollapsed: Array.isArray(source.formatCollapsed) ? [...new Set(source.formatCollapsed.map((item) => String(item)))] : [],
    jsonInputFontSize: DeveloperJsonEditor.clampSetting(source.jsonInputFontSize, 10, 24, 13),
    jsonOutputFontSize: DeveloperJsonEditor.clampSetting(source.jsonOutputFontSize, 10, 24, 13),
    jsonCompareLeftFontSize: DeveloperJsonEditor.clampSetting(source.jsonCompareLeftFontSize, 10, 24, 13),
    jsonCompareRightFontSize: DeveloperJsonEditor.clampSetting(source.jsonCompareRightFontSize, 10, 24, 13),
    jsonInputHeight: DeveloperJsonEditor.clampSetting(source.jsonInputHeight, 240, 1200, 460),
    jsonOutputHeight: DeveloperJsonEditor.clampSetting(source.jsonOutputHeight, 240, 1200, 460),
    jsonFormatSplit: DeveloperJsonEditor.clampSetting(source.jsonFormatSplit, 25, 75, 50),
    jsonCompareSplit: DeveloperJsonEditor.clampSetting(source.jsonCompareSplit, 25, 75, 50),
    textStatsSplit: DeveloperJsonEditor.clampSetting(source.textStatsSplit, 25, 75, 50),
    timestampSplit: DeveloperJsonEditor.clampSetting(source.timestampSplit, 25, 75, 50),
    formatOutputFullscreen: false,
    compareFullscreen: false,
    // Keep dialog visibility transient so old sessions cannot reopen it on page entry.
    historyOpen: false,
    compareLeft: String(source.compareLeft || ''), compareRight: String(source.compareRight || ''), compareOutput: String(source.compareOutput || ''), compareStatus: String(source.compareStatus || ''),
    textInput: String(source.textInput || ''), textOutput: source.textOutput && typeof source.textOutput === 'object' ? source.textOutput : null,
    timestampMode: source.timestampMode === 'date' ? 'date' : 'timestamp', timestampUnit: source.timestampUnit === 'ms' ? 'ms' : 's', timestampValue: String(source.timestampValue || ''), timestampDate: String(source.timestampDate || ''), timestampOutput: String(source.timestampOutput || ''), timestampStatus: String(source.timestampStatus || ''), timestampLive: false, timestampCustomCities, timestampCityOrder, timestampExpandedCountries, timestampCollapsedCountries, timestampCountryOrder, timestampAddCityCountry: '',
    records,
  };
}
const initialDevTools = normalizeDevTools(storedDevTools);
const PET_LEVELS = [
  { level: 0, minPoints: 0 },
  { level: 1, minPoints: 1000 },
  { level: 2, minPoints: 2000 },
  { level: 3, minPoints: 3000 },
  { level: 4, minPoints: 4000 },
  { level: 5, minPoints: 5000 },
  { level: 6, minPoints: 6000 },
  { level: 7, minPoints: 7000 },
  { level: 8, minPoints: 8000 },
  { level: 9, minPoints: 9000 },
];
const PET_OUTFITS = [
  { id: 'original', glyph: '🧡', name: { zh: '暖橙围巾', en: 'Warm scarf' } },
  { id: 'blue', glyph: '💙', name: { zh: '晴空领结', en: 'Sky bow' } },
  { id: 'green', glyph: '🍃', name: { zh: '森野披肩', en: 'Forest cape' } },
  { id: 'purple', glyph: '✨', name: { zh: '星光披风', en: 'Starlight cape' } },
  { id: 'crown', glyph: '👑', name: { zh: '闪耀王冠', en: 'Shining crown' } },
];
const PET_INTERACTIONS = [
  { id: 'pat', name: { zh: '摸摸头', en: 'Pat me' } },
  { id: 'ball', name: { zh: '玩玩球', en: 'Play ball' } },
  { id: 'snack', name: { zh: '喂零食', en: 'Treat' } },
  { id: 'highfive', name: { zh: '击个掌', en: 'High five' } },
  { id: 'nap', name: { zh: '打个盹', en: 'Nap' } },
];
function petLevelForPoints(points = 0) {
  return [...PET_LEVELS].reverse().find((item) => Number(points) >= item.minPoints) || PET_LEVELS[0];
}
function normalizePetProfile(value) {
  const source = value && typeof value === 'object' ? value : {};
  const points = Math.max(0, Math.floor(Number(source.points) || 0));
  const awards = source.lastAwards && typeof source.lastAwards === 'object' ? source.lastAwards : {};
  const lastAwards = Object.fromEntries(Object.entries(awards).filter(([, at]) => Date.now() - Number(at) < 45 * 24 * 60 * 60 * 1000).slice(-120));
  const stats = source.stats && typeof source.stats === 'object' ? source.stats : {};
  const validOutfit = PET_OUTFITS.some((item) => item.id === source.activeOutfit) ? source.activeOutfit : 'original';
  return {
    points,
    activeOutfit: validOutfit,
    owner: String(source.owner || ''),
    lastAwards,
    stats: { articles: Math.max(0, Number(stats.articles) || 0), books: Math.max(0, Number(stats.books) || 0), tools: Math.max(0, Number(stats.tools) || 0), interactions: Math.max(0, Number(stats.interactions) || 0) },
  };
}
const storedPetProfile = normalizePetProfile(parseStored(STORAGE.petProfile, {}));
const storedToolActive = localStorage.getItem(STORAGE.toolActive) || '';
const rawWeatherCards = parseStored(STORAGE.weatherCards, []);
const legacyWeather = parseStored(STORAGE.legacyWeather, null);
const normalizeToolOrder = (value, includeNavigation = false, navigationFirst = false) => {
  const allowed = includeNavigation ? Object.keys(TOOL_DEFS).filter((id) => id !== 'track' && !HIDDEN_TOOL_TABS.has(id)) : DEFAULT_TOOL_ORDER;
  const order = Array.isArray(value) ? value.map((id) => id === 'convert' ? 'translate' : id).filter((id) => allowed.includes(id)) : [];
  const normalized = [...new Set(order.concat(allowed))];
  if (includeNavigation && navigationFirst) return ['navigation', ...normalized.filter((id) => id !== 'navigation')].slice(0, allowed.length);
  return (includeNavigation ? normalized : normalized.filter((id) => id !== 'navigation')).slice(0, allowed.length);
};
const LEGACY_DEFAULT_HOME_FEED_VISIBLE = ['ithome', 'huxiu', 'zhihu', 'v2ex', 'weibo', 'bilibili'];
const HOME_FEED_VISIBILITY_MIGRATION = 4;
const storedHomeFeedVisibilityMigration = Number(localStorage.getItem(STORAGE.homeFeedVisibilityMigration) || 0);
const normalizeHomeFeedOrder = (value) => {
  const order = Array.isArray(value) ? value.filter((id) => DEFAULT_HOME_FEED_ORDER.includes(id)) : [];
  return [...new Set(order.concat(DEFAULT_HOME_FEED_ORDER))].slice(0, DEFAULT_HOME_FEED_ORDER.length);
};
const normalizeHomeFeedVisibility = (value) => {
  const visible = Array.isArray(value) ? value : DEFAULT_HOME_FEED_VISIBLE;
  const normalized = [...new Set(visible.filter((id) => DEFAULT_HOME_FEED_ORDER.includes(id)))];
  const isLegacyDefault = normalized.length === LEGACY_DEFAULT_HOME_FEED_VISIBLE.length && LEGACY_DEFAULT_HOME_FEED_VISIBLE.every((id) => normalized.includes(id));
  if (isLegacyDefault) return [...DEFAULT_HOME_FEED_VISIBLE];
  if (Array.isArray(value) && storedHomeFeedVisibilityMigration < 1 && !normalized.includes('xiaohongshu')) normalized.push('xiaohongshu');
  if (Array.isArray(value) && storedHomeFeedVisibilityMigration < 2 && !normalized.includes('douyin')) normalized.push('douyin');
  if (Array.isArray(value) && storedHomeFeedVisibilityMigration < 3 && !normalized.includes('thepaper')) normalized.push('thepaper');
  if (Array.isArray(value) && storedHomeFeedVisibilityMigration < 4 && !normalized.includes('jiemian')) normalized.push('jiemian');
  return normalized;
};
const initialToolOrder = normalizeToolOrder(parseStored(STORAGE.toolOrder, DEFAULT_TOOL_ORDER), storedNavigationLocation === 'tools', storedNavigationLocation === 'tools');
const initialHomeFeedOrder = normalizeHomeFeedOrder(storedHomeFeedOrder);
const initialHomeFeedVisible = normalizeHomeFeedVisibility(storedHomeFeedVisibility);
const initialHomeFeedIds = [...(storedFootprint ? ['footprint'] : []), ...initialHomeFeedOrder.filter((id) => initialHomeFeedVisible.includes(id))];
const initialHomeFeedDefaultSource = initialHomeFeedOrder.find((id) => initialHomeFeedVisible.includes(id)) || DEFAULT_HOME_FEED_ORDER[0];
const initialHomeFeedActive = initialHomeFeedIds.includes(storedHomeFeedActive) ? storedHomeFeedActive : initialHomeFeedDefaultSource;
function navigationSafeUrl(value) {
  try {
    const url = new URL(String(value || '').trim());
    return ['http:', 'https:'].includes(url.protocol) ? url.href : '';
  } catch { return ''; }
}
function navigationNameFromUrl(value) {
  try { return new URL(value).hostname.replace(/^www\./i, ''); } catch { return ''; }
}
function navigationUsesDesktopBrandIcon(value) {
  try { return /(^|\.)bilibili\.com$/i.test(new URL(value).hostname); } catch { return false; }
}
function navigationUsesQQMailBrandIcon(value) {
  try { return /^(?:mail\.qq\.com|qqmail\.com)$/i.test(new URL(value).hostname); } catch { return false; }
}
// Use the bundled mark so Spotify's icon stays consistent across mobile and desktop favicon services.
function navigationUsesSpotifyBrandIcon(value) {
  try { return /(^|\.)(?:spotify\.com|spotify\.link|spoti\.fi)$/i.test(new URL(value).hostname); } catch { return false; }
}
function navigationUsesOneBoxBrandIcon(value) {
  try {
    const url = new URL(value);
    return /(^|\.)(?:awmix|oneboxy)\.github\.io$/i.test(url.hostname) && /^\/onebox(?:\/|$)/i.test(url.pathname);
  } catch { return false; }
}
function navigationAppAssetUrl(path) {
  try { return new URL(path, document.baseURI).href; } catch { return path; }
}
function navigationAssetBases(value) {
  try {
    const parsed = new URL(value);
    const pathname = parsed.pathname || '/';
    const directory = pathname.endsWith('/') ? pathname : pathname.slice(0, pathname.lastIndexOf('/') + 1) || '/';
    return [...new Set([new URL(directory, parsed.origin).href, new URL('/', parsed.origin).href])];
  } catch { return []; }
}
const NAVIGATION_ICON_CACHE_KEY = 'onebox.navigation-icon-cache';
const NAVIGATION_ICON_CACHE_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const NAVIGATION_ICON_CACHE_LIMIT = 160;
function navigationIconCacheKey(value) {
  try { return new URL(value).origin; } catch { return ''; }
}
function readNavigationIconCache() {
  try {
    const cache = JSON.parse(localStorage.getItem(NAVIGATION_ICON_CACHE_KEY) || '{}');
    return cache && typeof cache === 'object' ? cache : {};
  } catch { return {}; }
}
function navigationCachedIcon(value) {
  const key = navigationIconCacheKey(value);
  if (!key) return '';
  const record = readNavigationIconCache()[key];
  if (!record || typeof record.icon !== 'string' || !record.savedAt || Date.now() - record.savedAt > NAVIGATION_ICON_CACHE_TTL_MS) return '';
  const icon = navigationSafeUrl(record.icon);
  try {
    const parsed = new URL(icon);
    if (parsed.hostname === 'icon.horse' && parsed.searchParams.get('trim') === '1' && parsed.searchParams.get('weight') === '1') return '';
  } catch { return ''; }
  return icon;
}
function navigationRememberCachedIcon(siteUrl, icon) {
  const key = navigationIconCacheKey(siteUrl);
  const source = navigationSafeUrl(icon);
  if (!key || !source) return;
  const cache = readNavigationIconCache();
  cache[key] = { icon: source, savedAt: Date.now() };
  const compact = Object.fromEntries(Object.entries(cache).sort(([, a], [, b]) => Number(a?.savedAt || 0) - Number(b?.savedAt || 0)).slice(-NAVIGATION_ICON_CACHE_LIMIT));
  try { localStorage.setItem(NAVIGATION_ICON_CACHE_KEY, JSON.stringify(compact)); } catch {}
}
function navigationIconMatchesSite(icon, siteUrl) {
  const source = navigationSafeUrl(icon);
  const target = navigationSafeUrl(siteUrl);
  if (!source || !target) return false;
  try {
    const iconUrl = new URL(source);
    const targetUrl = new URL(target);
    if (iconUrl.hostname === 'www.google.com' && iconUrl.pathname === '/s2/favicons') {
      const domainUrl = iconUrl.searchParams.get('domain_url');
      if (domainUrl) return new URL(domainUrl).hostname === targetUrl.hostname;
      return iconUrl.searchParams.get('domain') === targetUrl.hostname;
    }
    if (iconUrl.hostname === 'icons.duckduckgo.com' && iconUrl.pathname.startsWith('/ip3/')) return iconUrl.pathname.slice(4).replace(/\.ico$/i, '') === targetUrl.hostname;
    if (iconUrl.hostname === 'icon.horse' && iconUrl.pathname.startsWith('/icon/')) return iconUrl.pathname.slice(6).split('/')[0] === targetUrl.hostname;
  } catch { return false; }
  return true;
}
function navigationIconForSite(icon, siteUrl) {
  return navigationIconMatchesSite(icon, siteUrl) ? navigationSafeUrl(icon) : '';
}
function navigationAutoFillIconUrl(value) {
  const url = navigationSafeUrl(value);
  if (!url) return '';
  try {
    const hostname = new URL(url).hostname;
    return 'https://icon.horse/icon/' + encodeURIComponent(hostname) + '/256?trim=1&pad=0&fallback=404';
  } catch { return ''; }
}
function navigationIsAutoFillIcon(icon, siteUrl) {
  const source = navigationSafeUrl(icon);
  const target = navigationSafeUrl(siteUrl);
  if (!source || !target) return false;
  try {
    const iconUrl = new URL(source);
    const targetUrl = new URL(target);
    return iconUrl.hostname === 'icon.horse' && iconUrl.pathname.startsWith('/icon/') &&
      iconUrl.pathname.slice(6).split('/')[0] === targetUrl.hostname &&
      iconUrl.searchParams.get('trim') === '1' && iconUrl.searchParams.get('pad') === '0' &&
      !iconUrl.searchParams.has('weight');
  } catch { return false; }
}
function navigationIconSources(value) {
  const url = navigationSafeUrl(value);
  if (!url) return [];
  try {
    const parsed = new URL(url);
    const hostname = parsed.hostname;
    if (navigationUsesQQMailBrandIcon(url)) return [navigationAppAssetUrl('icons/qq-mail.svg?v=' + APP_VERSION)];
    if (navigationUsesSpotifyBrandIcon(url)) return [navigationAppAssetUrl('icons/spotify.svg?v=' + APP_VERSION)];
    if (navigationUsesDesktopBrandIcon(url)) return [navigationAppAssetUrl('icons/bilibili.svg'), 'https://static.hdslb.com/images/favicon.ico', 'https://www.bilibili.com/favicon.ico'];
    if (navigationUsesOneBoxBrandIcon(url)) return [navigationAppAssetUrl('icons/onebox-brand-v317-192.png?v=2.18.334'), navigationAppAssetUrl('icons/onebox-brand-v317-512.png?v=2.18.334')];
    const direct = navigationAssetBases(url).flatMap((base) => [
      new URL('apple-touch-icon.png', base).href,
      new URL('apple-touch-icon-dark.png', base).href,
      new URL('apple-touch-icon-precomposed.png', base).href,
      new URL('icons/icon-512.png', base).href,
      new URL('icons/icon-192.png', base).href,
      new URL('favicon-192x192.png', base).href,
      new URL('favicon-192.png', base).href,
      new URL('favicon-180x180.png', base).href,
      new URL('favicon-96x96.png', base).href,
      new URL('icons/favicon-light-64.png', base).href,
      new URL('icons/favicon-dark-64.png', base).href,
      new URL('favicon.png', base).href,
      new URL('favicon.ico', base).href,
      new URL('icons/icon.svg', base).href,
    ]);
    return [...new Set([
      navigationAutoFillIconUrl(url),
      navigationCachedIcon(url),
      ...direct,
      'https://www.google.com/s2/favicons?domain_url=' + encodeURIComponent(parsed.origin) + '&sz=256',
      'https://icons.duckduckgo.com/ip3/' + hostname + '.ico',
      'https://icon.horse/icon/' + hostname
    ].filter(Boolean))];
  } catch { return []; }
}
function navigationIconUrl(value) { return navigationIconSources(value)[0] || ''; }
function isNavigationIconServiceUrl(value) {
  try {
    const url = new URL(String(value || ''));
    return (url.hostname === 'www.google.com' && url.pathname === '/s2/favicons') || (url.hostname === 'icons.duckduckgo.com' && url.pathname.startsWith('/ip3/')) || (url.hostname === 'icon.horse' && url.pathname.startsWith('/icon/'));
  } catch { return false; }
}
function normalizeNavigation(value) {
  const rawItems = Array.isArray(value?.items) ? value.items : Array.isArray(value) ? value : [];
  const usedIds = new Set();
  const uniqueId = (candidate, prefix) => {
    let id = String(candidate || '').trim() || prefix + '-' + uid();
    while (usedIds.has(id)) id = prefix + '-' + uid();
    usedIds.add(id); return id;
  };
  const normalizeSite = (item) => {
    const url = navigationSafeUrl(item?.url);
    if (!url) return null;
    // Keep the last known-good icon across reloads. Replacing it with the
    // first probe URL here made every refresh start over at a commonly
    // missing apple-touch-icon path, even after a fallback had succeeded.
    const icon = navigationIconForSite(item?.icon, url) || navigationIconUrl(url);
    return { id: uniqueId(item?.id, 'site'), type: 'site', name: String(item?.name || navigationNameFromUrl(url)).trim() || navigationNameFromUrl(url), url, icon, createdAt: Number(item?.createdAt) || Date.now() };
  };
  const items = rawItems.map((item) => {
    if (item?.type === 'folder') {
      const children = (Array.isArray(item.children) ? item.children : []).map(normalizeSite).filter(Boolean);
      return { id: uniqueId(item.id, 'folder'), type: 'folder', name: String(item.name || t?.('navigationFolder') || '文件夹').trim() || '文件夹', children, createdAt: Number(item.createdAt) || Date.now() };
    }
    return normalizeSite(item);
  }).filter(Boolean);
  return { version: 1, items };
}
const TICKET_TYPES = Object.freeze({
  train: { label: '火车票', labelEn: 'Train', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3.5" width="14" height="17" rx="3"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h8M8 20l-2 2M16 20l2 2"/></svg>' },
  flight: { label: '飞机票', labelEn: 'Flight', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 13.2 10.5 11l2.8-6.8 1.8.5-.4 6.8 6.3 1.4v1.6l-6.4-.2-.6 5-1.7.5-1.8-5.3L3 14.9Z"/></svg>' },
  car: { label: '汽车票', labelEn: 'Car ticket', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 14 1.5-5a2 2 0 0 1 1.9-1.5h9.2A2 2 0 0 1 18.5 9l1.5 5v4h-2v-2H6v2H4Z"/><path d="M5 13.5h14M7 16h.01M17 16h.01"/></svg>' },
  ferry: { icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 16h14l-2-7H7l-2 7Z"/><path d="M9 9V5h6v4M3 18c1.5 1.5 3 1.5 4.5 0s3-1.5 4.5 0 3 1.5 4.5 0 3-1.5 4.5 0"/></svg>' },
  movie: { icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16v12H4zM4 10h16"/><path d="m7 7 2-3 2 3 2-3 2 3 2-3 1 3"/><path d="M8 14h8"/></svg>' },
  admission: { label: '门票', labelEn: 'Admission ticket', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7.5h16v2a2.5 2.5 0 0 0 0 5v2H4v-2a2.5 2.5 0 0 0 0-5v-2Z"/><path d="M12 8.75v1M12 12v2.5M12 16.25v.01"/></svg>' },
  dining: { icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3v8M4 3v5a2 2 0 0 0 4 0V3M6 11v10M15 3v18M15 3c3 2 4 5 0 7"/></svg>' },
  other: { icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14v16H5z"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>' },
});
const TICKET_TYPE_LABELS = Object.freeze({ train: ['火车票', 'Train ticket'], flight: ['飞机票', 'Flight ticket'], car: ['汽车票', 'Car ticket'], ferry: ['船票', 'Ferry ticket'], movie: ['电影票', 'Movie ticket'], admission: ['门票', 'Admission ticket'], dining: ['餐饮', 'Dining'], other: ['其他', 'Other'] });
const TICKET_WALLET_DINING_KINDS = Object.freeze({
  drink: { label: ['饮品', 'Drinks'], icon: '☕', item: ['饮品名称', 'Drink'], note: ['饮品手帐', 'Drink journal'] },
  specialty: { label: ['特色菜', 'Specialty dish'], icon: '🍽️', item: ['菜品名称', 'Dish'], note: ['特色菜手帐', 'Dish journal'] },
  snack: { label: ['小吃', 'Snack'], icon: '🥐', item: ['小吃名称', 'Snack'], note: ['小吃手帐', 'Snack journal'] },
  other: { label: ['其他', 'Other'], icon: '✦', item: ['餐饮名称', 'Item'], note: ['餐饮手帐', 'Dining journal'] },
});
const LUCKIN_DRINK_CATEGORIES = Object.freeze(['拿铁类', '美式类', '冷萃类', '冰茶冰奶类', '轻乳茶类', '果蔬茶类', '特调类', '其他非咖啡类']);
const LUCKIN_DRINK_ATTRIBUTES = Object.freeze({
  drinkTemperature: ['冰', '热'],
  drinkSize: ['大杯', '超大杯'],
  drinkSweetness: ['标准甜', '少少甜', '微甜', '不另外加糖'],
});
// Coffee brands own their sticker layout and option sets. Add future providers
// here without changing dining records or the wallet's add flow.
const TICKET_WALLET_CAFE_PROVIDERS = Object.freeze({
  luckin: { id: 'luckin', template: 'luckin-cup-label-v1', label: ['瑞幸咖啡', 'Luckin Coffee'], logo: 'icons/cafe-brand-luckin.png', categories: LUCKIN_DRINK_CATEGORIES, attributes: LUCKIN_DRINK_ATTRIBUTES },
  starbucks: { id: 'starbucks', template: 'starbucks-cup-label-v1', label: ['星巴克', 'Starbucks'], logo: 'icons/cafe-brand-starbucks.png', categories: ['浓缩咖啡', '拿铁类', '美式类', '星冰乐', '茶饮', '其他'], attributes: LUCKIN_DRINK_ATTRIBUTES },
  cotti: { id: 'cotti', template: 'cotti-cup-label-v1', label: ['库迪咖啡', 'Cotti Coffee'], logo: 'icons/cafe-brand-cotti.png', categories: ['生椰系列', '拿铁类', '美式类', '小蓝杯系列', '特调类', '其他'], attributes: LUCKIN_DRINK_ATTRIBUTES },
  mixue: { id: 'mixue', template: 'mixue-cup-label-v1', label: ['蜜雪冰城', 'Mixue'], logo: 'icons/cafe-brand-mixue.png', categories: ['冰淇淋', '果茶', '奶茶', '咖啡', '柠檬水', '其他'], attributes: LUCKIN_DRINK_ATTRIBUTES },
});
function ticketWalletCafeProvider(record = {}) {
  return TICKET_WALLET_CAFE_PROVIDERS[String(record.cafeBrand || '').trim()] || TICKET_WALLET_CAFE_PROVIDERS.luckin;
}
const TICKET_TYPE_ALIASES = Object.freeze({ coach: 'car', transit: 'car', concert: 'admission' });
const TICKET_WALLET_TYPE_CATEGORIES = Object.freeze({ train: 'travel', flight: 'travel', car: 'travel', ferry: 'travel', movie: 'entertainment', admission: 'entertainment', dining: 'dining', other: 'other' });
const TICKET_WALLET_TRAVEL_TYPES = Object.freeze(['train', 'flight', 'car', 'ferry']);
const TICKET_WALLET_FLIGHT_TEMPLATES = Object.freeze({
  'standard-v1': { id: 'standard-v1', title: '通用机票', note: '简洁蓝白', carrier: '', shortBrand: '' },
  'air-china-v1': { id: 'air-china-v1', title: '中国国航', note: '国航 · 红白配色', carrier: '中国国际航空', shortBrand: '国航' },
  'china-eastern-v1': { id: 'china-eastern-v1', title: '东方航空', note: '东航 · 靛蓝红线', carrier: '中国东方航空', shortBrand: '东航' },
  'china-southern-v1': { id: 'china-southern-v1', title: '南方航空', note: '南航 · 天空蓝', carrier: '中国南方航空', shortBrand: '南航' },
  'hainan-airlines-v1': { id: 'hainan-airlines-v1', title: '海南航空', note: '海航 · 绛红金调', carrier: '海南航空', shortBrand: '海航' },
  'xiamen-airlines-v1': { id: 'xiamen-airlines-v1', title: '厦门航空', note: '厦航 · 海蓝青色', carrier: '厦门航空', shortBrand: '厦航' },
  'shenzhen-airlines-v1': { id: 'shenzhen-airlines-v1', title: '深圳航空', note: '深航 · 蓝红配色', carrier: '深圳航空', shortBrand: '深航' },
});
const TICKET_WALLET_CATEGORIES = Object.freeze({
  all: { label: ['全部', 'All'], icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5h9A2.5 2.5 0 0 1 19.5 8v10A2.5 2.5 0 0 1 17 20.5H7A2.5 2.5 0 0 1 4.5 18V8A2.5 2.5 0 0 1 7 5.5h1"/><path d="M8 3.5h9A2.5 2.5 0 0 1 19.5 6M8 10h8M8 13.5h8M8 17h5"/></svg>' },
  travel: { label: ['出行', 'Travel'], icon: TICKET_TYPES.train.icon },
  entertainment: { label: ['娱乐', 'Entertainment'], icon: TICKET_TYPES.movie.icon },
  dining: { label: ['餐饮', 'Dining'], icon: TICKET_TYPES.dining.icon },
  other: { label: ['其他', 'Other'], icon: TICKET_TYPES.other.icon },
});
function normalizeTicketType(value, fallback = 'other') {
  const legacyType = String(value || '');
  const type = TICKET_TYPE_ALIASES[legacyType] || legacyType;
  return Object.prototype.hasOwnProperty.call(TICKET_TYPES, type) ? type : fallback;
}
function ticketWalletCategoryForType(type) { return TICKET_WALLET_TYPE_CATEGORIES[normalizeTicketType(type)] || 'other'; }
function normalizeTicketWalletDiningKind(value, fallback = 'other') { return Object.prototype.hasOwnProperty.call(TICKET_WALLET_DINING_KINDS, value) ? value : fallback; }
function normalizeTicketWalletFilter(value) {
  const filter = String(value || '').trim();
  if (Object.prototype.hasOwnProperty.call(TICKET_WALLET_CATEGORIES, filter)) return filter;
  if (!filter) return 'all';
  const legacyType = TICKET_TYPE_ALIASES[filter] || filter;
  return TICKET_WALLET_TYPE_CATEGORIES[legacyType] || 'all';
}
function ticketWalletDefaultTypeForFilter(value) {
  return ({ all: 'train', travel: 'train', entertainment: 'movie', dining: 'dining', other: 'other' })[normalizeTicketWalletFilter(value)] || 'train';
}
function ticketWalletFlightTemplateForCarrier(value) {
  const carrier = String(value || '').trim().toLowerCase().replace(/[\s·•_-]+/g, '');
  const matches = [
    [/中国国际航空|中国国航|国航|airchina|^ca(?:\d{1,4})?$/i, 'air-china-v1'],
    [/中国东方航空|东方航空|东航|chinaeastern|^mu(?:\d{1,4})?$/i, 'china-eastern-v1'],
    [/中国南方航空|南方航空|南航|chinasouthern|^cz(?:\d{1,4})?$/i, 'china-southern-v1'],
    [/海南航空|海航|hainanairlines|^hu(?:\d{1,4})?$/i, 'hainan-airlines-v1'],
    [/厦门航空|厦航|xiamenairlines|^mf(?:\d{1,4})?$/i, 'xiamen-airlines-v1'],
    [/深圳航空|深航|shenzhenairlines|^zh(?:\d{1,4})?$/i, 'shenzhen-airlines-v1'],
  ];
  return matches.find(([pattern]) => pattern.test(carrier))?.[1] || '';
}
function ticketWalletNormalizeTemplate(type, value) {
  if (type === 'train') return value === 'crh-blue-v1' ? 'crh-blue-v1' : 'pink-physical-v1';
  if (type === 'flight' && Object.prototype.hasOwnProperty.call(TICKET_WALLET_FLIGHT_TEMPLATES, value)) return value;
  return 'standard-v1';
}
function ticketWalletPassengerParts(value = '', explicitName = '', explicitId = '') {
  const legacy = String(value || '').trim();
  const idMatch = legacy.match(/(?:\d\s*){17}[\dXx]|\d{3,4}\s*\*{4,}\s*\d{3,4}[Xx]?/);
  const passengerId = String(explicitId || idMatch?.[0] || '').replace(/\s+/g, '').trim();
  const remaining = passengerId ? legacy.replace(idMatch?.[0] || passengerId, ' ') : legacy;
  const nameCandidate = String(explicitName || remaining.match(/[\u4e00-\u9fa5]{2,4}/)?.[0] || '').trim();
  const passengerName = /^(?:旅客|乘客|证件|待识别|中国铁路)$/.test(nameCandidate) ? '' : nameCandidate;
  return { passengerId, passengerName };
}
function ticketWalletMaskedPassengerId(value) {
  const id = String(value || '').replace(/\s+/g, '').trim();
  if (!id) return '';
  if (/\*/.test(id)) return id;
  if (/^\d{17}[\dXx]$/.test(id)) return id.slice(0, 4) + '************' + id.slice(-3);
  if (id.length > 7) return id.slice(0, 4) + '************' + id.slice(-3);
  return id;
}
function normalizeTicketRecord(value) {
  const source = value && typeof value === 'object' ? value : {};
  const type = normalizeTicketType(source.type);
  const now = Date.now();
  const rawTicketNo = String(source.ticketNo || '').trim();
  const rawTicketSerial = String(source.ticketSerial || '').trim();
  const rawPrice = String(source.price || '').trim();
  const rawPassenger = String(source.passenger || '').trim();
  const passengerParts = ticketWalletPassengerParts(rawPassenger, source.passengerName, source.passengerId);
  const rawDepartAt = String(source.departAt || '');
  const createdAt = Number(source.createdAt) || now;
  const missingRecognitionCount = [
    !rawTicketNo || /^(?:G0000|车次待补充)$/i.test(rawTicketNo),
    !rawTicketSerial || /^(?:A000000|票号待补充)$/i.test(rawTicketSerial),
    !rawPrice || /^(?:￥?\s*--(?:\.-?)?\s*元?|￥?待补充)$/i.test(rawPrice),
    !rawPassenger || /^(?:证件号待识别\s*旅客|乘客信息待补充)$/i.test(rawPassenger),
  ].filter(Boolean).length;
  const legacyAutoDate = type === 'train' && Boolean(source.sourceImageId) && missingRecognitionCount >= 3;
  return {
    id: String(source.id || 'ticket-' + uid()), type,
    title: String(source.title || '').trim(), carrier: String(source.carrier || '').trim(),
    from: String(source.from || '').trim(), to: String(source.to || '').trim(),
    fromLatin: String(source.fromLatin || '').trim(), toLatin: String(source.toLatin || '').trim(),
    departAt: legacyAutoDate ? '' : rawDepartAt, arriveAt: String(source.arriveAt || ''),
    ticketNo: /^(?:G0000|车次待补充)$/i.test(rawTicketNo) ? '' : rawTicketNo,
    ticketSerial: /^(?:A000000|票号待补充)$/i.test(rawTicketSerial) ? '' : rawTicketSerial,
    ticketCode: String(source.ticketCode || '').trim(), price: /^(?:￥?\s*--(?:\.-?)?\s*元?|￥?待补充)$/i.test(rawPrice) ? '' : rawPrice,
    seat: String(source.seat || '').trim(), seatClass: String(source.seatClass || '').trim(),
    passenger: /^(?:证件号待识别\s*旅客|乘客信息待补充)$/i.test(rawPassenger) ? '' : rawPassenger,
    passengerName: passengerParts.passengerName, passengerId: passengerParts.passengerId,
    journey: String(source.journey || '').trim(),
    diningKind: normalizeTicketWalletDiningKind(source.diningKind, type === 'dining' ? 'drink' : 'other'),
    cafeBrand: type === 'dining' && normalizeTicketWalletDiningKind(source.diningKind, 'drink') === 'drink' ? (TICKET_WALLET_CAFE_PROVIDERS[String(source.cafeBrand || '').trim()] ? String(source.cafeBrand).trim() : 'luckin') : '',
    diningItem: String(source.cafeDrink || source.diningItem || '').trim(),
    drinkCategory: String(source.drinkCategory || '').trim(),
    drinkTemperature: String(source.drinkTemperature || '').trim(),
    drinkSize: String(source.drinkSize || '').trim(),
    drinkSweetness: String(source.drinkSweetness || '').trim(),
    drinkExtras: String(source.drinkExtras || '').trim(),
    drinkServiceMode: String(source.drinkServiceMode || '').trim(),
    calendarEventId: String(source.calendarEventId || '').trim(),
    calendarEventSourceDate: String(source.calendarEventSourceDate || '').trim(),
    calendarEventDisabled: source.calendarEventDisabled === true,
    cafeDrink: String(source.cafeDrink || source.diningItem || '').trim(),
    cafeLocation: String(source.cafeLocation || '').trim(),
    cafeGreeting: String(source.cafeGreeting || '').trim(),
    cafeCupSequence: String(source.cafeCupSequence || '').trim(),
    cafeProductInfo: String(source.cafeProductInfo || '').trim(),
    cafeAllergenInfo: String(source.cafeAllergenInfo || '').trim(),
    cafeIngredientInfo: String(source.cafeIngredientInfo || '').trim(),
    cafeMood: String(source.cafeMood || '').trim(),
    cafeRating: Number.isFinite(Number(source.cafeRating)) ? Math.min(5, Math.max(0, Math.round(Number(source.cafeRating)))) : 0,
    notes: String(source.notes || '').trim(), sourceImageId: String(source.sourceImageId || ''),
    sourceImageName: String(source.sourceImageName || '').trim(), sourceMime: String(source.sourceMime || '').trim(),
    template: type === 'flight'
      ? ticketWalletFlightTemplateForCarrier(source.carrier) || ticketWalletNormalizeTemplate(type, source.template)
      : ticketWalletNormalizeTemplate(type, source.template),
    createdAt, updatedAt: Number(source.updatedAt) || now,
  };
}
function normalizeTicketWallet(value) {
  const records = Array.isArray(value) ? value : Array.isArray(value?.tickets) ? value.tickets : [];
  return records.map(normalizeTicketRecord).filter((item, index, all) => item.id && all.findIndex((candidate) => candidate.id === item.id) === index).slice(-200);
}
function normalizeTicketMemories(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  return Object.fromEntries(Object.entries(value).map(([key, item]) => [String(key), {
    key: String(item?.key || key), title: String(item?.title || '').trim(), description: String(item?.description || '').trim(),
    imageId: String(item?.imageId || ''), imageName: String(item?.imageName || '').trim(), updatedAt: Number(item?.updatedAt) || Date.now(),
  }]));
}
const storedTicketWallet = normalizeTicketWallet(parseStored(STORAGE.ticketWallet, []));
const storedTicketWalletDisplayOrder = parseStored(STORAGE.ticketWalletDisplayOrder, []);
const storedTicketWalletCardLayout = TicketWalletLayout.normalize(localStorage.getItem(STORAGE.ticketWalletCardLayout));
const storedTicketWalletTypeFilter = localStorage.getItem(STORAGE.ticketWalletTypeFilter);
const storedTicketMemories = normalizeTicketMemories(parseStored(STORAGE.ticketWalletMemories, {}));
function ticketTypeLabel(type) {
  const labels = TICKET_TYPE_LABELS[type] || TICKET_TYPE_LABELS.other;
  return state?.language === 'en' ? labels[1] : labels[0];
}
function ticketWalletDateLabel(value, withTime = true) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  try { return new Intl.DateTimeFormat(state?.language === 'en' ? 'en-US' : 'zh-CN', withTime ? { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' } : { year: 'numeric', month: 'short', day: 'numeric' }).format(date); } catch { return String(value); }
}
function ticketWalletDateInputValue(value) {
  if (!value) return '';
  const date = new Date(value); if (Number.isNaN(date.getTime())) return String(value).slice(0, 16);
  return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate()) + 'T' + pad(date.getHours()) + ':' + pad(date.getMinutes());
}
function ticketWalletDateFromText(dateText, timeText = '') {
  const normalizedDate = String(dateText || '').replace(/[Oo]/g, '0').replace(/[Il]/g, '1');
  const normalizedTime = String(timeText || '').replace(/[Oo]/g, '0').replace(/[Il]/g, '1');
  const dateMatch = normalizedDate.match(/(20\d{2})\s*[年\/.-]\s*(\d{1,2})\s*[月\/.-]\s*(\d{1,2})/) || normalizedDate.match(/\b(20\d{2})(\d{2})(\d{2})\b/);
  if (!dateMatch) return '';
  const timeMatch = normalizedTime.match(/(\d{1,2})\s*[:：]\s*(\d{2})/) || normalizedTime.match(/\b([01]?\d|2[0-3])([0-5]\d)\b/);
  return dateMatch[1] + '-' + pad(Number(dateMatch[2])) + '-' + pad(Number(dateMatch[3])) + 'T' + pad(Number(timeMatch?.[1] || 0)) + ':' + pad(Number(timeMatch?.[2] || 0));
}
function ticketWalletRecognitionFromText(text, fileName = '') {
  const raw = String(text || '').replace(/[|丨]/g, '1').replace(/[“”]/g, '"');
  const rawLines = raw.split(/[\r\n]+/).map((line) => line.trim()).filter(Boolean);
  const compact = raw.replace(/[\r\n]+/g, ' ').replace(/\s+/g, ' ');
  const fileStem = String(fileName || '').replace(/\.[^.]+$/, '').replace(/[（）()【】\[\]]/g, ' ');
  const source = compact + ' ' + fileStem;
  const normalizeOcrDigits = (value) => String(value || '').replace(/[Oo]/g, '0').replace(/[Il]/g, '1').replace(/\s+/g, '');
  const normalizedLine = (line) => String(line || '').replace(/\s+/g, ' ').trim();
  const tokenFromLines = (pattern, transform = (value) => value) => {
    for (const line of [...rawLines, compact, fileStem]) {
      const match = normalizedLine(line).match(pattern);
      if (match?.[1]) return transform(match[1]);
    }
    return '';
  };
  const type = /12306|中国铁路|铁路|车次|检票口|G\s*[0-9O]{1,5}|D\s*[0-9O]{1,5}|C\s*[0-9O]{1,5}/i.test(source) ? 'train' : /登机牌|航班|机场|flight|boarding|[A-Z]{2}\s*\d{2,4}/i.test(source) ? 'flight' : /汽车票|客运|大巴|长途汽车|汽车站|客车票/i.test(source) ? 'car' : /船票|渡轮|码头|ferry/i.test(source) ? 'ferry' : /电影票|影院|放映厅|电影场次/i.test(source) ? 'movie' : /门票|入园|入场券|景区|演唱会|演出门票|博物馆/i.test(source) ? 'admission' : /餐饮|外卖|堂食|餐厅|饭店|美团|饿了么/i.test(source) ? 'dining' : 'other';
  const trainNo = tokenFromLines(/(?:^|[^A-Z0-9])([GDCZTKYS]\s*[0-9O]{1,5})(?=$|[^A-Z0-9])/i, (value) => normalizeOcrDigits(value).toUpperCase());
  const flightNo = tokenFromLines(/\b([A-Z]{2}\s*\d{2,4})\b/i, (value) => value.replace(/\s+/g, '').toUpperCase());
  const ticketNo = type === 'train' ? trainNo : type === 'flight' ? flightNo : '';
  const ticketSerial = tokenFromLines(/(?:^|[^A-Z0-9])([A-Z]\s*(?:[0-9O]\s*){6})(?=$|[^A-Z0-9])/i, (value) => normalizeOcrDigits(value).toUpperCase());
  const codeCandidates = rawLines.map((line) => line.replace(/[^A-Z0-9]/gi, '').replace(/^CRG7/i, 'CRGT').toUpperCase()).concat(compact.replace(/[^A-Z0-9]/gi, '').replace(/^CRG7/i, 'CRGT').toUpperCase());
  const ticketCode = codeCandidates.map((line) => line.match(/CRGT[A-Z0-9]{12,40}/i)?.[0] || '').find(Boolean) || '';
  const priceCandidates = [...rawLines, compact].flatMap((line) => {
    const labeled = line.match(/(?:￥|¥|RMB|票价|金额|[Yy])\s*[:：]?\s*([0-9OoIl]{1,4}(?:[.,][0-9OoIl]{1,2})?)/i)?.[1];
    const bare = line.match(/\b([0-9OoIl]{1,4}[.,][0-9OoIl]{1,2})\s*元/i)?.[1];
    return [labeled, bare].filter(Boolean);
  });
  const priceCandidate = priceCandidates.find((value) => Number(normalizeOcrDigits(value).replace(',', '.')) > 0) || priceCandidates[0] || '';
  const priceAmount = normalizeOcrDigits(priceCandidate).replace(',', '.');
  const price = priceAmount && (type !== 'train' || Number(priceAmount) > 0) ? '￥' + priceAmount + '元' : '';
  const seat = source.match(/(\d{1,3})\s*车\s*(\d{1,3}\s*[A-Z])\s*(?:号)?/i)?.[0]?.replace(/\s+/g, '') || source.match(/\b\d{1,3}\s*[A-Z]\d?\s*(?:号|座)?\b/i)?.[0]?.replace(/\s+/g, '') || '';
  const seatClassRaw = source.match(/商务座|特等座|一等座|二等座|软卧|硬卧|软座|硬座|无座|一等|二等/)?.[0] || '';
  const seatClass = seatClassRaw === '一等' ? '一等座' : seatClassRaw === '二等' ? '二等座' : seatClassRaw;
  const passengerLine = rawLines.find((line) => /(?:\d\s*){17}[\dXx]|\d{3,4}\s*\*{4,}\s*\d{3,4}[Xx]?/.test(line.replace(/\s+/g, ''))) || source;
  const passengerSearchLine = passengerLine.replace(/\s+/g, '');
  const passengerIdMatch = passengerSearchLine.match(/(?:\d\s*){17}[\dXx]|\d{3,4}\s*\*{4,}\s*\d{3,4}[Xx]?/);
  const passengerId = passengerIdMatch?.[0]?.replace(/\s+/g, '') || '';
  const passengerTail = passengerIdMatch ? passengerSearchLine.slice(Number(passengerIdMatch.index || 0) + passengerIdMatch[0].length, Number(passengerIdMatch.index || 0) + passengerIdMatch[0].length + 16) : '';
  const passengerNameCandidate = passengerTail.match(/[\u4e00-\u9fa5]{2,4}/)?.[0] || '';
  const passengerName = /买票|中国|铁路|旅客|检票|发货/.test(passengerNameCandidate) ? '' : passengerNameCandidate;
  const passenger = passengerId ? passengerId + (passengerName ? ' ' + passengerName : '') : passengerName;
  const dateMatch = source.match(/20\d{2}\s*[年\/.-]\s*\d{1,2}\s*[月\/.-]\s*\d{1,2}\s*(?:日)?/) || source.match(/\b20\d{6}\b/);
  const dateText = dateMatch?.[0] || '';
  const dateTail = dateMatch ? source.slice(Number(dateMatch.index || 0), Number(dateMatch.index || 0) + 80) : source;
  const timeText = dateTail.match(/\d{1,2}\s*[:：]\s*\d{2}/)?.[0] || source.match(/\d{1,2}\s*[:：]\s*\d{2}/)?.[0] || dateTail.match(/\b(?:[01]?\d|2[0-3])\s*[：:]?\s*[0-5]\d\b/)?.[0] || '';
  const stationNames = [];
  for (const line of rawLines) {
    const matches = [...line.matchAll(/([\u4e00-\u9fa5A-Za-z]{2,24})\s*(?:车站|站|机场|码头)/g)].map((match) => match[1].trim()).filter((name) => !/^(?:中国铁路|铁路|发货|检票|票据|车次)$/.test(name));
    stationNames.push(...matches);
    if (stationNames.length >= 2) break;
  }
  const routeCandidate = source.match(/([\u4e00-\u9fa5A-Za-z]{2,12}(?:站|机场|码头)?)\s*(?:到|至|→|->|—|-)\s*([\u4e00-\u9fa5A-Za-z]{2,12}(?:站|机场|码头)?)/);
  const route = routeCandidate && !/codex|clipboard/i.test(routeCandidate[0]) ? routeCandidate : null;
  const fileRoute = !route && !/codex|clipboard/i.test(fileStem) && fileStem.match(/([\u4e00-\u9fa5A-Za-z]{2,12})\s*(?:到|至|→|->|-)\s*([\u4e00-\u9fa5A-Za-z]{2,12})/);
  const latinSource = source.replace(/\s+/g, '').toLowerCase();
  const stationAliases = [['shanghaihongqiao', '上海虹桥'], ['hangzhoudong', '杭州东'], ['nanjingnan', '南京南'], ['beijingnan', '北京南'], ['guangzhounan', '广州南'], ['shenzhenbei', '深圳北'], ['suzhou', '苏州'], ['shanghai', '上海'], ['hangzhou', '杭州'], ['nanjing', '南京'], ['beijing', '北京'], ['guangzhou', '广州'], ['shenzhen', '深圳'], ['xian', '西安'], ['chengdu', '成都'], ['wuhan', '武汉'], ['qingdao', '青岛'], ['xiamen', '厦门']];
  const latinStations = [];
  for (const [token, label] of stationAliases) if (latinSource.includes(token) && !latinStations.some((item) => item.token.includes(token))) latinStations.push({ token, label, index: latinSource.indexOf(token) });
  latinStations.sort((first, second) => first.index - second.index);
  const normalizeStationName = (value) => {
    const compactName = String(value || '').replace(/\s+/g, '').toLowerCase();
    return stationAliases.find(([token]) => token === compactName)?.[1] || value;
  };
  const recognizedStationNames = stationNames.map(normalizeStationName);
  const useLatinRoute = recognizedStationNames.length < 2 && latinStations.length >= 2;
  const from = useLatinRoute ? latinStations[0].label : recognizedStationNames[0] || (route || fileRoute)?.[1]?.trim() || '';
  const to = useLatinRoute ? latinStations[1].label : recognizedStationNames[1] || (route || fileRoute)?.[2]?.trim() || '';
  const journey = from && to ? from + '至' + to : '';
  const title = journey || (ticketNo ? ticketNo : '');
  return { type, title, carrier: type === 'train' ? '中国铁路' : '', from, to, departAt: ticketWalletDateFromText(dateText, timeText), ticketNo, ticketSerial, ticketCode, price, seat, seatClass, passenger, passengerName, passengerId, journey };
}
let ticketWalletPaddleOcrPromise = null;
let ticketWalletOcrPromise = null;
function loadTicketWalletPaddleOcr() {
  if (window.__oneboxPaddleOcr) return Promise.resolve(window.__oneboxPaddleOcr);
  if (ticketWalletPaddleOcrPromise) return ticketWalletPaddleOcrPromise;
    ticketWalletPaddleOcrPromise = import('https://cdn.jsdelivr.net/npm/@paddleocr/paddleocr-js@0.4.2/+esm').then(async (module) => {
    if (!module?.PaddleOCR) throw new Error('PaddleOCR unavailable');
    const ocr = await module.PaddleOCR.create({
      lang: 'ch',
      ocrVersion: 'PP-OCRv5',
      // The static PWA is served from GitHub Pages. PaddleOCR's worker entry is
      // a separate CDN script and Safari/Chromium reject that cross-origin
      // Worker constructor, so keep inference on the main thread here. The
      // recognition flow already has its local Tesseract fallback.
    worker: false,
      ortOptions: {
        backend: 'wasm',
        wasmPaths: 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.22.0/dist/',
        numThreads: 2,
        simd: true,
      },
    });
    window.__oneboxPaddleOcr = ocr;
    return ocr;
  }).catch((error) => {
    ticketWalletPaddleOcrPromise = null;
    throw error;
  });
  return ticketWalletPaddleOcrPromise;
}
function loadTicketWalletOcr() {
  if (window.Tesseract) return Promise.resolve(window.Tesseract);
  if (ticketWalletOcrPromise) return ticketWalletOcrPromise;
  ticketWalletOcrPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
    script.onload = () => window.Tesseract ? resolve(window.Tesseract) : reject(new Error('OCR unavailable'));
    script.onerror = () => reject(new Error('OCR script unavailable'));
    document.head.appendChild(script);
  });
  return ticketWalletOcrPromise;
}
async function ticketWalletPreparedOcrImages(file) {
  if (!file || typeof createImageBitmap !== 'function') return [file];
  try {
    const bitmap = await createImageBitmap(file);
    const longest = Math.max(bitmap.width, bitmap.height);
    const scale = Math.min(2.8, Math.max(1.2, 2600 / Math.max(1, longest)));
    const width = Math.round(bitmap.width * scale); const height = Math.round(bitmap.height * scale);
    const makeCanvas = () => {
      const canvas = document.createElement('canvas'); canvas.width = width; canvas.height = height;
      const context = canvas.getContext('2d', { willReadFrequently: true });
      context.imageSmoothingEnabled = true; context.imageSmoothingQuality = 'high'; context.drawImage(bitmap, 0, 0, width, height);
      return { canvas, context };
    };
    const color = makeCanvas();
    const colorBlob = await new Promise((resolve) => color.canvas.toBlob((blob) => resolve(blob || file), 'image/png'));
    const mono = makeCanvas();
    const pixels = mono.context.getImageData(0, 0, width, height);
    for (let index = 0; index < pixels.data.length; index += 4) {
      const gray = pixels.data[index] * .299 + pixels.data[index + 1] * .587 + pixels.data[index + 2] * .114;
      const ink = gray < 182 ? Math.max(0, Math.round(gray * .42)) : gray > 232 ? 255 : Math.min(255, Math.round(185 + (gray - 182) * 2.3));
      pixels.data[index] = ink; pixels.data[index + 1] = ink; pixels.data[index + 2] = ink; pixels.data[index + 3] = 255;
    }
    mono.context.putImageData(pixels, 0, 0);
    const monoBlob = await new Promise((resolve) => mono.canvas.toBlob((blob) => resolve(blob || file), 'image/png'));
    const makeFocusBlob = (left, top, cropWidth, cropHeight) => {
      const focusScale = 1.6;
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(cropWidth * focusScale)); canvas.height = Math.max(1, Math.round(cropHeight * focusScale));
      const context = canvas.getContext('2d', { willReadFrequently: true });
      context.fillStyle = '#fff'; context.fillRect(0, 0, canvas.width, canvas.height);
      context.imageSmoothingEnabled = true; context.imageSmoothingQuality = 'high';
      context.drawImage(color.canvas, left, top, cropWidth, cropHeight, 0, 0, canvas.width, canvas.height);
      return new Promise((resolve) => canvas.toBlob((blob) => resolve(blob || file), 'image/png'));
    };
    const routeFocus = await makeFocusBlob(width * .04, height * .07, width * .92, height * .32);
    const detailFocus = await makeFocusBlob(width * .03, height * .28, width * .70, height * .60);
    const passengerFocus = await makeFocusBlob(width * .03, height * .56, width * .60, height * .22);
    const rightFocus = await makeFocusBlob(width * .62, height * .28, width * .35, height * .24);
    bitmap.close?.();
    return [colorBlob, monoBlob, routeFocus, detailFocus, passengerFocus, rightFocus];
  } catch { return [file]; }
}
async function recognizeTicketWalletImage(file) {
  const quick = ticketWalletRecognitionFromText('', file?.name || '');
  if (!file || !/^image\//i.test(file.type || '')) return quick;
  try {
    const paddle = await loadTicketWalletPaddleOcr();
    const [result] = await paddle.predict(file, { textDetLimitSideLen: 960, textDetLimitType: 'max' });
    const items = Array.isArray(result?.items) ? result.items : [];
    const ordered = [...items].sort((first, second) => {
      const firstY = Math.min(...(first.poly || []).map((point) => Number(point?.[1] ?? point?.y ?? 0)));
      const secondY = Math.min(...(second.poly || []).map((point) => Number(point?.[1] ?? point?.y ?? 0)));
      if (Math.abs(firstY - secondY) > 14) return firstY - secondY;
      const firstX = Math.min(...(first.poly || []).map((point) => Number(point?.[0] ?? point?.x ?? 0)));
      const secondX = Math.min(...(second.poly || []).map((point) => Number(point?.[0] ?? point?.x ?? 0)));
      return firstX - secondX;
    });
    const text = ordered.map((item) => String(item.text || '').trim()).filter(Boolean).join('\n');
    const recognized = ticketWalletRecognitionFromText(text, file.name || '');
    if (text) return { ...quick, ...recognized };
  } catch {
    // The static PWA can still work when the PaddleOCR model CDN is blocked;
    // fall through to the existing local Tesseract path below.
  }
  try {
    const Tesseract = await loadTicketWalletOcr();
    const language = state.language === 'en' ? 'eng' : 'chi_sim+eng';
    const preparedImages = await ticketWalletPreparedOcrImages(file);
    const passes = preparedImages.slice(0, 6);
    const texts = [];
    for (let passIndex = 0; passIndex < passes.length; passIndex += 1) {
      const result = await Tesseract.recognize(passes[passIndex], language, { tessedit_pageseg_mode: passIndex === 0 ? '6' : passIndex >= 4 ? '7' : '11', logger: (message) => {
        if (!state.ticketWalletEditorOpen || message.status !== 'recognizing text') return;
        const progress = ((passIndex + Number(message.progress || 0)) / Math.max(1, passes.length)) * 100;
        state.ticketWalletRecognition = { status: 'running', progress: Math.round(progress), message: state.language === 'en' ? 'Recognizing ticket…' : '正在识别票据…' };
        render();
      } });
      texts.push(result?.data?.text || '');
    }
    const orderedTexts = texts.length > 2 ? texts.slice(2).concat(texts.slice(0, 2)) : texts;
    return { ...quick, ...ticketWalletRecognitionFromText(orderedTexts.join('\n'), file.name || '') };
  } catch {
    return quick;
  }
}
function ticketWalletJourneyKey(record) {
  if (record.journey) return record.journey;
  return [String(record.departAt || record.createdAt || '').slice(0, 10), record.from, record.to].join('|');
}
function ticketWalletDepartureTimestamp(record) {
  const value = String(record?.departAt || '').trim();
  if (!value) return Number.NEGATIVE_INFINITY;
  const timestamp = new Date(value).getTime();
  return Number.isFinite(timestamp) ? timestamp : Number.NEGATIVE_INFINITY;
}
function ticketWalletDepartureAsc(first, second) {
  const firstTime = ticketWalletDepartureTimestamp(first); const secondTime = ticketWalletDepartureTimestamp(second);
  if (firstTime === Number.NEGATIVE_INFINITY) return secondTime === Number.NEGATIVE_INFINITY ? Number(first?.createdAt || 0) - Number(second?.createdAt || 0) : 1;
  if (secondTime === Number.NEGATIVE_INFINITY) return -1;
  const now = Date.now();
  const firstPast = firstTime < now; const secondPast = secondTime < now;
  if (firstPast !== secondPast) return firstPast ? 1 : -1;
  const timeOrder = firstPast ? secondTime - firstTime : firstTime - secondTime;
  return timeOrder || Number(first?.createdAt || 0) - Number(second?.createdAt || 0);
}
function ticketWalletJourneys(records = state.ticketWallet) {
  const groups = new Map();
  [...records].sort(ticketWalletDepartureAsc).forEach((record) => {
    const key = ticketWalletJourneyKey(record);
    if (!groups.has(key)) groups.set(key, { key, records: [], from: record.from, to: record.to, start: record.departAt || record.createdAt, end: record.arriveAt || record.departAt || record.updatedAt });
    const group = groups.get(key); group.records.push(record); group.from ||= record.from; group.to ||= record.to;
    if (new Date(record.departAt || record.createdAt) < new Date(group.start)) group.start = record.departAt || record.createdAt;
    if (new Date(record.arriveAt || record.departAt || record.updatedAt) > new Date(group.end)) group.end = record.arriveAt || record.departAt || record.updatedAt;
  });
  return [...groups.values()].map((group) => ({ ...group, memory: state.ticketWalletMemories[group.key] || null })).sort((a, b) => ticketWalletDepartureAsc({ departAt: a.start }, { departAt: b.start }));
}
function saveTicketWallet() {
  syncTicketWalletCalendarEvents(false);
  saveStored(STORAGE.ticketWallet, state.ticketWallet);
}
function saveTicketWalletDisplayOrder() { saveStored(STORAGE.ticketWalletDisplayOrder, state.ticketWalletDisplayOrder); }
function saveTicketWalletTypeFilter() { localStorage.setItem(STORAGE.ticketWalletTypeFilter, state.ticketWalletTypeFilter); }
function saveTicketWalletMemories() { saveStored(STORAGE.ticketWalletMemories, state.ticketWalletMemories); }
function ticketWalletCalendarSchedule(record) {
  const raw = String(record?.departAt || record?.arriveAt || '').trim();
  if (!raw) return null;
  const localMatch = !/(?:Z|[+-]\d{2}:?\d{2})$/i.test(raw)
    ? raw.match(/^(?:(\d{4})[-/](\d{1,2})[-/](\d{1,2})|(?:(\d{4})\s*年\s*(\d{1,2})\s*月\s*(\d{1,2})\s*日?))(?:[T\s]+(\d{1,2}):([0-5]\d))?/)
    : null;
  if (localMatch) {
    const year = Number(localMatch[1] || localMatch[4]);
    const month = Number(localMatch[2] || localMatch[5]);
    const day = Number(localMatch[3] || localMatch[6]);
    const date = new Date(year, month - 1, day);
    if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null;
    const hour = Number(localMatch[7] || 0);
    const minute = Number(localMatch[8] || 0);
    if (hour > 23) return null;
    const hasTime = Boolean(localMatch[7]);
    const time = hasTime ? pad(hour) + ':' + pad(minute) : '';
    const key = dateKey(date);
    return { key, time, sourceDate: key + (time ? 'T' + time : '') };
  }
  const numeric = /^\d{10,13}$/.test(raw) ? Number(raw) * (raw.length === 10 ? 1000 : 1) : NaN;
  const date = new Date(Number.isFinite(numeric) ? numeric : raw);
  if (Number.isNaN(date.getTime())) return null;
  const key = dateKey(date);
  const time = /[T\s]\d{1,2}:[0-5]\d/.test(raw) ? pad(date.getHours()) + ':' + pad(date.getMinutes()) : '';
  return { key, time, sourceDate: key + (time ? 'T' + time : '') };
}
function ticketWalletCalendarEventTitle(record) {
  const typeLabel = ticketTypeLabel(record.type);
  if (record.type === 'dining') {
    const kind = TICKET_WALLET_DINING_KINDS[normalizeTicketWalletDiningKind(record.diningKind, 'drink')];
    const details = [record.carrier, record.cafeDrink || record.diningItem].filter(Boolean).join(' · ');
    return [kind.label[state.language === 'en' ? 1 : 0], details].filter(Boolean).join(' · ');
  }
  const route = [record.from, record.to].filter(Boolean).join(' → ');
  const details = TICKET_WALLET_TRAVEL_TYPES.includes(record.type)
    ? route || record.title
    : record.title && record.title !== typeLabel ? record.title : [record.from, record.to].filter(Boolean).join(' · ');
  return [typeLabel, details].filter(Boolean).join(' · ') || typeLabel;
}
function ticketWalletCalendarRemoveLinkedEvents(record) {
  let changed = false;
  Object.keys(state.events || {}).forEach((day) => {
    const before = Array.isArray(state.events[day]) ? state.events[day] : [];
    const after = before.filter((event) => event.sourceTicketId !== record.id && (!record.calendarEventId || event.id !== record.calendarEventId));
    if (after.length !== before.length) changed = true;
    if (after.length) state.events[day] = after; else delete state.events[day];
  });
  return changed;
}
function deleteTicketWalletCalendarEvents(record) {
  if (!record || !ticketWalletCalendarRemoveLinkedEvents(record)) return;
  saveEvents(); syncAgendaReminders(); scheduleNotificationCheck();
}
function syncTicketWalletCalendarEvents(persistWallet = true) {
  let eventsChanged = false;
  let ticketsChanged = false;
  (state.ticketWallet || []).forEach((record) => {
    const schedule = ticketWalletCalendarSchedule(record);
    const linked = [];
    calendarEventEntries().forEach(({ day, event }) => {
      if (event.sourceTicketId === record.id || record.calendarEventId && event.id === record.calendarEventId) linked.push({ day, event });
    });
    if (!schedule) {
      if (ticketWalletCalendarRemoveLinkedEvents(record)) eventsChanged = true;
      if (record.calendarEventId || record.calendarEventSourceDate || record.calendarEventDisabled) {
        record.calendarEventId = ''; record.calendarEventSourceDate = ''; record.calendarEventDisabled = false; ticketsChanged = true;
      }
      return;
    }
    if (record.calendarEventDisabled && record.calendarEventSourceDate === schedule.sourceDate) {
      if (ticketWalletCalendarRemoveLinkedEvents(record)) eventsChanged = true;
      if (record.calendarEventId) { record.calendarEventId = ''; ticketsChanged = true; }
      return;
    }
    if (record.calendarEventDisabled) { record.calendarEventDisabled = false; ticketsChanged = true; }
    const eventId = record.calendarEventId || linked[0]?.event.id || 'ticket-calendar-' + record.id;
    const nextEvent = { id: eventId, title: ticketWalletCalendarEventTitle(record), time: schedule.time, repeat: 'once', weekdays: [], createdAt: Number(linked[0]?.event.createdAt) || Number(record.createdAt) || Date.now(), source: 'ticket-wallet', sourceTicketId: record.id };
    const isCurrent = linked.length === 1 && linked[0].day === schedule.key && linked[0].event.id === eventId && linked[0].event.title === nextEvent.title && String(linked[0].event.time || '') === schedule.time && (linked[0].event.repeat || 'once') === 'once' && linked[0].event.source === 'ticket-wallet' && linked[0].event.sourceTicketId === record.id;
    if (!isCurrent) {
      if (ticketWalletCalendarRemoveLinkedEvents(record)) eventsChanged = true;
      if (!Array.isArray(state.events[schedule.key])) state.events[schedule.key] = [];
      state.events[schedule.key].push(nextEvent);
      eventsChanged = true;
    }
    if (record.calendarEventId !== eventId || record.calendarEventSourceDate !== schedule.sourceDate || record.calendarEventDisabled) {
      record.calendarEventId = eventId; record.calendarEventSourceDate = schedule.sourceDate; record.calendarEventDisabled = false; ticketsChanged = true;
    }
  });
  if (eventsChanged) { saveEvents(); syncAgendaReminders(); scheduleNotificationCheck(); }
  if (ticketsChanged && persistWallet) saveStored(STORAGE.ticketWallet, state.ticketWallet);
}
async function hydrateTicketWalletImages() {
  const ids = [...state.ticketWallet.map((item) => item.sourceImageId), ...Object.values(state.ticketWalletMemories).map((item) => item.imageId)].filter(Boolean);
  const uniqueIds = [...new Set(ids)];
  const missingIds = uniqueIds.filter((id) => !ticketWalletImageCache.has(id));
  if (!missingIds.length) return;
  await Promise.all(missingIds.map((id) => ticketWalletImageGet(id)));
  if (!state.ticketWalletOpen || state.ticketWalletView !== 'tickets') return;
  const panel = workspace.querySelector('[data-ticket-wallet-swipe-panel]');
  if (panel) panel.innerHTML = ticketWalletPageBodyMarkup();
  else render();
}
function homeTabIsVisible(id) {
  return id === 'footprint' ? state?.footprint === true : state?.homeFeed?.visible?.includes(id) === true;
}
function homeTabEntries() {
  const sources = state?.homeFeed?.order?.map((id) => RSS_SOURCES.find((source) => source.id === id)).filter(Boolean) || RSS_SOURCES;
  return [{ id: 'footprint', name: homeFeedFootprintName(), badge: '足', className: 'footprint', local: true }, ...sources];
}
function homeFeedFootprintName() { return state.language === 'en' ? 'Memories' : '一合'; }
function homeTabMarkMarkup(entry, extraClass = '') {
  if (entry.id === 'footprint') return '<span class="feed-source-mark footprint' + (extraClass ? ' ' + extraClass : '') + '"><img src="icons/onebox-brand-v317-64.png?v=' + APP_VERSION + '" alt="" aria-hidden="true"></span>';
  return homeFeedSourceMarkMarkup(entry, extraClass);
}
function homeTabIds() {
  return [...(state.footprint ? ['footprint'] : []), ...homeFeedSources().map((source) => source.id)];
}
function homeFeedSourceMarkMarkup(source, extraClass = '') {
  return '<span class="feed-source-mark ' + escapeHtml(source.className) + (extraClass ? ' ' + extraClass : '') + '"><img src="' + escapeHtml(source.icon) + '" alt="" loading="eager" onerror="this.hidden=true;this.nextElementSibling.style.display=\'inline\'"><span class="feed-source-fallback">' + escapeHtml(source.badge) + '</span></span>';
}
const initialWeatherCards = (Array.isArray(rawWeatherCards) && rawWeatherCards.length ? rawWeatherCards : legacyWeather ? [legacyWeather] : []).map((item) => ({
  ...item,
  // Loading is a transient request state and must never survive a page
  // reload. Keep the place visible as a retryable failed card instead of
  // leaving it permanently stuck on the hourglass.
  loading: false,
  loadError: item.loadError || (item.loading && !item.current ? 'weather-load-failed' : ''),
  isCurrentLocation: Boolean(item.isCurrentLocation || item.name === '当前位置' || item.name === 'Current location'),
})).filter((item, index, cards) => !item.isCurrentLocation || cards.findIndex((candidate) => candidate.isCurrentLocation) === index);
const initialHash = location.hash.slice(1);
const initialTicketWalletOpen = initialHash === 'ticket-wallet' || initialHash === 'journey';
const initialToolHash = initialHash === 'navigation' && storedNavigationLocation === 'tools' ? 'navigation' : initialHash === 'convert' ? 'translate' : initialHash;
const initialTool = Object.keys(TOOL_DEFS).includes(initialToolHash) ? initialToolHash : initialToolOrder.includes(storedToolActive) ? storedToolActive : initialToolOrder[0] || 'calculator';
const initialSection = initialTicketWalletOpen ? 'mine' : initialHash === 'navigation' && storedNavigationLocation === 'tools' ? 'tools' : ['home', 'navigation', 'messages', 'mine'].includes(initialHash) ? initialHash : Object.keys(TOOL_DEFS).includes(initialToolHash) ? 'tools' : 'home';
const normalizeReaderLibrary = (value) => {
  const books = Array.isArray(value) ? value.filter((book) => book && book.id && book.name) : [];
  const ordered = [...books].sort((a, b) => {
    const aOrder = Number(a.order); const bOrder = Number(b.order);
    if (Number.isFinite(aOrder) && Number.isFinite(bOrder) && aOrder !== bOrder) return bOrder - aOrder;
    if (Number.isFinite(aOrder) !== Number.isFinite(bOrder)) return Number.isFinite(aOrder) ? -1 : 1;
    return Number(b.lastOpenedAt || b.createdAt || 0) - Number(a.lastOpenedAt || a.createdAt || 0);
  });
  let nextOrder = ordered.reduce((max, book) => Math.max(max, Number(book.order) || 0), 0);
  const checkpoints = parseStored(STORAGE.readerProgress, {}) || {};
  return ordered.map((book, index) => ({ ...book, ...(Number(checkpoints[book.id]?.savedAt) > Number(book.progressUpdatedAt || 0) ? { progress: checkpoints[book.id].progress, progressUpdatedAt: checkpoints[book.id].savedAt } : {}), order: Number.isFinite(Number(book.order)) ? Number(book.order) : nextOrder + (ordered.length - index) }));
};
const state = {
  tool: initialTool,
  section: initialSection,
  theme: storedTheme === 'dark-gray' ? 'dark' : ['light', 'dark', 'system'].includes(storedTheme) ? storedTheme : 'system',
  color: ['mono', 'purple', 'blue', 'green', 'yellow'].includes(storedColor) && (storedColor !== 'mono' || storedColorExplicit) ? storedColor : 'purple',
  languageMode: ['zh', 'en', 'system'].includes(storedLanguage) ? storedLanguage : 'system',
  language: resolveLanguageMode(storedLanguage),
  toolOrder: initialToolOrder,
  calcExpr: storedCalculator.expr || '', calcHistory: Array.isArray(storedCalculator.history) ? storedCalculator.history : [],
  calcJustEvaluated: false, calcInverse: false, calcHistoryOpen: storedCalculator.historyOpen === true, calcAngle: 'deg', devTools: initialDevTools,
  month: new Date(today.getFullYear(), today.getMonth(), 1), selectedDate: dateKey(today), calendarAgendaCollapsed: false,
  events: parseStored(STORAGE.events, {}) || {},
  weatherCards: initialWeatherCards.map((item) => ({ ...item, id: item.id || uid() })),
  activeWeatherId: initialWeatherCards[0]?.id || null, weatherLoading: false, weatherError: '', weatherRequest: 0,
  weatherViewTab: 'today', weatherLocationDialogOpen: false,
  weatherSearchQuery: '', weatherSearchTerm: '', weatherSearchLoading: false, weatherSearchError: '', weatherSearchRequest: 0, weatherSearchResults: [],
  translation: { source: 'auto', target: 'zh', input: '', result: '', loading: false, error: '' },
  translationHistory: parseStored(STORAGE.translationHistory, []),
  translationHistoryOpen: storedTranslationHistoryOpen,
  library: normalizeReaderLibrary(storedLibrary),
  readerBookId: null, readerUrl: '', readerAssetUrls: [], readerContent: '', readerHint: '', readerToc: [], readerDialog: '', readerChromeHidden: false, readerImmersive: false, readerMode: 'library', readerReadingMode: 'scroll', readerPage: 0, readerSelectedText: '', readerSelection: null, readerAnnotationDraft: null, readerSelectionInput: 'mouse', readerLayout: storedReaderLayout === 'list' ? 'list' : 'grid', annotationBookId: null,
  readerPreferences: { theme: ['paper', 'sepia', 'green', 'dark'].includes(storedReaderPreferences.theme) ? storedReaderPreferences.theme : 'paper', fontSize: Number.isFinite(Number(storedReaderPreferences.fontSize)) ? Math.min(26, Math.max(15, Number(storedReaderPreferences.fontSize))) : 18, fontFamily: ['system', 'serif', 'mono'].includes(storedReaderPreferences.fontFamily) ? storedReaderPreferences.fontFamily : 'system', lineHeight: Number.isFinite(Number(storedReaderPreferences.lineHeight)) ? Math.min(2.2, Math.max(1.35, Number(storedReaderPreferences.lineHeight))) : 1.8, paragraphSpacing: Number.isFinite(Number(storedReaderPreferences.paragraphSpacing)) ? Math.min(28, Math.max(6, Number(storedReaderPreferences.paragraphSpacing))) : 14, letterSpacing: Number.isFinite(Number(storedReaderPreferences.letterSpacing)) ? Math.min(2, Math.max(0, Number(storedReaderPreferences.letterSpacing))) : 0, pageAnimation: ['slide', 'none'].includes(storedReaderPreferences.pageAnimation) ? storedReaderPreferences.pageAnimation : 'slide', readingMode: storedReaderPreferences.readingMode === 'pages' ? 'pages' : 'scroll', fullscreenOnOpen: storedReaderPreferences.fullscreenOnOpen === true },
  homeFeed: { active: initialHomeFeedActive, order: initialHomeFeedOrder, visible: initialHomeFeedVisible, activityFilter: 'read', activityFiltersVisible: storedHomeFeedActivityFiltersVisible, categoryTagsVisible: storedHomeFeedCategoryTagsVisible && typeof storedHomeFeedCategoryTagsVisible === 'object' && !Array.isArray(storedHomeFeedCategoryTagsVisible) ? storedHomeFeedCategoryTagsVisible : {}, categoryFilters: {}, hasNew: false, loading: false, errors: {}, stale: {}, slow: {}, updatedAt: Number(storedHomeFeeds.updatedAt || 0), cacheVersion: storedHomeFeeds.cacheVersion || '', newItems: boundedHomeFeedIdMap(storedHomeFeeds.newItems, RSS_MAX_ITEMS_PER_SOURCE), newItemsPending: boundedHomeFeedIdMap(storedHomeFeeds.newItemsPending && typeof storedHomeFeeds.newItemsPending === 'object' ? storedHomeFeeds.newItemsPending : storedHomeFeeds.newItems), sources: storedHomeFeeds.sources && typeof storedHomeFeeds.sources === 'object' ? storedHomeFeeds.sources : {} },
  navigation: normalizeNavigation(storedNavigation), navigationLocation: storedNavigationLocation, navigationShowNames: storedNavigationShowNames, navigationDialog: null, navigationFolderDraft: null,
  ticketWalletOpen: initialTicketWalletOpen, ticketWalletView: 'tickets', ticketWalletCardLayout: storedTicketWalletCardLayout, ticketWalletTypeFilter: normalizeTicketWalletFilter(storedTicketWalletTypeFilter), ticketWalletSelectedId: '', ticketWalletDisplayOrder: Array.isArray(storedTicketWalletDisplayOrder) ? storedTicketWalletDisplayOrder.filter((id) => typeof id === 'string') : [], ticketWalletEditorOpen: false, ticketWalletEditorStage: 'choose', ticketWalletEditingId: '', ticketWalletDraft: null, ticketWalletMemoryDraft: null, ticketWalletRecognition: { status: 'idle', progress: 0, message: '' },
  ticketWallet: storedTicketWallet, ticketWalletMemories: storedTicketMemories,
  homeFeedRead: storedHomeFeedRead && typeof storedHomeFeedRead === 'object' ? storedHomeFeedRead : {},
  homeFeedActivity: storedHomeFeedActivity && typeof storedHomeFeedActivity === 'object' ? storedHomeFeedActivity : {},
  notifications: parseStored(STORAGE.notifications, []), messageView: 'main', dismissedMessages: new Set(parseStored(STORAGE.dismissedMessages, []).filter((id) => typeof id === 'string')), notificationOpen: false, settingsOpen: false, settingsPageOpen: false, minePage: initialTicketWalletOpen ? 'journey' : '', minePageReturn: '', githubDialogOpen: false, recentReadingOpen: false, accountLoginMode: 'email', accountEmail: '', accountVerificationCode: '',
  notificationPreference: storedNotificationPreference === 'deny' ? 'deny' : 'allow',
  footprint: storedFootprint,
  homeSourceDialogOpen: false,
  openMode: storedOpenMode,
  mascotVisible: storedMascotVisible,
  mascotDisplayMode: storedMascotDisplayMode,
  petProfile: storedPetProfile,
  petDialogOpen: false,
  swRegistration: null, updateAvailable: false, updateChecking: false, updateApplying: false, updateReloading: false, updateError: false,
  githubAgreementAccepted: localStorage.getItem(STORAGE.githubAgreement) === 'true',
  githubSyncSelection: readGithubSyncSelection(),
  github: (() => { const value = parseStored(STORAGE.github, {}) || {}; return { clientId: GITHUB_CLIENT_ID, token: value.token || '', refreshToken: value.refreshToken || '', tokenExpiresAt: Number(value.tokenExpiresAt) || 0, refreshTokenExpiresAt: Number(value.refreshTokenExpiresAt) || 0, user: value.user || null, gistId: value.gistId || '', deviceCode: '', userCode: '', verificationUri: '', verificationUriComplete: '', expiresAt: 0, interval: 5, manualTokenOpen: false }; })(),
  githubSync: { active: false, mode: '', progress: 0, message: '', error: '' },
};
const homeFeedRequests = new Map();
const homeFeedRequestPromises = new Map();
const homeFeedForegroundRequests = new Set();
const homeFeedBackgroundRequests = new Set();
const homeFeedForegroundTimers = new Map();
let homeFeedPersistenceTimer = null;
let homeFeedPrefetchTimer = null;
let homeFeedPrefetchPromise = null;
let ithomeCategoryPrefetchPromise = null;
const homeFeedExpanded = new Set();
function petText(key, values = {}) {
  return Object.entries(values).reduce((text, [name, value]) => text.replaceAll('{' + name + '}', String(value)), t(key));
}
function savePetProfile() { saveStored(STORAGE.petProfile, state.petProfile); }
function petCurrentLevel() { return petLevelForPoints(state.petProfile?.points || 0); }
function petLevelDisplayState(level, current = petCurrentLevel(), profile = state.petProfile) {
  const item = PET_LEVELS.find((entry) => entry.level === Number(level)) || current;
  const points = Math.max(0, Number(profile?.points) || 0);
  const isCurrent = item.level === current.level;
  const isUnlocked = item.level <= current.level;
  const next = isCurrent ? PET_LEVELS.find((entry) => entry.level > current.level) : null;
  const target = next ? next.minPoints : !isUnlocked ? item.minPoints : null;
  const progress = isCurrent
    ? next ? Math.min(100, Math.max(0, ((points - current.minPoints) / Math.max(1, next.minPoints - current.minPoints)) * 100)) : 100
    : isUnlocked ? 100 : Math.min(100, Math.max(0, (points / Math.max(1, item.minPoints)) * 100));
  const remaining = target === null ? 0 : Math.max(0, target - points);
  const english = state.language === 'en';
  const stateName = isCurrent ? 'current' : isUnlocked ? 'unlocked' : 'locked';
  const status = isCurrent ? (english ? 'Current level' : '当前等级') : isUnlocked ? (english ? 'Unlocked' : '已解锁') : (english ? 'Locked' : '未解锁');
  const hint = isCurrent
    ? next ? petText('petNextLevel', { points: remaining }) : petText('petMaxLevel')
    : isUnlocked
      ? (english ? 'Unlocked at ' + item.minPoints + ' points' : '解锁门槛 ' + item.minPoints + ' 积分')
      : (english ? remaining + ' points to unlock' : '还差 ' + remaining + ' 积分解锁');
  const pointsTarget = target === null ? '' : ' / ' + target + (english ? ' points' : ' 积分');
  return { item, points, isCurrent, isUnlocked, stateName, status, hint, pointsTarget, progress };
}
function petLevelDetailMarkup(level, pointsRules) {
  const view = petLevelDisplayState(level);
  const levelName = 'V' + view.item.level;
  return '<section class="pet-level-detail" data-pet-level-detail data-level-state="' + view.stateName + '"><div class="pet-level-detail-copy"><span class="pet-level-detail-status" data-pet-level-status>' + escapeHtml(view.status) + '</span><h3 class="pet-level-detail-name" data-pet-level-name>' + escapeHtml(levelName) + '</h3><div class="pet-level-detail-points"><span class="pet-points-action"><button type="button" class="pet-points-button" data-pet-points-info aria-expanded="false">' + escapeHtml(petText('petPoints', { points: view.points })) + '</button>' + pointsRules + '</span><span class="pet-level-point-target" data-pet-level-point-target>' + escapeHtml(view.pointsTarget) + '</span></div><div class="pet-level-detail-track" role="progressbar" aria-label="' + escapeHtml(state.language === 'en' ? 'Level progress' : '等级进度') + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(view.progress) + '"><i data-pet-level-progress style="width:' + view.progress.toFixed(1) + '%"></i></div></div></section>';
}

function petOutfitById(id) { return PET_OUTFITS.find((item) => item.id === id) || PET_OUTFITS[0]; }
function petOutfitUnlocked() { return true; }
function petInteractionUnlocked() { return true; }
function syncPetLevelCarousel(carousel) {
  const slides = Array.from(carousel?.querySelectorAll('[data-pet-level-slide]') || []);
  if (!slides.length) return;
  const center = carousel.getBoundingClientRect().left + carousel.clientWidth / 2;
  const selected = slides.reduce((closest, slide) => {
    const rect = slide.getBoundingClientRect();
    return Math.abs(rect.left + rect.width / 2 - center) < Math.abs(closest.getBoundingClientRect().left + closest.getBoundingClientRect().width / 2 - center) ? slide : closest;
  }, slides[0]);
  const level = Number(selected.dataset.petLevelSlide);
  if (carousel.dataset.activeLevel === String(level)) return;
  carousel.dataset.activeLevel = String(level);
  const body = carousel.closest('.pet-dialog-body, .mine-pet-page');
  const current = petCurrentLevel();
  slides.forEach((slide) => {
    const viewed = slide === selected;
    const slideLevel = Number(slide.dataset.petLevelSlide);
    slide.classList.toggle('is-viewed', viewed);
    slide.classList.toggle('is-current', slideLevel === current.level);
    slide.classList.toggle('is-unlocked', slideLevel <= current.level);
    slide.classList.toggle('is-locked', slideLevel > current.level);
    slide.setAttribute('aria-pressed', String(viewed));
  });
  const view = petLevelDisplayState(level, current);
  const detail = body?.querySelector('[data-pet-level-detail]');
  if (detail) {
    detail.dataset.levelState = view.stateName;
    const status = detail.querySelector('[data-pet-level-status]');
    const name = detail.querySelector('[data-pet-level-name]');
    const points = detail.querySelector('[data-pet-points-info]');
    const target = detail.querySelector('[data-pet-level-point-target]');
    const hint = detail.querySelector('[data-pet-level-hint]');
    const mark = detail.querySelector('[data-pet-level-mark]');
    const track = detail.querySelector('.pet-level-detail-track');
    const progress = detail.querySelector('[data-pet-level-progress]');
    if (status) status.textContent = view.status;
    if (name) name.textContent = 'V' + view.item.level;
    if (points) points.textContent = petText('petPoints', { points: view.points });
    if (target) target.textContent = view.pointsTarget;
    if (hint) hint.textContent = view.hint;
    if (mark) mark.textContent = 'V' + view.item.level;
    if (track) track.setAttribute('aria-valuenow', String(Math.round(view.progress)));
    if (progress) progress.style.width = view.progress.toFixed(1) + '%';
  }
  body?.querySelectorAll('[data-pet-level-reward]').forEach((item) => item.classList.toggle('is-level-focus', item.dataset.petLevelReward === String(level)));
  const levelHint = state.language === 'en' ? 'Lv.' + level + ' rewards' : 'Lv.' + level + '解锁项';
  body?.querySelectorAll('[data-pet-level-linked-status]').forEach((item) => { item.textContent = levelHint; });
}
function mountPetLevelCarousel(carousel) {
  if (!carousel) return;
  let frame = 0;
  carousel.addEventListener('scroll', () => {
    if (frame) return;
    frame = requestAnimationFrame(() => { frame = 0; syncPetLevelCarousel(carousel); });
  }, { passive: true });
  requestAnimationFrame(() => {
    carousel.querySelector('[data-pet-level-slide][aria-current="true"]')?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'auto' });
    syncPetLevelCarousel(carousel);
  });
}
function petOwnerLabel() {
  const login = state.github?.user?.login;
  return login ? petText('petGithubOwner', { owner: login }) : t('petLocalOwner');
}
function bindPetProfileToCurrentUser() {
  const login = state.github?.user?.login;
  if (!login || state.petProfile.owner === 'github:' + login) return;
  state.petProfile.owner = 'github:' + login;
  savePetProfile();
}
function awardPetPoints(amount, reason = 'interaction', uniqueKey = '') {
  if (!state.petProfile || !Number.isFinite(Number(amount)) || Number(amount) <= 0) return false;
  if (uniqueKey && state.petProfile.lastAwards?.[uniqueKey]) return false;
  const before = petCurrentLevel();
  const points = Math.max(1, Math.floor(Number(amount)));
  state.petProfile.points += points;
  state.petProfile.owner = state.github?.user?.login ? 'github:' + state.github.user.login : 'device';
  if (uniqueKey) state.petProfile.lastAwards[uniqueKey] = Date.now();
  if (reason === 'article') state.petProfile.stats.articles += 1;
  if (reason === 'book') state.petProfile.stats.books += 1;
  if (reason === 'tool') state.petProfile.stats.tools += 1;
  if (reason === 'interaction') state.petProfile.stats.interactions += 1;
  state.petProfile.lastAwards = Object.fromEntries(Object.entries(state.petProfile.lastAwards).slice(-120));
  savePetProfile();
  const after = petCurrentLevel();
  if (after.level > before.level) toast(petText('petLevelUp', { level: after.level }), 'info');
  if (mascotRuntime?.root) syncMascotOutfit();
  if (state.petDialogOpen) renderPetDialog();
  if (mascotRuntime?.panel && !mascotRuntime.panel.hidden) refreshMascotBriefing();
  return true;
}
function setPetOutfit(id) {
  const outfit = petOutfitById(id);
  if (!petOutfitUnlocked(outfit)) return false;
  state.petProfile.activeOutfit = outfit.id;
  savePetProfile();
  syncMascotOutfit();
  if (state.petDialogOpen) renderPetDialog();
  return true;
}
function homeFeedSourceRequesting(sourceId = state.homeFeed.active) {
  return sourceId !== 'footprint' && homeFeedForegroundRequests.has(sourceId);
}
function homeFeedHasRequests() { return homeFeedRequests.size > 0; }
function clearHomeFeedForegroundTimer(sourceId) {
  const timer = homeFeedForegroundTimers.get(sourceId);
  if (timer) clearTimeout(timer);
  homeFeedForegroundTimers.delete(sourceId);
}
function markHomeFeedForeground(sourceId) {
  if (!sourceId || sourceId === 'footprint' || !homeFeedRequests.has(sourceId)) return;
  homeFeedBackgroundRequests.delete(sourceId);
  homeFeedForegroundRequests.add(sourceId);
  state.homeFeed.slow[sourceId] = false;
  clearHomeFeedForegroundTimer(sourceId);
  const timer = setTimeout(() => {
    homeFeedForegroundTimers.delete(sourceId);
    if (!homeFeedRequests.has(sourceId) || !homeFeedForegroundRequests.has(sourceId)) return;
    homeFeedForegroundRequests.delete(sourceId);
    state.homeFeed.slow[sourceId] = true;
    syncHomeFeedLoading();
    if (state.section === 'home' && state.homeFeed.active === sourceId) render();
  }, HOME_FEED_FOREGROUND_TIMEOUT_MS);
  homeFeedForegroundTimers.set(sourceId, timer);
  syncHomeFeedLoading();
}
function persistHomeFeedCache() {
  saveStored(STORAGE.homeFeeds, { cacheVersion: HOME_FEED_CACHE_SCHEMA_VERSION, updatedAt: state.homeFeed.updatedAt, newItems: state.homeFeed.newItems, newItemsPending: state.homeFeed.newItemsPending, sources: state.homeFeed.sources });
}
function queueHomeFeedCachePersistence() {
  clearTimeout(homeFeedPersistenceTimer);
  homeFeedPersistenceTimer = setTimeout(() => {
    homeFeedPersistenceTimer = null;
    persistHomeFeedCache();
  }, 450);
}
function syncHomeFeedLoading() {
  // Stop the blocking indicator after the foreground budget. Requests can
  // continue in the background while cached articles remain visible.
  state.homeFeed.loading = homeFeedSourceRequesting();
}
if (storedHomeFeedVisibilityMigration < HOME_FEED_VISIBILITY_MIGRATION) {
  localStorage.setItem(STORAGE.homeFeedVisibilityMigration, String(HOME_FEED_VISIBILITY_MIGRATION));
  if (Array.isArray(storedHomeFeedVisibility)) saveStored(STORAGE.homeFeedVisibility, state.homeFeed.visible);
}
function formatNumber(value) {
  if (!Number.isFinite(value)) return '—';
  if (Math.abs(value) >= 1e12 || (Math.abs(value) > 0 && Math.abs(value) < 1e-8)) return value.toExponential(8).replace(/\.0+e/, 'e');
  return new Intl.NumberFormat(state.language === 'en' ? 'en-US' : 'zh-CN', { maximumFractionDigits: 10 }).format(value);
}
function formatDate(key, options = { month: 'long', day: 'numeric', weekday: 'long' }) {
  return new Intl.DateTimeFormat(state.language === 'en' ? 'en-US' : 'zh-CN', options).format(dateFromKey(key));
}
function themeIcon(resolved) {
  if (resolved === 'dark') return '<svg class="header-line-icon theme-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z"/></svg>';
  return '<svg class="header-line-icon theme-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.5"/><path d="M12 2.5v2M12 19.5v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2.5 12h2M19.5 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
}
function languageIcon() {
  return '<svg class="header-line-icon language-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M3.8 9h16.4M3.8 15h16.4M12 3.5c2.2 2.3 3.4 5.1 3.4 8.5S14.2 18.2 12 20.5C9.8 18.2 8.6 15.4 8.6 12S9.8 5.8 12 3.5Z"/></svg>';
}
function applyTheme() {
  const resolved = state.theme === 'dark-gray' ? 'dark' : state.theme === 'system' ? (window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : state.theme;
  document.documentElement.dataset.theme = resolved;
  document.documentElement.dataset.themeMode = state.theme;
  document.documentElement.dataset.color = state.color;
  document.documentElement.style.colorScheme = resolved;
  if (!isIosSafariReaderSurfaceActive()) {
    $$('meta[name="theme-color"]').forEach((meta) => { meta.content = resolved === 'dark' ? '#000000' : '#ffffff'; });
  }
  const appleStatusBar = $('meta[name="apple-mobile-web-app-status-bar-style"]');
  if (appleStatusBar) appleStatusBar.content = resolved === 'dark' ? 'black-translucent' : 'default';
  const button = $('#themeBtn');
  if (button) {
    button.innerHTML = themeIcon(resolved);
    button.setAttribute('aria-label', t('theme') + '：' + t(state.theme === 'dark-gray' ? 'darkGray' : state.theme));
    button.dataset.themeMode = state.theme;
    button.dataset.resolvedTheme = resolved;
  }
}
function renderHeaderControls() {
  const visibility = { notifyBtn: false, themeBtn: false, languageBtn: false, settingsBtn: false };
  Object.entries(visibility).forEach(([id, visible]) => {
    const button = $('#' + id);
    if (button) button.hidden = !visible;
  });
  const connection = $('.connection');
  if (connection) connection.hidden = true;
  const languageButton = $('#languageBtn');
  if (languageButton) {
    languageButton.innerHTML = languageIcon();
    const languageLabel = state.languageMode === 'system' ? t('system') : state.languageMode === 'zh' ? '中文' : 'English';
    languageButton.setAttribute('aria-label', t('language') + '：' + languageLabel);
    languageButton.dataset.languageMode = state.languageMode;
  }
  const languageControl = $('#languageControl');
  const languagePicker = $('#languagePicker');
  if (languageControl) languageControl.hidden = true;
  if (languagePicker) languagePicker.value = state.languageMode;
  renderTopNav();
  refreshUpdateIndicator();
}
function applyLanguage() {
  state.language = resolveLanguageMode(state.languageMode);
  document.documentElement.lang = state.language === 'en' ? 'en' : 'zh-CN';
  document.title = state.language === 'en' ? 'OneBox · Daily Toolbox' : 'OneBox · 日常工具箱';
  const connectionStatus = $('#connectionStatus');
  if (connectionStatus) connectionStatus.textContent = navigator.onLine ? t('online') : t('offline');
  applyTheme();
  renderHeaderControls();
}
function saveThemeLanguage() { localStorage.setItem(STORAGE.theme, state.theme); localStorage.setItem(STORAGE.language, state.languageMode); queuePersistentSnapshot(); }
function saveColorPreference() { localStorage.setItem(STORAGE.color, state.color); localStorage.setItem(STORAGE.colorExplicit, 'true'); queuePersistentSnapshot(); }
function saveFootprintPreference() { saveStored(STORAGE.footprint, state.footprint); }
function saveMascotVisibility() { localStorage.setItem(STORAGE.mascotVisible, state.mascotVisible ? 'true' : 'false'); queuePersistentSnapshot(); }
function saveMascotDisplayMode() { localStorage.setItem(STORAGE.mascotDisplayMode, state.mascotDisplayMode === 'full' ? 'full' : 'half'); queuePersistentSnapshot(); }
function saveMascotPresentation(value) {
  state.mascotVisible = value !== 'hide';
  state.mascotDisplayMode = value === 'full' ? 'full' : 'half';
  saveMascotVisibility();
  saveMascotDisplayMode();
  syncMascotVisibility();
  syncMascotDisplayMode(true);
}
function cycleTheme() {
  state.theme = state.theme === 'system' ? 'light' : state.theme === 'light' ? 'dark' : 'system';
  saveThemeLanguage(); applyTheme(); render();
}
function cycleLanguage() {
  state.languageMode = state.languageMode === 'system' ? 'zh' : state.languageMode === 'zh' ? 'en' : 'system';
  saveThemeLanguage(); applyLanguage(); renderNav(); render();
  if (state.settingsOpen) renderSettings();
}

function heading(title, subtitle, actions = '') {
  return actions ? '<div class="tool-head"><div class="tool-actions">' + actions + '</div></div>' : '';
}
const SECTION_DEFS = {
  home: { key: 'home', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10Z"/></svg>', activeIcon: '<svg class="filled-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10.2 12 3l9 7.2V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10.2Z"/></svg>' },
  tools: { key: 'tools', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/></svg>', activeIcon: '<svg class="filled-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></svg>' },
  navigation: { key: 'navigation', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14v16H5z"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>', activeIcon: '<svg class="filled-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3.5h14A1.5 1.5 0 0 1 20.5 5v14A1.5 1.5 0 0 1 19 20.5H5A1.5 1.5 0 0 1 3.5 19V5A1.5 1.5 0 0 1 5 3.5Zm3 3v2h8v-2H8Zm0 4v2h8v-2H8Zm0 4v2h5v-2H8Z"/></svg>' },
  messages: { key: 'messages', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></svg>', activeIcon: '<svg class="filled-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M18.3 9.4c0-3.7-2.4-6.2-6.3-6.2s-6.3 2.5-6.3 6.2c0 7-2.7 7.3-2.7 9.3 0 .6.4 1 1 1h16c.6 0 1-.4 1-1 0-2-2.7-2.3-2.7-9.3ZM9.6 21h4.8"/></svg>' },
  mine: { key: 'mine', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>', activeIcon: '<svg class="filled-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.6a4.2 4.2 0 1 1 0 8.4 4.2 4.2 0 0 1 0-8.4ZM4.1 20.4c.7-4.3 3.3-6.6 7.9-6.6s7.2 2.3 7.9 6.6H4.1Z"/></svg>' },
};
SECTION_DEFS.navigation.icon = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2.1 5-4.9 2 2-4.9 5-2.1Z"/></svg>';
SECTION_DEFS.navigation.activeIcon = '<svg class="filled-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 12 2.5Zm4.55 6.32-2.19 5.47-5.36 2.2a.9.9 0 0 1-1.18-1.17l2.15-5.34 5.41-2.27a.9.9 0 0 1 1.17 1.11Z"/></svg>';
const sectionIcon = (item, active) => active ? item.activeIcon : item.icon;
function cloudModuleEnabled(key) { return window.OneBoxCloudConfig?.modules?.[key] !== false; }
function toolModuleKey(id) { return ({ dev: 'developer', convert: 'conversion', translate: 'translation' })[id] || id; }
function currentRouteModule() {
  if (state.section === 'mine') return state.ticketWalletOpen || state.minePage === 'journey' ? 'ticket-wallet' : 'settings';
  if (state.section === 'navigation') return 'navigation';
  if (state.section === 'messages') return 'messages';
  if (state.section === 'home') return 'home';
  return toolModuleKey(state.tool);
}
function firstAvailableRoute() {
  for (const section of ['home', 'messages', 'navigation', 'mine']) {
    const key = section === 'mine' ? 'settings' : section;
    if (cloudModuleEnabled(key) && (section !== 'navigation' || state.navigationLocation === 'main')) return section;
  }
  const tool = Object.keys(TOOL_DEFS).find((id) => id !== 'navigation' && id !== 'track' && !HIDDEN_TOOL_TABS.has(id) && cloudModuleEnabled(toolModuleKey(id)));
  return tool ? tool : '';
}
function renderNav() {
  const includeNavigation = state.navigationLocation === 'tools';
  const normalizedOrder = normalizeToolOrder(state.toolOrder, includeNavigation);
  if (normalizedOrder.join('|') !== state.toolOrder.join('|')) { state.toolOrder = normalizedOrder; saveToolOrder(); }
  const toolIds = (includeNavigation ? normalizedOrder : normalizedOrder.filter((id) => id !== 'navigation')).filter((id) => !HIDDEN_TOOL_TABS.has(id) && cloudModuleEnabled(toolModuleKey(id)));
  const previousTabs = nav.querySelector('.tool-tabs');
  const previousScrollLeft = previousTabs?.scrollLeft || 0;
  const tabsMarkup = toolIds.map((id, index) => {
    const item = TOOL_DEFS[id];
    const active = id === 'navigation' ? state.section === 'tools' && state.tool === 'navigation' : state.section === 'tools' && state.tool === id;
    return '<button class="tab ' + (active ? 'active' : '') + '" draggable="true" data-tool="' + id + '" data-tool-index="' + index + '" aria-current="' + (active ? 'page' : 'false') + '"><span aria-hidden="true">' + item.icon + '</span>' + toolName(id) + '</button>';
  }).join('');
  nav.innerHTML = '<div class="tool-tab-panel"><div class="tool-tabs" data-tab-rail="tools" role="tablist" aria-label="' + escapeHtml(t('tools')) + '">' + tabsMarkup + '</div><button class="feed-source-scroll-button" data-tool-scroll="toggle" data-scroll-direction="right" type="button" hidden aria-label="' + escapeHtml(t('feedTabNext')) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5.25 15.75 12 9 18.75"/></svg></button></div>';
  const nextTabs = nav.querySelector('.tool-tabs');
  if (nextTabs) {
    nextTabs.scrollLeft = Math.min(previousScrollLeft, Math.max(0, nextTabs.scrollWidth - nextTabs.clientWidth));
    nextTabs.addEventListener('scroll', updateToolTabOverflowControls, { passive: true });
    requestAnimationFrame(updateToolTabOverflowControls);
  }
  nav.title = t('reorderHint');
}
function focusActiveToolTab(smooth = false) {
  const tabs = nav.querySelector('.tool-tabs');
  const active = tabs?.querySelector('.tab.active');
  if (!tabs || !active || tabs.scrollWidth <= tabs.clientWidth + 1) return;
  const maxScroll = Math.max(0, tabs.scrollWidth - tabs.clientWidth);
  const padding = 8;
  const visibleLeft = tabs.scrollLeft + padding;
  const visibleRight = tabs.scrollLeft + tabs.clientWidth - padding;
  let target = tabs.scrollLeft;
  if (active.offsetLeft < visibleLeft) target = active.offsetLeft - padding;
  else if (active.offsetLeft + active.offsetWidth > visibleRight) target = active.offsetLeft + active.offsetWidth - tabs.clientWidth + padding;
  target = Math.min(maxScroll, Math.max(0, target));
  tabs.scrollTo({ left: target, behavior: smooth ? 'smooth' : 'auto' });
}
function updateToolTabOverflowControls() {
  const panel = nav.querySelector('.tool-tab-panel');
  const tabs = nav.querySelector('.tool-tabs');
  const control = nav.querySelector('[data-tool-scroll="toggle"]');
  if (!panel || !tabs || !control) return;
  const maxScroll = Math.max(0, tabs.scrollWidth - tabs.clientWidth);
  const reservedGutter = panel.classList.contains('has-tool-overflow') ? 26 : 0;
  const tabCount = tabs.querySelectorAll('.tab').length;
  const hasOverflow = tabCount > 7;
  const firstTab = tabs.querySelector('.tab');
  const threshold = Math.min(Math.max(1, Math.min((firstTab?.offsetWidth || 0) * .5, tabs.clientWidth * .12)), maxScroll * .5);
  const scrollLeft = Math.max(0, Math.min(maxScroll, tabs.scrollLeft));
  const hasScrolledRight = hasOverflow && scrollLeft > threshold;
  const layoutChanged = panel.classList.contains('has-tool-overflow') !== hasOverflow || control.hidden === hasOverflow;
  panel.classList.toggle('has-tool-overflow', hasOverflow);
  panel.classList.toggle('is-scrolled-right', hasScrolledRight);
  control.hidden = !hasOverflow;
  const direction = hasScrolledRight ? 'left' : 'right';
  if (control.dataset.scrollDirection !== direction) {
    control.dataset.scrollDirection = direction;
    control.setAttribute('aria-label', t(direction === 'left' ? 'feedTabPrevious' : 'feedTabNext'));
    control.innerHTML = direction === 'left'
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5.25 8.25 12 15 18.75"/></svg>'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5.25 15.75 12 9 18.75"/></svg>';
  }
  // The single arrow gutter changes the tab viewport width only on overflow.
  if (layoutChanged) requestAnimationFrame(updateToolTabOverflowControls);
}
function scrollToolTabs(direction) {
  const tabs = nav.querySelector('.tool-tabs');
  if (!tabs) return;
  const tabItems = $$('.tab', tabs);
  if (!tabItems.length) return;
  const maxScroll = Math.max(0, tabs.scrollWidth - tabs.clientWidth);
  const distance = Math.max(120, Math.round(tabs.clientWidth * .72));
  const desired = Math.max(0, Math.min(maxScroll, tabs.scrollLeft + direction * distance));
  const boundary = direction > 0
    ? tabItems.find((tab) => tab.offsetLeft >= desired - 1) || tabItems[tabItems.length - 1]
    : [...tabItems].reverse().find((tab) => tab.offsetLeft <= desired + 1) || tabItems[0];
  // Stop exactly at the rail's real ends; do not add tail padding that leaves
  // a blank after the final tab. Intermediate stops line up on tab boundaries.
  let target = desired >= maxScroll - 1 ? maxScroll : Math.min(maxScroll, boundary.offsetLeft);
  // Keep the selected tab fully inside the visible rail, regardless of which
  // direction the arrow is moving. The right-side arrow occupies its own
  // gutter, so the tab viewport itself is the visibility boundary here.
  const activeTab = tabs.querySelector('.tab.active');
  if (activeTab && activeTab.offsetWidth <= tabs.clientWidth) {
    const padding = 8;
    const activeMin = Math.max(0, activeTab.offsetLeft + activeTab.offsetWidth - tabs.clientWidth + padding);
    const activeMax = Math.min(maxScroll, activeTab.offsetLeft - padding);
    if (activeMin <= activeMax) target = Math.max(activeMin, Math.min(activeMax, target));
  }
  tabs.scrollTo({ left: Math.max(0, target), behavior: 'smooth' });
}
function mainSectionEntries() {
  return Object.values(SECTION_DEFS).filter((item) => (item.key !== 'navigation' || state.navigationLocation === 'main') && cloudModuleEnabled(item.key === 'mine' ? 'settings' : item.key));
}
function renderTopNav() {
  const layoutNav = $('#layoutNav');
  if (!layoutNav) return;
  const unread = unreadMessageCount();
  const renderEntries = (entries) => entries.map((item) => {
    const active = state.tool === 'track' ? item.key === 'mine' : state.section === item.key;
    const homeUpdateDot = item.key === 'home' && state.homeFeed.hasNew ? '<i class="nav-update-dot" aria-label="' + (state.language === 'en' ? 'New updates' : '有新内容') + '"></i>' : '';
    return '<button class="layout-nav-button ' + (active ? 'active' : '') + '" data-section="' + item.key + '" aria-current="' + (active ? 'page' : 'false') + '" aria-label="' + t(item.key) + '" title="' + t(item.key) + '"><span class="layout-nav-icon" aria-hidden="true">' + sectionIcon(item, active) + homeUpdateDot + '</span>' + (item.key === 'messages' && unread ? '<sup>' + (unread > 99 ? '99+' : unread) + '</sup>' : '') + '</button>';
  }).join('');
  const entries = mainSectionEntries();
  layoutNav.innerHTML = renderEntries(entries);
}
function selectTool(id) {
  if (id === 'convert') id = 'translate';
  if (!TOOL_DEFS[id]) id = 'calculator';
  if (!cloudModuleEnabled(toolModuleKey(id))) { toast(state.language === 'en' ? 'This module is currently unavailable' : '此模块暂不可用'); const fallback = firstAvailableRoute(); if (fallback) selectSection(fallback); return; }
  awardPetPoints(2, 'tool', 'tool:' + id + ':' + dateKey(new Date()));
  const revealActiveTab = () => requestAnimationFrame(() => { focusActiveToolTab(true); updateToolTabOverflowControls(); });
  if (id === 'navigation') {
    state.section = 'tools';
    state.tool = 'navigation';
    saveActiveToolPreference();
    if (location.hash.slice(1) !== 'navigation') history.replaceState(null, '', '#navigation');
    renderNav(); renderTopNav(); render();
    revealActiveTab();
    return;
  }
  state.section = 'tools';
  state.tool = id;
  if (id === 'weather') document.querySelector('main')?.scrollTo(0, 0);
  saveActiveToolPreference();
  if (location.hash.slice(1) !== id) history.replaceState(null, '', '#' + id);
  renderNav(); renderTopNav(); render();
  revealActiveTab();
}
function selectSection(section) {
  if (!SECTION_DEFS[section]) section = 'tools';
  const wasMineSubpage = state.settingsPageOpen || state.ticketWalletOpen || Boolean(state.minePage);
  if (section !== 'tools' && !cloudModuleEnabled(section === 'mine' ? 'settings' : section)) { toast(state.language === 'en' ? 'This module is currently unavailable' : '此模块暂不可用'); const fallback = firstAvailableRoute(); if (fallback) selectSection(fallback); return; }
  if (section === 'navigation' && state.navigationLocation === 'tools') return selectTool('navigation');
  if (section !== 'mine') { state.ticketWalletOpen = false; state.ticketWalletEditorOpen = false; state.ticketWalletMemoryDraft = null; state.settingsPageOpen = false; state.minePage = ''; }
  else if (state.settingsPageOpen || state.ticketWalletOpen || state.minePage) { state.ticketWalletOpen = false; state.settingsPageOpen = false; state.minePage = ''; }
  const previousTool = state.tool;
  if (section === 'tools') {
    if (state.navigationLocation === 'tools' && cloudModuleEnabled('navigation')) state.tool = 'navigation';
    else if (!TOOL_DEFS[state.tool] || state.tool === 'track' || HIDDEN_TOOL_TABS.has(state.tool) || !cloudModuleEnabled(toolModuleKey(state.tool))) {
      state.tool = Object.keys(TOOL_DEFS).find((id) => id !== 'navigation' && id !== 'track' && !HIDDEN_TOOL_TABS.has(id) && cloudModuleEnabled(toolModuleKey(id))) || 'calculator';
    }
  }
  const unchanged = state.section === section && state.tool === previousTool;
  state.section = section;
  if (section === 'home') state.homeFeed.hasNew = false;
  if (state.tool !== previousTool) saveActiveToolPreference();
  const route = section === 'tools' ? state.tool : section;
  if (location.hash.slice(1) !== route) history.replaceState(null, '', '#' + route);
  if (unchanged) { renderTopNav(); if (wasMineSubpage) render(); return; }
  renderNav(); renderTopNav(); render();
}
function saveActiveToolPreference() {
  try { localStorage.setItem(STORAGE.toolActive, state.tool); queuePersistentSnapshot(); } catch { /* private mode can deny storage */ }
}
function saveActiveHomeFeedPreference() {
  try { localStorage.setItem(STORAGE.homeFeedActive, state.homeFeed.active); queuePersistentSnapshot(); } catch { /* private mode can deny storage */ }
}
function saveToolOrder() { saveStored(STORAGE.to…162152 tokens truncated…m' : '排序模式：再点一下目标位置');
  }, 520);
}
function endLongPress() { clearTimeout(reorderTimer); reorderTimer = null; }
function reorderDragSelector(type) {
  if (type === 'tool') return '[data-tool]';
  if (type === 'feed') return '[data-feed-source-index]';
  return '[data-weather-card]';
}
function reorderDragContainer(type) {
  if (type === 'tool') return nav;
  if (type === 'feed') return homeSourceNav.querySelector('.feed-source-tabs');
  return workspace.querySelector('.weather-card-list');
}
function captureReorderPointer(drag) {
  if (!drag || drag.pointerId == null) return;
  try { drag.target.setPointerCapture?.(drag.pointerId); } catch {}
}
function releaseReorderPointer(drag) {
  if (!drag || drag.pointerId == null) return;
  try { if (drag.target.hasPointerCapture?.(drag.pointerId)) drag.target.releasePointerCapture(drag.pointerId); } catch {}
}
function updateReorderDrag(event) {
  const drag = reorderDrag;
  if (!drag || (drag.pointerId != null && event.pointerId !== drag.pointerId)) return;
  const dx = event.clientX - drag.startX; const dy = event.clientY - drag.startY;
  if (!drag.longPressed) {
    if (Math.hypot(dx, dy) > 10) { endLongPress(); reorderTarget = null; reorderDrag = null; }
    return;
  }
  if (!drag.active) {
    if (Math.hypot(dx, dy) < 8) return;
    drag.active = true;
    captureReorderPointer(drag);
    drag.target.classList.add('reorder-dragging');
    drag.target.classList.remove('reorder-hold', 'weather-delete-ready');
  }
  const hit = document.elementFromPoint?.(event.clientX, event.clientY) || event.target;
  const over = hit?.closest?.(reorderDragSelector(drag.type));
  if (drag.over && drag.over !== over) drag.over.classList.remove('reorder-over');
  drag.over = over && over !== drag.target ? over : null;
  if (!drag.over || !drag.over.parentElement) {
    if (event.cancelable) event.preventDefault();
    return;
  }
  drag.over.classList.add('reorder-over');
  const rect = drag.over.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2; const centerY = rect.top + rect.height / 2;
  const horizontal = drag.type === 'feed' || Math.abs(event.clientX - centerX) > Math.abs(event.clientY - centerY);
  const insertAfter = horizontal ? event.clientX > centerX : event.clientY > centerY;
  const parent = drag.over.parentElement;
  if (insertAfter) {
    if (drag.over.nextElementSibling !== drag.target) parent.insertBefore(drag.target, drag.over.nextElementSibling);
  } else if (drag.over !== drag.target.nextElementSibling) {
    parent.insertBefore(drag.target, drag.over);
  }
  if (event.cancelable) event.preventDefault();
}
function finishReorderDrag(event = null) {
  const drag = reorderDrag;
  if (!drag || (event?.pointerId != null && drag.pointerId != null && event.pointerId !== drag.pointerId)) return false;
  if (drag.over) drag.over.classList.remove('reorder-over');
  const wasActive = drag.active;
  if (!wasActive) { reorderDrag = null; return false; }
  drag.target.classList.remove('reorder-dragging', 'reorder-hold', 'weather-delete-ready');
  delete drag.target.dataset.longPressed;
  releaseReorderPointer(drag);
  const container = reorderDragContainer(drag.type);
  const items = container ? [...container.querySelectorAll(reorderDragSelector(drag.type))] : [];
  if (drag.type === 'tool') {
    state.toolOrder = normalizeToolOrder(items.map((item) => item.dataset.tool), state.navigationLocation === 'tools');
    saveToolOrder(); renderNav();
  } else if (drag.type === 'feed') {
    const visibleIds = items.map((item) => item.dataset.feedSource).filter(Boolean);
    const visibleSet = new Set(visibleIds); let cursor = 0;
    state.homeFeed.order = state.homeFeed.order.map((id) => visibleSet.has(id) ? visibleIds[cursor++] : id);
    saveHomeFeedOrder(); render();
  } else {
    const cards = items.map((item) => state.weatherCards.find((card) => card.id === item.dataset.weatherCard)).filter(Boolean);
    state.weatherCards = cards; saveWeatherCards(); render();
  }
  reorderSuppressClickUntil = Date.now() + 500;
  reorderTarget = null; reorderDrag = null;
  toast(state.language === 'en' ? 'Order saved' : '顺序已保存');
  return true;
}
function cancelReorderDrag() {
  if (reorderDrag?.over) reorderDrag.over.classList.remove('reorder-over');
  if (reorderDrag?.target) {
    releaseReorderPointer(reorderDrag);
    reorderDrag.target.classList.remove('reorder-dragging', 'reorder-hold', 'weather-delete-ready');
    delete reorderDrag.target.dataset.longPressed;
  }
  if (reorderTarget && reorderTarget.type !== 'book') {
    reorderTarget.target.classList.remove('reorder-hold', 'weather-delete-ready');
    delete reorderTarget.target.dataset.longPressed;
    reorderTarget = null;
  }
  reorderDrag = null;
}
function readerBookCardsInDom() {
  return [...document.querySelectorAll('[data-reader-book-card]')];
}
function releaseReaderBookPointer(drag) {
  if (!drag || drag.type !== 'book' || drag.pointerId == null) return;
  try { if (drag.target.hasPointerCapture?.(drag.pointerId)) drag.target.releasePointerCapture(drag.pointerId); } catch {}
}
function updateReaderBookDrag(event) {
  const drag = readerBookDrag;
  if (!drag || (drag.pointerId != null && event.pointerId !== drag.pointerId)) return;
  const dx = event.clientX - drag.startX; const dy = event.clientY - drag.startY;
  if (!drag.active) {
    if (!drag.longPressed) {
      if (Math.hypot(dx, dy) > 10) { endLongPress(); reorderTarget = null; readerBookDrag = null; }
      return;
    }
    if (Math.hypot(dx, dy) < 8) return;
    drag.active = true;
    drag.target.classList.add('reader-book-dragging');
    drag.target.classList.remove('reader-delete-ready');
    if (event.cancelable) event.preventDefault();
  }
  const hit = document.elementFromPoint?.(event.clientX, event.clientY) || event.target;
  const over = hit?.closest?.('[data-reader-book-card]');
  if (drag.over && drag.over !== over) drag.over.classList.remove('reorder-over');
  drag.over = over && over !== drag.target ? over : null;
  if (!drag.over || !drag.over.parentElement) {
    if (event.cancelable) event.preventDefault();
    return;
  }
  drag.over.classList.add('reorder-over');
  const rect = drag.over.getBoundingClientRect();
  const insertAfter = event.clientY > rect.top + rect.height / 2;
  const parent = drag.over.parentElement;
  if (insertAfter) {
    if (drag.over.nextElementSibling !== drag.target) parent.insertBefore(drag.target, drag.over.nextElementSibling);
  } else if (drag.over !== drag.target.nextElementSibling) {
    parent.insertBefore(drag.target, drag.over);
  }
  if (event.cancelable) event.preventDefault();
}
function finishReaderBookDrag(event = null) {
  const drag = readerBookDrag;
  if (!drag || (event?.pointerId != null && drag.pointerId != null && event.pointerId !== drag.pointerId)) return false;
  const wasActive = drag.active;
  if (wasActive) {
    if (drag.over) drag.over.classList.remove('reorder-over');
    const cards = readerBookCardsInDom();
    const books = cards.map((card) => readerBookById(card.dataset.id)).filter(Boolean);
    books.forEach((book, index) => { book.order = books.length - index; });
    saveLibrary();
    readerBookSuppressClickUntil = Date.now() + 500;
    drag.target.classList.remove('reader-book-dragging');
    reorderTarget = null;
    releaseReaderBookPointer(drag);
    render();
    toast(state.language === 'en' ? 'Shelf order saved' : '书架顺序已保存');
  } else {
    releaseReaderBookPointer(drag);
  }
  readerBookDrag = null;
  return wasActive;
}
function clearReaderDeleteMode() {
  endLongPress();
  readerBookDrag?.over?.classList.remove('reorder-over');
  releaseReaderBookPointer(readerBookDrag);
  $$('.reader-book-card.reader-delete-ready, .reader-book-card.reorder-hold').forEach((card) => {
    card.classList.remove('reader-delete-ready', 'reorder-hold');
    delete card.dataset.longPressed;
  });
  $$('.reader-book-card.reader-book-dragging').forEach((card) => card.classList.remove('reader-book-dragging'));
  readerBookDrag = null;
  if (reorderTarget?.type === 'book') reorderTarget = null;
}
function handleReorderClick(target, type, index) {
  if (!reorderTarget || reorderTarget.type !== type || !reorderTarget.target.dataset.longPressed) return false;
  if (type === 'book') {
    target.classList.add('reader-delete-ready'); delete target.dataset.longPressed; reorderTarget = null;
    return true;
  }
  if (reorderTarget.index !== index) type === 'tool' ? swapToolOrder(reorderTarget.index, index) : type === 'feed' ? swapHomeFeedSources(reorderTarget.index, index) : swapWeatherCards(reorderTarget.index, index);
  reorderTarget.target.classList.remove('reorder-hold'); delete reorderTarget.target.dataset.longPressed; reorderTarget = null;
  return true;
}
function pageSwipeNavSelector(container) {
  if (container?.dataset.tabRail === 'tools') return '[data-tool]';
  if (container?.dataset.tabRail === 'ticket-filters') return '[data-ticket-wallet-filter]';
  if (container?.classList.contains('ticket-wallet-view-switcher')) return '[data-ticket-wallet-view]';
  return '[data-feed-source]';
}
function clearPageSwipeNav() {
  if (!pageSwipeNavState) return;
  pageSwipeNavState.container.classList.remove('page-swipe-nav-dragging');
  pageSwipeNavState.indicator.remove();
  pageSwipeNavState = null;
}
function setPageSwipeNavProgress(progress, animated = false) {
  const swipe = pageSwipeNavState;
  if (!swipe) return;
  const amount = Math.max(0, Math.min(1, progress));
  // The rail stays outside the moving page stage. Capture its geometry once
  // when the gesture starts; reading layout on every pointermove can cause
  // Safari to reflow the rail and make the underline wobble after direction
  // has already been established.
  const left = swipe.fromLeft + (swipe.toLeft - swipe.fromLeft) * amount;
  const width = swipe.fromWidth + (swipe.toWidth - swipe.fromWidth) * amount;
  const top = swipe.vertical ? (swipe.toTop - swipe.fromTop) * amount : 0;
  swipe.indicator.style.setProperty('transition', animated ? 'transform .28s cubic-bezier(.22, .8, .22, 1), width .28s cubic-bezier(.22, .8, .22, 1)' : 'none', 'important');
  swipe.indicator.style.transform = `translate3d(${left - swipe.fromLeft}px, ${top}px, 0)`;
  swipe.indicator.style.width = Math.max(8, width) + 'px';
}
function beginPageSwipeNav(container, direction, targetTab = null) {
  if (!container) return null;
  clearPageSwipeNav();
  const tabs = [...container.querySelectorAll(pageSwipeNavSelector(container))];
  const currentIndex = tabs.findIndex((tab) => tab.classList.contains('active'));
  const targetIndex = targetTab ? tabs.indexOf(targetTab) : currentIndex + direction;
  if (currentIndex < 0 || targetIndex < 0 || targetIndex >= tabs.length) return null;
  const containerRect = container.getBoundingClientRect();
  const fromRect = tabs[currentIndex].getBoundingClientRect();
  const toRect = tabs[targetIndex].getBoundingClientRect();
  const fromLeft = fromRect.left - containerRect.left + container.scrollLeft;
  const toLeft = toRect.left - containerRect.left + container.scrollLeft;
  const vertical = container.dataset.tabRail === 'ticket-filters';
  const fromTop = vertical ? fromRect.bottom - containerRect.top - 2 : 0;
  const toTop = vertical ? toRect.bottom - containerRect.top - 2 : 0;
  const indicator = document.createElement('i');
  indicator.className = 'page-swipe-nav-indicator';
  indicator.setAttribute('aria-hidden', 'true');
  indicator.style.transition = 'none';
  if (vertical) {
    indicator.style.top = fromTop + 'px';
    indicator.style.bottom = 'auto';
  }
  indicator.style.left = fromLeft + 'px';
  indicator.style.width = Math.max(8, fromRect.width) + 'px';
  container.classList.add('page-swipe-nav-dragging');
  container.appendChild(indicator);
  pageSwipeNavState = {
    container,
    from: tabs[currentIndex],
    to: tabs[targetIndex],
    indicator,
    fromLeft,
    toLeft,
    fromTop,
    toTop,
    vertical,
    fromWidth: fromRect.width,
    toWidth: toRect.width,
    navDistance: Math.max(1, Math.abs(toLeft - fromLeft))
  };
  setPageSwipeNavProgress(0);
  return pageSwipeNavState;
}
function settlePageSwipeNav(committed) {
  if (!pageSwipeNavState) return;
  // The page itself has the settle animation. The underline should snap to
  // the resolved tab once, instead of running a second animation that can
  // continue to move after the page has landed.
  pageSwipeNavState.indicator.style.transition = 'none';
  setPageSwipeNavProgress(committed ? 1 : 0);
}
function beginTabSwipe(container, event) {
  if (!container || event.pointerType === 'mouse') return;
  tabSwipeGesture = { container, startX: event.clientX, startY: event.clientY, dx: 0, dy: 0, cancelled: false };
}
function updateTabSwipe(event) {
  if (!tabSwipeGesture) return;
  tabSwipeGesture.dx = event.clientX - tabSwipeGesture.startX;
  tabSwipeGesture.dy = event.clientY - tabSwipeGesture.startY;
  if (Math.abs(tabSwipeGesture.dy) > Math.abs(tabSwipeGesture.dx) + 12 && Math.abs(tabSwipeGesture.dy) > 8) {
    tabSwipeGesture.cancelled = true;
    endLongPress();
    return;
  }
  if (Math.abs(tabSwipeGesture.dx) > 12) endLongPress();
  if (Math.abs(tabSwipeGesture.dx) > 12 && !pageSwipeNavState) {
    const direction = tabSwipeGesture.dx < 0 ? 1 : -1;
    beginPageSwipeNav(tabSwipeGesture.container, direction);
  }
  if (pageSwipeNavState) {
    const distance = Math.max(1, pageSwipeNavState.container.clientWidth * .18);
    setPageSwipeNavProgress(Math.abs(tabSwipeGesture.dx) / distance);
  }
}
function finishTabSwipe() {
  const gesture = tabSwipeGesture;
  tabSwipeGesture = null;
  if (!gesture) return;
  if (gesture.cancelled || Math.abs(gesture.dx) < 52 || Math.abs(gesture.dx) <= Math.abs(gesture.dy) + 12) {
    settlePageSwipeNav(false);
    clearPageSwipeNav();
    return;
  }
  const isToolRail = gesture.container.dataset.tabRail === 'tools';
  const isTicketFilterRail = gesture.container.dataset.tabRail === 'ticket-filters';
  const selector = isToolRail ? '[data-tool]' : isTicketFilterRail ? '[data-ticket-wallet-filter]' : '[data-feed-source]';
  const tabs = [...gesture.container.querySelectorAll(selector)];
  const currentIndex = tabs.findIndex((tab) => tab.classList.contains('active'));
  const nextIndex = currentIndex + (gesture.dx < 0 ? 1 : -1);
  if (currentIndex < 0 || nextIndex < 0 || nextIndex >= tabs.length) {
    settlePageSwipeNav(false);
    clearPageSwipeNav();
    return;
  }
  const nextTab = tabs[nextIndex];
  tabSwipeSuppressClickUntil = Date.now() + 420;
  settlePageSwipeNav(true);
  clearPageSwipeNav();
  if (isToolRail) selectTool(nextTab.dataset.tool);
  else if (isTicketFilterRail) applyTicketWalletFilter(nextTab.dataset.ticketWalletFilter, false);
  else selectHomeFeedSource(nextTab.dataset.feedSource);
  if (!isTicketFilterRail) requestAnimationFrame(() => gesture.container.querySelector('.active')?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' }));
}

function pageSwipeItems() {
  if (state.section === 'home') {
    return homeTabIds().map((id) => ({ kind: 'home', id }));
  }
  if (state.section === 'mine' && state.ticketWalletOpen && !state.ticketWalletEditorOpen && !state.ticketWalletMemoryDraft) {
    return Object.keys(TICKET_WALLET_CATEGORIES).map((id) => ({ kind: 'ticket-filter', id }));
  }
  if (state.section === 'tools') {
    // Keep swipe navigation in sync with the tabs that are actually rendered.
    // Hidden or disabled tools must not remain reachable through page swipes.
    return [...nav.querySelectorAll('.tool-tabs [data-tool]')].map((tab) => ({ kind: 'tool', id: tab.dataset.tool }));
  }
  return [];
}
function pageSwipeIndex(items) {
  const currentId = state.section === 'home' ? state.homeFeed.active : state.section === 'mine' && state.ticketWalletOpen ? state.ticketWalletTypeFilter : state.section === 'navigation' ? 'navigation' : state.tool;
  return items.findIndex((item) => item.id === currentId);
}
function pageSwipeTarget(event) {
  const main = event.target.closest('main');
  if (!main || event.pointerType === 'mouse' || pageSwipeAnimationToken) return null;
  if (state.section === 'mine' && state.ticketWalletOpen) return null;
  // Keep the global page-swipe gesture out of horizontal filter rails.
  // A calculator key tap remains a normal click unless the pointer actually
  // moves horizontally; once it becomes a page swipe, suppress the key click.
  if (state.section === 'mine' && state.ticketWalletOpen && (state.ticketWalletSelectedId || ticketWalletMapReturnContext)) return null;
  if (event.target.closest('[data-reader-surface], .reader-reference-shell, [data-reader-book-card], input, textarea, select, [contenteditable="true"], .display-history, [data-toggle-calc-history], .weather-card-list, .weather-days, .hourly-strip, .advice-strip, .weather-chart-scroll, .translation-history-list, .ticket-wallet-filter-scroll, .ticket-wallet-view-switcher, .ticket-wallet-template-options.is-airlines, .home-feed-category-tags, .dev-timestamp-world-result, .dev-timestamp-country-switcher, .dev-timestamp-country-matrix')) return null;
  if (event.target.closest('[data-swipe-row]')) return null;
  const items = pageSwipeItems();
  const index = pageSwipeIndex(items);
  if (index < 0 || items.length < 2) return null;
  return { main, items, index, pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, dx: 0, dy: 0, cancelled: false, dragging: false };
}
function beginPageSwipe(event) {
  pageSwipeGesture = pageSwipeTarget(event);
}
function pageSwipeMarkup(item) {
  if (item.kind === 'home') {
    const previousSource = state.homeFeed.active;
    state.homeFeed.active = item.id;
    const markup = renderHome();
    state.homeFeed.active = previousSource;
    return { tool: 'home', markup };
  }
  if (item.kind === 'ticket-filter') {
    const previousFilter = state.ticketWalletTypeFilter;
    state.ticketWalletTypeFilter = item.id;
    const markup = renderTicketWallet();
    state.ticketWalletTypeFilter = previousFilter;
    return { tool: 'mine', markup };
  }
  if (item.kind === 'ticket-view') {
    const previousView = state.ticketWalletView;
    state.ticketWalletView = item.id;
    const markup = renderTicketWallet();
    state.ticketWalletView = previousView;
    return { tool: 'mine', markup };
  }
  const previousTool = state.tool;
  state.tool = item.id;
  const renderers = { calculator, dev: developerTool, calendar, weather, convert, translate: translateConvertView, reader, navigation: renderNavigation };
  const markup = (renderers[item.id] || calculator)();
  state.tool = previousTool;
  return { tool: item.id, markup };
}
function ticketWalletPageSwipeBodyMarkup(markup) {
  const holder = document.createElement('div');
  holder.innerHTML = markup;
  const panel = holder.querySelector('[data-ticket-wallet-swipe-panel]');
  return panel ? panel.innerHTML : '';
}
function clearPageSwipeTrack() {
  pageSwipeAnimationGeneration += 1;
  pageSwipeAnimationToken = 0;
  const track = pageSwipeTrackState;
  const trackStage = track?.stage;
  if (trackStage && trackStage !== pageSwipeStage) {
    track.preview?.remove();
    trackStage.classList.remove('is-active', 'forward', 'backward', 'page-swipe-dragging', 'page-swipe-settling');
    trackStage.style.transform = '';
  } else {
    pageSwipeStage.querySelector('.page-swipe-preview')?.remove();
    pageSwipeStage.className = 'page-swipe-stage';
    pageSwipeStage.style.transform = '';
  }
  workspace.classList.remove('page-swipe-dragging', 'page-swipe-settling', 'page-swipe-direct-transition', 'page-swipe-direct-enter');
  workspace.style.transition = '';
  workspace.style.transform = '';
  document.body.classList.remove('page-swipe-reader-leaving');
  clearPageSwipeNav();
  pageSwipeTrackState = null;
}
function preparePageSwipeTrack(gesture, direction, explicitTarget = null) {
  const nextIndex = gesture.index + direction;
  if (!explicitTarget && (nextIndex < 0 || nextIndex >= gesture.items.length)) {
    clearPageSwipeTrack();
    return null;
  }
  const target = explicitTarget || gesture.items[nextIndex];
  if (pageSwipeTrackState?.target?.id === target.id && pageSwipeTrackState.direction === direction) return pageSwipeTrackState;
  clearPageSwipeTrack();
  if (state.section === 'tools' && state.tool === 'reader' && target.id !== 'reader') {
    // The reader stats bar is portaled outside the swipe stage. Hide it for
    // the transition so it cannot sit over the incoming tool's tab rail.
    document.body.classList.add('page-swipe-reader-leaving');
  }
  const rendered = pageSwipeMarkup(target);
  if (target.kind === 'ticket-filter' || target.kind === 'ticket-view') {
    const stage = workspace.querySelector('[data-ticket-wallet-swipe-stage]');
    const panel = stage?.querySelector('[data-ticket-wallet-swipe-panel]');
    if (!stage || !panel) return null;
    const preview = document.createElement('div');
    preview.className = 'ticket-wallet-page-swipe-panel ticket-wallet-page-swipe-preview';
    preview.setAttribute('aria-hidden', 'true');
    preview.innerHTML = ticketWalletPageSwipeBodyMarkup(rendered.markup);
    stage.appendChild(preview);
    const pageWidth = Math.max(1, panel.getBoundingClientRect().width || stage.getBoundingClientRect().width);
    stage.classList.add('is-active', direction === 1 ? 'forward' : 'backward');
    stage.style.transform = 'translate3d(' + (direction === 1 ? 0 : -pageWidth) + 'px, 0, 0)';
    const navContainer = target.kind === 'ticket-filter'
      ? workspace.querySelector('.ticket-wallet-filter-scroll')
      : workspace.querySelector('.ticket-wallet-view-switcher');
    const targetSelector = target.kind === 'ticket-filter' ? '[data-ticket-wallet-filter]' : '[data-ticket-wallet-view]';
    const targetNavTab = [...(navContainer?.querySelectorAll(targetSelector) || [])].find((tab) => tab.dataset[target.kind === 'ticket-filter' ? 'ticketWalletFilter' : 'ticketWalletView'] === target.id);
    pageSwipeTrackState = { target, direction, pageWidth, stage, preview, nav: beginPageSwipeNav(navContainer, direction, targetNavTab) };
    return pageSwipeTrackState;
  }
  const preview = document.createElement('section');
  preview.id = 'workspace';
  preview.className = 'workspace page-swipe-preview';
  preview.dataset.tool = rendered.tool;
  preview.setAttribute('aria-hidden', 'true');
  preview.innerHTML = rendered.markup;
  preview.scrollTop = workspace.scrollTop;
  pageSwipeStage.appendChild(preview);
  const pageWidth = Math.max(1, workspace.getBoundingClientRect().width);
  pageSwipeStage.classList.add('is-active', direction === 1 ? 'forward' : 'backward');
  pageSwipeStage.style.transform = 'translate3d(' + (direction === 1 ? 0 : -pageWidth) + 'px, 0, 0)';
  const navContainer = target.kind === 'tool' ? nav : target.kind === 'ticket-filter' ? workspace.querySelector('.ticket-wallet-filter-scroll') : homeSourceNav.querySelector('.feed-source-tabs');
  pageSwipeTrackState = { target, direction, pageWidth, nav: beginPageSwipeNav(navContainer, direction) };
  return pageSwipeTrackState;
}
function resetPageSwipeTransform() {
  if (pageSwipeTrackState) clearPageSwipeTrack();
  else {
    workspace.classList.remove('page-swipe-dragging', 'page-swipe-settling', 'page-swipe-direct-transition', 'page-swipe-direct-enter');
    workspace.style.transition = '';
    workspace.style.transform = '';
    clearPageSwipeNav();
  }
}
function settlePageSwipeBack() {
  const token = ++pageSwipeAnimationGeneration;
  pageSwipeAnimationToken = token;
  const track = pageSwipeTrackState;
  const swipeStage = track?.stage || pageSwipeStage;
  settlePageSwipeNav(false);
  if (track) {
    swipeStage.classList.remove('page-swipe-dragging');
    swipeStage.classList.add('page-swipe-settling');
    swipeStage.style.transform = 'translate3d(' + (track.direction === 1 ? 0 : -track.pageWidth) + 'px, 0, 0)';
  } else {
    workspace.classList.remove('page-swipe-dragging');
    workspace.classList.add('page-swipe-settling');
    workspace.style.transform = 'translate3d(0, 0, 0)';
  }
  window.setTimeout(() => {
    if (token !== pageSwipeAnimationGeneration) return;
    pageSwipeAnimationToken = 0;
    clearPageSwipeTrack();
  }, 300);
}
function selectPageSwipeItem(item) {
  if (item.kind === 'tool') return selectTool(item.id);
  if (item.kind === 'ticket-filter') return applyTicketWalletFilter(item.id, false);
  if (item.kind === 'ticket-view') return selectTicketWalletView(item.id, false);
  return selectHomeFeedSource(item.id);
}
function settleDirectToolPageSwipe(target, direction) {
  const token = ++pageSwipeAnimationGeneration;
  pageSwipeAnimationToken = token;
  const pageWidth = Math.max(1, workspace.getBoundingClientRect().width || window.innerWidth);
  const exitX = direction === 1 ? -pageWidth : pageWidth;
  const enterX = -exitX;
  settlePageSwipeNav(true);
  workspace.classList.remove('page-swipe-dragging', 'page-swipe-direct-enter');
  workspace.classList.add('page-swipe-settling', 'page-swipe-direct-transition');
  workspace.style.transition = '';
  workspace.style.transform = 'translate3d(' + exitX + 'px, 0, 0)';
  window.setTimeout(() => {
    if (token !== pageSwipeAnimationGeneration) return;
    workspace.classList.remove('page-swipe-settling', 'page-swipe-direct-transition');
    workspace.style.transition = 'none';
    workspace.style.transform = 'translate3d(' + enterX + 'px, 0, 0)';
    // Render the destination while it is offscreen, then slide it into place.
    selectPageSwipeItem(target);
    workspace.classList.add('page-swipe-direct-transition', 'page-swipe-direct-enter');
    workspace.style.transition = '';
    void workspace.offsetWidth;
    requestAnimationFrame(() => {
      if (token !== pageSwipeAnimationGeneration) return;
      workspace.style.transform = 'translate3d(0, 0, 0)';
    });
    window.setTimeout(() => {
      if (token !== pageSwipeAnimationGeneration) return;
      pageSwipeAnimationToken = 0;
      clearPageSwipeTrack();
    }, 320);
  }, 300);
}
function settlePageSwipe(target, direction, navAlreadySettling = false) {
  const token = ++pageSwipeAnimationGeneration;
  pageSwipeAnimationToken = token;
  const track = pageSwipeTrackState;
  if (!track) return settlePageSwipeBack();
  const swipeStage = track.stage || pageSwipeStage;
  if (!navAlreadySettling) settlePageSwipeNav(true);
  swipeStage.classList.remove('page-swipe-dragging');
  swipeStage.classList.add('page-swipe-settling');
  swipeStage.style.transform = 'translate3d(' + (direction === 1 ? -track.pageWidth : 0) + 'px, 0, 0)';
  window.setTimeout(() => {
    if (token !== pageSwipeAnimationGeneration) return;
    pageSwipeAnimationToken = 0;
    clearPageSwipeTrack();
    selectPageSwipeItem(target);
  }, 300);
}
function updatePageSwipe(event) {
  const gesture = pageSwipeGesture;
  if (!gesture || (gesture.pointerId != null && event.pointerId !== gesture.pointerId)) return;
  // Navigation cards keep their long-press reorder gesture; once it arms,
  // let the card drag own the pointer instead of changing pages.
  if (state.section === 'tools' && state.tool === 'navigation' && (navigationDrag?.longPressed || navigationDrag?.active)) {
    gesture.cancelled = true;
    resetPageSwipeTransform();
    return;
  }
  gesture.dx = event.clientX - gesture.startX;
  gesture.dy = event.clientY - gesture.startY;
  if (Math.abs(gesture.dy) > Math.abs(gesture.dx) + 10 && Math.abs(gesture.dy) > 8) {
    gesture.cancelled = true;
    endLongPress();
    resetPageSwipeTransform();
    return;
  }
  if (Math.abs(gesture.dx) <= 10 || Math.abs(gesture.dx) <= Math.abs(gesture.dy) + 8) return;
  gesture.dragging = true;
  endLongPress();
  if (event.cancelable) event.preventDefault();
  const direction = gesture.dx < 0 ? 1 : -1;
  const nextItem = gesture.items[gesture.index + direction];
  if (state.section === 'tools' && nextItem && (state.tool === 'dev' || nextItem.id === 'dev')) {
    if (!gesture.directTarget && (pageSwipeTrackState || pageSwipeStage.classList.contains('is-active'))) clearPageSwipeTrack();
    gesture.directTarget = nextItem;
    if (gesture.directDirection !== direction) {
      gesture.directDirection = direction;
      gesture.nav = beginPageSwipeNav(nav, direction);
    }
    const threshold = Math.max(56, Math.min(112, window.innerWidth * 0.18));
    setPageSwipeNavProgress(Math.abs(gesture.dx) / Math.min(threshold, gesture.nav?.navDistance || threshold));
    workspace.classList.remove('page-swipe-settling', 'page-swipe-direct-enter');
    workspace.classList.add('page-swipe-dragging', 'page-swipe-direct-transition');
    workspace.style.transition = 'none';
    workspace.style.transform = 'translate3d(' + gesture.dx + 'px, 0, 0)';
    return;
  }
  gesture.directTarget = null;
  if (gesture.directDirection) { clearPageSwipeTrack(); gesture.directDirection = 0; }
  const track = preparePageSwipeTrack(gesture, direction);
  if (!track) {
    const visualDx = gesture.dx * 0.2;
    workspace.classList.add('page-swipe-dragging');
    workspace.style.transform = 'translate3d(' + visualDx + 'px, 0, 0)';
    return;
  }
  const swipeStage = track.stage || pageSwipeStage;
  swipeStage.classList.add('page-swipe-dragging');
  const baseOffset = direction === 1 ? 0 : -track.pageWidth;
  swipeStage.style.transform = 'translate3d(' + (baseOffset + gesture.dx) + 'px, 0, 0)';
  const swipeThreshold = Math.max(56, Math.min(112, window.innerWidth * 0.18));
  const indicatorDistance = Math.min(swipeThreshold, track.nav?.navDistance || swipeThreshold);
  setPageSwipeNavProgress(Math.abs(gesture.dx) / indicatorDistance);
}
function finishPageSwipe(event) {
  const gesture = pageSwipeGesture;
  pageSwipeGesture = null;
  if (!gesture || (gesture.pointerId != null && event.pointerId !== gesture.pointerId)) return;
  if (gesture.cancelled || !gesture.dragging) return;
  pageSwipeSuppressClickUntil = Date.now() + 460;
  tabSwipeSuppressClickUntil = pageSwipeSuppressClickUntil;
  const direction = gesture.dx < 0 ? 1 : -1;
  const distance = Math.abs(gesture.dx);
  const threshold = Math.max(56, Math.min(112, window.innerWidth * 0.18));
  const nextItem = gesture.items[gesture.index + direction];
  if (state.section === 'tools' && nextItem && (state.tool === 'dev' || nextItem.id === 'dev')) {
    const committed = distance >= threshold;
    if (committed) settleDirectToolPageSwipe(nextItem, direction);
    else settlePageSwipeBack();
    return;
  }
  const track = pageSwipeTrackState;
  const target = track?.direction === direction && distance >= threshold ? track.target : null;
  if (target) settlePageSwipe(target, direction);
  else settlePageSwipeBack();
}

function beginHomeFeedPull(event) {
  if (state.section !== 'home' || event.pointerType === 'mouse' || homeFeedHasRequests() || appScrollTop() > 1) return;
  if (!event.target.closest('#workspace[data-tool="home"]') || event.target.closest('button, a, input, select, textarea, [contenteditable="true"]')) return;
  homePullGesture = { pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, distance: 0, cancelled: false };
}
function updateHomeFeedPull(event) {
  const gesture = homePullGesture;
  if (!gesture || (gesture.pointerId != null && event.pointerId !== gesture.pointerId)) return;
  const dx = event.clientX - gesture.startX;
  const dy = event.clientY - gesture.startY;
  if (dy <= 0 || Math.abs(dx) > Math.abs(dy) + 12) { gesture.cancelled = true; return; }
  gesture.distance = Math.min(76, Math.max(0, (dy - 4) * .48));
  if (gesture.distance < 2) return;
  workspace.style.setProperty('--feed-pull-distance', gesture.distance + 'px');
  workspace.classList.add('feed-pulling');
  if (event.cancelable) event.preventDefault();
}
function finishHomeFeedPull(event) {
  const gesture = homePullGesture;
  homePullGesture = null;
  if (!gesture || (gesture.pointerId != null && event.pointerId !== gesture.pointerId)) return;
  const shouldRefresh = !gesture.cancelled && gesture.distance >= 42 && state.section === 'home' && !homeFeedHasRequests();
  workspace.classList.remove('feed-pulling');
  workspace.style.removeProperty('--feed-pull-distance');
  if (shouldRefresh) loadHomeFeeds(true);
}

workspace.addEventListener('pointerdown', (event) => {
  const row = event.target.closest('[data-swipe-row]');
  if (!row || event.target.closest('.swipe-delete, [data-edit-event], [data-delete-event]')) {
    if (!row) $$('.swipe-row.swiped').forEach((item) => item.classList.remove('swiped'));
    swipeGesture = null;
    return;
  }
  const ticketCard = event.target.closest('[data-ticket-wallet-card]');
  const ticketWalletEditTarget = event.target.closest('button, a, [data-ticket-wallet-edit-field], [data-ticket-wallet-edit], [data-ticket-wallet-original], [data-ticket-wallet-apple], [data-ticket-wallet-delete]');
  const ticketWalletId = ticketCard && (!ticketWalletEditTarget || state.ticketWalletSelectedId !== ticketCard.dataset.ticketWalletCard) ? ticketCard.dataset.ticketWalletCard : '';
  swipeGesture = { row, ticketWalletId, calendarEvent: row.hasAttribute('data-calendar-event-row'), startX: event.clientX, startY: event.clientY, dx: 0, dy: 0, dragging: false, ticketVertical: false, cancelled: false };
});
function ticketWalletDetailReturnMotion(shell, detail, selectedId) {
  const selectedRow = shell?.querySelector('.ticket-wallet-detail-row');
  const returnStack = detail?.querySelector('.ticket-wallet-return-pack-stack');
  if (!selectedRow || !returnStack) return null;
  const visibleRecords = ticketWalletFilteredRecords(ticketWalletDisplayRecords(state.ticketWallet));
  const selectedIndex = visibleRecords.findIndex((record) => record.id === selectedId);
  if (selectedIndex < 0) return null;
  const startRect = selectedRow.getBoundingClientRect();
  const stackRect = returnStack.getBoundingClientRect();
  const stackStyle = getComputedStyle(returnStack);
  const step = parseFloat(stackStyle.getPropertyValue('--ticket-stack-step')) || ticketWalletStackPeek(visibleRecords.length);
  const paddingTop = parseFloat(stackStyle.paddingTop) || 0;
  const paddingLeft = parseFloat(stackStyle.paddingLeft) || 0;
  // Every row shares the stack origin. Keep the moving row in that stack for
  // the entire return, so the animation's final transform already is its CSS
  // resting position and the handoff does not reparent or redraw the ticket.
  const originLeft = stackRect.left + paddingLeft;
  const originTop = stackRect.top + paddingTop;
  const fromX = startRect.left - originLeft;
  const fromY = startRect.top - originTop;
  const toY = selectedIndex * step;
  const distance = Math.hypot(fromX, toY - fromY);
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  return {
    index: selectedIndex,
    count: visibleRecords.length,
    height: startRect.height,
    fromX,
    fromY,
    toY,
    duration: reducedMotion ? 0 : Math.round(Math.max(200, Math.min(300, 180 + distance * .25))),
  };
}
function returnTicketWalletToPack(animate = true) {
  const selectedId = state.ticketWalletSelectedId;
  if (!selectedId) return false;
  if (ticketWalletDetailClosingId) return true;
  const detail = document.querySelector('[data-ticket-wallet-detail]');
  if (!animate || !detail) {
    state.ticketWalletSelectedId = '';
    render();
    return true;
  }
  const shell = detail.querySelector('.ticket-wallet-detail-card-shell');
  const selectedRow = shell?.querySelector('.ticket-wallet-detail-row');
  const returnStack = detail.querySelector('.ticket-wallet-return-pack-stack');
  // Measure while the return stack is still hidden, before changing styles.
  // The same card node will move into the stack before it is revealed. That
  // lets the return end in its real pack slot without a last-frame reparent.
  const motion = ticketWalletDetailReturnMotion(shell, detail, selectedId);
  if (!motion || !selectedRow || !returnStack) {
    state.ticketWalletSelectedId = '';
    render();
    return true;
  }
  ticketWalletDetailClosingId = selectedId;
  convertTicketWalletDetailRowToPack(selectedRow);
  selectedRow.classList.add('ticket-wallet-returning-row');
  selectedRow.style.setProperty('--ticket-stack-index', String(motion.index));
  shell.style.height = motion.height + 'px';
  const insertBefore = Array.from(returnStack.children).find((row) => Number(row.style.getPropertyValue('--ticket-stack-index')) > motion.index);
  returnStack.insertBefore(selectedRow, insertBefore || null);
  returnStack.style.setProperty('--ticket-stack-count', String(motion.count));
  detail.classList.add('is-closing');
  detail.setAttribute('aria-busy', 'true');
  window.clearTimeout(ticketWalletDetailClosingTimer);
  const finish = () => {
    if (ticketWalletDetailClosingId !== selectedId) return;
    // Exposing the prepared stack changes the detail section's content height.
    // Hold the current scroll position through that single DOM handoff.
    const scrollElement = appScrollElement();
    const scrollTopBeforeHandoff = appScrollTop();
    const previousOverflowAnchor = scrollElement?.style.overflowAnchor || '';
    if (scrollElement) scrollElement.style.overflowAnchor = 'none';
    const restoreWalletScroll = (restoreAnchor = false) => {
      if (!scrollElement?.isConnected) return;
      // Avoid reading scrollHeight/clientHeight here: those reads can force a
      // full layout during the final pack handoff.
      if (Math.abs(appScrollTop() - scrollTopBeforeHandoff) > 1) scrollAppTo(scrollTopBeforeHandoff, 'instant');
      if (restoreAnchor) scrollElement.style.overflowAnchor = previousOverflowAnchor;
    };
    ticketWalletDetailClosingCleanup?.();
    ticketWalletDetailClosingTimer = 0;
    ticketWalletDetailClosingId = '';
    if (state.ticketWalletSelectedId !== selectedId) {
      if (scrollElement) scrollElement.style.overflowAnchor = previousOverflowAnchor;
      return;
    }
    state.ticketWalletSelectedId = '';
    // The detail view already contains the complete return stack underneath
    // the moving card. Rebuilding the whole workspace here makes Safari
    // synchronously recreate every filter, control, and ticket SVG on the
    // animation's last frame, which is the visible hitch in the close video.
    // Replace only this view with the settled pack so the surrounding page
    // and its layout stay intact.
    const panel = detail.closest('[data-ticket-wallet-swipe-panel]');
    const canReplaceInPlace = panel && detail.isConnected && state.section === 'mine' && state.ticketWalletOpen && state.ticketWalletView === 'tickets';
    if (canReplaceInPlace) {
      const visibleTickets = ticketWalletFilteredRecords(ticketWalletDisplayRecords(state.ticketWallet));
      const returnStack = detail.querySelector('.ticket-wallet-return-pack-stack');
      if (visibleTickets.length && returnStack && selectedRow.isConnected && selectedRow.parentElement === returnStack) {
        // The moving card is already at its indexed stack position. Only
        // expose that prepared stack; do not rebuild or move the card here.
        returnStack.classList.remove('ticket-wallet-return-pack-stack');
        returnStack.style.setProperty('--ticket-stack-count', String(visibleTickets.length));
        detail.replaceWith(returnStack);
        // Restore once now and once before the next paint. This also covers
        // engines that apply their scroll-anchor adjustment after the DOM
        // mutation has completed.
        restoreWalletScroll();
        window.requestAnimationFrame(() => restoreWalletScroll(true));
        return;
      }
    }
    render();
    restoreWalletScroll();
    window.requestAnimationFrame(() => restoreWalletScroll(true));
  };
  let fallbackTransitionEnd = null;
  let fallbackFrame = 0;
  const fromTransform = 'translate3d(' + motion.fromX + 'px, ' + motion.fromY + 'px, 0)';
  const toTransform = 'translate3d(0, ' + motion.toY + 'px, 0)';
  const easing = 'cubic-bezier(.22, .61, .36, 1)';
  ticketWalletDetailClosingAnimation = selectedRow.animate?.([
    { transform: fromTransform },
    { transform: toTransform },
  ], { duration: motion.duration, easing, fill: 'forwards' }) || null;
  if (ticketWalletDetailClosingAnimation) ticketWalletDetailClosingAnimation.onfinish = finish;
  else {
    selectedRow.style.transition = 'none';
    selectedRow.style.transform = fromTransform;
    void selectedRow.offsetWidth;
    selectedRow.style.transition = 'transform ' + motion.duration + 'ms ' + easing;
    fallbackTransitionEnd = (event) => { if (event.target === selectedRow && event.propertyName === 'transform') finish(); };
    selectedRow.addEventListener('transitionend', fallbackTransitionEnd);
    fallbackFrame = window.requestAnimationFrame(() => { selectedRow.style.transform = toTransform; });
  }
  ticketWalletDetailClosingCleanup = () => {
    if (ticketWalletDetailClosingAnimation) {
      ticketWalletDetailClosingAnimation.onfinish = null;
      ticketWalletDetailClosingAnimation.cancel();
      ticketWalletDetailClosingAnimation = null;
    }
    if (fallbackFrame) window.cancelAnimationFrame(fallbackFrame);
    if (fallbackTransitionEnd) selectedRow.removeEventListener('transitionend', fallbackTransitionEnd);
    selectedRow.style.removeProperty('transition');
    selectedRow.style.removeProperty('transform');
    selectedRow.classList.remove('ticket-wallet-returning-row');
    shell.style.removeProperty('height');
    window.clearTimeout(ticketWalletDetailClosingTimer);
    ticketWalletDetailClosingCleanup = null;
  };
  ticketWalletDetailClosingTimer = window.setTimeout(finish, motion.duration + 140);
  return true;
}
function finishTicketWalletVerticalGesture(gesture) {
  if (!gesture || gesture.cancelled || !gesture.ticketWalletId || !gesture.ticketVertical) return false;
  if (gesture.dy >= -52 || Math.abs(gesture.dy) <= Math.abs(gesture.dx) + 12) return false;
  if (state.ticketWalletSelectedId !== gesture.ticketWalletId) return false;
  returnTicketWalletToPack(true);
  swipeSuppressClickUntil = Date.now() + 500;
  return true;
}
function convertTicketWalletDetailRowToPack(row) {
  if (!row) return;
  row.classList.remove('ticket-wallet-detail-row');
  row.setAttribute('data-ticket-wallet-pack-row', 'true');
  row.querySelector('.ticket-wallet-swipe-actions')?.remove();
  row.querySelectorAll('[data-ticket-wallet-edit-field]').forEach((target) => {
    target.removeAttribute('data-ticket-wallet-id');
    target.removeAttribute('data-ticket-wallet-edit-field');
    target.removeAttribute('role');
    target.removeAttribute('tabindex');
    target.removeAttribute('aria-label');
    target.classList.remove('ticket-edit-target', 'ticket-wallet-physical-edit-target');
    target.querySelector('title')?.remove();
  });
}
function finishTicketWalletTapGesture(gesture) {
  if (!gesture || gesture.cancelled || gesture.dragging || gesture.ticketVertical || !gesture.ticketWalletId) return false;
  if (Math.max(Math.abs(gesture.dx), Math.abs(gesture.dy)) > 12) return false;
  if (state.ticketWalletSelectedId === gesture.ticketWalletId) return false;
  state.ticketWalletSelectedId = gesture.ticketWalletId;
  // iOS Safari can dispatch the synthetic click after the touchend render.
  // Keep it suppressed long enough that it cannot land on the newly moved
  // ticket's SVG edit target.
  swipeSuppressClickUntil = Date.now() + 1000;
  ticketWalletSuppressSyntheticClick = true;
  ticketWalletSyntheticClickPoint = { x: gesture.startX, y: gesture.startY, expiresAt: Date.now() + 5000 };
  window.setTimeout(() => { ticketWalletSuppressSyntheticClick = false; ticketWalletSyntheticClickPoint = null; }, 5000);
  // Render on the next frame so the synthetic click generated by Safari still
  // resolves against the original ticket, instead of a newly moved SVG field.
  window.requestAnimationFrame(() => {
    if (state.ticketWalletSelectedId === gesture.ticketWalletId) render();
  });
  return true;
}
function ticketWalletMatchesSyntheticClick(event) {
  const point = ticketWalletSyntheticClickPoint;
  return Boolean(ticketWalletSuppressSyntheticClick && point && Date.now() < point.expiresAt && Number.isFinite(event.clientX) && Number.isFinite(event.clientY) && Math.hypot(event.clientX - point.x, event.clientY - point.y) <= 28);
}
function finishTicketWalletHorizontalGesture(gesture) {
  if (gesture?.calendarEvent) {
    const isOpen = gesture.row.classList.contains('swiped');
    if (gesture.dx < -42 && Math.abs(gesture.dx) > Math.abs(gesture.dy) + 10) {
      $$('.calendar-event-swipe-row.swiped').forEach((row) => { if (row !== gesture.row) row.classList.remove('swiped'); });
      gesture.row.classList.add('swiped');
      swipeSuppressClickUntil = Date.now() + 250;
      return true;
    }
    if (gesture.dx > 28 && Math.abs(gesture.dx) > Math.abs(gesture.dy) + 8 && isOpen) {
      gesture.row.classList.remove('swiped');
      swipeSuppressClickUntil = Date.now() + 250;
      return true;
    }
    return false;
  }
  if (!gesture?.ticketWalletId) {
    if (!gesture?.row?.hasAttribute('data-swipe-row')) return false;
    const isOpen = gesture.row.classList.contains('swiped');
    if (gesture.dx < -42 && Math.abs(gesture.dx) > Math.abs(gesture.dy) + 10) {
      $$('.swipe-row.swiped').forEach((row) => { if (row !== gesture.row) row.classList.remove('swiped'); });
      gesture.row.classList.add('swiped');
      swipeSuppressClickUntil = Date.now() + 300;
      return true;
    }
    if (gesture.dx > 28 && Math.abs(gesture.dx) > Math.abs(gesture.dy) + 8 && isOpen) {
      gesture.row.classList.remove('swiped');
      swipeSuppressClickUntil = Date.now() + 250;
      return true;
    }
    return false;
  }
  const isPackRow = gesture.row.dataset.ticketWalletPackRow === 'true';
  if (isPackRow) {
    if (Math.abs(gesture.dx) > 14 && Math.abs(gesture.dx) > Math.abs(gesture.dy) + 8) {
      swipeSuppressClickUntil = Date.now() + 350;
      return true;
    }
    return false;
  }
  if (gesture.dx < -52 && Math.abs(gesture.dx) > Math.abs(gesture.dy) + 12) {
    $$('.swipe-row.swiped').forEach((row) => { if (row !== gesture.row) row.classList.remove('swiped'); });
    gesture.row.classList.add('swiped');
    swipeSuppressClickUntil = Date.now() + 350;
    return true;
  }
  if (gesture.dx > 24 && Math.abs(gesture.dx) > Math.abs(gesture.dy) + 8) {
    gesture.row.classList.remove('swiped');
    return true;
  }
  return false;
}
function updateTicketWalletTouchGesture(event) {
  const gesture = swipeGesture;
  const touch = event.touches?.[0];
  const reorderDrag = ticketWalletReorder;
  if (touch && reorderDrag?.longPressed) {
    if (event.cancelable) event.preventDefault();
    queueTicketWalletReorderPosition(touch.clientX, touch.clientY);
    return;
  }
  if (!gesture || !touch) return;
  gesture.dx = touch.clientX - gesture.startX;
  gesture.dy = touch.clientY - gesture.startY;
  if (gesture.calendarEvent) {
    if (Math.abs(gesture.dy) > Math.abs(gesture.dx) + 10 && Math.abs(gesture.dy) > 8) gesture.cancelled = true;
    return;
  }
  if (!gesture.ticketWalletId) return;
  if (Math.abs(gesture.dy) > Math.abs(gesture.dx) + 10 && Math.abs(gesture.dy) > 8) {
    gesture.ticketVertical = true;
    // Safari may cancel the pointer stream as soon as the page claims the
    // vertical pan. Keep receiving touch events so the intended card gesture
    // can still be committed on touchend.
    if (Math.abs(gesture.dy) > 14 && event.cancelable) event.preventDefault();
  }
}
function finishTicketWalletTouchGesture(event) {
  const gesture = swipeGesture;
  if (!gesture?.ticketWalletId && !gesture?.calendarEvent) return;
  const touch = event.changedTouches?.[0];
  if (touch) {
    gesture.dx = touch.clientX - gesture.startX;
    gesture.dy = touch.clientY - gesture.startY;
  }
  swipeGesture = null;
  if (gesture.calendarEvent) { finishTicketWalletHorizontalGesture(gesture); return; }
  if (finishTicketWalletVerticalGesture(gesture)) return;
  if (finishTicketWalletTapGesture(gesture)) return;
  finishTicketWalletHorizontalGesture(gesture);
}
const TICKET_WALLET_REORDER_HOLD_MS = 430;
const TICKET_WALLET_REORDER_MOVE_TOLERANCE = 12;
function ticketWalletReorderRows(stack) {
  return stack ? Array.from(stack.children).filter((row) => row.matches('[data-ticket-wallet-pack-row="true"]')) : [];
}
function ticketWalletReorderEnabled() {
  return state.section === 'mine' && state.ticketWalletOpen && state.ticketWalletView === 'tickets' && !state.ticketWalletSelectedId && !state.ticketWalletEditorOpen && !state.ticketWalletMemoryDraft;
}
function clearTicketWalletReorderTarget(row) {
  const target = ticketWalletReorderTargetRow;
  if (!target || (row && target !== row)) return;
  window.clearTimeout(ticketWalletReorderRevealTimer);
  ticketWalletReorderRevealTimer = 0;
  target.classList.remove('ticket-wallet-reorder-armed');
  ticketWalletReorderTargetRow = null;
}
function clearTicketWalletReorderStyles(drag) {
  if (!drag?.stack) return;
  drag.stack.classList.remove('ticket-wallet-reorder-active');
  drag.rows.forEach((row) => {
    row.classList.remove('ticket-wallet-reorder-dragging', 'ticket-wallet-reorder-settling', 'ticket-wallet-reorder-shifted');
    row.style.removeProperty('--ticket-reorder-offset');
  });
}
function ticketWalletReorderSlot(drag, projectedCenter) {
  const otherRows = drag.rows.filter((row) => row !== drag.row);
  let slot = 0;
  for (const row of otherRows) {
    const index = drag.rows.indexOf(row);
    if (projectedCenter > drag.centers[index]) slot += 1;
  }
  return Math.max(0, Math.min(drag.rows.length - 1, slot));
}
function applyTicketWalletReorderPositions(drag, settling = false) {
  if (!drag?.rows?.length) return;
  const offsets = TicketWalletLayout.reorderOffsets(drag.startIndex, drag.currentIndex, drag.centers, drag.deltaY, settling);
  drag.rows.forEach((row, index) => {
    const offset = offsets[index] || 0;
    row.style.setProperty('--ticket-reorder-offset', offset + 'px');
    row.classList.toggle('ticket-wallet-reorder-shifted', index !== drag.startIndex && offset !== 0);
  });
}
function armTicketWalletReorder(drag) {
  if (!drag || ticketWalletReorder !== drag || !ticketWalletReorderEnabled()) return;
  window.clearTimeout(drag.timer);
  clearTicketWalletReorderTarget();
  drag.longPressed = true;
  ticketWalletReorderTargetRow = drag.row;
  drag.row.classList.add('ticket-wallet-reorder-armed');
  ticketWalletReorderRevealTimer = 0;
  try { if (drag.pointerId != null) drag.row.setPointerCapture?.(drag.pointerId); } catch {}
  swipeGesture = null;
  try { navigator.vibrate?.(8); } catch {}
}
function activateTicketWalletReorder(drag) {
  if (!drag || ticketWalletReorder !== drag || !ticketWalletReorderEnabled()) return;
  drag.active = true;
  drag.deltaY = 0;
  drag.stack.classList.add('ticket-wallet-reorder-active');
  drag.row.classList.add('ticket-wallet-reorder-dragging');
  try { if (drag.pointerId != null) drag.row.setPointerCapture?.(drag.pointerId); } catch {}
  swipeGesture = null;
}
function beginTicketWalletReorder(event) {
  if (!ticketWalletReorderEnabled() || !event.isPrimary || (event.button != null && event.button !== 0)) return;
  const card = event.target.closest('[data-ticket-wallet-card]');
  const row = card?.closest('.ticket-wallet-stack > [data-ticket-wallet-pack-row="true"]');
  if (!card || !row) {
    clearTicketWalletReorderTarget();
    return;
  }
  const stack = row.closest('.ticket-wallet-stack');
  const rows = ticketWalletReorderRows(stack);
  if (!stack || rows.length < 2) return;
  const alreadyArmed = ticketWalletReorderTargetRow === row;
  if (!alreadyArmed) clearTicketWalletReorderTarget();
  else {
    window.clearTimeout(ticketWalletReorderRevealTimer);
    ticketWalletReorderRevealTimer = 0;
  }
  const startIndex = rows.indexOf(row);
  const rects = rows.map((item) => item.getBoundingClientRect());
  const stepValue = parseFloat(getComputedStyle(stack).getPropertyValue('--ticket-stack-step')) || 20;
  const drag = {
    stack, row, rows, pointerId: event.pointerId,
    startX: event.clientX, startY: event.clientY,
    startIndex, currentIndex: startIndex,
    centers: rects.map((rect) => rect.top + rect.height / 2),
    step: Math.max(1, stepValue), deltaY: 0,
    active: false, moved: false, longPressed: alreadyArmed, timer: 0
  };
  ticketWalletReorder = drag;
  if (alreadyArmed) {
    try { if (drag.pointerId != null) row.setPointerCapture?.(drag.pointerId); } catch {}
  }
  if (!alreadyArmed) drag.timer = window.setTimeout(() => armTicketWalletReorder(drag), TICKET_WALLET_REORDER_HOLD_MS);
}
function updateTicketWalletReorderAtPoint(clientX, clientY) {
  const drag = ticketWalletReorder;
  if (!drag) return;
  const dx = clientX - drag.startX;
  const dy = clientY - drag.startY;
  if (!drag.active) {
    if (!drag.longPressed) {
      if (Math.hypot(dx, dy) > TICKET_WALLET_REORDER_MOVE_TOLERANCE) {
        clearTimeout(drag.timer);
        ticketWalletReorder = null;
      }
      return;
    }
    if (Math.hypot(dx, dy) < 5) return;
    activateTicketWalletReorder(drag);
    if (!drag.active) return;
  }
  drag.deltaY = dy;
  drag.moved = drag.moved || Math.abs(dy) > 4;
  drag.currentIndex = ticketWalletReorderSlot(drag, drag.centers[drag.startIndex] + dy);
  applyTicketWalletReorderPositions(drag);
}
function queueTicketWalletReorderPosition(clientX, clientY) {
  ticketWalletReorderPoint = { x: clientX, y: clientY };
  if (ticketWalletReorderFrame) return;
  ticketWalletReorderFrame = window.requestAnimationFrame(() => {
    ticketWalletReorderFrame = 0;
    const point = ticketWalletReorderPoint;
    ticketWalletReorderPoint = null;
    if (point) updateTicketWalletReorderAtPoint(point.x, point.y);
  });
}
function flushTicketWalletReorderPosition(clientX, clientY) {
  if (ticketWalletReorderFrame) window.cancelAnimationFrame(ticketWalletReorderFrame);
  ticketWalletReorderFrame = 0;
  const point = Number.isFinite(clientX) && Number.isFinite(clientY)
    ? { x: clientX, y: clientY }
    : ticketWalletReorderPoint;
  ticketWalletReorderPoint = null;
  if (point) updateTicketWalletReorderAtPoint(point.x, point.y);
}
function clearTicketWalletReorderPosition() {
  if (ticketWalletReorderFrame) window.cancelAnimationFrame(ticketWalletReorderFrame);
  ticketWalletReorderFrame = 0;
  ticketWalletReorderPoint = null;
}
function updateTicketWalletReorder(event) {
  const drag = ticketWalletReorder;
  if (!drag || (drag.pointerId != null && event.pointerId !== drag.pointerId)) return;
  if (!drag.active && !drag.longPressed) {
    if (Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) > TICKET_WALLET_REORDER_MOVE_TOLERANCE) {
      clearTimeout(drag.timer);
      ticketWalletReorder = null;
      clearTicketWalletReorderPosition();
    }
    return;
  }
  if (event.cancelable) event.preventDefault();
  queueTicketWalletReorderPosition(event.clientX, event.clientY);
}
function commitTicketWalletReorder(drag) {
  if (!drag?.rows?.length) return;
  const visibleRecords = ticketWalletFilteredRecords(ticketWalletDisplayRecords(state.ticketWallet));
  const visibleIds = new Set(visibleRecords.map((record) => record.id));
  const ids = drag.rows.map((row) => row.querySelector('[data-ticket-wallet-card]')?.dataset.ticketWalletCard).filter((id) => id && visibleIds.has(id));
  const movedId = ids.splice(drag.startIndex, 1)[0];
  if (!movedId) return;
  ids.splice(drag.currentIndex, 0, movedId);
  const stackIds = new Set(drag.rows.map((row) => row.querySelector('[data-ticket-wallet-card]')?.dataset.ticketWalletCard).filter((id) => id && visibleIds.has(id)));
  const recordById = new Map(visibleRecords.map((record) => [record.id, record]));
  const reorderedStack = ids.map((id) => recordById.get(id)).filter(Boolean);
  let stackCursor = 0;
  const reorderedVisible = visibleRecords.map((record) => stackIds.has(record.id) ? reorderedStack[stackCursor++] : record);
  let visibleCursor = 0;
  state.ticketWallet = state.ticketWallet.map((record) => visibleIds.has(record.id) ? reorderedVisible[visibleCursor++] : record);
  state.ticketWalletDisplayOrder = state.ticketWallet.map((record) => record.id);
  saveTicketWallet();
  saveTicketWalletDisplayOrder();
}
function settleTicketWalletReorderDom(drag) {
  if (!drag?.stack?.isConnected || !drag.rows?.length) return;
  const orderedRows = [...drag.rows];
  const [movedRow] = orderedRows.splice(drag.startIndex, 1);
  if (movedRow) orderedRows.splice(drag.currentIndex, 0, movedRow);
  const fragment = document.createDocumentFragment();
  orderedRows.forEach((row, index) => {
    row.style.setProperty('--ticket-stack-index', String(index));
    fragment.appendChild(row);
  });
  drag.stack.appendChild(fragment);
  // The rows already reached these positions during the drop animation. Swap
  // their stack indices and remove the temporary offsets in the same frame,
  // so their ticket SVGs can be reused without rebuilding the whole wallet.
  clearTicketWalletReorderStyles(drag);
}
function finishTicketWalletReorder(event) {
  const drag = ticketWalletReorder;
  if (!drag || (drag.pointerId != null && event.pointerId !== drag.pointerId)) return false;
  clearTimeout(drag.timer);
  if (drag.active || drag.longPressed) flushTicketWalletReorderPosition(event.clientX, event.clientY);
  else clearTicketWalletReorderPosition();
  ticketWalletReorder = null;
  if (!drag.active) {
    if (!drag.longPressed) return false;
    ticketWalletReorderSuppressClickUntil = Date.now() + 900;
    ticketWalletReorderRevealTimer = window.setTimeout(() => clearTicketWalletReorderTarget(drag.row), 9000);
    return true;
  }
  if (event.cancelable) event.preventDefault();
  if (!drag.moved || drag.currentIndex === drag.startIndex) {
    clearTicketWalletReorderStyles(drag);
    clearTicketWalletReorderTarget(drag.row);
    ticketWalletReorderSuppressClickUntil = Date.now() + 900;
    return true;
  }
  clearTicketWalletReorderTarget(drag.row);
  ticketWalletReorderSuppressClickUntil = Date.now() + 900;
  drag.stack.classList.add('ticket-wallet-reorder-active');
  drag.row.classList.remove('ticket-wallet-reorder-dragging');
  drag.row.classList.add('ticket-wallet-reorder-settling');
  applyTicketWalletReorderPositions(drag, true);
  commitTicketWalletReorder(drag);
  window.setTimeout(() => {
    settleTicketWalletReorderDom(drag);
    clearTicketWalletReorderTarget(drag.row);
    toast(state.language === 'en' ? 'Ticket order saved' : '票据顺序已保存');
  }, 190);
  return true;
}
function cancelTicketWalletReorder() {
  const drag = ticketWalletReorder;
  clearTicketWalletReorderPosition();
  if (!drag) return;
  clearTimeout(drag.timer);
  ticketWalletReorder = null;
  clearTicketWalletReorderStyles(drag);
  clearTicketWalletReorderTarget(drag.row);
}
workspace.addEventListener('pointerdown', beginTicketWalletReorder, true);
workspace.addEventListener('contextmenu', (event) => {
  if (event.target.closest('.ticket-wallet-stack > [data-ticket-wallet-pack-row="true"]')) event.preventDefault();
}, true);
workspace.addEventListener('touchstart', (event) => {
  if (swipeGesture || event.target.closest('.swipe-delete, [data-edit-event], [data-delete-event]')) return;
  const row = event.target.closest('[data-swipe-row]');
  const calendarEventRow = event.target.closest('[data-calendar-event-row]');
  const ticketCard = event.target.closest('[data-ticket-wallet-card]');
  const ticketWalletEditTarget = event.target.closest('button, a, [data-ticket-wallet-edit-field], [data-ticket-wallet-edit], [data-ticket-wallet-original], [data-ticket-wallet-apple], [data-ticket-wallet-delete]');
  if (!row) return;
  const touch = event.touches?.[0];
  if (!touch) return;
  if (calendarEventRow) {
    swipeGesture = { row: calendarEventRow, calendarEvent: true, startX: touch.clientX, startY: touch.clientY, dx: 0, dy: 0, dragging: false, ticketVertical: false, cancelled: false };
    return;
  }
  if (!ticketCard || (ticketWalletEditTarget && state.ticketWalletSelectedId === ticketCard.dataset.ticketWalletCard)) return;
  swipeGesture = { row, ticketWalletId: ticketCard.dataset.ticketWalletCard, startX: touch.clientX, startY: touch.clientY, dx: 0, dy: 0, dragging: false, ticketVertical: false, cancelled: false };
}, { passive: true });
workspace.addEventListener('touchmove', updateTicketWalletTouchGesture, { passive: false });
workspace.addEventListener('touchend', finishTicketWalletTouchGesture, { passive: true });
workspace.addEventListener('touchcancel', () => {
  if (swipeGesture?.ticketWalletId) swipeGesture = null;
}, { passive: true });
$('#notificationPanel').addEventListener('pointerdown', (event) => {
  const row = event.target.closest('[data-swipe-row]');
  if (!row || event.target.closest('.swipe-delete')) { if (!row) $$('.swipe-row.swiped').forEach((item) => item.classList.remove('swiped')); swipeGesture = null; return; }
  swipeGesture = { row, startX: event.clientX, startY: event.clientY, dx: 0, dy: 0, dragging: false, cancelled: false };
});
workspace.addEventListener('pointermove', (event) => {
  if (!swipeGesture) return;
  swipeGesture.dx = event.clientX - swipeGesture.startX; swipeGesture.dy = event.clientY - swipeGesture.startY;
  if (swipeGesture.ticketWalletId && Math.abs(swipeGesture.dy) > Math.abs(swipeGesture.dx) + 10 && Math.abs(swipeGesture.dy) > 8) { swipeGesture.ticketVertical = true; return; }
  if (Math.abs(swipeGesture.dy) > Math.abs(swipeGesture.dx) + 10 && Math.abs(swipeGesture.dy) > 8) { swipeGesture.cancelled = true; return; }
  if (Math.abs(swipeGesture.dx) > 14) swipeGesture.dragging = true;
});
document.addEventListener('pointerup', () => {
  const gesture = swipeGesture; swipeGesture = null;
  if (!gesture || gesture.cancelled) return;
  if (finishTicketWalletVerticalGesture(gesture)) return;
  if (finishTicketWalletTapGesture(gesture)) return;
  finishTicketWalletHorizontalGesture(gesture);
}, { passive: true });

nav.addEventListener('pointerdown', (event) => { const tab = event.target.closest('[data-tool]'); if (tab) { startLongPress(tab, 'tool', Number(tab.dataset.toolIndex), event); beginTabSwipe(nav.querySelector('.tool-tabs') || nav, event); } });
nav.addEventListener('pointerup', endLongPress);
nav.addEventListener('pointercancel', endLongPress);
nav.addEventListener('click', (event) => {
  const scrollButton = event.target.closest('[data-tool-scroll]');
  if (scrollButton) {
    event.preventDefault();
    scrollToolTabs(scrollButton.dataset.scrollDirection === 'left' ? -1 : 1);
    return;
  }
  const tab = event.target.closest('[data-tool]'); if (!tab) return;
  if (Date.now() < reorderSuppressClickUntil || Date.now() < tabSwipeSuppressClickUntil || Date.now() < pageSwipeSuppressClickUntil) { event.preventDefault(); return; }
  if (handleReorderClick(tab, 'tool', Number(tab.dataset.toolIndex))) { event.preventDefault(); return; }
  selectTool(tab.dataset.tool);
  requestAnimationFrame(() => focusActiveToolTab(true));
  if (tab.dataset.tool === 'weather') refreshWeatherCard(state.weatherCards.find((card) => card.id === state.activeWeatherId));
});
nav.addEventListener('dragstart', (event) => { const tab = event.target.closest('[data-tool]'); if (tab) event.dataTransfer.setData('text/plain', tab.dataset.toolIndex); });
nav.addEventListener('dragover', (event) => { if (event.target.closest('[data-tool]')) event.preventDefault(); });
  nav.addEventListener('drop', (event) => { event.preventDefault(); const tab = event.target.closest('[data-tool]'); if (tab) swapToolOrder(Number(event.dataTransfer.getData('text/plain')), Number(tab.dataset.toolIndex)); });

homeSourceNav.addEventListener('pointerdown', (event) => {
  const source = event.target.closest('[data-feed-source]');
  if (source?.dataset.feedSourceIndex != null) startLongPress(source, 'feed', Number(source.dataset.feedSourceIndex), event);
});
let lastHomeSourceTabTap = { id: '', at: 0 };
homeSourceNav.addEventListener('pointerup', endLongPress);
homeSourceNav.addEventListener('pointercancel', endLongPress);
homeSourceNav.addEventListener('click', (event) => {
  const scrollButton = event.target.closest('[data-feed-source-scroll="toggle"]');
  if (scrollButton) {
    event.preventDefault();
    scrollHomeFeedTabs(scrollButton.dataset.scrollDirection === 'left' ? -1 : 1);
    return;
  }
  const feedSource = event.target.closest('[data-feed-source]');
  if (!feedSource) return;
  if (Date.now() < reorderSuppressClickUntil || Date.now() < tabSwipeSuppressClickUntil || Date.now() < pageSwipeSuppressClickUntil) { event.preventDefault(); event.stopPropagation(); return; }
  if (feedSource.dataset.feedSourceIndex != null && handleReorderClick(feedSource, 'feed', Number(feedSource.dataset.feedSourceIndex))) { event.preventDefault(); event.stopPropagation(); return; }
  // This navigation has a delegated document-level handler as well. Stop the
  // event here so one tap can only start one refresh/render transaction.
  event.preventDefault();
  event.stopPropagation();
  const sourceId = feedSource.dataset.feedSource;
  const now = Date.now();
  const isDoubleTap = lastHomeSourceTabTap.id === sourceId && lastHomeSourceTabTap.at > 0 && now - lastHomeSourceTabTap.at <= 500;
  lastHomeSourceTabTap = isDoubleTap ? { id: '', at: 0 } : { id: sourceId, at: now };
  if (isDoubleTap && sourceId === 'footprint') {
    state.homeFeed.activityFiltersVisible = !state.homeFeed.activityFiltersVisible;
    try { localStorage.setItem('onebox.home-feed-activity-filters-visible', String(state.homeFeed.activityFiltersVisible)); } catch { /* storage may be unavailable */ }
  } else if (isDoubleTap) {
    state.homeFeed.categoryTagsVisible[sourceId] = !state.homeFeed.categoryTagsVisible[sourceId];
    if (!state.homeFeed.categoryTagsVisible[sourceId]) state.homeFeed.categoryFilters[sourceId] = '';
    try { localStorage.setItem(HOME_FEED_CATEGORY_TAGS_VISIBLE_KEY, JSON.stringify(state.homeFeed.categoryTagsVisible)); } catch { /* storage may be unavailable */ }
  }
  selectHomeFeedSource(sourceId);
});
homeSourceNav.addEventListener('dragstart', (event) => { const source = event.target.closest('[data-feed-source]'); if (source) event.dataTransfer.setData('text/plain', source.dataset.feedSourceIndex); });
homeSourceNav.addEventListener('dragover', (event) => { if (event.target.closest('[data-feed-source]')) event.preventDefault(); });
homeSourceNav.addEventListener('drop', (event) => { event.preventDefault(); const source = event.target.closest('[data-feed-source]'); if (source) swapHomeFeedSources(Number(event.dataTransfer.getData('text/plain')), Number(source.dataset.feedSourceIndex)); });

workspace.addEventListener('pointerdown', (event) => {
  const filterRail = event.target.closest('.ticket-wallet-filter-scroll');
  if (filterRail) beginTabSwipe(filterRail, event);
});

workspace.addEventListener('pointerdown', (event) => { const card = event.target.closest('[data-weather-card]'); if (card && !event.target.closest('[data-delete-weather]')) startLongPress(card, 'weather', Number(card.dataset.weatherIndex), event); });
// Weather cards are draggable and also own a long-press gesture. Handle the
// delete control during capture so touch/PWA pointer events cannot be claimed
// by the card's reorder lifecycle before the delegated click handler sees it.
workspace.addEventListener('pointerup', handleWeatherDeletePointer, true);
workspace.addEventListener('click', handleWeatherDeletePointer, true);
workspace.addEventListener('pointerdown', (event) => { const source = event.target.closest('[data-feed-source]'); if (source?.dataset.feedSourceIndex != null) startLongPress(source, 'feed', Number(source.dataset.feedSourceIndex), event); });
workspace.addEventListener('pointerdown', (event) => {
  const navigationVisible = state.section === 'navigation' || (state.section === 'tools' && state.tool === 'navigation');
  if (!navigationVisible) return;
  const card = event.target.closest('[data-navigation-item]');
  if (card && !event.target.closest('[data-navigation-open-action], [data-navigation-delete], [data-navigation-edit]')) {
    clearNavigationActionCards(card);
    startNavigationLongPress(card, event);
  }
});
$('#navigationDialog').addEventListener('pointerdown', (event) => {
  const card = event.target.closest('.navigation-folder-sites [data-navigation-item]');
  if (card && !event.target.closest('[data-navigation-open-action], [data-navigation-delete], [data-navigation-edit]')) startNavigationLongPress(card, event, 'folder');
});
workspace.addEventListener('pointerdown', (event) => {
  const book = event.target.closest('[data-reader-book-card]');
  if (book && event.target.closest('[data-delete-book]')) return;
  if (book) {
    startLongPress(book, 'book', Number(book.dataset.readerBookIndex), event);
    try { if (event.pointerId != null) book.setPointerCapture?.(event.pointerId); } catch {}
  }
  else if (state.tool === 'reader' && state.readerMode === 'library') clearReaderDeleteMode();
});
workspace.addEventListener('pointerup', endLongPress);
workspace.addEventListener('pointercancel', endLongPress);
document.addEventListener('pointermove', updateTicketWalletReorder, { passive: false });
document.addEventListener('pointerup', finishTicketWalletReorder, { passive: false });
document.addEventListener('pointercancel', cancelTicketWalletReorder, { passive: true });
document.addEventListener('pointermove', updateReorderDrag, { passive: false });
document.addEventListener('pointermove', updateReaderBookDrag, { passive: false });
document.addEventListener('pointermove', updateNavigationDrag, { passive: false });
document.addEventListener('pointerup', (event) => { if (finishReorderDrag(event) || finishReaderBookDrag(event)) endLongPress(); }, { passive: false });
document.addEventListener('pointerup', (event) => { finishNavigationDrag(event); }, { passive: false });
document.addEventListener('pointerdown', (event) => {
  if (state.tool !== 'reader' || state.readerMode !== 'library') return;
  if (event.target.closest('[data-reader-book-card], [data-reader-layout-toggle], [data-open-reader-file]')) return;
  clearReaderDeleteMode();
}, true);
document.querySelector('main')?.addEventListener('pointerdown', beginHomeFeedPull);
document.querySelector('main')?.addEventListener('pointerdown', beginPageSwipe);
document.addEventListener('pointermove', updateHomeFeedPull, { passive: false });
document.addEventListener('pointermove', updateTabSwipe, { passive: false });
document.addEventListener('pointermove', updatePageSwipe, { passive: false });
document.addEventListener('pointerup', finishHomeFeedPull, { passive: true });
document.addEventListener('pointerup', finishTabSwipe, { passive: true });
document.addEventListener('pointerup', finishPageSwipe, { passive: true });
document.addEventListener('pointercancel', () => {
  const cancelledSwipeGesture = swipeGesture;
  tabSwipeGesture = null; pageSwipeGesture = null; homePullGesture = null;
  workspace.classList.remove('feed-pulling'); workspace.style.removeProperty('--feed-pull-distance');
  if (readerSurfaceGesture?.dragging) settleReaderPageDrag(readerSurfaceGesture, 0, true);
  readerSurfaceGesture = null;
  endLongPress(); cancelReorderDrag();
  if (navigationDrag) { restoreNavigationDrag(navigationDrag); navigationDrag = null; }
  endNavigationLongPress(); clearNavigationDragClasses(); if (!cancelledSwipeGesture?.ticketWalletId) swipeGesture = null; resetPageSwipeTransform();
  if (readerBookDrag) {
    releaseReaderBookPointer(readerBookDrag);
    readerBookDrag.over?.classList.remove('reorder-over');
    readerBookDrag.target.classList.remove('reader-book-dragging', 'reader-delete-ready', 'reorder-hold');
    readerBookDrag = null;
    if (reorderTarget?.type === 'book') reorderTarget = null;
  }
}, { passive: true });
workspace.addEventListener('pointerdown', (event) => {
  const surface = event.target.closest('[data-reader-surface]');
  if (state.readerMode === 'reading' && surface) {
    state.readerSelectionInput = event.pointerType === 'touch' ? 'touch' : 'mouse';
    readerSurfaceGesture = { surface, x: event.clientX, y: event.clientY, pointerId: event.pointerId, pointerType: event.pointerType, startedAt: Date.now() };
    // Do not capture a touch pointer on selectable reader text. iOS Safari
    // uses the native target to complete long-press selection; capturing it
    // here retargets the selection/callout sequence to the article and makes
    // the browser's copy menu disappear. The document-level pointerup below
    // still receives the gesture when it leaves the surface.
  }
});
workspace.addEventListener('touchstart', (event) => {
  if (readerSurfaceGesture || state.readerMode !== 'reading') return;
  const surface = event.target.closest('[data-reader-surface]');
  const touch = event.touches[0];
  if (surface && touch) readerSurfaceGesture = { surface, x: touch.clientX, y: touch.clientY, pointerId: null, pointerType: 'touch', startedAt: Date.now() };
}, { passive: true });
let readerSurfaceTapSuppressClickUntil = 0;
function suppressReaderPageNativePan(event) {
  const gesture = readerSurfaceGesture;
  if (!gesture || state.readerMode !== 'reading' || state.readerReadingMode !== 'pages') return;
  const pointerType = event.pointerType || gesture.pointerType;
  if (pointerType !== 'touch') return;
  // iOS Safari owns long-press text selection. Do not cancel a touch move
  // that started on reader text; even small finger drift before the long-press
  // threshold can otherwise abort WebKit's selection/callout pipeline.
  if (isIosSafariBrowser() && event.target.closest?.('[data-reader-content]')) return;
  const point = event.touches?.[0] || event;
  const dx = point.clientX - gesture.x;
  const dy = point.clientY - gesture.y;
  // Let a held text selection take over after the long-press threshold. Before
  // that, only cancel a clearly vertical drift; cancelling every move also
  // cancels WebKit's native long-press selection pipeline.
  if (Date.now() - gesture.startedAt < 320 && Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx) + 4 && event.cancelable) {
    event.preventDefault();
  }
}
function readerPageDragOffset(gesture, dx) {
  const viewport = gesture.viewport || gesture.surface?.closest('.reader-page-viewport');
  const flow = gesture.flow || viewport?.querySelector('.reader-page-flow');
  if (!viewport || !flow) return null;
  const width = gesture.width || Math.max(1, viewport.clientWidth);
  const count = gesture.count || readerPageCount(viewport);
  const current = gesture.page;
  const limit = width * .96;
  let movement = Math.max(-limit, Math.min(limit, dx));
  if ((current <= 0 && movement > 0) || (current >= count - 1 && movement < 0)) movement *= .22;
  return { viewport, flow, width, count, offset: -current * width + movement };
}
let readerPageDragFrame = 0;
let readerPageDragPending = null;
function flushReaderPageDrag() {
  readerPageDragFrame = 0;
  const pending = readerPageDragPending;
  readerPageDragPending = null;
  const gesture = readerSurfaceGesture;
  if (!pending || !gesture || gesture !== pending.gesture || !gesture.dragging || gesture.cancelled) return;
  const drag = readerPageDragOffset(gesture, pending.dx);
  if (!drag) return;
  const transform = 'translate3d(' + drag.offset + 'px, 0, 0)';
  // Keep the gesture on the compositor. Safari can dispatch several input
  // events before a paint; coalescing them prevents duplicate style commits.
  drag.flow.style.transform = transform;
}
function updateReaderPageDrag(event) {
  const gesture = readerSurfaceGesture;
  if (!gesture || gesture.pointerType !== 'touch' || state.readerMode !== 'reading' || state.readerReadingMode !== 'pages') return;
  if (gesture.pointerId != null && event.pointerId != null && event.pointerId !== gesture.pointerId) return;
  const point = event.touches?.[0] || event;
  const dx = point.clientX - gesture.x; const dy = point.clientY - gesture.y;
  if (readerHasLiveSelection()) {
    if (!gesture.cancelled) {
      if (gesture.dragging) setReaderPagePosition(gesture.page, 'smooth');
      gesture.cancelled = true;
    }
    return;
  }
  if (!gesture.dragging) {
    if (Date.now() - gesture.startedAt > 320) return;
    if (Math.abs(dy) > Math.abs(dx) + 10 && Math.abs(dy) > 8) { gesture.cancelled = true; return; }
    if (Math.abs(dx) < 10 || Math.abs(dx) <= Math.abs(dy) + 8) return;
    const viewport = gesture.surface?.closest('.reader-page-viewport');
    const flow = viewport?.querySelector('.reader-page-flow');
    if (!viewport || !flow) return;
    ensureReaderPageColumns(viewport, flow);
    gesture.page = state.readerPage;
    gesture.viewport = viewport;
    gesture.flow = flow;
    gesture.width = Math.max(1, viewport.clientWidth);
    gesture.count = readerPageCount(viewport);
    gesture.dragging = true;
    gesture.dragStartedAt = Date.now();
  }
  const drag = readerPageDragOffset(gesture, dx);
  if (!drag) return;
  if (!gesture.dragFramePrepared) {
    drag.flow.style.transition = 'none';
    drag.flow.style.webkitTransition = 'none';
    gesture.dragFramePrepared = true;
  }
  readerPageDragPending = { gesture, dx };
  if (!readerPageDragFrame) readerPageDragFrame = requestAnimationFrame(flushReaderPageDrag);
  if (event.cancelable) event.preventDefault();
}
function settleReaderPageDrag(gesture, dx, cancelled = false) {
  if (!gesture?.dragging) return false;
  if (readerPageDragPending?.gesture === gesture) {
    readerPageDragPending = null;
    if (readerPageDragFrame) cancelAnimationFrame(readerPageDragFrame);
    readerPageDragFrame = 0;
  }
  const drag = readerPageDragOffset(gesture, dx);
  if (!drag) return false;
  const elapsed = Math.max(1, Date.now() - (gesture.dragStartedAt || gesture.startedAt));
  const velocity = Math.abs(dx) / elapsed;
  const threshold = Math.max(56, Math.min(112, drag.width * .18));
  const direction = dx < 0 ? 1 : -1;
  const targetPage = gesture.page + direction;
  const commit = !cancelled && (Math.abs(dx) >= threshold || (velocity >= .55 && Math.abs(dx) >= 18)) && targetPage >= 0 && targetPage < drag.count;
  swipeSuppressClickUntil = Date.now() + 520;
  const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const behavior = state.readerPreferences.pageAnimation !== 'none' && !prefersReducedMotion ? 'smooth' : 'instant';
  setReaderPagePosition(commit ? targetPage : gesture.page, behavior);
  return true;
}
workspace.addEventListener('pointermove', suppressReaderPageNativePan, { passive: false });
document.addEventListener('pointermove', updateReaderPageDrag, { passive: false });
// iOS Safari with Pointer Events also emits touchmove for the same gesture.
// Listening to both paths makes one finger movement update the track twice.
// Keep touchmove only for older engines without Pointer Events.
if (!('PointerEvent' in window)) {
  workspace.addEventListener('touchmove', suppressReaderPageNativePan, { passive: false });
  document.addEventListener('touchmove', updateReaderPageDrag, { passive: false });
}
function finishReaderSurfaceGesture(clientX, clientY, target) {
  const gesture = readerSurfaceGesture; readerSurfaceGesture = null;
  if (!gesture || state.readerMode !== 'reading') return;
  const dx = clientX - gesture.x; const dy = clientY - gesture.y;
  if (gesture.dragging) {
    settleReaderPageDrag(gesture, dx, readerHasLiveSelection());
    return;
  }
  const targetElement = target instanceof Element ? target : null;
  const onInteractiveControl = targetElement?.closest('a,button,input,textarea,select,[data-reader-comment-id],[data-reader-selection-menu],[data-reader-comment-popover]');
  // A native text selection can move more than a tap while its handles are
  // being adjusted. Never reinterpret that gesture as a page turn.
  if (onInteractiveControl || readerHasLiveSelection() || Date.now() < readerSelectionSuppressUntil) return;
  if (state.readerReadingMode === 'scroll' && isIosSafariBrowser() && state.readerImmersive && Math.abs(dx) <= 12 && Math.abs(dy) <= 12) {
    readerSurfaceTapSuppressClickUntil = Date.now() + 500;
    toggleReaderChrome();
    return;
  }
  if (state.readerReadingMode !== 'pages') return;
  if (Math.abs(dx) <= 12 && Math.abs(dy) <= 12) {
    // A tap is a chrome toggle in paged reading. Page turns are deliberately
    // reserved for a horizontal swipe (or the explicit corner buttons), so a
    // light tap can never become a vertical browser scroll or a fake turn.
    readerSurfaceTapSuppressClickUntil = Date.now() + 500;
    if (state.readerImmersive) toggleReaderChrome();
    else toggleReaderFullscreen();
    return;
  }
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) + 15) {
    // Always swallow the synthetic click produced at the end of a drag. This
    // is essential for mouse text selection, where no page turn is scheduled
    // but the click would otherwise toggle the reader chrome.
    swipeSuppressClickUntil = Date.now() + 500;
    // A mouse drag over text is a selection gesture, not a page swipe. On
    // touch, a long press followed by movement is likewise selection; only a
    // short touch drag is eligible for page navigation.
    if (gesture.pointerType !== 'touch' || Date.now() - gesture.startedAt > 300) return;
    // Safari dispatches selectionchange just after pointerup for a drag that
    // started on selectable text. Suppress the synthetic click immediately,
    // then decide whether this was a page swipe after the selection has had a
    // chance to settle.
    const direction = dx < 0 ? 1 : -1;
    window.setTimeout(() => {
      if (readerHasLiveSelection() || Date.now() < readerSelectionSuppressUntil) return;
      if (state.readerMode === 'reading' && state.readerReadingMode === 'pages') turnReaderPage(direction);
    }, 70);
  }
}
document.addEventListener('pointerup', (event) => {
  finishReaderSurfaceGesture(event.clientX, event.clientY, event.target);
  // WebKit queues selectionchange after pointerup. Give that native range a
  // few bounded ticks to settle, then mirror it into the OneBox action bar.
  scheduleReaderNativeSelectionMenuSync();
}, { passive: true });
document.addEventListener('touchend', () => {
  // Some iOS versions complete the native Range on touchend without a
  // corresponding pointerup after the page gesture recognizer intervenes.
  scheduleReaderNativeSelectionMenuSync();
}, { capture: true, passive: true });
workspace.addEventListener('touchend', (event) => {
  if (!readerSurfaceGesture || readerSurfaceGesture.pointerId !== null) return;
  const touch = event.changedTouches[0];
  if (touch) finishReaderSurfaceGesture(touch.clientX, touch.clientY, event.target);
  scheduleReaderNativeSelectionMenuSync();
}, { passive: true });
workspace.addEventListener('dragstart', (event) => { const card = event.target.closest('[data-weather-card]'); if (card) event.dataTransfer.setData('text/plain', card.dataset.weatherIndex); });
workspace.addEventListener('dragover', (event) => { if (event.target.closest('[data-weather-card]')) event.preventDefault(); });
workspace.addEventListener('drop', (event) => { event.preventDefault(); const card = event.target.closest('[data-weather-card]'); if (card) swapWeatherCards(Number(event.dataTransfer.getData('text/plain')), Number(card.dataset.weatherIndex)); });
workspace.addEventListener('dragstart', (event) => { const source = event.target.closest('[data-feed-source]'); if (source) event.dataTransfer.setData('text/plain', source.dataset.feedSourceIndex); });
workspace.addEventListener('dragover', (event) => { if (event.target.closest('[data-feed-source]')) event.preventDefault(); });
workspace.addEventListener('drop', (event) => { event.preventDefault(); const source = event.target.closest('[data-feed-source]'); if (source) swapHomeFeedSources(Number(event.dataTransfer.getData('text/plain')), Number(source.dataset.feedSourceIndex)); });
workspace.addEventListener('contextmenu', (event) => {
  const navigationItem = event.target.closest('[data-navigation-item]');
  if (navigationItem && (state.section === 'navigation' || (state.section === 'tools' && state.tool === 'navigation'))) {
    // Navigation cards own the long-press gesture. Prevent Safari/Chrome from
    // replacing the app action sheet with their native callout menu.
    event.preventDefault();
    event.stopPropagation();
    return;
  }
  if (state.readerMode !== 'reading') return;
  const selection = window.getSelection();
  // Safari may retarget the long-press contextmenu to the fixed reader shell
  // rather than the text node that owns the native Range. Resolve the reader
  // root independently and only intercept when the live selection belongs to
  // it; otherwise leave Safari's native selection callout untouched.
  const content = $('[data-reader-content]');
  const range = selection?.rangeCount && !selection.isCollapsed ? selection.getRangeAt(0) : null;
  const inside = (node) => Boolean(node && content && (node === content || content.contains(node)));
  const hasSelection = Boolean(range && content && (inside(range.commonAncestorContainer) || (inside(range.startContainer) && inside(range.endContainer))));
  // Do not cancel an empty contextmenu on Safari. iOS uses this event as part
  // of the long-press-to-select sequence; cancelling it before a Range exists
  // removes the native selection handles and leaves no action bar to use.
  if (!hasSelection) return;
  event.preventDefault();
  event.stopPropagation();
  readerShowSelectionMenu(range);
  scheduleReaderNativeSelectionMenuSync();
});
workspace.addEventListener('keydown', (event) => {
  const devModeTab = event.target.closest('.dev-mode-option[role="tab"]');
  if (devModeTab) {
    const tabs = [...devModeTab.closest('[role="tablist"]').querySelectorAll('.dev-mode-option[role="tab"]')];
    const index = tabs.indexOf(devModeTab);
    const nextIndex = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? (index + 1) % tabs.length : event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? (index + tabs.length - 1) % tabs.length : event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : -1;
    if (nextIndex >= 0) {
      event.preventDefault();
      const mode = tabs[nextIndex].dataset.devMode;
      tabs[nextIndex].click();
      requestAnimationFrame(() => workspace.querySelector('.dev-mode-option[data-dev-mode="' + mode + '"]')?.focus({ preventScroll: true }));
    }
    return;
  }
  const current = event.target.closest('.dev-converter-mode [role="tab"]');
  if (!current) return;
  const tabs = [...current.closest('[role="tablist"]').querySelectorAll('[role="tab"]')];
  if (!tabs.length) return;
  const index = tabs.indexOf(current);
  const nextIndex = event.key === 'ArrowRight' ? (index + 1) % tabs.length : event.key === 'ArrowLeft' ? (index + tabs.length - 1) % tabs.length : event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : -1;
  if (nextIndex < 0) return;
  event.preventDefault();
  const key = tabs[nextIndex].dataset.conversionCategory;
  tabs[nextIndex].click();
  requestAnimationFrame(() => workspace.querySelector('[data-conversion-category="' + key + '"]')?.focus({ preventScroll: true }));
});
workspace.addEventListener('click', async (event) => {
  if (event.target.closest('[data-toggle-calendar-agenda]')) {
    state.calendarAgendaCollapsed = !state.calendarAgendaCollapsed;
    render();
    return;
  }
  const calendarDeleteButton = event.target.closest('[data-calendar-event-row] [data-delete-event]');
  if (calendarDeleteButton) {
    event.preventDefault(); event.stopPropagation();
    const eventId = calendarDeleteButton.dataset.deleteEvent || calendarDeleteButton.closest('[data-calendar-event-row]')?.dataset.eventId || '';
    if (!eventId) { toast(state.language === 'en' ? 'Could not identify this event' : '无法识别这条日程', 'error'); return; }
    const removed = calendarEventEntries().map(({ event: item }) => item).find((item) => String(item.id) === String(eventId));
    Object.keys(ensureCalendarEventStore()).forEach((day) => { state.events[day] = (Array.isArray(state.events[day]) ? state.events[day] : []).filter((item) => item && String(item.id) !== String(eventId)); if (!state.events[day].length) delete state.events[day]; });
    if (removed?.sourceTicketId) {
      const ticket = state.ticketWallet.find((item) => item.id === removed.sourceTicketId);
      if (ticket) {
        ticket.calendarEventDisabled = true;
        ticket.calendarEventId = '';
        ticket.calendarEventSourceDate = ticketWalletCalendarSchedule(ticket)?.sourceDate || removed.sourceDate || '';
        saveTicketWallet();
      }
    }
    saveEvents(); syncAgendaReminders(); scheduleNotificationCheck(); render();
    return;
  }
  const calendarEditButton = event.target.closest('[data-calendar-event-row] [data-edit-event]');
  if (calendarEditButton) {
    event.preventDefault(); event.stopPropagation();
    const eventId = calendarEditButton.dataset.editEvent || calendarEditButton.closest('[data-calendar-event-row]')?.dataset.eventId || '';
    if (eventId) return renderEventDialog(eventId);
    toast(state.language === 'en' ? 'Could not identify this event' : '无法识别这条日程', 'error');
    return;
  }
  if (Date.now() < reorderSuppressClickUntil || Date.now() < pageSwipeSuppressClickUntil) { event.preventDefault(); return; }
  const categoryFilter = event.target.closest('[data-feed-category-filter]');
  if (categoryFilter && state.section === 'home') {
    event.preventDefault(); event.stopPropagation();
    selectHomeFeedCategory(categoryFilter.dataset.categorySource || state.homeFeed.active, categoryFilter.dataset.categoryLabel || '');
    return;
  }
  if (event.target.closest('[data-mine-page-back]')) { closeMineSubpage(); return; }
  if (state.minePage === 'pet') {
    const outfit = event.target.closest('[data-pet-outfit]');
    if (outfit) { if (setPetOutfit(outfit.dataset.petOutfit)) toast(state.language === 'en' ? 'Outfit equipped' : '服饰已换上', 'info'); render(); return; }
  }
  if (state.minePage === 'pet' || state.minePage === 'account') {
    if (event.target.closest('[data-open-agreement]')) { event.preventDefault(); event.stopPropagation(); return openMineSubpage('agreement'); }
    const accountModeButton = event.target.closest('[data-account-mode]');
    if (accountModeButton) { event.preventDefault(); return setAccountLoginMode(accountModeButton.dataset.accountMode); }
    if (event.target.closest('[data-account-send-code]')) {
      const email = String($('#accountEmail')?.value || '').trim();
      if (!isValidAccountEmail(email)) return toast(t('accountEmailRequired'), 'error');
      return toast(t('accountEmailUnavailable'), 'error');
    }
    if (event.target.closest('[data-account-submit]')) {
      if (!state.githubAgreementAccepted) return toast(t('accountAgreementRequired'), 'error');
      if (state.accountLoginMode === 'github') return startAccountLogin('github');
      const email = String($('#accountEmail')?.value || '').trim();
      const code = String($('#accountVerificationCode')?.value || '').trim();
      if (!isValidAccountEmail(email)) return toast(t('accountEmailRequired'), 'error');
      if (!code) return toast(t('accountCodeRequired'), 'error');
      return toast(t('accountEmailUnavailable'), 'error');
    }
    const providerButton = event.target.closest('[data-auth-provider]');
    if (providerButton) return startAccountLogin(providerButton.dataset.authProvider);
    if (event.target.closest('[data-github-login]')) return githubLogin();
    if (event.target.closest('[data-github-cancel]')) return cancelGithubLogin();
    if (event.target.closest('[data-github-token]')) return githubUseAccessToken();
    if (event.target.closest('[data-github-upload]')) return githubUpload();
    if (event.target.closest('[data-github-download]')) return githubDownload();
    if (event.target.closest('[data-github-logout]')) return disconnectGithub();
  }
  const feedReactionButton = event.target.closest('[data-feed-reaction]');
  if (feedReactionButton) {
    event.preventDefault(); event.stopPropagation();
    const article = feedReactionButton.closest('[data-feed-id]');
    return setHomeFeedReaction(article?.dataset.feedId, feedReactionButton.dataset.feedReaction);
  }
  const activityFilterButton = event.target.closest('[data-feed-activity-filter]');
  if (activityFilterButton) {
    event.preventDefault(); event.stopPropagation();
    const preservedPosition = captureHomeFeedPosition();
    state.homeFeed.activityFilter = ['read', 'like', 'dislike'].includes(activityFilterButton.dataset.feedActivityFilter) ? activityFilterButton.dataset.feedActivityFilter : 'read';
    render();
    restoreHomeFeedPosition(preservedPosition);
    return;
  }
  const walletPage = event.target.closest('.ticket-wallet-page');
  const blankWalletClick = walletPage && !event.target.closest('.ticket-wallet-swipe-row, button, a, input, textarea, select, [role="tab"]');
  if (ticketWalletReorderTargetRow && blankWalletClick) clearTicketWalletReorderTarget();
  if (Date.now() < ticketWalletReorderSuppressClickUntil && event.target.closest('.ticket-wallet-swipe-row')) { event.preventDefault(); event.stopPropagation(); return; }
  if (ticketWalletMatchesSyntheticClick(event) && event.target.closest('[data-ticket-wallet-edit-field]')) {
    event.preventDefault();
    return;
  }
  const navigationPage = state.section === 'navigation' || (state.section === 'tools' && state.tool === 'navigation');
  const navigationNamesToggle = event.target.closest('[data-navigation-toggle-names]');
  if (navigationNamesToggle && navigationPage) {
    state.navigationShowNames = !state.navigationShowNames;
    localStorage.setItem('onebox.navigation.showNames', String(state.navigationShowNames));
    const namesLabel = state.language === 'en' ? (state.navigationShowNames ? 'Hide site names' : 'Show site names') : (state.navigationShowNames ? '隐藏网站名称' : '显示网站名称');
    $('#workspace .navigation-page')?.classList.toggle('navigation-names-hidden', !state.navigationShowNames);
    $('#navigationDialog .navigation-folder-dialog-card')?.classList.toggle('navigation-names-hidden', !state.navigationShowNames);
    navigationNamesToggle.setAttribute('aria-pressed', String(state.navigationShowNames));
    navigationNamesToggle.setAttribute('aria-label', namesLabel);
    navigationNamesToggle.title = namesLabel;
    return;
  }
  if (navigationPage && !event.target.closest('[data-navigation-item]')) clearNavigationActionCards();
  if (Date.now() < navigationSuppressClickUntil && event.target.closest('[data-navigation-item]') && !event.target.closest('[data-navigation-delete], [data-navigation-edit]')) { event.preventDefault(); return; }
  if (Date.now() < readerBookSuppressClickUntil && event.target.closest('[data-reader-book-card]')) { event.preventDefault(); return; }
  if (Date.now() < swipeSuppressClickUntil && event.target.closest('[data-swipe-row]') && !event.target.closest('.swipe-delete, [data-edit-event], [data-delete-event]')) return;
  if (Date.now() < swipeSuppressClickUntil && state.tool === 'reader' && state.readerMode === 'reading') { event.preventDefault(); event.stopPropagation(); return; }
  const readerSelectionControl = event.target.closest('[data-reader-selection-action], [data-reader-comment-popover], [data-reader-comment-id]');
  const readerSelectionSafeControl = event.target.closest('[data-reader-settings], [data-reader-toc], [data-reader-comments], [data-reader-fullscreen], [data-close-reader], [data-reader-page-prev], [data-reader-page-next], [data-reader-chapter-prev], [data-reader-chapter-next]');
  if (state.readerMode === 'reading' && readerHasLiveSelection() && !readerSelectionControl && !readerSelectionSafeControl) {
    // Safari may leave the application anchor alive for one selectionchange
    // tick after the native range has collapsed. Do not let that stale anchor
    // block the next toolbar tap; an actual native range still protects the
    // selection from accidental page gestures.
    if (!readerNativeSelectionRange() && $('[data-reader-selection-menu]')?.hidden !== false) {
      clearReaderSelectionState();
      hideReaderSelectionMenu();
    } else {
      event.preventDefault(); event.stopPropagation(); return;
    }
  }
  if (state.tool === 'reader' && state.readerMode === 'library' && !event.target.closest('[data-reader-book-card]')) clearReaderDeleteMode();
  const section = event.target.closest('[data-section]');
  if (section) return selectSection(section.dataset.section);
  if (event.target.closest('[data-open-ticket-wallet]')) return openTicketWallet();
  if (event.target.closest('[data-ticket-wallet-map-return]')) return returnFromTicketWalletMap();
  if (event.target.closest('[data-ticket-wallet-back]')) { if (returnFromTicketWalletMap()) return; return closeTicketWallet(); }
  const mapTicket = event.target.closest('[data-ticket-wallet-map-ticket]');
  if (mapTicket) {
    const record = state.ticketWallet.find((item) => item.id === mapTicket.dataset.ticketWalletMapTicket);
    if (record) {
      ticketWalletMapReturnContext = null;
      state.ticketWalletTypeFilter = ticketWalletCategoryForType(record.type); saveTicketWalletTypeFilter(); state.ticketWalletView = 'tickets'; state.ticketWalletSelectedId = record.id; state.ticketWalletEditorOpen = false;
      event.preventDefault(); return render();
    }
  }
  const mapLocate = event.target.closest('[data-ticket-wallet-map-locate]');
  if (mapLocate) {
    const record = state.ticketWallet.find((item) => item.id === mapLocate.dataset.ticketWalletMapLocate);
    if (record && ((TICKET_WALLET_TRAVEL_TYPES.includes(record.type) && record.from && record.to) || ticketWalletMapPlaceEntry(record))) {
      ticketWalletMapReturnContext = { id: record.id, filter: state.ticketWalletTypeFilter };
      ticketWalletMapFocusId = record.id; state.ticketWalletTypeFilter = ticketWalletCategoryForType(record.type); saveTicketWalletTypeFilter(); state.ticketWalletView = 'journeys'; state.ticketWalletSelectedId = '';
      event.preventDefault(); return render();
    }
  }
  const ticketWalletLayoutToggle = event.target.closest('[data-ticket-wallet-layout-toggle]');
  if (ticketWalletLayoutToggle && state.ticketWalletView === 'tickets' && !state.ticketWalletEditorOpen && !state.ticketWalletMemoryDraft && !state.ticketWalletSelectedId) {
    TicketWalletLayout.toggle(state, localStorage, STORAGE.ticketWalletCardLayout);
    return render();
  }
  const ticketWalletView = event.target.closest('[data-ticket-wallet-view]');
  if (ticketWalletView) {
    const nextView = ['tickets', 'journeys'].includes(ticketWalletView.dataset.ticketWalletView) ? ticketWalletView.dataset.ticketWalletView : 'tickets';
    selectTicketWalletView(nextView);
    return;
  }
  const journeyTicketFocus = event.target.closest('[data-ticket-wallet-journey-focus]');
  if (journeyTicketFocus && state.ticketWalletView === 'journeys') {
    ticketWalletMapFocusId = journeyTicketFocus.dataset.ticketWalletJourneyFocus || '';
    ticketWalletJourneyTrackFocusId = '';
    return render();
  }
  const journeyTrackFocus = event.target.closest('[data-ticket-wallet-track-focus]');
  if (journeyTrackFocus && state.ticketWalletView === 'journeys') {
    ticketWalletJourneyTrackFocusId = journeyTrackFocus.dataset.ticketWalletTrackFocus || '';
    ticketWalletMapFocusId = '';
    return render();
  }
  const cafeRatingButton = event.target.closest('[data-ticket-wallet-cafe-rate]');
  if (cafeRatingButton) {
    const index = state.ticketWallet.findIndex((item) => item.id === cafeRatingButton.dataset.ticketWalletId && item.type === 'dining');
    if (index >= 0) {
      state.ticketWallet[index] = normalizeTicketRecord({ ...state.ticketWallet[index], cafeRating: cafeRatingButton.dataset.ticketWalletCafeRate, updatedAt: Date.now() });
      saveTicketWallet(); render();
    }
    return;
  }
  const cafeBrandOption = event.target.closest('[data-ticket-wallet-cafe-brand]');
  if (cafeBrandOption && state.ticketWalletEditorOpen && state.ticketWalletDraft?.type === 'dining') {
    const brand = cafeBrandOption.dataset.ticketWalletCafeBrand || 'luckin';
    const railLeft = cafeBrandOption.closest('.ticket-wallet-cafe-brand-picker')?.scrollLeft || 0;
    if (TICKET_WALLET_CAFE_PROVIDERS[brand]) state.ticketWalletDraft.cafeBrand = brand;
    render();
    requestAnimationFrame(() => { const rail = workspace.querySelector('.ticket-wallet-cafe-brand-picker'); if (rail) rail.scrollLeft = railLeft; });
    return;
  }
  const cafeDraftRatingButton = event.target.closest('[data-ticket-wallet-cafe-draft-rate]');
  if (cafeDraftRatingButton && state.ticketWalletEditorOpen && state.ticketWalletDraft?.type === 'dining') {
    state.ticketWalletDraft.cafeRating = Number(cafeDraftRatingButton.dataset.ticketWalletCafeDraftRate) || 0;
    updateTicketWalletCafeLabelPreview();
    return;
  }
  const cafeMoodPreset = event.target.closest('[data-ticket-wallet-cafe-mood-preset]');
  if (cafeMoodPreset && state.ticketWalletEditorOpen && state.ticketWalletDraft?.type === 'dining') {
    const mood = cafeMoodPreset.dataset.ticketWalletCafeMoodPreset || '';
    state.ticketWalletDraft.cafeMood = mood;
    const moodLabel = workspace.querySelector('[data-ticket-wallet-cafe-inline="cafeMood"]');
    if (moodLabel) moodLabel.textContent = mood;
    workspace.querySelectorAll('[data-ticket-wallet-cafe-mood-preset]').forEach((button) => button.classList.toggle('active', button === cafeMoodPreset));
    return;
  }
  const cafeDrinkMode = event.target.closest('[data-ticket-wallet-drink-mode]');
  if (cafeDrinkMode && state.ticketWalletEditorOpen && state.ticketWalletDraft?.type === 'dining') {
    state.ticketWalletDraft.drinkServiceMode = cafeDrinkMode.dataset.ticketWalletDrinkMode || '';
    workspace.querySelectorAll('[data-ticket-wallet-drink-mode]').forEach((button) => {
      const active = button.dataset.ticketWalletDrinkMode === state.ticketWalletDraft.drinkServiceMode;
      button.classList.toggle('active', active); button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    updateTicketWalletCafeLabelPreview();
    return;
  }
  const ticketWalletAddCategory = event.target.closest('[data-ticket-wallet-add-category]');
  if (ticketWalletAddCategory && state.ticketWalletEditorOpen && state.ticketWalletDraft) {
    const category = ticketWalletAddCategory.dataset.ticketWalletAddCategory;
    const nextType = ticketWalletDefaultTypeForFilter(category);
    if (ticketWalletCategoryForType(state.ticketWalletDraft.type) !== category) {
      state.ticketWalletDraft.type = nextType;
      state.ticketWalletDraft.template = ticketWalletDefaultTemplate(nextType);
      state.ticketWalletDraft.title = ticketTypeLabel(nextType);
      state.ticketWalletDraft.carrier = '';
      if (nextType === 'dining') state.ticketWalletDraft.diningKind = 'drink';
    }
    if (syncTicketWalletAddTypeSelector(true)) return;
    return render();
  }
  const ticketWalletAddType = event.target.closest('[data-ticket-wallet-add-type]');
  if (ticketWalletAddType && state.ticketWalletEditorOpen && state.ticketWalletDraft) {
    const nextType = normalizeTicketType(ticketWalletAddType.dataset.ticketWalletAddType);
    if (state.ticketWalletDraft.type !== nextType) {
      state.ticketWalletDraft.type = nextType;
      state.ticketWalletDraft.template = ticketWalletDefaultTemplate(nextType);
      state.ticketWalletDraft.title = ticketTypeLabel(nextType);
      state.ticketWalletDraft.carrier = '';
      if (nextType === 'dining') state.ticketWalletDraft.diningKind = 'drink';
    }
    if (syncTicketWalletAddTypeSelector()) return;
    return render();
  }
  const templateScroll = event.target.closest('[data-ticket-wallet-template-scroll]');
  if (templateScroll && state.ticketWalletEditorOpen && state.ticketWalletDraft?.type === 'flight') {
    const rail = templateScroll.closest('.ticket-wallet-airline-rail')?.querySelector('.ticket-wallet-template-options.is-airlines');
    rail?.scrollBy({ left: Number(templateScroll.dataset.ticketWalletTemplateScroll) * Math.max(190, rail.clientWidth * 0.72), behavior: 'smooth' });
    return;
  }
  const detailTrainTemplate = event.target.closest('[data-ticket-wallet-detail-template]');
  if (detailTrainTemplate) {
    const record = state.ticketWallet.find((item) => item.id === detailTrainTemplate.dataset.ticketWalletId);
    if (record?.type === 'train' && record.id === state.ticketWalletSelectedId) {
      const template = ticketWalletNormalizeTemplate('train', detailTrainTemplate.dataset.ticketWalletDetailTemplate);
      if (record.template !== template) {
        record.template = template;
        saveTicketWallet();
        return render();
      }
    }
    return;
  }
  const ticketWalletTemplate = event.target.closest('[data-ticket-wallet-template]');
  if (ticketWalletTemplate && state.ticketWalletEditorOpen && state.ticketWalletDraft) {
    const railLeft = ticketWalletTemplate.closest('.ticket-wallet-airline-rail')?.querySelector('.ticket-wallet-template-options')?.scrollLeft || 0;
    const draft = state.ticketWalletDraft;
    const previousTemplate = TICKET_WALLET_FLIGHT_TEMPLATES[draft.template];
    const nextTemplateId = ticketWalletTemplate.dataset.ticketWalletTemplate || ticketWalletDefaultTemplate(draft.type);
    const nextTemplate = TICKET_WALLET_FLIGHT_TEMPLATES[nextTemplateId];
    if (draft.type === 'flight' && (!draft.carrier || previousTemplate?.carrier && draft.carrier === previousTemplate.carrier)) draft.carrier = nextTemplate?.carrier || '';
    draft.template = ticketWalletNormalizeTemplate(draft.type, nextTemplateId);
    document.querySelectorAll('[data-ticket-wallet-template]').forEach((item) => {
      const selected = item === ticketWalletTemplate;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', selected ? 'true' : 'false');
    });
    render();
    requestAnimationFrame(() => { const rail = workspace.querySelector('.ticket-wallet-airline-rail .ticket-wallet-template-options'); if (rail) rail.scrollLeft = railLeft; });
    return;
  }
  const ticketWalletMapModeButton = event.target.closest('[data-ticket-wallet-map-mode]');
  if (ticketWalletMapModeButton) {
    ticketWalletChangeMapMode(ticketWalletMapModeButton.dataset.ticketWalletMapMode);
    return;
  }
  const ticketWalletMapFilterButton = event.target.closest('[data-ticket-wallet-map-filter]');
  if (ticketWalletMapFilterButton) {
    const nextType = ticketWalletMapFilterButton.dataset.ticketWalletMapFilter;
    ticketWalletMapTypeFilter = ticketWalletMapTypeFilter === nextType ? '' : nextType;
    render();
    return;
  }
  const ticketWalletFilter = event.target.closest('[data-ticket-wallet-filter]');
  if (ticketWalletFilter) {
    cancelTicketWalletReorder();
    clearTicketWalletReorderTarget();
    transitionTicketWalletFilter(ticketWalletFilter.dataset.ticketWalletFilter || 'all');
    return;
  }
  const ticketWalletAddDiningKind = event.target.closest('[data-ticket-wallet-add-dining-kind]');
  if (ticketWalletAddDiningKind && state.ticketWalletEditorOpen && state.ticketWalletDraft?.type === 'dining') {
    state.ticketWalletDraft.diningKind = normalizeTicketWalletDiningKind(ticketWalletAddDiningKind.dataset.ticketWalletAddDiningKind, 'drink');
    if (state.ticketWalletEditorStage !== 'details' && syncTicketWalletAddTypeSelector()) return;
    return render();
  }
  const ticketWalletDrinkCategory = event.target.closest('[data-ticket-wallet-drink-category]');
  if (ticketWalletDrinkCategory && state.ticketWalletEditorOpen && state.ticketWalletDraft?.type === 'dining') {
    const value = ticketWalletDrinkCategory.dataset.ticketWalletDrinkCategory || '';
    state.ticketWalletDraft.drinkCategory = state.ticketWalletDraft.drinkCategory === value ? '' : value;
    workspace.querySelectorAll('[data-ticket-wallet-drink-category]').forEach((button) => {
      const active = button.dataset.ticketWalletDrinkCategory === state.ticketWalletDraft.drinkCategory;
      button.classList.toggle('active', active); button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    updateTicketWalletCafeLabelPreview();
    return;
  }
  const ticketWalletDrinkAttribute = event.target.closest('[data-ticket-wallet-drink-attribute]');
  if (ticketWalletDrinkAttribute && state.ticketWalletEditorOpen && state.ticketWalletDraft?.type === 'dining') {
    const field = ticketWalletDrinkAttribute.dataset.ticketWalletDrinkAttribute;
    if (Object.prototype.hasOwnProperty.call(LUCKIN_DRINK_ATTRIBUTES, field)) state.ticketWalletDraft[field] = state.ticketWalletDraft[field] === ticketWalletDrinkAttribute.dataset.value ? '' : ticketWalletDrinkAttribute.dataset.value;
    workspace.querySelectorAll('[data-ticket-wallet-drink-attribute="' + field + '"]').forEach((button) => {
      const active = button.dataset.value === state.ticketWalletDraft[field];
      button.classList.toggle('active', active); button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    updateTicketWalletCafeLabelPreview();
    return;
  }
  if (event.target.closest('[data-ticket-wallet-add]')) { return openTicketWalletEditor(); }
  if (event.target.closest('[data-ticket-wallet-import-image]')) { $('#ticketWalletFileInput')?.click(); return; }
  const ticketWalletCreateEmpty = event.target.closest('[data-ticket-wallet-create-empty]');
  if (ticketWalletCreateEmpty) {
    state.ticketWalletEditorStage = 'details';
    if (state.ticketWalletDraft?.type === 'dining' && !state.ticketWalletDraft.departAt) state.ticketWalletDraft.departAt = localDateTimeValue(Date.now());
    return render();
  }
  if (event.target.closest('[data-ticket-wallet-stage-back]')) { state.ticketWalletEditorStage = 'choose'; return render(); }
  if (event.target.closest('[data-ticket-wallet-import-json]')) { $('#ticketWalletJsonInput')?.click(); return; }
  if (event.target.closest('[data-ticket-wallet-cancel]')) return closeTicketWalletEditor();
  if (event.target.closest('[data-ticket-wallet-save]')) return saveTicketWalletRecord();
  if (event.target.closest('[data-ticket-wallet-recognize]')) return rerunTicketWalletRecognition();
  const ticketFieldEdit = event.target.closest('[data-ticket-wallet-edit-field]');
  if (ticketFieldEdit) {
    if (ticketWalletMatchesSyntheticClick(event)) { event.preventDefault(); return; }
    ticketWalletSuppressSyntheticClick = false;
    ticketWalletSyntheticClickPoint = null;
    event.preventDefault();
    return openTicketWalletInlineField(ticketFieldEdit.dataset.ticketWalletId, ticketFieldEdit.dataset.ticketWalletEditField, ticketFieldEdit);
  }
  const ticketOriginalDraft = event.target.closest('[data-ticket-wallet-original-draft]');
  if (ticketOriginalDraft) return openTicketWalletOriginalSource(ticketOriginalDraft.dataset.ticketWalletOriginalDraft, state.ticketWalletDraft?.sourceImageName || t('ticketWalletOriginal'));
  if (event.target.closest('[data-ticket-wallet-clear-selection]')) { returnTicketWalletToPack(true); return; }
  const ticketCard = event.target.closest('[data-ticket-wallet-card]');
  if (ticketCard && !event.target.closest('[data-ticket-wallet-edit-field], [data-ticket-wallet-edit], [data-ticket-wallet-original], [data-ticket-wallet-apple], [data-ticket-wallet-delete]')) {
    // iOS may emit the synthetic click after the tap has already selected and
    // re-rendered the stack. The rendered card under that same point can be a
    // different ticket, so consume that one click instead of selecting twice.
    if (ticketWalletMatchesSyntheticClick(event)) {
      event.preventDefault();
      ticketWalletSuppressSyntheticClick = false;
      ticketWalletSyntheticClickPoint = null;
      return;
    }
    if (state.ticketWalletSelectedId !== ticketCard.dataset.ticketWalletCard) {
      state.ticketWalletSelectedId = ticketCard.dataset.ticketWalletCard;
      ticketWalletSuppressSyntheticClick = true;
      ticketWalletSyntheticClickPoint = { x: event.clientX, y: event.clientY, expiresAt: Date.now() + 5000 };
      window.setTimeout(() => { ticketWalletSuppressSyntheticClick = false; ticketWalletSyntheticClickPoint = null; }, 5000);
      window.requestAnimationFrame(() => {
        if (state.ticketWalletSelectedId === ticketCard.dataset.ticketWalletCard) render();
      });
      return;
    }
  }
  const ticketEdit = event.target.closest('[data-ticket-wallet-edit]');
  if (ticketEdit) { state.ticketWalletSelectedId = ticketEdit.dataset.ticketWalletEdit; state.ticketWalletEditorOpen = false; return render(); }
  const ticketDelete = event.target.closest('[data-ticket-wallet-delete]');
  if (ticketDelete) return deleteTicketWalletRecord(ticketDelete.dataset.ticketWalletDelete);
  const ticketNotes = event.target.closest('[data-ticket-wallet-notes]');
  if (ticketNotes) return editTicketWalletNotes(ticketNotes.dataset.ticketWalletNotes);
  const ticketOriginal = event.target.closest('[data-ticket-wallet-original]');
  if (ticketOriginal) return openTicketWalletOriginal(ticketOriginal.dataset.ticketWalletOriginal);
  const ticketApple = event.target.closest('[data-ticket-wallet-apple]');
  if (ticketApple) return exportTicketWalletPass(ticketApple.dataset.ticketWalletApple);
  const ticketMemory = event.target.closest('[data-ticket-wallet-memory]');
  if (ticketMemory) return openTicketWalletMemoryEditor(ticketMemory.dataset.ticketWalletMemory);
  if (event.target.closest('[data-ticket-wallet-memory-cancel]')) return closeTicketWalletMemoryEditor();
  if (event.target.closest('[data-ticket-wallet-memory-image]')) { $('#ticketWalletMemoryImageInput')?.click(); return; }
  if (event.target.closest('[data-ticket-wallet-memory-save]')) return saveTicketWalletMemory();
  const ticketShare = event.target.closest('[data-ticket-wallet-share]');
  if (ticketShare) return shareTicketWalletJourney(ticketShare.dataset.ticketWalletShare);
  const homeTool = event.target.closest('[data-home-tool]');
  if (homeTool) return selectTool(homeTool.dataset.homeTool);
  const devJsonToggle = event.target.closest('[data-dev-json-toggle]');
  if (devJsonToggle) {
    const path = decodeURIComponent(devJsonToggle.dataset.devJsonPath || '$');
    const collapsed = new Set(state.devTools.formatCollapsed);
    if (collapsed.has(path)) collapsed.delete(path); else collapsed.add(path);
    state.devTools.formatCollapsed = [...collapsed]; saveDevTools(); return render();
  }
  if (event.target.closest('[data-toggle-dev-history]')) {
    state.devTools.historyOpen = !state.devTools.historyOpen;
    saveDevTools(); return render();
  }
  if (event.target.closest('[data-close-dev-history]') || event.target.matches?.('[data-dev-history-modal]')) {
    state.devTools.historyOpen = false; saveDevTools(); return render();
  }
  const deleteDevRecord = event.target.closest('[data-delete-dev-record]');
  if (deleteDevRecord) {
    const kind = DEV_TOOL_IDS.includes(deleteDevRecord.dataset.deleteDevRecordKind) ? deleteDevRecord.dataset.deleteDevRecordKind : state.devTools.active;
    state.devTools.records[kind] = (state.devTools.records[kind] || []).filter((item) => String(item.id) !== String(deleteDevRecord.dataset.deleteDevRecord));
    saveDevTools(); return render();
  }
  const clearDevRecords = event.target.closest('[data-clear-dev-records]');
  if (clearDevRecords) {
    const kind = DEV_TOOL_IDS.includes(clearDevRecords.dataset.devRecordKind) ? clearDevRecords.dataset.devRecordKind : state.devTools.active;
    state.devTools.records[kind] = [];
    saveDevTools(); return render();
  }
  const devMode = event.target.closest('[data-dev-mode]');
  if (devMode) { state.devTools.active = DEV_TOOL_IDS.includes(devMode.dataset.devMode) ? devMode.dataset.devMode : DEV_TOOL_IDS[0]; state.devTools.historyOpen = false; devModeTransitionPending = true; saveDevTools(); render(); devModeTransitionPending = false; requestAnimationFrame(() => workspace.querySelector('.dev-current-tool.dev-mode-enter')?.classList.remove('dev-mode-enter')); return; }
  const devRecord = event.target.closest('[data-dev-record]');
  if (devRecord) return loadDeveloperRecord(devRecord.dataset.devRecordKind, devRecord.dataset.devRecord);
  const jsonAdjust = event.target.closest('[data-dev-json-adjust]');
  if (jsonAdjust) {
    const field = jsonAdjust.dataset.devJsonAdjust;
    const delta = Number(jsonAdjust.dataset.devJsonDelta) || 0;
    const settings = { jsonInputFontSize: [10, 24], jsonOutputFontSize: [10, 24], jsonCompareLeftFontSize: [10, 24], jsonCompareRightFontSize: [10, 24], jsonInputHeight: [240, 1200], jsonOutputHeight: [240, 1200] };
    const bounds = settings[field];
    if (bounds && delta) {
      state.devTools[field] = DeveloperJsonEditor.clampSetting(Number(state.devTools[field]) + delta, bounds[0], bounds[1], state.devTools[field]);
      saveDevTools();
      return render();
    }
  }
  const countryHeader = event.target.closest?.('.dev-timestamp-country-header-cell');
  if (countryHeader && Number(countryHeader.dataset.suppressCountryToggleUntil || 0) > Date.now()) {
    event.preventDefault();
    event.stopPropagation();
    return;
  }
  const cityHeader = event.target.closest('.dev-timestamp-country-header-cell[data-dev-country-key]');
  const cityExpandAction = event.target.closest('[data-dev-action="timestamp-city-expand"]');
  if (cityHeader && (cityExpandAction || event.target.closest('.dev-timestamp-country-name'))) {
    event.preventDefault();
    event.stopPropagation();
    const countryKey = cityHeader.dataset.devCountryKey;
    const collapsed = new Set(state.devTools.timestampCollapsedCountries || []);
    const isCollapsed = !collapsed.has(countryKey);
    if (isCollapsed) collapsed.add(countryKey); else collapsed.delete(countryKey);
    state.devTools.timestampCollapsedCountries = [...collapsed];
    cityHeader.dataset.devCitiesCollapsed = String(isCollapsed);
    cityHeader.classList.toggle('is-cities-collapsed', isCollapsed);
    cityHeader.querySelector('.dev-timestamp-country-flag-button')?.setAttribute('aria-expanded', String(!isCollapsed));
    const matrix = cityHeader.closest('.dev-timestamp-country-matrix');
    matrix?.querySelectorAll('.dev-timestamp-city-cell[data-dev-country-key]').forEach((cell) => {
      if (cell.dataset.devCountryKey !== countryKey) return;
      const hasCity = Boolean(cell.querySelector('.dev-timestamp-city-card[data-dev-city-id]'));
      const hidden = cell.classList.contains('is-deleted');
      const folded = hasCity && !hidden && isCollapsed;
      cell.classList.toggle('is-country-cities-collapsed', folded);
      cell.toggleAttribute('aria-hidden', hidden || folded);
    });
    saveDevTools();
    return;
  }
  const devAction = event.target.closest('[data-dev-action]');
  if (devAction) {
    if (devAction.dataset.devAction === 'dev-copy-output') return developerCopyOutput();
    if (devAction.dataset.devAction === 'json-expand-all' || devAction.dataset.devAction === 'json-collapse-all') {
      if (devAction.dataset.devAction === 'json-expand-all') state.devTools.formatCollapsed = [];
      else { try { state.devTools.formatCollapsed = collectDeveloperJsonPaths(JSON.parse(state.devTools.formatOutput || 'null')); } catch { state.devTools.formatCollapsed = []; } }
      saveDevTools(); return render();
    }
    return runDeveloperAction(devAction.dataset.devAction, event);
  }
  if (event.target.closest('[data-open-navigation-add]')) return openNavigationAddDialog();
  const navigationOpenAction = event.target.closest('[data-navigation-open-action]');
  if (navigationOpenAction) {
    event.preventDefault(); event.stopPropagation();
    const card = navigationOpenAction.closest('[data-navigation-item]');
    if (card?.dataset.navigationType === 'folder') return openNavigationFolderDialog(card.dataset.navigationId);
    const link = card?.querySelector('[data-navigation-open-site]');
    if (link) return openNavigationSite(link);
    return;
  }
  const navigationPrimary = event.target.closest('[data-navigation-open-site], [data-navigation-open-folder]');
  if (navigationPrimary) {
    if (navigationPrimary.matches('[data-navigation-open-site]') && navigationPrimary.target === '_blank') {
      // Let the real anchor perform the new-tab navigation. Safari treats
      // this native user-gesture path more reliably than a delegated
      // preventDefault() followed by window.open().
      return;
    }
    event.preventDefault(); event.stopPropagation();
    const card = navigationPrimary.closest('[data-navigation-item]');
    if (navigationPrimary.matches('[data-navigation-open-folder]')) return openNavigationFolderDialog(card.dataset.navigationId);
    return openNavigationSite(card.querySelector('[data-navigation-open-site]') || navigationPrimary);
  }
  const navigationEdit = event.target.closest('[data-navigation-edit]');
  if (navigationEdit) {
    event.preventDefault(); event.stopPropagation();
    return openNavigationEditDialog(navigationEdit.dataset.navigationEdit, navigationEdit.closest('[data-navigation-folder-id]')?.dataset.navigationFolderId || '');
  }
  const navigationDelete = event.target.closest('[data-navigation-delete]');
  if (navigationDelete) {
    event.preventDefault(); event.stopPropagation();
    return deleteNavigationSite(navigationDelete.dataset.navigationDelete, navigationDelete.closest('[data-navigation-folder-id]')?.dataset.navigationFolderId || '');
  }
  const navigationSiteLink = event.target.closest('[data-navigation-open-site]');
  if (navigationSiteLink) {
    if (navigationSiteLink.target === '_blank') return;
    event.preventDefault(); event.stopPropagation();
    return openNavigationSite(navigationSiteLink);
  }
  const navigationFolder = event.target.closest('[data-navigation-open-folder]');
  if (navigationFolder) {
    event.preventDefault(); event.stopPropagation();
    return openNavigationFolderDialog(navigationFolder.dataset.navigationOpenFolder);
  }
  if (event.target.closest('[data-reader-layout-toggle]')) {
    state.readerLayout = state.readerLayout === 'list' ? 'grid' : 'list';
    saveReaderLayout(); return render();
  }
  const readerBackupExportButton = event.target.closest('[data-reader-backup-export]');
  if (readerBackupExportButton) return exportReaderBackup(readerBackupExportButton);
  if (event.target.closest('[data-reader-backup-import]')) { $('#readerBackupInput')?.click(); return; }
  const newAction = event.target.closest('[data-feed-only-new]');
  if (newAction) { event.preventDefault(); event.stopPropagation(); return revealHomeFeedNew(newAction.closest('[data-feed-source]')?.dataset.feedSource || state.homeFeed.active); }
  const loadMoreAction = event.target.closest('[data-feed-load-more]');
  if (loadMoreAction) {
    event.preventDefault(); event.stopPropagation();
    const preservedPosition = captureHomeFeedPosition();
    homeFeedExpanded.add(state.homeFeed.active);
    render();
    restoreHomeFeedPosition(preservedPosition);
    return;
  }
  const feedSource = event.target.closest('[data-feed-source]');
  if (feedSource) {
    if (Date.now() < tabSwipeSuppressClickUntil) { event.preventDefault(); return; }
    if (feedSource.dataset.feedSourceIndex != null && handleReorderClick(feedSource, 'feed', Number(feedSource.dataset.feedSourceIndex))) { event.preventDefault(); return; }
    return selectHomeFeedSource(feedSource.dataset.feedSource);
  }
  const feedItem = event.target.closest('[data-feed-link]');
  const feedLink = feedItem?.dataset.feedLink;
  if (feedItem) {
    if (feedLink) {
      if (openFeedLink(feedLink, feedItem.dataset.feedOpenNewTab === 'true')) { markFeedRead(feedItem.dataset.feedId); feedItem.classList.add('is-read'); }
    } else toast(state.language === 'en' ? 'This article link is unavailable' : '这篇文章暂时没有可用链接', 'error');
    return;
  }
  if (state.readerMode === 'reading') {
    const selectionAction = event.target.closest('[data-reader-selection-action]');
    if (selectionAction) { await applyReaderSelectionAction(selectionAction.dataset.readerSelectionAction); return; }
    const commentMarker = event.target.closest('[data-reader-comment-id]');
    if (commentMarker) { showReaderCommentPopover(commentMarker.dataset.readerCommentId, commentMarker); return; }
    if (!event.target.closest('[data-reader-comment-popover]')) hideReaderCommentPopover();
    if (event.target.closest('[data-reader-chapter-prev]')) { goReaderChapter(-1); return; }
    if (event.target.closest('[data-reader-chapter-next]')) { goReaderChapter(1); return; }
    if (event.target.closest('[data-reader-background]')) { openReaderDialog('background'); return; }
    if (event.target.closest('[data-reader-animation]')) { openReaderDialog('animation'); return; }
    if (event.target.closest('[data-reader-comments]')) { openReaderDialog('comments'); return; }
    if (event.target.closest('[data-reader-fullscreen]')) { toggleReaderFullscreen(); return; }
    const surface = event.target.closest('[data-reader-surface]');
    if (surface && !event.target.closest('a,button,input,textarea,select')) {
      if (Date.now() < readerSurfaceTapSuppressClickUntil) return;
      if (Date.now() < swipeSuppressClickUntil) return;
      /* Safari webpage fullscreen has no native reader chrome layer. A tap
         on the reading surface must therefore be the same chrome toggle as
         the standalone PWA, even when the book is using the paged renderer;
         horizontal page turns remain available through an actual swipe. */
      if (isIosSafariBrowser() && state.readerImmersive) {
        toggleReaderChrome();
      } else if (state.readerReadingMode === 'pages' && surface.classList.contains('reader-page-viewport')) {
        const rect = surface.getBoundingClientRect(); const x = event.clientX - rect.left;
        if (x < rect.width * .32) turnReaderPage(-1);
        else if (x > rect.width * .68) turnReaderPage(1);
        else if (state.readerImmersive) toggleReaderChrome();
        else toggleReaderFullscreen();
      } else if (state.readerImmersive) toggleReaderChrome();
      else toggleReaderFullscreen();
      return;
    }
  }
  if (event.target.closest('[data-open-reader-file]')) { $('#readerFileInput')?.click(); return; }
  if (event.target.closest('[data-reader-toc]')) { openReaderDialog('toc'); return; }
  if (event.target.closest('[data-reader-settings]')) { openReaderDialog('settings'); return; }
  if (event.target.closest('[data-close-reader]')) return closeReader();
  const readerMode = event.target.closest('[data-reader-mode]');
  if (readerMode) {
    setReaderReadingMode(readerMode.dataset.readerMode);
    return;
  }
  const readerPageButton = event.target.closest('[data-reader-page-prev], [data-reader-page-next]');
  if (readerPageButton) {
    const direction = readerPageButton.hasAttribute('data-reader-page-next') ? 1 : -1;
    turnReaderPage(direction);
    return;
  }
  const deleteBook = event.target.closest('[data-delete-book]');
  if (deleteBook) {
    event.preventDefault();
    event.stopPropagation();
    if (!window.confirm(t('deleteConfirm'))) return;
    const deletedId = deleteBook.dataset.deleteBook;
    state.library = state.library.filter((book) => book.id !== deletedId);
    window.OneBoxReaderCloudSync?.markDeleted([deletedId]);
    await oneBoxDbDelete('books', deletedId);
    await oneBoxDbDelete('book-covers', deletedId);
    state.library = state.library.filter((book) => book.id !== deletedId);
    saveLibrary(); render(); return;
  }
  const bookCard = event.target.closest('[data-reader-book-card]');
  if (bookCard && handleReorderClick(bookCard, 'book', Number(bookCard.dataset.readerBookIndex))) { event.preventDefault(); return; }
  // A touch drag keeps pointer capture on the card so the browser cannot
  // steal the gesture for page scrolling. In that case the synthetic click
  // can target the article instead of its inner open button; resolve the
  // button from the card as a fallback so a normal tap still opens the book.
  const openReader = event.target.closest('[data-open-reader]') || event.target.closest('[data-reader-book-card]')?.querySelector('[data-open-reader]');
  if (openReader) return openReaderBook(openReader.dataset.openReader);
  if (event.target.closest('[data-annotate-selection]')) return renderAnnotationDialog();
  const deleteAnnotation = event.target.closest('[data-delete-annotation]');
  if (deleteAnnotation) {
    const book = readerBookById(state.readerBookId); if (book) { book.annotations = (book.annotations || []).filter((note) => note.id !== deleteAnnotation.dataset.deleteAnnotation); saveLibrary(); render(); }
    return;
  }
  if (event.target.closest('[data-mine-page-back]')) { closeMineSubpage(); return; }
  if (event.target.closest('[data-settings-page-back]')) { state.settingsPageOpen = false; state.minePage = ''; state.settingsOpen = false; render(); return; }
  if (event.target.closest('[data-open-settings-page]')) { openMineSubpage('settings'); return; }
  if (event.target.closest('[data-open-cloud-sync]')) { location.href = new URL('cloud-sync.html', document.baseURI).href; return; }
  if (event.target.closest('[data-open-pet-page]')) return openMineSubpage('pet');
  if (event.target.closest('[data-check-update]')) return checkForUpdate();
  if (event.target.closest('[data-apply-update]')) return applyUpdate();
  if (event.target.closest('[data-open-github-page]')) return openMineSubpage('account');
  if (event.target.closest('[data-open-recent-reading]')) return renderRecentReading();
  if (event.target.closest('[data-open-agreement-page]')) return openMineSubpage('agreement');
  const messageDelete = event.target.closest('[data-delete-notification]');
  if (messageDelete) { state.notifications = state.notifications.filter((item) => item.id !== messageDelete.dataset.deleteNotification); saveNotifications(); updateNotificationBadge(); render(); return; }
  if (event.target.closest('[data-open-notifications]')) { state.messageView = 'notifications'; render(); return; }
  if (event.target.closest('[data-open-agenda-chat]')) { state.messageView = 'agenda-chat'; render(); return; }
  if (event.target.closest('[data-messages-back]')) { state.messageView = state.messageView === 'agenda-chat' ? 'notifications' : 'main'; render(); return; }
  const dismissMessage = event.target.closest('[data-dismiss-message]');
  if (dismissMessage) { state.dismissedMessages.add(String(dismissMessage.dataset.dismissMessage)); saveStored(STORAGE.dismissedMessages, [...state.dismissedMessages]); updateNotificationBadge(); render(); return; }
  const key = event.target.closest('[data-key]');
  if (key) return calculatorKey(key.dataset.key);
  const scienceKey = event.target.closest('[data-science-key]');
  if (scienceKey) { state.calcJustEvaluated = false; state.calcExpr += scienceKey.dataset.scienceKey; saveCalculator(); return render(); }
  if (event.target.closest('[data-answer]')) { state.calcJustEvaluated = false; state.calcExpr += state.calcHistory[0]?.result || calcPreview(); saveCalculator(); return render(); }
  if (event.target.closest('[data-toggle-inverse]')) { state.calcInverse = !state.calcInverse; return render(); }
  if (event.target.closest('[data-toggle-calc-history]')) { state.calcHistoryOpen = !state.calcHistoryOpen; saveCalculator(); return render(); }
  if (event.target.closest('[data-toggle-angle]')) { state.calcAngle = state.calcAngle === 'deg' ? 'rad' : 'deg'; return render(); }
  const historyExpressionButton = event.target.closest('[data-history-expression]');
  if (historyExpressionButton) { state.calcExpr = historyExpressionButton.dataset.historyExpression || ''; state.calcJustEvaluated = false; saveCalculator(); return render(); }
  const deleteCalcHistory = event.target.closest('[data-delete-calc-history]');
  if (deleteCalcHistory) { state.calcHistory = state.calcHistory.filter((item) => String(item.id || item.at || item.expression) !== deleteCalcHistory.dataset.deleteCalcHistory); saveCalculator(); return render(); }
  if (event.target.closest('[data-clear-calc-history]')) { state.calcHistory = []; saveCalculator(); return render(); }
  if (event.target.closest('[data-open-event-dialog]')) return renderEventDialog();
  const calendarPicker = event.target.closest('[data-calendar-picker]');
  if (calendarPicker) return renderCalendarPickerDialog(calendarPicker.dataset.calendarPicker, true);
  const month = event.target.closest('[data-month]');
  if (month) return setCalendarMonth(state.month.getFullYear(), state.month.getMonth() + Number(month.dataset.month));
  if (event.target.closest('[data-today]')) { state.month = new Date(today.getFullYear(), today.getMonth(), 1); state.selectedDate = dateKey(today); return render(); }
  const day = event.target.closest('[data-date]');
  if (day) {
    state.selectedDate = day.dataset.date;
    if (day.dataset.outside === 'true') { const date = dateFromKey(day.dataset.date); state.month = new Date(date.getFullYear(), date.getMonth(), 1); }
    render();
    return;
  }
  const weatherIconName = event.target.closest('[data-weather-icon-name]');
  if (weatherIconName) {
    event.preventDefault(); event.stopPropagation();
    return toast(weatherIconName.dataset.weatherIconName || '');
  }
  const weatherClear = event.target.closest('[data-weather-clear]');
  if (weatherClear) {
    event.preventDefault(); event.stopPropagation();
    state.weatherSearchRequest += 1; state.weatherSearchQuery = ''; state.weatherSearchTerm = '';
    state.weatherSearchLoading = false; state.weatherSearchError = ''; state.weatherSearchResults = [];
    const input = $('#cityInput');
    if (input) { input.value = ''; input.focus(); }
    weatherClear.hidden = true;
    updateWeatherSearchResults();
    return;
  }
  if (event.target.closest('[data-weather-location-close]') || event.target === event.target.closest('[data-weather-location-overlay]')) {
    state.weatherLocationDialogOpen = false;
    closeWeatherSearchPopover();
    return render();
  }
  const weatherTab = event.target.closest('[data-weather-view-tab]');
  if (weatherTab) { state.weatherViewTab = weatherTab.dataset.weatherViewTab === 'forecast' ? 'forecast' : 'today'; return render(); }
  if (event.target.closest('[data-weather-locations-open]')) { state.weatherLocationDialogOpen = true; return render(); }
  const weatherResult = event.target.closest('[data-weather-result-index]');
  if (weatherResult) {
    const place = state.weatherSearchResults[Number(weatherResult.dataset.weatherResultIndex)];
    state.weatherLocationDialogOpen = false;
    state.weatherSearchQuery = ''; state.weatherSearchTerm = '';
    return addWeatherPlace(place);
  }
  const deleteWeather = event.target.closest('[data-delete-weather]');
  if (deleteWeather) {
    if (deleteWeather.dataset.weatherDeleteHandled === 'true') return;
    deleteWeather.dataset.weatherDeleteHandled = 'true';
    event.preventDefault(); event.stopPropagation();
    return removeWeatherCard(deleteWeather.dataset.deleteWeather, Number(deleteWeather.dataset.deleteWeatherIndex));
  }
  const weatherCard = event.target.closest('[data-weather-card]');
  if (weatherCard) {
    if (handleReorderClick(weatherCard, 'weather', Number(weatherCard.dataset.weatherIndex))) { event.preventDefault(); return; }
    state.activeWeatherId = weatherCard.dataset.weatherCard;
    const selectedCard = state.weatherCards.find((card) => card.id === state.activeWeatherId);
    if (selectedCard?.loadError && !selectedCard.current) return refreshWeatherCard(selectedCard);
    return render();
  }
  const weatherPlace = event.target.closest('[data-weather-place-id]');
  if (weatherPlace) {
    state.weatherLocationDialogOpen = false;
    state.weatherSearchRequest += 1; state.weatherSearchQuery = ''; state.weatherSearchTerm = ''; state.weatherSearchResults = []; state.weatherSearchError = ''; state.weatherSearchLoading = false;
    state.activeWeatherId = weatherPlace.dataset.weatherPlaceId;
    const selectedCard = state.weatherCards.find((card) => card.id === state.activeWeatherId);
    if (selectedCard?.loadError && !selectedCard.current) return refreshWeatherCard(selectedCard);
    closeWeatherSearchPopover();
    return render();
  }
  if (event.target.closest('[data-add-weather-card]')) { $('#cityInput')?.focus(); return toast(state.language === 'en' ? 'Search a city or district to add a card' : '搜索城市或区县即可添加天气卡片'); }
  if (event.target.closest('[data-locate]')) {
    state.weatherLocationDialogOpen = false;
    if (!navigator.geolocation) {
      state.weatherLoading = false;
      state.weatherError = state.language === 'en' ? 'This browser does not support location access.' : '当前浏览器不支持定位。';
      return render();
    }
    state.weatherLoading = true; state.weatherError = ''; render();
    try {
      return navigator.geolocation.getCurrentPosition((position) => {
        void (async () => addWeatherPlace(await reverseGeocode(position.coords.latitude, position.coords.longitude)))().catch((error) => {
          state.weatherLoading = false; state.weatherError = weatherLocationError(error); render();
        });
      }, (error) => {
        state.weatherLoading = false; state.weatherError = weatherLocationError(error); render();
      }, { enableHighAccuracy: false, maximumAge: 120000, timeout: 15000 });
    } catch (error) {
      state.weatherLoading = false; state.weatherError = weatherLocationError(error); render();
    }
  }
  const conversionSwap = event.target.closest('[data-conversion-swap]');
  if (conversionSwap) {
    const config = conversionConfig(conversionSwap.dataset.conversionSwap);
    [config.from, config.to] = [config.to, config.from];
    return render();
  }
  if (event.target.closest('[data-swap-language]')) {
    const source = state.translation.source === 'auto' ? 'en' : state.translation.source;
    const target = state.translation.target === 'auto' ? 'en' : state.translation.target;
    state.translation.source = target; state.translation.target = source; return render();
  }
  const conversionCopy = event.target.closest('[data-copy-conversion]');
  if (conversionCopy) {
    const categoryKey = conversionCopy.dataset.copyConversion;
    const config = conversionConfig(categoryKey);
    const value = formatNumber(convertedValue(categoryKey, config)) + ' ' + units[categoryKey].units[config.to][1];
    try { await navigator.clipboard.writeText(value); const copyStatus = $('#copyStatus'); if (copyStatus) copyStatus.textContent = t('copied'); } catch { toast(state.language === 'en' ? 'Clipboard access was denied' : '浏览器不允许访问剪贴板，请手动复制', 'error'); }
    return;
  }
  if (event.target.closest('[data-copy-translation]')) {
    if (!state.translation.result) return;
    try { await navigator.clipboard.writeText(state.translation.result); toast(t('copied')); } catch { toast(state.language === 'en' ? 'Clipboard access was denied' : '浏览器不允许访问剪贴板，请手动复制', 'error'); }
    return;
  }
  if (event.target.closest('[data-translate-submit]')) return translateText();
  if (event.target.closest('[data-toggle-translation-history]')) { state.translationHistoryOpen = !state.translationHistoryOpen; saveStored(STORAGE.translationHistoryOpen, state.translationHistoryOpen); return render(); }
  const translationHistory = event.target.closest('[data-translation-history]');
  if (translationHistory) {
    const item = state.translationHistory.find((entry) => entry.id === translationHistory.dataset.translationHistory);
    if (item) { state.translation.source = item.source; state.translation.target = item.target; state.translation.input = item.input; state.translation.result = item.result; render(); }
    return;
  }
  const deleteTranslation = event.target.closest('[data-delete-translation]');
  if (deleteTranslation) { state.translationHistory = state.translationHistory.filter((item) => item.id !== deleteTranslation.dataset.deleteTranslation); saveTranslationHistory(); return render(); }
  if (event.target.closest('[data-clear-translation-history]')) { state.translationHistory = []; saveTranslationHistory(); return render(); }
});
workspace.addEventListener('keydown', (event) => {
  const weatherIcon = event.target.closest('[data-weather-icon-name]');
  if (weatherIcon && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    weatherIcon.click();
  }
});
document.addEventListener('click', (event) => {
  if (!event.target.closest('#workspace[data-tool="weather"] .weather-search-area')) closeWeatherSearchPopover();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeWeatherSearchPopover();
});
document.addEventListener('click', (event) => {
  const navigationPage = state.section === 'navigation' || (state.section === 'tools' && state.tool === 'navigation');
  if (!navigationPage || event.target.closest('#workspace[data-tool="navigation"] [data-navigation-item], #workspace[data-tool="navigation"] [data-open-navigation-add], #navigationDialog')) return;
  clearNavigationActionCards();
});
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !state.devTools.formatOutputFullscreen || state.devTools.active !== 'json-format') return;
  event.preventDefault();
  state.devTools.formatOutputFullscreen = false;
  render();
});
workspace.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && state.devTools.formatOutputFullscreen && state.devTools.active === 'json-format') {
    event.preventDefault();
    state.devTools.formatOutputFullscreen = false;
    return render();
  }
  if (event.key !== 'Enter' || !event.target.closest('[data-ticket-wallet-cafe-inline], [data-ticket-wallet-draft-field]')) return;
  event.preventDefault();
  event.target.blur();
});
workspace.addEventListener('focusout', (event) => {
  const ticketInline = event.target.closest('[data-ticket-wallet-draft-field]');
  if (ticketInline && state.ticketWalletEditorOpen && state.ticketWalletDraft) {
    const field = ticketInline.dataset.ticketWalletDraftField;
    let value = String(ticketInline.innerText || ticketInline.textContent || '').replace(/[\r\n]+/g, ' ').replace(/\u00a0/g, ' ').trim();
    if ((field === 'from' || field === 'to') && ticketInline instanceof SVGElement) value = value.replace(/站$/, '');
    if (field === 'departAt' && value) value = ticketWalletDateFromText(value, value) || value;
    state.ticketWalletDraft[field] = value;
    if (field === 'passengerName' || field === 'passengerId') state.ticketWalletDraft.passenger = [state.ticketWalletDraft.passengerId, state.ticketWalletDraft.passengerName].filter(Boolean).join(' ');
    if (field === 'from' || field === 'to') {
      const routeName = [state.ticketWalletDraft.from, state.ticketWalletDraft.to].filter(Boolean).join('至');
      if (routeName) { state.ticketWalletDraft.title = routeName; state.ticketWalletDraft.journey = routeName; }
    }
    return;
  }
  const cafeInline = event.target.closest('[data-ticket-wallet-cafe-inline]');
  if (!cafeInline || !state.ticketWalletEditorOpen || state.ticketWalletDraft?.type !== 'dining') return;
  const field = cafeInline.dataset.ticketWalletCafeInline;
  const rawValue = String(cafeInline.innerText || cafeInline.textContent || '').replace(/[\r\n]+/g, ' ').replace(/\u00a0/g, ' ').trim();
  const value = field === 'departAt' && rawValue ? ticketWalletDateFromText(rawValue, rawValue) || rawValue : rawValue;
  state.ticketWalletDraft[field] = value;
  if (field === 'cafeDrink') state.ticketWalletDraft.diningItem = value;
  updateTicketWalletCafeLabelPreview();
});
workspace.addEventListener('input', (event) => {
  const ticketInline = event.target.closest('[data-ticket-wallet-draft-field]');
  if (ticketInline && state.ticketWalletEditorOpen && state.ticketWalletDraft) {
    const field = ticketInline.dataset.ticketWalletDraftField;
    let value = String(ticketInline.innerText || ticketInline.textContent || '').replace(/[\r\n]+/g, ' ').replace(/\u00a0/g, ' ');
    if ((field === 'from' || field === 'to') && ticketInline instanceof SVGElement) value = value.replace(/站$/, '');
    state.ticketWalletDraft[field] = value.trim();
    if (field === 'passengerName' || field === 'passengerId') state.ticketWalletDraft.passenger = [state.ticketWalletDraft.passengerId, state.ticketWalletDraft.passengerName].filter(Boolean).join(' ');
    if (field === 'from' || field === 'to') {
      const routeName = [state.ticketWalletDraft.from, state.ticketWalletDraft.to].filter(Boolean).join('至');
      if (routeName) { state.ticketWalletDraft.title = routeName; state.ticketWalletDraft.journey = routeName; }
    }
  }
  const cafeInline = event.target.closest('[data-ticket-wallet-cafe-inline]');
  if (cafeInline && state.ticketWalletEditorOpen && state.ticketWalletDraft?.type === 'dining') {
    const field = cafeInline.dataset.ticketWalletCafeInline;
    const value = String(cafeInline.innerText || cafeInline.textContent || '').replace(/[\r\n]+/g, ' ').replace(/\u00a0/g, ' ');
    state.ticketWalletDraft[field] = value;
    if (field === 'cafeDrink') state.ticketWalletDraft.diningItem = value;
    updateTicketWalletCafeLabelPreview(cafeInline);
    if (field === 'cafeMood') workspace.querySelectorAll('[data-ticket-wallet-cafe-mood-preset]').forEach((button) => button.classList.toggle('active', button.dataset.ticketWalletCafeMoodPreset === value.trim()));
  }
  if (event.target.dataset.ticketWalletCafeField && state.ticketWalletEditorOpen && state.ticketWalletDraft) {
    const field = event.target.dataset.ticketWalletCafeField;
    state.ticketWalletDraft[field] = field === 'cafeRating' ? Number(event.target.value) || 0 : event.target.value;
    if (field === 'cafeMood') workspace.querySelectorAll('[data-ticket-wallet-cafe-mood-preset]').forEach((button) => button.classList.toggle('active', button.dataset.ticketWalletCafeMoodPreset === event.target.value));
    updateTicketWalletCafeLabelPreview();
  }
  if (event.target.matches?.('[data-dev-line-numbered]')) syncDeveloperJsonLineNumbers(event.target);
  if (event.target.dataset.devField) { const field = event.target.dataset.devField; state.devTools[field] = event.target.type === 'checkbox' ? event.target.checked : event.target.value; updateDeveloperLiveState(field); }
  const conversionValue = event.target.closest('[data-conversion-value]');
  if (conversionValue) {
    const categoryKey = conversionValue.dataset.conversionValue;
    const config = conversionConfig(categoryKey);
    config.value = event.target.value;
    const output = workspace.querySelector('[data-conversion-result="' + categoryKey + '"] strong');
    if (output) output.textContent = formatNumber(convertedValue(categoryKey, config));
  }
  if (event.target.id === 'translationInput') state.translation.input = event.target.value;
  if (event.target.id === 'cityInput') {
    state.weatherSearchQuery = event.target.value;
    const clearButton = event.target.closest('.weather-search-field')?.querySelector('[data-weather-clear]');
    if (clearButton) clearButton.hidden = !state.weatherSearchQuery.trim();
    if (state.weatherSearchQuery.trim() !== state.weatherSearchTerm && (state.weatherSearchLoading || state.weatherSearchResults.length || state.weatherSearchError)) {
      state.weatherSearchRequest += 1; state.weatherSearchLoading = false; state.weatherSearchError = ''; state.weatherSearchResults = [];
      updateWeatherSearchResults();
    }
  }
});
// The floating reader overview is portaled to <body>, so its actions no longer
// bubble through workspace's delegated click handler.
document.addEventListener('click', (event) => {
  const statsCard = event.target.closest('.reader-inline-stats');
  if (!statsCard || statsCard.parentElement !== document.body || state.section !== 'tools' || state.tool !== 'reader') return;
  if (Date.now() < pageSwipeSuppressClickUntil) { event.preventDefault(); return; }
  if (event.target.closest('[data-open-reader-file]')) {
    event.preventDefault();
    $('#readerFileInput')?.click();
    return;
  }
  if (event.target.closest('[data-reader-layout-toggle]')) {
    event.preventDefault();
    state.readerLayout = state.readerLayout === 'list' ? 'grid' : 'list';
    saveReaderLayout();
    render();
  }
});
workspace.addEventListener('scroll', (event) => {
  if (!event.target.matches?.('[data-dev-line-numbered]')) return;
  syncDeveloperJsonLineNumbers(event.target);
  if (event.target.dataset.devField === 'compareLeft' || event.target.dataset.devField === 'compareRight') syncDeveloperCompareScroll(event.target);
}, true);
window.addEventListener('resize', () => updateDeveloperCompareLineMappings(), { passive: true });
workspace.addEventListener('change', (event) => {
  if (event.target.dataset.ticketWalletCafeField && state.ticketWalletEditorOpen && state.ticketWalletDraft) {
    const field = event.target.dataset.ticketWalletCafeField;
    state.ticketWalletDraft[field] = field === 'cafeRating' ? Number(event.target.value) || 0 : event.target.value;
    updateTicketWalletCafeLabelPreview();
  }
  if (event.target.dataset.devField === 'timestampUnit') { state.devTools.timestampUnit = event.target.value; updateDeveloperLiveState('timestampUnit'); }
  if (event.target.id === 'readerFileInput') { importReaderFiles(event.target.files); return; }
  if (event.target.id === 'readerBackupInput') { const file = event.target.files?.[0]; if (file) void importReaderBackup(file).finally(() => { event.target.value = ''; }); return; }
  if (event.target.id === 'ticketWalletFileInput') { importTicketWalletImage(event.target.files?.[0]); event.target.value = ''; return; }
  if (event.target.id === 'ticketWalletMemoryImageInput') { importTicketWalletImage(event.target.files?.[0]); event.target.value = ''; return; }
  if (event.target.id === 'ticketWalletJsonInput') { importTicketWalletJson(event.target.files?.[0]); event.target.value = ''; return; }
  if (event.target.matches?.('[data-conversion-unit]')) {
    const categoryKey = event.target.dataset.conversionCategory;
    const config = conversionConfig(categoryKey);
    config[event.target.dataset.conversionUnit] = Number(event.target.value);
    return render();
  }
  if (event.target.id === 'translationSource') { state.translation.source = event.target.value; return render(); }
  if (event.target.id === 'translationTarget') { state.translation.target = event.target.value; return render(); }
});
workspace.addEventListener('submit', (event) => {
  event.preventDefault();
  if (event.target.id === 'weatherSearch') {
    const query = $('#cityInput')?.value.trim() || '';
    return query ? searchWeather(query) : refreshWeatherCard(state.weatherCards.find((item) => item.id === state.activeWeatherId));
  }
});

$('#eventDialog').addEventListener('click', (event) => {
  if (event.target === $('#eventDialog') || event.target.closest('[data-close-event-dialog]')) closeEventDialog();
});
$('#calendarPickerDialog').addEventListener('click', (event) => {
  const dialog = $('#calendarPickerDialog');
  if (event.target === dialog || event.target.closest('[data-close-calendar-picker]')) return closeCalendarPickerDialog();
  const modeButton = event.target.closest('[data-calendar-picker-mode]');
  if (modeButton) return renderCalendarPickerDialog(modeButton.dataset.calendarPickerMode);
  const yearShift = event.target.closest('[data-calendar-year-shift]');
  if (yearShift && !yearShift.disabled) {
    const pages = calendarPickerYearPages();
    const currentPage = pages.indexOf(calendarPickerYearStart);
    calendarPickerYearStart = pages[Math.max(0, Math.min(pages.length - 1, currentPage + Number(yearShift.dataset.calendarYearShift)))];
    return renderCalendarPickerDialog('year');
  }
  const yearOption = event.target.closest('[data-calendar-year-option]');
  if (yearOption) {
    calendarPickerDraftYear = Number(yearOption.dataset.calendarYearOption);
    calendarPickerYearStart = calendarPickerYearPageFor(calendarPickerDraftYear);
    return renderCalendarPickerDialog('year');
  }
  const monthOption = event.target.closest('[data-calendar-month-option]');
  if (monthOption) {
    calendarPickerDraftMonth = Number(monthOption.dataset.calendarMonthOption);
    return renderCalendarPickerDialog('month');
  }
  if (event.target.closest('[data-calendar-picker-apply]')) {
    const year = calendarPickerDraftYear;
    const month = calendarPickerDraftMonth;
    closeCalendarPickerDialog();
    return setCalendarMonth(year, month);
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !$('#calendarPickerDialog').hidden) closeCalendarPickerDialog();
});
$('#eventDialog').addEventListener('change', (event) => {
  if (event.target.id === 'eventDateTime') syncEventDateTimeFields();
  if (event.target.id === 'eventRepeat') {
    const weekly = $('.event-weekdays-field', $('#eventDialog')); if (weekly) weekly.hidden = event.target.value !== 'weekly';
    const time = $('#eventTime'); if (time) time.required = Boolean(event.target.value && event.target.value !== 'once');
  }
});
$('#eventDialog').addEventListener('input', (event) => {
  if (event.target.id === 'eventDateTime') syncEventDateTimeFields();
});
function saveCalendarEventFromDialog() {
  const form = $('#eventForm');
  if (!form) return;
  syncEventDateTimeFields();
  const title = $('#eventTitle')?.value.trim() || ''; if (!title) return toast(state.language === 'en' ? 'Enter event details' : '请输入日程内容', 'error');
  const key = $('#eventDate')?.value || state.selectedDate; const repeat = $('#eventRepeat')?.value || 'once'; const time = $('#eventTime')?.value || '';
  if (repeat !== 'once' && !time) return toast(state.language === 'en' ? 'Choose a reminder time for a repeating event' : '周期性日程需要选择提醒时间', 'error');
  const weekdays = repeat === 'weekly' ? $$('input[name="eventWeekday"]', $('#eventDialog')).filter((input) => input.checked).map((input) => Number(input.value)) : [];
  if (repeat === 'weekly' && !weekdays.length) return toast(state.language === 'en' ? 'Choose at least one weekday' : '请至少选择一个星期', 'error');
  try {
    const store = ensureCalendarEventStore();
    const editing = Boolean(calendarEventEditingId);
    const original = calendarEventEditingId ? calendarEventEntries().find(({ event }) => String(event.id) === calendarEventEditingId)?.event : null;
    if (calendarEventEditingId) {
      Object.keys(store).forEach((day) => {
        store[day] = (Array.isArray(store[day]) ? store[day] : []).filter((event) => event && String(event.id) !== calendarEventEditingId);
        if (!store[day].length) delete store[day];
      });
    }
    if (!Array.isArray(store[key])) store[key] = [];
    store[key].push({ ...(original || {}), id: original?.id || uid(), title, time, repeat, weekdays, createdAt: original?.createdAt || Date.now() });
    state.selectedDate = key;
    const selectedDate = dateFromKey(key); state.month = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);
    saveEvents();
    closeEventDialog();
    try { render(); } catch (error) { console.error('Calendar refresh after saving event failed:', error); }
    try { syncAgendaReminders(); scheduleNotificationCheck(); } catch (error) { console.error('Calendar reminder sync failed:', error); }
    toast(editing ? (state.language === 'en' ? 'Event updated' : '日程已更新') : (state.language === 'en' ? 'Event added' : '日程已添加'));
  } catch (error) {
    console.error('Calendar event save failed:', error);
    toast(state.language === 'en' ? 'Could not save the event' : '日程保存失败，请重试', 'error');
  }
}
$('#eventDialog').addEventListener('click', (event) => {
  if (event.target.closest('[data-event-save]')) {
    event.preventDefault();
    saveCalendarEventFromDialog();
  }
});
$('#eventDialog').addEventListener('submit', (event) => {
  if (event.target.id !== 'eventForm') return;
  event.preventDefault();
  saveCalendarEventFromDialog();
});

function applyReaderDialogChoice(choice) {
  const group = choice.dataset.readerChoice; const value = choice.dataset.readerChoiceValue;
  if (group === 'readingMode') {
    setReaderReadingMode(value);
    closeReaderDialog();
  } else if (group === 'fontSize') {
    state.readerPreferences.fontSize = Math.min(26, Math.max(15, Number(value) || 18)); saveReaderPreferences(); applyReaderPreferences(); readerDialogMarkup('settings');
  } else if (group === 'lineHeight' || group === 'paragraphSpacing' || group === 'letterSpacing') {
    state.readerPreferences[group] = Number(value); saveReaderPreferences(); applyReaderPreferences(); readerDialogMarkup('settings');
  } else if (group === 'fullscreenOnOpen') {
    state.readerPreferences.fullscreenOnOpen = value === 'true'; saveReaderPreferences(); readerDialogMarkup('settings');
  } else if (group === 'fontFamily' || group === 'pageAnimation') {
    state.readerPreferences[group] = value; saveReaderPreferences(); applyReaderPreferences(); readerDialogMarkup('settings');
  }
  return true;
}

// Fullscreen is also handled during capture. Safari can retarget a click from
// the fixed reader footer while its browser chrome is moving; handling the
// control before the workspace delegation keeps both reader fullscreen entry
// points reliable.
document.addEventListener('click', (event) => {
  const fullscreen = event.target.closest?.('[data-reader-fullscreen]');
  if (!fullscreen) return;
  event.preventDefault();
  event.stopPropagation();
  toggleReaderFullscreen();
}, true);

// Keep settings choices reliable on installed PWAs as well as desktop. Some
// WebKit builds retarget a click from a freshly-rendered modal button to the
// modal surface, so handle the choice during capture before that retargeting
// can swallow the delegated listener below.
document.addEventListener('click', (event) => {
  const dialog = $('#readerDialog');
  const choice = event.target.closest?.('[data-reader-choice]');
  if (!dialog || !choice || !dialog.contains(choice)) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  applyReaderDialogChoice(choice);
}, true);

// Page corners sit above the reading surface and need to remain a direct,
// reliable control on WebKit as well as desktop browsers. Handle them during
// capture so a surface gesture or a retargeted click cannot swallow the turn.
document.addEventListener('click', (event) => {
  const pageButton = event.target.closest?.('[data-reader-page-prev], [data-reader-page-next]');
  if (!pageButton || pageButton.disabled || state.readerMode !== 'reading' || state.readerReadingMode !== 'pages') return;
  event.preventDefault();
  event.stopImmediatePropagation();
  turnReaderPage(pageButton.hasAttribute('data-reader-page-next') ? 1 : -1);
}, true);

$('#readerDialog').addEventListener('click', (event) => {
  if (event.target === $('#readerDialog')) return closeReaderDialog();
  if (event.target.closest('[data-close-reader]')) return closeReader();
  if (event.target.closest('[data-close-reader-dialog]')) return closeReaderDialog();
  const tocItem = event.target.closest('[data-reader-toc-id]');
  if (tocItem) {
    const item = (state.readerToc || []).find((entry) => entry.id === tocItem.dataset.readerTocId && String(entry.section ?? '') === String(tocItem.dataset.readerTocSection ?? '')) || (state.readerToc || []).find((entry) => entry.id === tocItem.dataset.readerTocId);
    return jumpToReaderToc(item);
  }
  const commentItem = event.target.closest('[data-reader-comment-item]');
  if (commentItem) return jumpToReaderComment(commentItem.dataset.readerCommentItem);
  const theme = event.target.closest('[data-reader-theme]');
  if (theme) { state.readerPreferences.theme = theme.dataset.readerTheme; saveReaderPreferences(); applyReaderPreferences(); return readerDialogMarkup(state.readerDialog === 'background' ? 'background' : 'settings'); }
  const choice = event.target.closest('[data-reader-choice]');
  if (choice) return applyReaderDialogChoice(choice);
  const animation = event.target.closest('[data-reader-animation]');
  if (animation) { state.readerPreferences.pageAnimation = animation.dataset.readerAnimation; saveReaderPreferences(); closeReaderDialog(); return; }
  if (event.target.closest('[data-annotate-selection]')) return renderAnnotationDialog();
  const deleteAnnotation = event.target.closest('[data-delete-annotation]');
  if (deleteAnnotation) {
    const book = readerBookById(state.readerBookId); if (book) { book.annotations = (book.annotations || []).filter((note) => note.id !== deleteAnnotation.dataset.deleteAnnotation); saveLibrary(); render(); }
  }
});
$('#readerDialog').addEventListener('input', (event) => { if (event.target.matches('[data-reader-preference]')) readerPreferenceChanged(event.target); });
$('#readerDialog').addEventListener('change', (event) => {
  if (event.target.matches('[data-reader-preference]')) readerPreferenceChanged(event.target);
  if (event.target.matches('[data-reader-reading-mode]')) { closeReaderDialog(); setReaderReadingMode(event.target.value); }
});
workspace.addEventListener('scroll', (event) => {
  scheduleReaderProgress(event.target.closest('[data-reader-content]'));
}, true);
window.addEventListener('scroll', () => {
  if (readerUsesDocumentScroll()) scheduleReaderProgress($('[data-reader-content]'));
}, { passive: true });
$('#annotationDialog').addEventListener('click', (event) => {
  if (event.target === $('#annotationDialog') || event.target.closest('[data-close-annotation]')) { $('#annotationDialog').hidden = true; clearReaderSelectionState(); suppressReaderPageGesture(700); hideReaderSelectionMenu(); return; }
  if (!event.target.closest('[data-save-annotation]')) return;
  const draft = state.readerAnnotationDraft;
  const book = readerBookById(draft?.bookId || state.readerBookId); const note = $('#annotationText')?.value.trim();
  const selectedText = draft?.quote || state.readerSelectedText;
  if (!book || !selectedText || !note) return toast(state.language === 'en' ? 'Write a note first' : '请先写下标注内容', 'error');
  const position = draft?.position || captureReaderPosition();
  const selection = draft || state.readerSelection || {};
  book.annotations ||= []; book.annotations.push({ id: uid(), kind: 'comment', quote: selectedText, note, start: selection.start, end: selection.end, createdAt: Date.now() });
  syncReaderBookProgressToSnapshot(book, position);
  clearReaderSelectionState(); suppressReaderPageGesture(1200); hideReaderSelectionMenu(); saveLibrary(); $('#annotationDialog').hidden = true; render(); preserveReaderPositionAfterRender(position);
});
document.addEventListener('selectionchange', () => {
  if (!state.readerBookId || state.readerMode !== 'reading') return;
  const range = readerNativeSelectionRange();
  if (!range) {
    // WebKit can briefly collapse the Range after the long-press menu event
    // and restore it on the next selection tick. Keep the OneBox bar alive
    // during that hand-off instead of hiding it permanently.
    if (state.readerSelection && Date.now() < readerSelectionSuppressUntil) return;
    scheduleReaderSelectionMenuHide();
    return;
  }
  suppressReaderPageGesture(1200);
  readerShowSelectionMenu(range);
});
document.addEventListener('selectstart', () => {
  if (state.readerMode !== 'reading') return;
  scheduleReaderNativeSelectionMenuSync();
}, { passive: true });

const layoutNavSwipe = { pointerId: null, startX: 0, startY: 0, suppressClickUntil: 0 };
const layoutNavElement = $('#layoutNav');
layoutNavElement.addEventListener('pointerdown', (event) => {
  if (event.pointerType !== 'touch' || !event.target.closest?.('[data-section]')) return;
  layoutNavSwipe.pointerId = event.pointerId;
  layoutNavSwipe.startX = event.clientX;
  layoutNavSwipe.startY = event.clientY;
}, { passive: true });
document.addEventListener('pointerup', (event) => {
  if (event.pointerId !== layoutNavSwipe.pointerId) return;
  const startX = layoutNavSwipe.startX;
  const startY = layoutNavSwipe.startY;
  layoutNavSwipe.pointerId = null;
  if (!layoutNavElement.contains(event.target)) return;
  const deltaX = event.clientX - startX;
  const deltaY = event.clientY - startY;
  if (Math.abs(deltaX) < 36 || Math.abs(deltaX) <= Math.abs(deltaY) * 1.25) return;
  layoutNavSwipe.suppressClickUntil = Date.now() + 500;
  const entries = mainSectionEntries();
  const activeSection = layoutNavElement.querySelector('[data-section].active')?.dataset.section;
  const currentIndex = entries.findIndex((item) => item.key === activeSection);
  if (currentIndex < 0) return;
  const direction = deltaX < 0 ? 1 : -1;
  const nextIndex = Math.max(0, Math.min(entries.length - 1, currentIndex + direction));
  if (nextIndex !== currentIndex) selectSection(entries[nextIndex].key);
}, { passive: true });
document.addEventListener('pointercancel', (event) => {
  if (event.pointerId === layoutNavSwipe.pointerId) layoutNavSwipe.pointerId = null;
}, { passive: true });

$('#layoutNav').addEventListener('click', (event) => {
  if (Date.now() < layoutNavSwipe.suppressClickUntil) { event.preventDefault(); return; }
  const tab = event.target.closest('[data-section]');
  if (!tab) return;
  if (tab.dataset.section === 'home' && event.detail >= 2) {
    if (state.section !== 'home') selectSection('home');
    toast(state.language === 'en' ? 'Refreshing home…' : '正在刷新首页…');
    loadHomeFeeds(true);
    return;
  }
  selectSection(tab.dataset.section);
});
$('#brandLink').addEventListener('click', (event) => { event.preventDefault(); selectSection('home'); });
$('#languagePicker').addEventListener('change', (event) => { state.languageMode = event.target.value; saveThemeLanguage(); applyLanguage(); renderNav(); render(); if (state.settingsOpen) renderSettings(); });
$('main').addEventListener('scroll', updateMascotScrollState, { passive: true });
window.addEventListener('scroll', updateMascotScrollState, { passive: true });

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && $('#ticketWalletOriginalDialog') && !$('#ticketWalletOriginalDialog').hidden) { closeTicketWalletOriginal(); return; }
  const ticketFieldTarget = event.target.closest?.('[data-ticket-wallet-edit-field]');
  if (ticketFieldTarget && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    openTicketWalletInlineField(ticketFieldTarget.dataset.ticketWalletId, ticketFieldTarget.dataset.ticketWalletEditField, ticketFieldTarget);
    return;
  }
  if (state.readerMode === 'reading' && !event.target.matches('input, textarea, select')) {
    if (event.key === 'ArrowLeft') { event.preventDefault(); turnReaderPage(-1); return; }
    if (event.key === 'ArrowRight') { event.preventDefault(); turnReaderPage(1); return; }
    if (event.key === 'Escape') { if (state.readerDialog) closeReaderDialog(); else closeReader(); return; }
  }
  if (state.tool !== 'calculator' || event.target.matches('input, textarea, select')) return;
  const keyMap = { Enter: '=', Escape: 'AC', Backspace: '⌫', '*': '×', '/': '÷', '-': '−' };
  const key = keyMap[event.key] || event.key;
  if (/^[0-9.+()%,]$/.test(key) || ['=', 'AC', '⌫', '×', '÷', '−'].includes(key)) { event.preventDefault(); calculatorKey(key === ',' ? '.' : key); }
});

$('#themeBtn').addEventListener('click', cycleTheme);
$('#languageBtn').addEventListener('click', cycleLanguage);
$('#settingsBtn').addEventListener('click', () => { if (state.settingsPageOpen) { state.settingsPageOpen = false; state.minePage = ''; render(); } renderSettings(); });
$('#notifyBtn').addEventListener('click', () => {
  state.notificationOpen = !state.notificationOpen;
  if (state.notificationOpen) { state.notifications.forEach((item) => { if (item.at <= Date.now()) item.read = true; }); saveNotifications(); renderNotifications(); }
  else closeNotifications();
  $('#notifyBtn').setAttribute('aria-expanded', String(state.notificationOpen));
});
$('#updateBtn')?.addEventListener('click', applyUpdate);
$('#installBtn').addEventListener('click', async () => { if (!window.installPrompt) return; window.installPrompt.prompt(); await window.installPrompt.userChoice; window.installPrompt = null; $('#installBtn').hidden = true; });
$('#settingsDialog').addEventListener('click', (event) => {
  if (event.target === $('#settingsDialog') || event.target.closest('[data-close-settings]')) return closeSettings();
  if (event.target.closest('[data-open-agreement]')) return renderAgreementDialog();
  if (event.target.closest('[data-check-update]')) return checkForUpdate();
  if (event.target.closest('[data-apply-update]')) return applyUpdate();
  if (event.target.closest('[data-request-notifications]')) return requestNotifications();
  if (event.target.closest('[data-github-login]')) return githubLogin();
  if (event.target.closest('[data-github-cancel]')) return cancelGithubLogin();
  if (event.target.closest('[data-github-upload]')) return githubUpload();
  if (event.target.closest('[data-github-download]')) return githubDownload();
  if (event.target.closest('[data-github-logout]')) return disconnectGithub();
});
$('#homeSourceDialog').addEventListener('click', (event) => {
  if (event.target === $('#homeSourceDialog') || event.target.closest('[data-close-home-source]')) return closeHomeSourceDialog();
  const toggle = event.target.closest('[data-home-source-toggle]');
  if (toggle) return setHomeTabVisibility(toggle.dataset.homeSourceToggle, !homeTabIsVisible(toggle.dataset.homeSourceToggle));
});
$('#navigationDialog').addEventListener('contextmenu', (event) => {
  if (!event.target.closest('.navigation-folder-sites [data-navigation-item]')) return;
  event.preventDefault();
  event.stopPropagation();
});
$('#navigationDialog').addEventListener('click', (event) => {
  if (event.target === $('#navigationDialog') || event.target.closest('[data-close-navigation-dialog]')) return closeNavigationDialog();
  if (!event.target.closest('.navigation-folder-sites [data-navigation-item]')) clearNavigationFolderActionCards();
  const namesToggle = event.target.closest('[data-navigation-toggle-names]');
  if (namesToggle) {
    state.navigationShowNames = !state.navigationShowNames;
    localStorage.setItem('onebox.navigation.showNames', String(state.navigationShowNames));
    const namesLabel = state.language === 'en' ? (state.navigationShowNames ? 'Hide site names' : 'Show site names') : (state.navigationShowNames ? '隐藏网站名称' : '显示网站名称');
    $('#workspace .navigation-page')?.classList.toggle('navigation-names-hidden', !state.navigationShowNames);
    $('#navigationDialog .navigation-folder-dialog-card')?.classList.toggle('navigation-names-hidden', !state.navigationShowNames);
    namesToggle.innerHTML = state.navigationShowNames ? '<strong>A</strong>a' : 'A<strong>a</strong>';
    namesToggle.setAttribute('aria-pressed', String(state.navigationShowNames));
    namesToggle.setAttribute('aria-label', namesLabel);
    namesToggle.title = namesLabel;
    return;
  }
  const iconChoice = event.target.closest('[data-navigation-icon-choice]');
  if (iconChoice) {
    const form = iconChoice.closest('#navigationSiteForm');
    const selectedImage = $('[data-navigation-selected-icon]', form);
    const iconUrl = iconChoice.dataset.iconUrl || '';
    if (form && selectedImage && iconUrl) {
      form.dataset.selectedIcon = iconUrl;
      selectedImage.dataset.iconUrl = iconUrl;
      const currentUrl = navigationSafeUrl($('#navigationUrl', form)?.value);
      const fallbackIcons = navigationIconSources(currentUrl).filter((source) => source !== iconUrl);
      if (fallbackIcons.length) selectedImage.dataset.fallbackSources = fallbackIcons.join('|');
      else delete selectedImage.dataset.fallbackSources;
      selectedImage.src = iconUrl;
      selectedImage.hidden = false;
      $$('.navigation-icon-candidate.is-selected', form).forEach((candidate) => candidate.classList.remove('is-selected'));
      iconChoice.classList.add('is-selected');
    }
    return;
  }
  const refreshCandidates = event.target.closest('[data-navigation-refresh-icons]');
  if (refreshCandidates) {
    const form = refreshCandidates.closest('#navigationSiteForm');
    const url = navigationSafeUrl($('#navigationUrl', form)?.value);
    if (!form || !url) return;
    const refreshIndex = Number(refreshCandidates.dataset.refreshIndex || 0) + 1;
    refreshCandidates.dataset.refreshIndex = String(refreshIndex);
    refreshCandidates.classList.add('is-refreshing');
    const candidates = navigationIconCandidateSources(url);
    form.dataset.navigationCandidatesPending = String(candidates.length);
    $('[data-navigation-icon-candidates]', form).innerHTML = navigationIconCandidatesMarkup(url, refreshIndex, form.dataset.selectedIcon || '');
    if (!candidates.length) refreshCandidates.classList.remove('is-refreshing');
    else {
      clearTimeout(refreshCandidates._navigationRefreshTimer);
      refreshCandidates._navigationRefreshTimer = setTimeout(() => refreshCandidates.classList.remove('is-refreshing'), 6500);
    }
    return;
  }
  const saveButton = event.target.closest('.navigation-save-button');
  if (saveButton) {
    event.preventDefault();
    if (saveButton.form?.id === 'navigationSiteForm') return submitNavigationSiteForm(saveButton.form);
    return saveButton.form?.requestSubmit();
  }
  const clearButton = event.target.closest('[data-navigation-clear]');
  if (clearButton) {
    const input = clearButton.dataset.navigationClear === 'navigationUrl' ? $('#navigationUrl', $('#navigationDialog')) : $('#navigationName', $('#navigationDialog'));
    if (input) {
      input.value = '';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.focus();
    }
    return;
  }
  const refreshIconButton = event.target.closest('[data-navigation-refresh-icon]');
  if (refreshIconButton) {
    const url = navigationSafeUrl($('#navigationUrl', $('#navigationDialog'))?.value);
    if (!url) return;
    const refreshIndex = Number(refreshIconButton.dataset.refreshIndex || 0) + 1;
    refreshIconButton.dataset.refreshIndex = String(refreshIndex);
    refreshIconButton.classList.add('is-refreshing');
    clearTimeout(refreshIconButton._navigationRefreshTimer);
    refreshIconButton._navigationRefreshTimer = setTimeout(() => finishNavigationIconRefresh(refreshIconButton), 6500);
    refreshIconButton.innerHTML = navigationIconPreviewImageMarkup(url, refreshIndex);
    return;
  }
  if (Date.now() < navigationSuppressClickUntil && event.target.closest('.navigation-folder-sites [data-navigation-item]')) { event.preventDefault(); return; }
  const action = event.target.closest('[data-navigation-action]');
  if (action) {
    const { siteId, folderId = '' } = state.navigationDialog || {};
    if (action.dataset.navigationAction === 'cancel') return closeNavigationDialog();
    if (action.dataset.navigationAction === 'edit') return folderId ? openNavigationEditDialog(siteId, folderId) : (navigationFindRootItem(siteId)?.type === 'folder' ? openNavigationFolderDialog(siteId) : openNavigationEditDialog(siteId));
    if (action.dataset.navigationAction === 'delete') return folderId ? deleteNavigationSite(siteId, folderId) : (navigationFindRootItem(siteId)?.type === 'folder' ? deleteNavigationFolder(siteId) : deleteNavigationSite(siteId));
  }
  if (event.target.closest('[data-navigation-add-in-folder]')) return openNavigationAddDialog(state.navigationDialog?.folderId || '');
  const navigationOpenAction = event.target.closest('[data-navigation-open-action]');
  if (navigationOpenAction) {
    event.preventDefault(); event.stopPropagation();
    const card = navigationOpenAction.closest('[data-navigation-item]');
    const link = card?.querySelector('[data-navigation-open-site]');
    if (link) return openNavigationSite(link);
  }
  const navigationSiteLink = event.target.closest('[data-navigation-open-site]');
  if (navigationSiteLink) {
    if (navigationSiteLink.target === '_blank') return;
    event.preventDefault(); event.stopPropagation(); return openNavigationSite(navigationSiteLink);
  }
  const edit = event.target.closest('[data-navigation-edit]');
  if (edit) return openNavigationEditDialog(edit.dataset.navigationEdit, edit.closest('[data-navigation-folder-id]')?.dataset.navigationFolderId || state.navigationDialog?.folderId || '');
  const remove = event.target.closest('[data-navigation-delete]');
  if (remove) return deleteNavigationSite(remove.dataset.navigationDelete, remove.closest('[data-navigation-folder-id]')?.dataset.navigationFolderId || '');
  if (event.target.closest('[data-navigation-delete-folder]')) return deleteNavigationFolder(state.navigationDialog?.folderId || '');
});
$('#navigationDialog').addEventListener('input', (event) => {
  if (event.target.id === 'navigationFolderName') {
    const saveButton = $('.navigation-folder-save-button', $('#navigationDialog'));
    if (saveButton) saveButton.hidden = !String(event.target.value || '').trim();
    return;
  }
  if (!['navigationUrl', 'navigationName'].includes(event.target.id)) return;
  const dialog = $('#navigationDialog');
  const urlInput = $('#navigationUrl', dialog);
  const nameInput = $('#navigationName', dialog);
  const url = navigationSafeUrl(urlInput?.value);
  const clearButton = $('[data-navigation-clear="' + event.target.id + '"]', dialog);
  if (clearButton) clearButton.hidden = !String(event.target.value || '').trim();
  const candidateRow = $('[data-navigation-icon-candidates-row]', dialog);
  const refreshCandidates = $('[data-navigation-refresh-icons]', dialog);
  const candidates = $('[data-navigation-icon-candidates]', dialog);
  const selectedIcon = $('[data-navigation-selected-icon]', dialog);
  const siteForm = $('#navigationSiteForm', dialog);
  if (event.target.id === 'navigationUrl' && siteForm) {
    if (siteForm._navigationIconFetchTimer) clearTimeout(siteForm._navigationIconFetchTimer);
    const defaultIcon = navigationIconUrl(url);
    siteForm.dataset.selectedIcon = defaultIcon;
    if (selectedIcon) {
      if (defaultIcon) selectedIcon.src = defaultIcon;
      selectedIcon.dataset.iconUrl = defaultIcon;
      selectedIcon.dataset.navigationUrl = url;
      const fallbackIcons = navigationIconSources(url).filter((source) => source !== defaultIcon);
      if (fallbackIcons.length) selectedIcon.dataset.fallbackSources = fallbackIcons.join('|');
      else delete selectedIcon.dataset.fallbackSources;
      selectedIcon.hidden = !defaultIcon;
      const selectedIconWrap = selectedIcon.closest('.navigation-selected-icon-wrap');
      if (selectedIconWrap) selectedIconWrap.hidden = !defaultIcon;
    }
    if (candidateRow) candidateRow.hidden = !url;
    if (refreshCandidates) {
      refreshCandidates.hidden = !url;
      refreshCandidates.dataset.refreshIndex = '0';
      refreshCandidates.classList.remove('is-refreshing');
    }
    if (candidates) candidates.innerHTML = '';
    if (url) {
      siteForm._navigationIconFetchTimer = setTimeout(() => {
        if ($('#navigationUrl', dialog)?.value !== event.target.value) return;
        const iconCandidates = navigationIconCandidateSources(url);
        siteForm.dataset.navigationCandidatesPending = String(iconCandidates.length);
        if (refreshCandidates) refreshCandidates.classList.toggle('is-refreshing', iconCandidates.length > 0);
        if (candidates) candidates.innerHTML = navigationIconCandidatesMarkup(url, 0, defaultIcon);
        if (!iconCandidates.length) refreshCandidates?.classList.remove('is-refreshing');
      }, 250);
    }
  }
  const saveButton = $('#navigationSiteForm .navigation-save-button', dialog);
  if (saveButton) saveButton.hidden = !(url && String(nameInput?.value || '').trim());
});
$('#navigationDialog').addEventListener('submit', (event) => {
  event.preventDefault();
  if (event.target.id === 'navigationSiteForm') return submitNavigationSiteForm(event.target);
  if (event.target.id === 'navigationFolderForm') {
    const folder = navigationFindFolder(state.navigationDialog?.folderId || ''); if (!folder) return closeNavigationDialog();
    folder.name = $('#navigationFolderName', event.target)?.value.trim() || folder.name; saveNavigation(); render(); return;
  }
  if (event.target.id === 'navigationCreateFolderForm') return createNavigationFolder($('#navigationFolderName', event.target)?.value, state.navigationFolderDraft?.firstId, state.navigationFolderDraft?.secondId);
});
function handleSettingsChange(event) {
  if (event.target.id === 'petPresentation') {
    saveMascotPresentation(event.target.value);
    if (state.settingsPageOpen) render(); else renderSettings();
    return;
  }
  if (event.target.id === 'settingsNavigationLocation') {
    state.navigationLocation = event.target.value === 'tools' ? 'tools' : 'main';
    localStorage.setItem(STORAGE.navigationLocation, state.navigationLocation);
    state.toolOrder = normalizeToolOrder(state.toolOrder, state.navigationLocation === 'tools', state.navigationLocation === 'tools');
    saveToolOrder();
    if (state.navigationLocation === 'tools') state.section = 'tools', state.tool = 'navigation';
    if (state.navigationLocation === 'main' && state.section === 'tools' && state.tool === 'navigation') state.section = 'navigation';
    const route = state.section === 'tools' ? state.tool : state.section;
    if (location.hash.slice(1) !== route) history.replaceState(null, '', '#' + route);
    renderNav(); renderTopNav(); render(); renderSettings();
  }
  if (event.target.id === 'settingsTheme') { state.theme = event.target.value; saveThemeLanguage(); applyTheme(); render(); }
  if (event.target.id === 'settingsColor') { state.color = ['mono', 'purple', 'blue', 'green', 'yellow'].includes(event.target.value) ? event.target.value : 'mono'; saveColorPreference(); applyTheme(); render(); renderSettings(); }
  if (event.target.id === 'settingsLanguage') { state.languageMode = event.target.value; saveThemeLanguage(); applyLanguage(); renderNav(); render(); renderSettings(); }
  if (event.target.id === 'settingsNotifications') { state.notificationPreference = event.target.value; saveStored(STORAGE.notificationPreference, state.notificationPreference); if (state.notificationPreference === 'allow') requestNotifications(); }
  if (event.target.id === 'settingsOpenMode') { state.openMode = event.target.value === 'new-tab' ? 'new-tab' : 'current'; saveStored(STORAGE.openMode, state.openMode); }
}
$('#settingsDialog').addEventListener('change', handleSettingsChange);
$('#workspace').addEventListener('input', (event) => {
  if (event.target.id === 'accountEmail') {
    state.accountEmail = event.target.value;
    const sendCodeButton = $('#workspace').querySelector('[data-account-send-code]');
    if (sendCodeButton) sendCodeButton.disabled = state.accountLoginMode === 'github' || !isValidAccountEmail(event.target.value);
    syncAccountLoginSubmitState(event.target.closest('[data-account-login-form]'));
  }
  if (event.target.id === 'accountVerificationCode') {
    state.accountVerificationCode = event.target.value;
    syncAccountLoginSubmitState(event.target.closest('[data-account-login-form]'));
  }
});
$('#workspace').addEventListener('change', (event) => {
  if (state.settingsPageOpen) { handleSettingsChange(event); return; }
  if (state.minePage === 'pet') {
    if (event.target.id === 'petVisibility') { state.mascotVisible = event.target.value !== 'hide'; saveMascotVisibility(); syncMascotVisibility(); render(); return; }
    if (event.target.id === 'petDisplayMode') { state.mascotDisplayMode = event.target.value === 'full' ? 'full' : 'half'; saveMascotDisplayMode(); syncMascotDisplayMode(true); render(); return; }
  }
  if (!['pet', 'account'].includes(state.minePage)) return;
  if (event.target.id === 'githubAgreement') {
    state.githubAgreementAccepted = event.target.checked;
    localStorage.setItem(STORAGE.githubAgreement, String(state.githubAgreementAccepted));
    render();
    return;
  }
  const autoSyncToggle = event.target.closest('[data-github-auto-sync]');
  if (autoSyncToggle) window.OneBoxGithubAutoSync?.setEnabled(autoSyncToggle.checked);
});
$('#settingsDialog').addEventListener('input', () => {});
$('#petDialog').addEventListener('click', (event) => {
  if (event.target === $('#petDialog') || event.target.closest('[data-close-pet]')) return closePetDialog();
  const outfit = event.target.closest('[data-pet-outfit]');
  if (outfit && setPetOutfit(outfit.dataset.petOutfit)) toast(state.language === 'en' ? 'Outfit equipped' : '服饰已换上', 'info');
});
$('#ticketWalletOriginalDialog').addEventListener('click', (event) => {
  const dialog = $('#ticketWalletOriginalDialog');
  if (event.target === dialog || event.target.closest('[data-close-ticket-wallet-original]')) closeTicketWalletOriginal();
});
$('#petDialog').addEventListener('change', (event) => {
  if (event.target.id === 'petVisibility') {
    state.mascotVisible = event.target.value !== 'hide';
    saveMascotVisibility();
    syncMascotVisibility();
    renderPetDialog();
  }
  if (event.target.id === 'petDisplayMode') {
    state.mascotDisplayMode = event.target.value === 'full' ? 'full' : 'half';
    saveMascotDisplayMode();
    syncMascotDisplayMode(true);
    renderPetDialog();
  }
});
$('#agreementDialog').addEventListener('click', (event) => {
  if (event.target === $('#agreementDialog') || event.target.closest('[data-close-agreement]')) closeAgreementDialog();
});
$('#recentReadingDialog').addEventListener('click', (event) => {
  if (event.target === $('#recentReadingDialog') || event.target.closest('[data-close-recent-reading]')) return closeRecentReading();
  const reactionButton = event.target.closest('[data-feed-reaction]');
  if (reactionButton) {
    event.preventDefault(); event.stopPropagation();
    setHomeFeedReaction(reactionButton.closest('[data-feed-id]')?.dataset.feedId, reactionButton.dataset.feedReaction);
    return renderRecentReading();
  }
  const feedItem = event.target.closest('[data-feed-link]');
  if (!feedItem) return;
  if (openFeedLink(feedItem.dataset.feedLink)) {
    markFeedRead(feedItem.dataset.feedId);
    feedItem.classList.add('is-read');
  }
});
$('#githubDialog').addEventListener('click', (event) => {
  if (event.target === $('#githubDialog') || event.target.closest('[data-close-github]')) return closeGithubDialog();
  if (event.target.closest('[data-open-agreement]')) { event.preventDefault(); event.stopPropagation(); return renderAgreementDialog(); }
  const providerButton = event.target.closest('[data-auth-provider]');
  if (providerButton) return startAccountLogin(providerButton.dataset.authProvider);
  if (event.target.closest('[data-github-login]')) return githubLogin();
  if (event.target.closest('[data-github-cancel]')) return cancelGithubLogin();
  if (event.target.closest('[data-github-token]')) return githubUseAccessToken();
  if (event.target.closest('[data-github-upload]')) return githubUpload();
  if (event.target.closest('[data-github-download]')) return githubDownload();
  if (event.target.closest('[data-github-logout]')) return disconnectGithub();
});
$('#githubDialog').addEventListener('change', (event) => {
  if (event.target.id === 'githubAgreement') {
    state.githubAgreementAccepted = event.target.checked;
    localStorage.setItem(STORAGE.githubAgreement, String(state.githubAgreementAccepted));
    $$('#githubDialog [data-auth-provider]').forEach((login) => { login.disabled = !state.githubAgreementAccepted; });
  }
  const autoSyncToggle = event.target.closest('[data-github-auto-sync]');
  if (autoSyncToggle) window.OneBoxGithubAutoSync?.setEnabled(autoSyncToggle.checked);
});
$('#notificationPanel').addEventListener('click', (event) => {
  if (event.target === $('#notificationPanel') || event.target.closest('[data-close-notifications]')) return closeNotifications();
  const deleteNotification = event.target.closest('[data-delete-notification]');
  if (deleteNotification) { state.notifications = state.notifications.filter((item) => item.id !== deleteNotification.dataset.deleteNotification); saveNotifications(); renderNotifications(); updateNotificationBadge(); }
});
document.addEventListener('click', (event) => {
  const visibilityToggle = event.target.closest('[data-pet-visibility-toggle]');
  if (visibilityToggle) {
    state.mascotVisible = !state.mascotVisible;
    saveMascotVisibility(); syncMascotVisibility();
    if (state.section === 'mine' && state.minePage === 'pet') render(); else renderPetDialog();
    return;
  }
  const levelSlide = event.target.closest('[data-pet-level-slide]');
  if (levelSlide) {
    levelSlide.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    return;
  }
  const pointsButton = event.target.closest('[data-pet-points-info]');
  if (pointsButton) {
    const popover = pointsButton.parentElement?.querySelector('[data-pet-points-popover]');
    const shouldOpen = Boolean(popover?.hidden);
    $$('[data-pet-points-popover]').forEach((item) => { item.hidden = true; item.parentElement?.querySelector('[data-pet-points-info]')?.setAttribute('aria-expanded', 'false'); });
    if (popover) { popover.hidden = !shouldOpen; pointsButton.setAttribute('aria-expanded', String(shouldOpen)); }
    event.preventDefault();
    return;
  }
  if (!event.target.closest('[data-pet-points-popover]')) {
    $$('[data-pet-points-popover]').forEach((item) => { item.hidden = true; item.parentElement?.querySelector('[data-pet-points-info]')?.setAttribute('aria-expanded', 'false'); });
  }
  $$('.ticket-wallet-detail-more[open]').forEach((menu) => { if (!menu.contains(event.target) || event.target.closest('button')) menu.open = false; });
  if (state.notificationOpen && !event.target.closest('#notificationPanel, #notifyBtn')) closeNotifications();
});
document.addEventListener('pointerdown', unlockAlertAudio, { once: true, passive: true });
window.addEventListener('pagehide', () => {
  // openFeedLink() already captured the real scrollTop before navigation.
  // Safari may reset the document to 0 while dispatching pagehide; do not
  // overwrite the saved position with that transient value.
  if (!feedNavigationPending) saveNavigationPosition();
  // Do not let a request that was in flight before the page was hidden keep
  // the cached homepage in an endless loading state when iOS restores it.
  homeFeedRequests.clear();
  state.homeFeed.loading = false;
  clearFeedNavigationPending();
  flushReaderProgress(false); clearTimeout(persistenceTimer); writePersistentSnapshot();
});
window.addEventListener('pageshow', (event) => {
  let returningToHome = event.persisted;
  try {
    const saved = JSON.parse(sessionStorage.getItem(NAVIGATION_SESSION_KEY) || 'null');
    returningToHome ||= Boolean(saved && saved.hash === location.hash && Date.now() - Number(saved.savedAt || 0) <= 30 * 60 * 1000);
  } catch { /* session storage may be disabled */ }
  // iOS Safari/PWA can restore the old swipe transform and viewport-sized
  // bottom inset from the external page. Clear those transient styles before
  // restoring the user's exact tab and scroll position.
  pageSwipeAnimationToken = 0;
  pageSwipeGesture = null;
  clearPageSwipeTrack();
  if (returningToHome) {
    refreshOneBoxViewportMetrics();
    scheduleHomeFeedSurfaceSync();
  } else syncOneBoxViewportMetrics();
  clearFeedNavigationPending();
  restoreNavigationPosition();
  if (returningToHome) window.setTimeout(recoverHomeLayoutAfterReturn, 360);
});
window.addEventListener('beforeinstallprompt', (event) => { event.preventDefault(); window.installPrompt = event; $('#installBtn').hidden = false; });
window.addEventListener('online', () => { $('#connectionStatus').textContent = t('online'); toast(state.language === 'en' ? 'Back online' : '网络已恢复'); });
window.addEventListener('offline', () => { $('#connectionStatus').textContent = t('offline'); toast(state.language === 'en' ? 'Offline mode' : '已切换到离线模式'); });
window.addEventListener('hashchange', () => {
  const route = location.hash.slice(1);
  if (route === 'ticket-wallet' || route === 'journey') { state.section = 'mine'; state.minePage = 'journey'; state.ticketWalletView = 'tickets'; state.settingsPageOpen = false; state.ticketWalletOpen = true; window.scrollTo(0, 0); renderNav(); renderTopNav(); render(); window.scrollTo(0, 0); scheduleTicketWalletFilterFocus(false); void hydrateTicketWalletImages(); }
  else if (['home', 'navigation', 'messages', 'mine'].includes(route)) selectSection(route);
  else selectTool(route);
});
window.matchMedia?.('(prefers-color-scheme: dark)').addEventListener?.('change', () => { if (state.theme === 'system') applyTheme(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) { flushReaderProgress(false); void writePersistentSnapshot(); } if (!document.hidden) { state.swRegistration?.update().catch(() => {}); if (state.section === 'home') scheduleHomeFeedSurfaceSync(); } });
window.addEventListener('focus', () => { state.swRegistration?.update().catch(() => {}); if (state.section === 'home') scheduleHomeFeedSurfaceSync(); });
const handleReaderFullscreenChange = () => {
  const active = Boolean(readerFullscreenElement());
  if (active) {
    readerNativeFullscreen = true;
    updateReaderFullscreenControl();
  } else if (readerNativeFullscreen && state.readerMode === 'reading' && state.readerImmersive) {
    readerNativeFullscreen = false;
    state.readerImmersive = false; render();
  } else updateReaderFullscreenControl();
};
document.addEventListener('fullscreenchange', handleReaderFullscreenChange);
document.addEventListener('webkitfullscreenchange', handleReaderFullscreenChange);
let homeFeedPollTimer = null;
function scheduleHomeFeedPolling() {
  if (homeFeedPollTimer) return;
  homeFeedPollTimer = setInterval(() => {
    if (!document.hidden && state.section === 'home') {
      void loadHomeFeeds(false);
      scheduleHomeFeedPrefetch();
    }
  }, RSS_REFRESH_INTERVAL);
}
function bootApp() {
  const githubCallback = consumeGithubOAuthCallback();
  if (githubCallback) {
    state.section = 'mine';
    state.minePage = 'pet';
    state.ticketWalletOpen = false;
    state.tool = 'calculator';
  }
  ensureCalendarEventStore();
  syncTicketWalletCalendarEvents();
  try { history.scrollRestoration = 'manual'; } catch { /* unsupported */ }
  mountMascot();
  configureReaderCloudSync();
  setInterval(checkNotifications, 30000);
  applyLanguage(); renderNav(); render(); if (state.ticketWalletOpen) scheduleTicketWalletFilterFocus(false); checkNotifications(); scheduleHomeFeedPolling(); void hydrateTicketWalletImages();
  void hydrateGithubUser();
  setupServiceWorker();
  if (githubCallback?.token) toast(state.language === 'en' ? 'GitHub connected' : 'GitHub 已连接');
  else if (githubCallback?.error) toast(githubCallback.error === 'missing_worker_secret' ? (state.language === 'en' ? 'OAuth service is not configured yet' : 'OAuth 服务尚未配置完成') : (state.language === 'en' ? 'GitHub authorization failed' : 'GitHub 授权失败'), 'error');
  return Boolean(githubCallback);
}
// Render the shell immediately. IndexedDB snapshot recovery is a best-effort
// background task; blocking boot here leaves Safari showing an empty shell while
// an OAuth callback or a slow private-mode database request is being processed.
const githubCallbackHandled = bootApp();
persistentRecovery = restorePersistentSnapshot();
persistentRecovery.then((restored) => {
  if (restored && state.readerMode !== 'reading') {
    state.library = normalizeReaderLibrary(parseStored(STORAGE.library, []));
    if (state.section === 'tools' && state.tool === 'reader') render();
  }
  // Recover auth in place even when IndexedDB takes longer than the reload limit.
  if (!githubCallbackHandled && !state.github.token) {
    const account = parseStored(STORAGE.github, {});
    if (account?.token) {
      Object.assign(state.github, { ...account, token: account.token, refreshToken: account.refreshToken || '', tokenExpiresAt: Number(account.tokenExpiresAt) || 0, refreshTokenExpiresAt: Number(account.refreshTokenExpiresAt) || 0, user: account.user || null, gistId: account.gistId || '' });
      renderNav(); render();
      if (githubPageIsVisible()) renderGithubDialog();
      void hydrateGithubUser();
    }
  }
  // A late snapshot must never reload the OAuth callback page. Also avoid
  // surprising a user with a reload after a very slow database response.
  if (restored && !githubCallbackHandled && performance.now() < 5000) { window.location.reload(); return; }
  readerCloudReady = true;
  if (state.github.token) queueReaderCloudSync(500);
  window.dispatchEvent(new CustomEvent('onebox:app-ready'));
}).catch(() => { /* local persistence is optional */ });

document.addEventListener('keydown', (event) => {
  if (state.ticketWalletEditorOpen && event.key === 'Tab') {
    const sheet = workspace.querySelector('[data-ticket-wallet-add-sheet]');
    const focusable = [...(sheet?.querySelectorAll('button:not([disabled]), a[href], input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])') || [])].filter((element) => element.getClientRects().length > 0);
    if (!focusable.length) {
      event.preventDefault();
      sheet?.focus({ preventScroll: true });
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && (document.activeElement === first || !sheet?.contains(document.activeElement))) {
      event.preventDefault();
      last.focus();
      return;
    }
    if (!event.shiftKey && (document.activeElement === last || !sheet?.contains(document.activeElement))) {
      event.preventDefault();
      first.focus();
      return;
    }
  }
  if (event.key === 'Escape') {
    const openPointsPopover = $('[data-pet-points-popover]:not([hidden])');
    if (openPointsPopover) { openPointsPopover.hidden = true; openPointsPopover.parentElement?.querySelector('[data-pet-points-info]')?.setAttribute('aria-expanded', 'false'); }
    $$('.ticket-wallet-detail-more[open]').forEach((menu) => { menu.open = false; menu.querySelector('summary')?.focus(); });
  }
});
document.addEventListener('click', (event) => {
  const announcementButton = event.target.closest('[data-cloud-announcement-read]');
  const overlay = $('#oneboxAnnouncementModal');
  if (announcementButton) {
    const id = announcementButton.dataset.cloudAnnouncementRead;
    if (overlay?.dataset.cloudAnnouncement === id) { try { sessionStorage.setItem('onebox-announcement-dismissed-' + id, 'true'); } catch {} overlay.remove(); }
    const config = window.OneBoxCloudConfig || {};
    config.announcements = (config.announcements || []).map((item) => item.id === id ? { ...item, read: true } : item);
    window.OneBoxCloudConfig = config; window.dispatchEvent(new CustomEvent('onebox:public-config', { detail: config }));
    void window.OneBoxCloudSync?.markAnnouncementRead?.(id).catch(() => {});
    return;
  }
  if (overlay && event.target === overlay) { overlay.querySelector('[data-cloud-announcement-read]')?.click(); }
});
window.addEventListener('onebox:public-config', () => { renderNav(); renderTopNav(); render(); });
window.addEventListener('onebox-track-records-changed', () => { if (window.OneBoxMinePages?.isJourneyPage?.()) render(); });
