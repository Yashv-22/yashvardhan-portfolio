(() => {
  const root = document.documentElement;
  const themeButton = document.getElementById('theme-toggle');
  const themeColor = document.getElementById('theme-color');

  const applyTheme = (theme, persist = true) => {
    const isDark = theme === 'dark';
    root.dataset.theme = isDark ? 'dark' : 'light';
    if (themeColor) themeColor.content = isDark ? '#171b19' : '#f5f3ee';
    if (themeButton) {
      themeButton.setAttribute('aria-pressed', String(isDark));
      themeButton.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} theme`);
      const label = themeButton.querySelector('.theme-label');
      if (label) label.textContent = isDark ? 'Light' : 'Dark';
      const icon = themeButton.querySelector('.theme-icon');
      if (icon) icon.textContent = isDark ? '☼' : '◐';
    }
    if (persist) {
      try { localStorage.setItem('ym-theme', isDark ? 'dark' : 'light'); } catch (_) {}
    }
  };

  applyTheme(root.dataset.theme === 'dark' ? 'dark' : 'light', false);
  themeButton?.addEventListener('click', () => applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));

  const menuButton = document.getElementById('menu-toggle');
  const navigation = document.getElementById('primary-nav');
  const closeMenu = () => {
    if (!menuButton || !navigation) return;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    navigation.classList.remove('is-open');
    document.body.classList.remove('menu-open');
  };
  menuButton?.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    navigation?.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    if (open) navigation?.querySelector('a')?.focus({ preventScroll: true });
  });
  navigation?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuButton.focus();
    }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 760) closeMenu();
  }, { passive: true });

  const year = document.getElementById('copyright-year');
  if (year) year.textContent = String(new Date().getFullYear());

  const dialog = document.getElementById('image-dialog');
  const dialogImage = document.getElementById('dialog-image');
  const dialogCaption = document.getElementById('dialog-caption');
  const dialogClose = document.getElementById('dialog-close');
  if (dialog && dialogImage) {
    document.querySelectorAll('[data-image-viewer]').forEach(trigger => {
      trigger.addEventListener('click', () => {
        const image = trigger.querySelector('img');
        if (!image) return;
        dialogImage.src = image.currentSrc || image.src;
        dialogImage.alt = image.alt;
        dialogCaption.textContent = trigger.dataset.caption || image.alt || 'Project image';
        if (!dialog.open) dialog.showModal();
        dialogClose?.focus();
      });
    });
    dialogClose?.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => {
      dialogImage.removeAttribute('src');
      dialogImage.alt = '';
    });
  }
})();
