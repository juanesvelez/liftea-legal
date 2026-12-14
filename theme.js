(() => {
  const key = 'liftea.theme';
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
  let preference = 'auto';

  function applyTheme() {
    const dark = preference === 'dark' || (preference === 'auto' && systemDark.matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  }

  function restoreTheme() {
    try {
      const saved = localStorage.getItem(key);
      preference = saved === 'light' || saved === 'dark' ? saved : 'auto';
    } catch {
      // Keep the current selection when storage is unavailable.
    }
    applyTheme();
  }

  restoreTheme();
  systemDark.addEventListener('change', applyTheme);

  document.addEventListener('DOMContentLoaded', () => {
    const select = document.querySelector('.theme select');
    select.value = preference;
    select.parentElement.hidden = false;

    select.addEventListener('change', () => {
      preference = select.value;
      applyTheme();
      try {
        localStorage.setItem(key, preference);
      } catch {
        // The choice still applies to this page.
      }
    });

    function syncTheme() {
      restoreTheme();
      select.value = preference;
    }

    window.addEventListener('pageshow', syncTheme);
    window.addEventListener('storage', event => {
      if (event.key === key || event.key === null) syncTheme();
    });
  });
})();
