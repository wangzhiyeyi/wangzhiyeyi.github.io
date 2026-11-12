// 右下角的返回顶部按钮：滚动超过一屏后出现，点击直接回到顶部（不做平滑滚动）
(function () {
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'to-top';
    button.setAttribute('aria-label', 'Back to top');
    button.textContent = 'Top';

    document.body.appendChild(button);

    button.addEventListener('click', function () {
        window.scrollTo(0, 0);
    });

    function toggle() {
        button.classList.toggle('is-visible', window.scrollY > window.innerHeight * 0.8);
    }

    window.addEventListener('scroll', toggle, { passive: true });
    toggle();
})();
