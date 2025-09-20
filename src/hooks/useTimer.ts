import { useEffect } from 'react';
import { useTimerContext } from '../contexts/TimerContext';
import { triggerNotification } from '../utils/notificationUtils';

export const useTimer = () => {
  const { state, dispatch } = useTimerContext();

  // 타이머 틱 처리
  useEffect(() => {
    let intervalId: number;

    if (state.isRunning && !state.isPaused && state.timeLeft > 0) {
      intervalId = setInterval(() => {
        dispatch({ type: 'TICK' });
      }, 1000);
    }

    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [state.isRunning, state.isPaused, state.timeLeft, dispatch]);

  // 타이머 완료 처리
  useEffect(() => {
    if (state.timeLeft === 0 && state.isRunning) {
      dispatch({ type: 'TIMER_COMPLETE' });
      
      // 알림 실행
      if (state.notificationEnabled) {
        triggerNotification('타이머 완료!', {
          sound: state.soundEnabled,
          browser: true,
          visual: true,
          soundType: 'bell'
        });
      }
    }
  }, [state.timeLeft, state.isRunning, state.notificationEnabled, state.soundEnabled, dispatch]);

  // 브라우저 탭 비활성화 대응
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && state.isRunning) {
        // 탭이 비활성화되어도 타이머는 계속 실행
        // 필요시 백그라운드에서도 정확한 시간 계산을 위한 로직 추가 가능
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [state.isRunning]);

  // 키보드 단축키 처리
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // 스페이스바: 시작/정지
      if (event.code === 'Space' && !event.repeat) {
        event.preventDefault();
        if (state.isRunning) {
          dispatch({ type: 'PAUSE_TIMER' });
        } else {
          dispatch({ type: 'START_TIMER' });
        }
      }

      // ESC: 전체화면 토글
      if (event.code === 'Escape') {
        event.preventDefault();
        dispatch({ type: 'TOGGLE_FULLSCREEN' });
      }

      // R: 리셋 (Ctrl+R 방지)
      if (event.code === 'KeyR' && !event.ctrlKey) {
        event.preventDefault();
        dispatch({ type: 'RESET_TIMER' });
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [state.isRunning, dispatch]);

  // 전체화면 처리
  useEffect(() => {
    if (state.isFullscreen) {
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen();
      }
    } else {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      }
    }
  }, [state.isFullscreen]);

  // 전체화면 변경 감지
  useEffect(() => {
    const handleFullscreenChange = () => {
      const isCurrentlyFullscreen = !!document.fullscreenElement;
      if (isCurrentlyFullscreen !== state.isFullscreen) {
        dispatch({ type: 'TOGGLE_FULLSCREEN' });
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, [state.isFullscreen, dispatch]);

  // 타이머 상태 확인 함수들
  const isTimerActive = state.isRunning && !state.isPaused;
  const isTimerComplete = state.timeLeft === 0 && state.totalTime > 0;
  const progress = state.totalTime > 0 ? ((state.totalTime - state.timeLeft) / state.totalTime) * 100 : 0;

  return {
    state,
    isTimerActive,
    isTimerComplete,
    progress,
    dispatch
  };
};
