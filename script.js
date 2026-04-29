    const toggle = document.getElementById('theme-toggle');
    let isDark = true;

    toggle.addEventListener('click', () => {
      if (isDark) {
        document.documentElement.classList.add('light-mode');
        toggle.textContent = '🌙';
      } else {
        document.documentElement.classList.remove('light-mode');
        toggle.textContent = '☀️';
      }
      isDark = !isDark;
    });