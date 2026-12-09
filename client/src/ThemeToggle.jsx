import { useEffect, useState } from 'react';

// Початкова тема: збережена вибором користувача, інакше — як у системі
const getInitialTheme = () =>
  localStorage.getItem('theme') ||
  (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

export default function ThemeToggle() {
  const [theme, setTheme] = useState(getInitialTheme);

  // data-theme на <html> перемикає набір CSS-змінних у styles.css
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  const isDark = theme === 'dark';
  return (
    <button
      className="theme-toggle"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={isDark ? 'Увімкнути світлу тему' : 'Увімкнути темну тему'}
      title={isDark ? 'Світла тема' : 'Темна тема'}
    >
      {isDark ? '☀️' : '🌙'}
    </button>
  );
}
