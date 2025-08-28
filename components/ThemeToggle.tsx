'use client';
import { useTheme } from 'next-themes';
import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const { theme, setTheme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  const current = theme === 'system' ? systemTheme : theme;
  return (
    <button
      aria-label="Toggle theme"
      className="rounded-full border border-slate-700/60 px-3 py-1.5 text-slate-300 hover:text-white"
      onClick={() => setTheme(current === 'dark' ? 'light' : 'dark')}
    >
      {current === 'dark' ? <Sun size={16}/> : <Moon size={16}/>}
    </button>
  );
}
