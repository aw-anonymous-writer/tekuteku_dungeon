const MENU_HTML = `
<nav>
  <a href="index.html" data-page="index">トップ</a>
  <a href="characters.html" data-page="characters">登場人物</a>
  <a href="world.html" data-page="world">世界観</a>
  <a href="skills.html" data-page="skills">固有スキル</a>
  <a href="academy.html" data-page="academy">探索者学園</a>
  <a href="faq.html" data-page="faq">FAQ</a>
  <a href="https://aw-anonymous-writer.github.io">作家サイト</a>
</nav>
`;

function injectMenu() {
  const placeholder = document.getElementById('site-nav');
  if (placeholder) {
    placeholder.outerHTML = MENU_HTML;
    const current = document.body.dataset.page;
    if (current) {
      const link = document.querySelector(`nav a[data-page="${current}"]`);
      if (link) link.classList.add('active');
    }
  }
}

document.addEventListener('DOMContentLoaded', injectMenu);
