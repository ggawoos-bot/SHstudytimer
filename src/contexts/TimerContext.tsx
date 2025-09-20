import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { TimerState, TimerAction, Preset, CustomTime } from '../types';
import { timeObjectToSeconds } from '../utils/timeUtils';

// 초기 상태
const initialState: TimerState = {
  isRunning: false,
  isPaused: false,
  timeLeft: 0,
  totalTime: 0,
  currentSession: '',
  currentPreset: null,
  customTime: { hours: 0, minutes: 25, seconds: 0 },
  isFullscreen: false,
  theme: 'light',
  soundEnabled: true,
  notificationEnabled: true
};

// 리듀서 함수
const timerReducer = (state: TimerState, action: TimerAction): TimerState => {
  switch (action.type) {
    case 'START_TIMER':
      return {
        ...state,
        isRunning: true,
        isPaused: false
      };

    case 'PAUSE_TIMER':
      return {
        ...state,
        isRunning: false,
        isPaused: true
      };

    case 'RESET_TIMER':
      return {
        ...state,
        isRunning: false,
        isPaused: false,
        timeLeft: state.totalTime
      };

    case 'TICK':
      if (state.timeLeft <= 0) {
        return {
          ...state,
          isRunning: false,
          isPaused: false,
          timeLeft: 0
        };
      }
      return {
        ...state,
        timeLeft: state.timeLeft - 1
      };

    case 'TIMER_COMPLETE':
      return {
        ...state,
        isRunning: false,
        isPaused: false,
        timeLeft: 0
      };

    case 'SET_PRESET':
      const presetTime = action.payload.duration;
      return {
        ...state,
        currentPreset: action.payload,
        totalTime: presetTime,
        timeLeft: presetTime,
        isRunning: false,
        isPaused: false
      };

    case 'SET_CUSTOM_TIME':
      const customTimeInSeconds = timeObjectToSeconds(action.payload);
      return {
        ...state,
        customTime: action.payload,
        totalTime: customTimeInSeconds,
        timeLeft: customTimeInSeconds,
        currentPreset: null,
        isRunning: false,
        isPaused: false
      };

    case 'TOGGLE_FULLSCREEN':
      return {
        ...state,
        isFullscreen: !state.isFullscreen
      };

    case 'TOGGLE_THEME':
      return {
        ...state,
        theme: state.theme === 'light' ? 'dark' : 'light'
      };

    case 'TOGGLE_SOUND':
      return {
        ...state,
        soundEnabled: !state.soundEnabled
      };

    case 'TOGGLE_NOTIFICATION':
      return {
        ...state,
        notificationEnabled: !state.notificationEnabled
      };

    case 'SET_SESSION':
      return {
        ...state,
        currentSession: action.payload
      };

    default:
      return state;
  }
};

// Context 생성
const TimerContext = createContext<{
  state: TimerState;
  dispatch: React.Dispatch<TimerAction>;
} | null>(null);

// Provider 컴포넌트
interface TimerProviderProps {
  children: ReactNode;
}

export const TimerProvider: React.FC<TimerProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(timerReducer, initialState);

  return (
    <TimerContext.Provider value={{ state, dispatch }}>
      {children}
    </TimerContext.Provider>
  );
};

// Custom Hook
export const useTimerContext = () => {
  const context = useContext(TimerContext);
  if (!context) {
    throw new Error('useTimerContext must be used within a TimerProvider');
  }
  return context;
};

// 액션 크리에이터 함수들
export const useTimerActions = () => {
  const { dispatch } = useTimerContext();

  const startTimer = () => {
    dispatch({ type: 'START_TIMER' });
  };

  const pauseTimer = () => {
    dispatch({ type: 'PAUSE_TIMER' });
  };

  const resetTimer = () => {
    dispatch({ type: 'RESET_TIMER' });
  };

  const setPreset = (preset: Preset) => {
    dispatch({ type: 'SET_PRESET', payload: preset });
  };

  const setCustomTime = (time: CustomTime) => {
    dispatch({ type: 'SET_CUSTOM_TIME', payload: time });
  };

  const toggleFullscreen = () => {
    dispatch({ type: 'TOGGLE_FULLSCREEN' });
  };

  const toggleTheme = () => {
    dispatch({ type: 'TOGGLE_THEME' });
  };

  const toggleSound = () => {
    dispatch({ type: 'TOGGLE_SOUND' });
  };

  const toggleNotification = () => {
    dispatch({ type: 'TOGGLE_NOTIFICATION' });
  };

  const setSession = (session: string) => {
    dispatch({ type: 'SET_SESSION', payload: session });
  };

  return {
    startTimer,
    pauseTimer,
    resetTimer,
    setPreset,
    setCustomTime,
    toggleFullscreen,
    toggleTheme,
    toggleSound,
    toggleNotification,
    setSession
  };
};
