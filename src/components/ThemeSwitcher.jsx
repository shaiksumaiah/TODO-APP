import React, { useEffect } from 'react';
import { useUIStore } from '../stores/uiStore';

export default function ThemeSwitcher() {
  const theme = useUIStore((state) => state.theme);
  const toggleTheme = useUIStore((state) => state.toggleTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <button
      onClick={toggleTheme}
      style={{ marginLeft: 'auto', padding: '6px 12px', borderRadius: '6px' }}
    >
      Switch to {theme === 'light' ? 'dark' : 'light'}
    </button>
  );
}
