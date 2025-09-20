import React from 'react';
import { Play, Pause, RotateCcw, Maximize, Settings } from 'lucide-react';
import { TimerControlsProps } from '../../types';

const TimerControls: React.FC<TimerControlsProps> = ({
  isRunning,
  isPaused,
  onStart,
  onPause,
  onReset,
  onFullscreen
}) => {
  const handleReset = () => {
    if (window.confirm('타이머를 리셋하시겠습니까?')) {
      onReset();
    }
  };

  return (
    <div className="flex items-center justify-center space-x-4">
      {/* 시작/일시정지 버튼 */}
      <button
        onClick={isRunning ? onPause : onStart}
        className={`
          flex items-center justify-center w-16 h-16 rounded-full text-white
          transition-all duration-200 transform hover:scale-105 active:scale-95
          ${isRunning 
            ? 'bg-yellow-500 hover:bg-yellow-600' 
            : 'bg-green-500 hover:bg-green-600'
          }
          shadow-lg hover:shadow-xl
        `}
        aria-label={isRunning ? '일시정지' : '시작'}
      >
        {isRunning ? (
          <Pause className="w-8 h-8" />
        ) : (
          <Play className="w-8 h-8 ml-1" />
        )}
      </button>

      {/* 리셋 버튼 */}
      <button
        onClick={handleReset}
        className="
          flex items-center justify-center w-12 h-12 rounded-full
          bg-gray-500 hover:bg-gray-600 text-white
          transition-all duration-200 transform hover:scale-105 active:scale-95
          shadow-lg hover:shadow-xl
        "
        aria-label="리셋"
      >
        <RotateCcw className="w-6 h-6" />
      </button>

      {/* 전체화면 버튼 */}
      <button
        onClick={onFullscreen}
        className="
          flex items-center justify-center w-12 h-12 rounded-full
          bg-blue-500 hover:bg-blue-600 text-white
          transition-all duration-200 transform hover:scale-105 active:scale-95
          shadow-lg hover:shadow-xl
        "
        aria-label="전체화면"
      >
        <Maximize className="w-6 h-6" />
      </button>

      {/* 설정 버튼 */}
      <button
        className="
          flex items-center justify-center w-12 h-12 rounded-full
          bg-gray-400 hover:bg-gray-500 text-white
          transition-all duration-200 transform hover:scale-105 active:scale-95
          shadow-lg hover:shadow-xl
        "
        aria-label="설정"
      >
        <Settings className="w-6 h-6" />
      </button>
    </div>
  );
};

export default TimerControls;
