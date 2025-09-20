// 알림 관련 유틸리티 함수들

export interface NotificationOptions {
  sound: boolean;
  browser: boolean;
  visual: boolean;
  soundType: 'bell' | 'chime' | 'alarm';
}

/**
 * 브라우저 알림 권한 요청
 */
export const requestNotificationPermission = async (): Promise<boolean> => {
  if (!('Notification' in window)) {
    console.warn('이 브라우저는 알림을 지원하지 않습니다.');
    return false;
  }

  if (Notification.permission === 'granted') {
    return true;
  }

  if (Notification.permission === 'denied') {
    console.warn('알림 권한이 거부되었습니다.');
    return false;
  }

  const permission = await Notification.requestPermission();
  return permission === 'granted';
};

/**
 * 브라우저 알림 표시
 */
export const showBrowserNotification = (title: string, options?: NotificationOptions): void => {
  if (!options?.browser) return;

  if (Notification.permission === 'granted') {
    new Notification(title, {
      body: '타이머가 완료되었습니다!',
      icon: '/favicon.ico',
      badge: '/favicon.ico',
      tag: 'timer-complete',
      requireInteraction: true
    });
  }
};

/**
 * 오디오 알림 재생
 */
export const playNotificationSound = (soundType: 'bell' | 'chime' | 'alarm'): void => {
  if (!('Audio' in window)) return;

  const soundMap = {
    bell: '/sounds/bell.mp3',
    chime: '/sounds/chime.mp3',
    alarm: '/sounds/alarm.mp3'
  };

  try {
    const audio = new Audio(soundMap[soundType]);
    audio.volume = 0.5;
    audio.play().catch(error => {
      console.warn('알림음 재생 실패:', error);
    });
  } catch (error) {
    console.warn('알림음 로드 실패:', error);
  }
};

/**
 * 시각적 알림 (화면 깜빡임)
 */
export const showVisualNotification = (): void => {
  // 화면 깜빡임 효과
  document.body.style.animation = 'flash 0.5s ease-in-out 3';
  
  // 3초 후 애니메이션 제거
  setTimeout(() => {
    document.body.style.animation = '';
  }, 3000);
};

/**
 * 종합 알림 실행
 */
export const triggerNotification = (title: string, options: NotificationOptions): void => {
  if (options.browser) {
    showBrowserNotification(title, options);
  }

  if (options.sound) {
    playNotificationSound(options.soundType);
  }

  if (options.visual) {
    showVisualNotification();
  }
};

/**
 * 알림 설정 유효성 검사
 */
export const validateNotificationOptions = (options: NotificationOptions): boolean => {
  return (
    typeof options.sound === 'boolean' &&
    typeof options.browser === 'boolean' &&
    typeof options.visual === 'boolean' &&
    ['bell', 'chime', 'alarm'].includes(options.soundType)
  );
};
