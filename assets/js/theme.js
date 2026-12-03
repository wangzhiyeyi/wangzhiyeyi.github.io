// 主题模式：auto（按浏览者本地时间）/ light / dark
// 本脚本放在 <head> 中同步执行，首屏绘制前就确定明暗，不会先闪一下浅色。
(function () {
    var STORAGE_KEY = 'theme-mode';
    var MODES = ['auto', 'light', 'dark'];
    var DARK_FROM_HOUR = 18;  // 18:00 起进入深色
    var DARK_UNTIL_HOUR = 6;  // 06:00 起恢复浅色

    var mode = 'auto';
    try {
        var savedMode = localStorage.getItem(STORAGE_KEY);
        if (MODES.indexOf(savedMode) !== -1) mode = savedMode;
    } catch (error) {
        // 隐私模式下本地存储不可用，退回自动模式
    }

    function apply() {
        var hour = new Date().getHours();
        var isDark = mode === 'dark'
            || (mode === 'auto' && (hour >= DARK_FROM_HOUR || hour < DARK_UNTIL_HOUR));
        document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
        document.documentElement.setAttribute('data-theme-mode', mode);
    }

    apply();

    // 自动模式下每分钟重新判断，页面开着跨过时间点时会自动切换
    setInterval(function () {
        if (mode === 'auto') apply();
    }, 60 * 1000);

    // 供页头的切换按钮使用
    window.siteTheme = {
        get mode() {
            return mode;
        },
        // 依次切换 auto → light → dark → auto
        cycle: function () {
            mode = MODES[(MODES.indexOf(mode) + 1) % MODES.length];
            try {
                localStorage.setItem(STORAGE_KEY, mode);
            } catch (error) {
                // 存不下来也照常切换，只是刷新后回到自动模式
            }
            apply();
        }
    };
})();
