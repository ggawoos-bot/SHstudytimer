import { useState, useEffect } from 'react';
import { Theme } from '../types';
import { loadTheme, saveTheme } from '../utils/storageUtils';

export const useTheme = () => {
  const [theme, setTheme] = useState<Theme>('system');
  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>('light');

  // 초기 테마 로드
  useEffect(() => {
    const savedTheme = loadTheme() as Theme;
    setTheme(savedTheme);
  }, []);

  // 테마 적용
  useEffect(() => {
    const applyTheme = (newTheme: Theme) => {
      const root = document.documentElement;
      
      if (newTheme === 'system') {
        const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        setResolvedTheme(systemTheme);
        root.classList.toggle('dark', systemTheme === 'dark');
      } else {
        setResolvedTheme(newTheme);
        root.classList.toggle('dark', newTheme === 'dark');
      }
    };

    applyTheme(theme);
  }, [theme]);

  // 시스템 테마 변경 감지
  useEffect(() => {
    if (theme === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      
      const handleChange = (e: MediaQueryListEvent) => {
        setResolvedTheme(e.matches ? 'dark' : 'light');
        document.documentElement.classList.toggle('dark', e.matches);
      };

      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
  }, [theme]);

  // 테마 변경 함수
  const changeTheme = (newTheme: Theme) => {
    setTheme(newTheme);
    saveTheme(newTheme);
  };

  // 테마 토글 (라이트 ↔ 다크)
  const toggleTheme = () => {
    const newTheme = resolvedTheme === 'light' ? 'dark' : 'light';
    changeTheme(newTheme);
  };

  return {
    theme,
    resolvedTheme,
    changeTheme,
    toggleTheme,
    isDark: resolvedTheme === 'dark'
  };
};
