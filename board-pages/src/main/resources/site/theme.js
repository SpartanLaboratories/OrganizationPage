// The choice made with the boards' theme switch, applied before the first paint. Without one the system's setting holds.
(() => {
  'use strict';
  try {
    const theme = localStorage.getItem('dashboards-theme');
    if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme;
  } catch {
    // A browser that allows no storage has no choice to apply.
  }
})();
