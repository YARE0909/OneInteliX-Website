// components/ThemeProvider.tsx
'use client';

import { createContext, useEffect, useState } from 'react';

type Theme = 'light' | 'dark' | 'system';

export const ThemeContext = createContext<{ theme: Theme; setTheme: (t: Theme) => void }>({
  theme: 'system',
  setTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('system');

  useEffect(() => {
    const stored = (localStorage.getItem('theme') as Theme) || 'system';
    setTheme(stored);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = (t: Theme) => {
      const effective = t === 'system' ? (mq.matches ? 'dark' : 'light') : t;
      root.dataset.theme = effective;
    };
    apply(theme);
    localStorage.setItem('theme', theme);

    const listener = (e: MediaQueryListEvent) => {
      if (localStorage.getItem('theme') === 'system') {
        root.dataset.theme = e.matches ? 'dark' : 'light';
      }
    };
    mq.addEventListener('change', listener);
    return () => mq.removeEventListener('change', listener);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
