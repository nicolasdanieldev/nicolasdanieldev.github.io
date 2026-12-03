// Dark by default; restore an explicitly selected theme before first paint.
(() => {
  let theme = 'dark';
  try {
    const stored = localStorage.getItem('portfolio-theme');
    if (stored === 'light' || stored === 'dark') theme = stored;
  } catch { /* The site remains usable with storage disabled. */ }
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]').content = theme === 'light' ? '#f8f8f6' : '#0e0e0e';
})();
