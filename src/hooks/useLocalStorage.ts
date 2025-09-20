import { useState, useEffect } from 'react';
import { 
  saveToLocalStorage, 
  loadFromLocalStorage, 
  STORAGE_KEYS 
} from '../utils/storageUtils';

export const useLocalStorage = <T>(key: string, initialValue: T) => {
  // 로컬 스토리지에서 초기값 로드
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      return loadFromLocalStorage(key, initialValue);
    } catch (error) {
      console.error(`로컬 스토리지에서 ${key} 로드 실패:`, error);
      return initialValue;
    }
  });

  // 값 설정 함수
  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      saveToLocalStorage(key, valueToStore);
    } catch (error) {
      console.error(`로컬 스토리지에 ${key} 저장 실패:`, error);
    }
  };

  return [storedValue, setValue] as const;
};

// 특정 데이터 타입별 훅들
export const useSettings = () => {
  return useLocalStorage(STORAGE_KEYS.TIMER_SETTINGS, {
    theme: 'system' as const,
    notifications: {
      sound: true,
      browser: true,
      visual: true,
      soundType: 'bell' as const
    },
    favoritePresets: [] as string[],
    keyboardShortcuts: true
  });
};

export const useFavoritePresets = () => {
  return useLocalStorage(STORAGE_KEYS.FAVORITE_PRESETS, [] as string[]);
};

export const useStudySessions = () => {
  return useLocalStorage(STORAGE_KEYS.STUDY_SESSIONS, [] as any[]);
};

export const useThemeStorage = () => {
  return useLocalStorage(STORAGE_KEYS.THEME, 'system');
};

export const useNotificationSettings = () => {
  return useLocalStorage(STORAGE_KEYS.NOTIFICATION_SETTINGS, {
    sound: true,
    browser: true,
    visual: true,
    soundType: 'bell' as const
  });
};
