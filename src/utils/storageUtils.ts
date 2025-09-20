// 로컬 스토리지 관련 유틸리티 함수들

/**
 * 로컬 스토리지에 데이터 저장
 */
export const saveToLocalStorage = <T>(key: string, data: T): void => {
  try {
    const serializedData = JSON.stringify(data);
    localStorage.setItem(key, serializedData);
  } catch (error) {
    console.error('로컬 스토리지 저장 실패:', error);
  }
};

/**
 * 로컬 스토리지에서 데이터 로드
 */
export const loadFromLocalStorage = <T>(key: string, defaultValue: T): T => {
  try {
    const serializedData = localStorage.getItem(key);
    if (serializedData === null) {
      return defaultValue;
    }
    return JSON.parse(serializedData);
  } catch (error) {
    console.error('로컬 스토리지 로드 실패:', error);
    return defaultValue;
  }
};

/**
 * 로컬 스토리지에서 데이터 제거
 */
export const removeFromLocalStorage = (key: string): void => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error('로컬 스토리지 제거 실패:', error);
  }
};

/**
 * 로컬 스토리지 키 상수
 */
export const STORAGE_KEYS = {
  TIMER_SETTINGS: 'study-timer-settings',
  FAVORITE_PRESETS: 'study-timer-favorites',
  STUDY_SESSIONS: 'study-timer-sessions',
  THEME: 'study-timer-theme',
  NOTIFICATION_SETTINGS: 'study-timer-notifications'
} as const;

/**
 * 기본 설정값들
 */
export const DEFAULT_SETTINGS = {
  theme: 'system' as const,
  notifications: {
    sound: true,
    browser: true,
    visual: true,
    soundType: 'bell' as const
  },
  favoritePresets: [] as string[],
  keyboardShortcuts: true
};

/**
 * 설정 저장
 */
export const saveSettings = (settings: typeof DEFAULT_SETTINGS): void => {
  saveToLocalStorage(STORAGE_KEYS.TIMER_SETTINGS, settings);
};

/**
 * 설정 로드
 */
export const loadSettings = (): typeof DEFAULT_SETTINGS => {
  return loadFromLocalStorage(STORAGE_KEYS.TIMER_SETTINGS, DEFAULT_SETTINGS);
};

/**
 * 즐겨찾기 프리셋 저장
 */
export const saveFavoritePresets = (favorites: string[]): void => {
  saveToLocalStorage(STORAGE_KEYS.FAVORITE_PRESETS, favorites);
};

/**
 * 즐겨찾기 프리셋 로드
 */
export const loadFavoritePresets = (): string[] => {
  return loadFromLocalStorage(STORAGE_KEYS.FAVORITE_PRESETS, []);
};

/**
 * 학습 세션 저장
 */
export const saveStudySession = (session: any): void => {
  const sessions = loadFromLocalStorage(STORAGE_KEYS.STUDY_SESSIONS, []);
  sessions.push(session);
  saveToLocalStorage(STORAGE_KEYS.STUDY_SESSIONS, sessions);
};

/**
 * 학습 세션 로드
 */
export const loadStudySessions = (): any[] => {
  return loadFromLocalStorage(STORAGE_KEYS.STUDY_SESSIONS, []);
};

/**
 * 테마 저장
 */
export const saveTheme = (theme: string): void => {
  saveToLocalStorage(STORAGE_KEYS.THEME, theme);
};

/**
 * 테마 로드
 */
export const loadTheme = (): string => {
  return loadFromLocalStorage(STORAGE_KEYS.THEME, 'system');
};
