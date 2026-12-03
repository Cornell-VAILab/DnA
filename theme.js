(() => {
  const root = document.documentElement;
  const storageKey = 'dna-theme';
  let theme = 'dark';

  try {
    if (localStorage.getItem(storageKey) === 'light') theme = 'light';
  } catch {
    // The toggle also works when the browser disables storage.
  }
  root.dataset.theme = theme;

  document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('theme-toggle');
    const themeColor = document.querySelector('meta[name="theme-color"]');
    function updateButton() {
      const next = theme === 'dark' ? 'Light mode' : 'Dark mode';
      button.textContent = next;
      button.setAttribute('aria-label', 'Switch to ' + next.toLowerCase());
      themeColor.content = getComputedStyle(root).getPropertyValue('--bg').trim();
    }
    updateButton();
    button.hidden = false;
    button.addEventListener('click', () => {
      theme = theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = theme;
      updateButton();
      try {
        localStorage.setItem(storageKey, theme);
      } catch {
        // The current page keeps the selected theme for this visit.
      }
    });
  });
})();
