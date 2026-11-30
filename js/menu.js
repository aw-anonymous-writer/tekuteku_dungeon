(() => {
  const MENU_HTML = `
    <nav class="site-nav" aria-label="作品ナビゲーション">
      <a class="site-brand" href="index.html"><span class="nav-seal">虹</span><span>てくてくダンジョン<small>AWN-0001-A</small></span></a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="story-menu" aria-label="メニューを開く"><span></span><span></span></button>
      <div class="site-menu" id="story-menu">
        <a href="index.html" data-page="index">物語の入口</a>
        <a href="characters.html" data-page="characters">登場人物</a>
        <a href="world.html" data-page="world">世界観</a>
        <a href="skills.html" data-page="skills">固有スキル</a>
        <a href="academy.html" data-page="academy">探索者学園</a>
        <a href="plot.html" data-page="plot">章の流れ</a>
        <a href="faq.html" data-page="faq">FAQ</a>
        <a class="menu-read" href="https://kakuyomu.jp/works/11054822667900638036" target="_blank" rel="noopener noreferrer">カクヨムで読む <span>↗</span></a>
      </div>
    </nav>`;

  function injectMenu() {
    const placeholder = document.getElementById('site-nav');
    if (!placeholder) return;
    placeholder.outerHTML = MENU_HTML;
    const current = document.body.dataset.page;
    if (current) document.querySelector(`.site-menu a[data-page="${current}"]`)?.classList.add('active');
    const toggle = document.querySelector('.menu-toggle');
    const menu = document.getElementById('story-menu');
    toggle?.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', open ? 'メニューを開く' : 'メニューを閉じる');
      menu.classList.toggle('is-open', !open);
    });
    menu?.addEventListener('click', event => {
      if (event.target.closest('a')) {
        menu.classList.remove('is-open');
        toggle?.setAttribute('aria-expanded', 'false');
        toggle?.setAttribute('aria-label', 'メニューを開く');
      }
    });
  }
  document.addEventListener('DOMContentLoaded', injectMenu);
})();
