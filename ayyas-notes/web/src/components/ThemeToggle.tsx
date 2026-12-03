'use client';
import { useEffect, useState } from 'react';
import { Sun, Moon } from './icons';

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const attr = document.documentElement.getAttribute('data-theme');
    setDark(attr ? attr === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches);
  }, []);
  function flip() {
    const next = !dark;
    setDark(next);
    document.documentElement.setAttribute('data-theme', next ? 'dark' : 'light');
    try { localStorage.setItem('ayya-theme', next ? 'dark' : 'light'); } catch { /* private mode */ }
  }
  return (
    <button type="button" className="navlink" onClick={flip} aria-pressed={dark}>
      {dark ? <Sun /> : <Moon />}{dark ? 'Light mode' : 'Dark mode'}
    </button>
  );
}
