(() => {
  const root = document.documentElement;
  const storageKey = 'portfolio-theme';
  let savedTheme;
  try { savedTheme = localStorage.getItem(storageKey); } catch { /* Storage may be disabled. */ }
  root.dataset.theme = savedTheme === 'light' ? 'light' : 'dark';

  document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('.theme-toggle');
    if (!button) return;

    const updateLabel = () => {
      const label = `Switch to ${root.dataset.theme === 'dark' ? 'light' : 'dark'} mode`;
      button.setAttribute('aria-label', label);
      button.title = label;
    };

    button.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(storageKey, root.dataset.theme); } catch { /* Keep toggling without storage. */ }
      updateLabel();
    });
    updateLabel();
    button.hidden = false;
  });
})();
