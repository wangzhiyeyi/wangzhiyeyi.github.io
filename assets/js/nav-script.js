// 站点页头：全站唯一的页头模板
// 各页只需保留 <header><div class="container"></div></header>，并在其后引入本脚本，
// 修改姓名、副标题、档案链接或导航时只改这一个文件。
//
// 页面类型取自 <body data-page-type>：
//   未设置   → 首页（资源路径无前缀）
//   posts-page → 博客列表页
//   post     → 文章页（位于 posts/ 目录，资源路径带 ../ 前缀）

const PROFILE_LINKS = [
    {
        key: 'orcid',
        label: 'ORCID',
        url: 'https://orcid.org/0000-0003-1963-2326'
    },
    {
        key: 'scholar',
        label: 'Google Scholar',
        url: 'https://scholar.google.com/citations?user=IoGIMZwAAAAJ'
    }
];

// 主题模式的显示名称；切换逻辑在 theme.js
const THEME_LABELS = {
    auto: 'Auto',
    light: 'Light',
    dark: 'Dark'
};

function syncThemeToggle() {
    const button = document.querySelector('.theme-toggle');
    if (!button || !window.siteTheme) return;

    const update = () => {
        const label = THEME_LABELS[window.siteTheme.mode];
        button.querySelector('.theme-toggle__label').textContent = label;
        button.setAttribute('aria-label', 'Theme: ' + label + '. Switch theme');
        button.title = 'Theme: ' + label;
    };

    button.addEventListener('click', () => {
        window.siteTheme.cycle();
        update();
    });
    update();
}

function renderHeader() {
    const headerContainer = document.querySelector('header > .container');
    if (!headerContainer) return;

    const pageType = document.body.getAttribute('data-page-type') || 'home';
    const root = pageType === 'post' ? '../' : '';
    const isBlogSection = pageType === 'post' || pageType === 'posts-page';

    const navItems = [
        { label: 'About', url: root + 'index.html#about' },
        { label: 'Blog', url: root + 'blog.html', active: isBlogSection },
        { label: 'Publication', url: root + 'index.html#research' },
        { label: 'Contact', url: root + 'index.html#contact' }
    ];

    const navHtml = navItems.map(item => (
        `<li><a href="${item.url}" class="nav-link${item.active ? ' active' : ''}"${item.active ? ' aria-current="page"' : ''}>${item.label}</a></li>`
    )).join('');

    const profileHtml = PROFILE_LINKS.map(item => (
        `<span class="profile-item profile-item--${item.key}"><span class="profile-sep" aria-hidden="true">&middot;</span><a class="profile-link profile-link--${item.key}" href="${item.url}" target="_blank" rel="noopener" title="${item.label}" aria-label="${item.label}"><span>${item.label}</span></a></span>`
    )).join('');

    // 主题切换按钮：图标反映当前明暗，文字表示当前模式
    const themeHtml = '<span class="profile-item profile-item--theme"><span class="profile-sep" aria-hidden="true">&middot;</span><button type="button" class="theme-toggle"><span class="theme-toggle__label">Auto</span></button></span>';

    headerContainer.innerHTML = `
        <h1><a href="${root}index.html">Zhi WANG (王治)</a></h1>
        <div class="header-meta"><p class="subtitle">Ph.D. in Accounting</p>${profileHtml}${themeHtml}</div>
        <nav aria-label="Main">
            <ul>${navHtml}</ul>
        </nav>
    `;

    syncThemeToggle();
}

// 脚本紧跟在 </header> 之后同步执行，首屏绘制前页头即已就位
renderHeader();
