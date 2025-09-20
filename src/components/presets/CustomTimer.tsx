import React, { useState } from 'react';
import { CustomTimerProps, CustomTime } from '../../types';
import { timeObjectToSeconds, isValidTime } from '../../utils/timeUtils';
import { QUICK_TIME_PRESETS } from '../../data/presets';
import { Clock, Play } from 'lucide-react';

const CustomTimer: React.FC<CustomTimerProps> = ({
  customTime,
  onTimeChange,
  onStart
}) => {
  const [localTime, setLocalTime] = useState<CustomTime>(customTime);

  const handleTimeChange = (field: keyof CustomTime, value: number) => {
    const newTime = { ...localTime, [field]: value };
    setLocalTime(newTime);
    onTimeChange(newTime);
  };

  const handleQuickTime = (seconds: number) => {
    const newTime = {
      hours: Math.floor(seconds / 3600),
      minutes: Math.floor((seconds % 3600) / 60),
      seconds: seconds % 60
    };
    setLocalTime(newTime);
    onTimeChange(newTime);
  };

  const canStart = isValidTime(localTime) && timeObjectToSeconds(localTime) > 0;

  return (
    <div className="w-full max-w-md mx-auto p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-2">
          커스텀 타이머
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          원하는 시간을 설정하세요
        </p>
      </div>

      {/* 시간 입력 */}
      <div className="mb-6">
        <div className="flex items-center justify-center space-x-4">
          {/* 시간 */}
          <div className="text-center">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              시간
            </label>
            <select
              value={localTime.hours}
              onChange={(e) => handleTimeChange('hours', parseInt(e.target.value))}
              className="
                w-20 px-3 py-2 border border-gray-300 dark:border-gray-600
                rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100
                focus:ring-2 focus:ring-blue-500 focus:border-transparent
              "
            >
              {Array.from({ length: 24 }, (_, i) => (
                <option key={i} value={i}>
                  {i.toString().padStart(2, '0')}
                </option>
              ))}
            </select>
          </div>

          <div className="text-2xl text-gray-400">:</div>

          {/* 분 */}
          <div className="text-center">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              분
            </label>
            <select
              value={localTime.minutes}
              onChange={(e) => handleTimeChange('minutes', parseInt(e.target.value))}
              className="
                w-20 px-3 py-2 border border-gray-300 dark:border-gray-600
                rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100
                focus:ring-2 focus:ring-blue-500 focus:border-transparent
              "
            >
              {Array.from({ length: 60 }, (_, i) => (
                <option key={i} value={i}>
                  {i.toString().padStart(2, '0')}
                </option>
              ))}
            </select>
          </div>

          <div className="text-2xl text-gray-400">:</div>

          {/* 초 */}
          <div className="text-center">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              초
            </label>
            <select
              value={localTime.seconds}
              onChange={(e) => handleTimeChange('seconds', parseInt(e.target.value))}
              className="
                w-20 px-3 py-2 border border-gray-300 dark:border-gray-600
                rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100
                focus:ring-2 focus:ring-blue-500 focus:border-transparent
              "
            >
              {Array.from({ length: 60 }, (_, i) => (
                <option key={i} value={i}>
                  {i.toString().padStart(2, '0')}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* 빠른 설정 버튼들 */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
          빠른 설정
        </h4>
        <div className="grid grid-cols-2 gap-2">
          {Object.entries(QUICK_TIME_PRESETS).map(([label, seconds]) => (
            <button
              key={label}
              onClick={() => handleQuickTime(seconds)}
              className="
                px-3 py-2 text-sm bg-gray-100 dark:bg-gray-700
                text-gray-700 dark:text-gray-300 rounded-lg
                hover:bg-gray-200 dark:hover:bg-gray-600
                transition-colors duration-200
              "
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* 현재 설정된 시간 표시 */}
      <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
        <div className="flex items-center justify-center space-x-2 text-lg font-mono">
          <Clock className="w-5 h-5 text-gray-500" />
          <span className="text-gray-800 dark:text-gray-200">
            {localTime.hours.toString().padStart(2, '0')}:
            {localTime.minutes.toString().padStart(2, '0')}:
            {localTime.seconds.toString().padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* 시작 버튼 */}
      <button
        onClick={onStart}
        disabled={!canStart}
        className={`
          w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-lg
          font-medium transition-all duration-200 transform
          ${canStart
            ? 'bg-green-500 hover:bg-green-600 text-white hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl'
            : 'bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed'
          }
        `}
      >
        <Play className="w-5 h-5" />
        <span>타이머 시작</span>
      </button>

      {/* 유효성 검사 메시지 */}
      {!canStart && (
        <p className="text-sm text-red-500 dark:text-red-400 text-center mt-2">
          유효한 시간을 설정해주세요
        </p>
      )}
    </div>
  );
};

export default CustomTimer;
