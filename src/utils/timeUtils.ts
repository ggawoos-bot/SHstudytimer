// 시간 관련 유틸리티 함수들

/**
 * 초를 시:분:초 형식으로 변환
 */
export const formatTime = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (hours > 0) {
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

/**
 * 초를 시, 분, 초 객체로 변환
 */
export const secondsToTimeObject = (seconds: number) => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  return { hours, minutes, seconds: secs };
};

/**
 * 시, 분, 초 객체를 초로 변환
 */
export const timeObjectToSeconds = (time: { hours: number; minutes: number; seconds: number }): number => {
  return time.hours * 3600 + time.minutes * 60 + time.seconds;
};

/**
 * 시간 유효성 검증
 */
export const isValidTime = (time: { hours: number; minutes: number; seconds: number }): boolean => {
  return (
    time.hours >= 0 && time.hours <= 23 &&
    time.minutes >= 0 && time.minutes <= 59 &&
    time.seconds >= 0 && time.seconds <= 59 &&
    (time.hours > 0 || time.minutes > 0 || time.seconds > 0)
  );
};

/**
 * 진행률 계산 (0-100)
 */
export const calculateProgress = (timeLeft: number, totalTime: number): number => {
  if (totalTime === 0) return 0;
  return Math.max(0, Math.min(100, ((totalTime - timeLeft) / totalTime) * 100));
};

/**
 * 남은 시간에 따른 색상 결정
 */
export const getTimerColor = (timeLeft: number, totalTime: number): 'blue' | 'yellow' | 'red' => {
  const percentage = (timeLeft / totalTime) * 100;
  if (percentage > 50) return 'blue';
  if (percentage > 20) return 'yellow';
  return 'red';
};

/**
 * 시간대별 색상 클래스 반환
 */
export const getTimerColorClass = (timeLeft: number, totalTime: number): string => {
  const color = getTimerColor(timeLeft, totalTime);
  const colorMap = {
    blue: 'text-blue-500',
    yellow: 'text-yellow-500',
    red: 'text-red-500'
  };
  return colorMap[color];
};

/**
 * 원형 프로그래스바를 위한 stroke-dasharray 계산
 */
export const calculateStrokeDasharray = (progress: number, circumference: number): string => {
  const offset = circumference - (progress / 100) * circumference;
  return `${circumference} ${circumference}`;
};

/**
 * 원형 프로그래스바를 위한 stroke-dashoffset 계산
 */
export const calculateStrokeDashoffset = (progress: number, circumference: number): number => {
  return circumference - (progress / 100) * circumference;
};
