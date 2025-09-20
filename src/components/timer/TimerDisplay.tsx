import React from 'react';
import { TimerDisplayProps } from '../../types';
import { formatTime, calculateProgress, getTimerColorClass } from '../../utils/timeUtils';

const TimerDisplay: React.FC<TimerDisplayProps> = ({
  timeLeft,
  totalTime,
  isRunning,
  isFullscreen
}) => {
  const progress = calculateProgress(timeLeft, totalTime);
  const colorClass = getTimerColorClass(timeLeft, totalTime);
  const formattedTime = formatTime(timeLeft);

  return (
    <div className={`flex flex-col items-center justify-center ${isFullscreen ? 'h-screen' : 'py-8'}`}>
      {/* 원형 프로그래스바 */}
      <div className="relative w-64 h-64 mb-8">
        <svg
          className="w-full h-full transform -rotate-90"
          viewBox="0 0 100 100"
        >
          {/* 배경 원 */}
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            className="text-gray-200 dark:text-gray-700"
          />
          {/* 진행 원 */}
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            className={`transition-all duration-1000 ${colorClass}`}
            style={{
              strokeDasharray: 283, // 2 * π * 45
              strokeDashoffset: 283 - (progress / 100) * 283
            }}
          />
        </svg>
        
        {/* 중앙 시간 표시 */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className={`text-4xl font-mono font-bold ${colorClass} transition-colors duration-500`}>
            {formattedTime}
          </div>
          {isRunning && (
            <div className="text-sm text-gray-500 dark:text-gray-400 mt-2">
              진행 중...
            </div>
          )}
        </div>
      </div>

      {/* 진행률 텍스트 */}
      <div className="text-center">
        <div className="text-lg text-gray-600 dark:text-gray-300">
          {Math.round(progress)}% 완료
        </div>
        <div className="text-sm text-gray-500 dark:text-gray-400">
          총 {formatTime(totalTime)} 중
        </div>
      </div>
    </div>
  );
};

export default TimerDisplay;
