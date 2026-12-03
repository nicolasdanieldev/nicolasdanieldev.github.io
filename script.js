(() => {
  const toggle = document.getElementById('theme-toggle');
  const label = document.getElementById('theme-label');
  const updateThemeLabel = () => {
    const isDark = document.documentElement.dataset.theme === 'dark';
    label.textContent = isDark ? 'Claro' : 'Escuro';
    toggle.setAttribute('aria-label', isDark ? 'Ativar modo claro' : 'Ativar modo escuro');
  };
  toggle.hidden = false;
  updateThemeLabel();
  toggle.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === 'light' ? '#f8f8f6' : '#0e0e0e';
    try { localStorage.setItem('portfolio-theme', theme); } catch { /* Optional persistence. */ }
    updateThemeLabel();
  });
  document.getElementById('year').textContent = new Date().getFullYear();
  const copy = document.getElementById('copy-email');
  const feedback = document.getElementById('copy-feedback');
  const email = document.querySelector('.email').getAttribute('href').slice(7);
  let reset;
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    clearTimeout(reset);
    copy.disabled = true;
    try {
      await navigator.clipboard.writeText(email);
      copy.textContent = 'Copiado!';
      feedback.textContent = 'E-mail copiado.';
    } catch {
      copy.textContent = 'Copiar e-mail';
      feedback.textContent = 'Não foi possível copiar. Selecione o endereço acima.';
    } finally {
      copy.disabled = false;
      reset = setTimeout(() => { copy.textContent = 'Copiar e-mail'; feedback.textContent = ''; }, 5000);
    }
  });
})();
