// 기본 타입 정의
export interface CustomTime {
  hours: number;
  minutes: number;
  seconds: number;
}

export type PresetType = 'suneung' | 'toeic' | 'toefl' | 'gongmuwon' | 'custom';

export interface Preset {
  id: string;
  name: string;
  category: PresetType;
  duration: number; // 초 단위
  description: string;
  isFavorite?: boolean;
}

// 타이머 상태
export interface TimerState {
  // 현재 상태
  isRunning: boolean;
  isPaused: boolean;
  timeLeft: number; // 초 단위
  totalTime: number; // 초 단위
  currentSession: string;
  
  // 설정
  currentPreset: Preset | null;
  customTime: CustomTime;
  
  // UI 상태
  isFullscreen: boolean;
  theme: 'light' | 'dark';
  soundEnabled: boolean;
  notificationEnabled: boolean;
}

// 타이머 액션
export type TimerAction =
  | { type: 'START_TIMER' }
  | { type: 'PAUSE_TIMER' }
  | { type: 'RESET_TIMER' }
  | { type: 'TICK' }
  | { type: 'TIMER_COMPLETE' }
  | { type: 'SET_PRESET'; payload: Preset }
  | { type: 'SET_CUSTOM_TIME'; payload: CustomTime }
  | { type: 'TOGGLE_FULLSCREEN' }
  | { type: 'TOGGLE_THEME' }
  | { type: 'TOGGLE_SOUND' }
  | { type: 'TOGGLE_NOTIFICATION' }
  | { type: 'SET_SESSION'; payload: string };

// 설정 상태
export interface SettingsState {
  theme: 'light' | 'dark' | 'system';
  notifications: NotificationOptions;
  favoritePresets: string[];
  keyboardShortcuts: boolean;
}

// 알림 옵션
export interface NotificationOptions {
  sound: boolean;
  browser: boolean;
  visual: boolean;
  soundType: 'bell' | 'chime' | 'alarm';
}

// 통계 상태
export interface StudySession {
  id: string;
  startTime: Date;
  endTime: Date;
  duration: number; // 초 단위
  preset: Preset | null;
  subject: string;
}

export interface StatisticsState {
  sessions: StudySession[];
  totalStudyTime: number;
  streakDays: number;
}

// 앱 전체 상태
export interface AppState {
  timer: TimerState;
  settings: SettingsState;
  statistics: StatisticsState;
}

// 컴포넌트 Props 타입
export interface TimerDisplayProps {
  timeLeft: number;
  totalTime: number;
  isRunning: boolean;
  isFullscreen: boolean;
}

export interface TimerControlsProps {
  isRunning: boolean;
  isPaused: boolean;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  onFullscreen: () => void;
}

export interface PresetSelectorProps {
  presets: Preset[];
  selectedPreset: Preset | null;
  onSelectPreset: (preset: Preset) => void;
  onToggleFavorite: (presetId: string) => void;
}

export interface CustomTimerProps {
  customTime: CustomTime;
  onTimeChange: (time: CustomTime) => void;
  onStart: () => void;
}

// 유틸리티 타입
export type Theme = 'light' | 'dark' | 'system';

export interface TimerColor {
  text: string;
  ring: string;
  background: string;
}

// 키보드 단축키 타입
export interface KeyboardShortcut {
  key: string;
  ctrlKey?: boolean;
  shiftKey?: boolean;
  altKey?: boolean;
  action: () => void;
  description: string;
}
