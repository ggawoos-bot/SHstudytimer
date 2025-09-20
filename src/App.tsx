import React, { useState } from 'react';
import { TimerProvider, useTimerActions } from './contexts/TimerContext';
import { useTimer } from './hooks/useTimer';
import Layout from './components/layout/Layout';
import TimerDisplay from './components/timer/TimerDisplay';
import TimerControls from './components/timer/TimerControls';
import PresetSelector from './components/presets/PresetSelector';
import CustomTimer from './components/presets/CustomTimer';
import { PRESET_DATA } from './data/presets';
import { Preset } from './types';

// 메인 타이머 컴포넌트
const TimerApp: React.FC = () => {
  const { state } = useTimer();
  const actions = useTimerActions();
  const [activeTab, setActiveTab] = useState<'presets' | 'custom'>('presets');
  const [favoritePresets, setFavoritePresets] = useState<string[]>([]);

  // 프리셋 선택 처리
  const handleSelectPreset = (preset: Preset) => {
    actions.setPreset(preset);
    setActiveTab('presets');
  };

  // 커스텀 시간 설정 처리
  const handleCustomTimeChange = (time: { hours: number; minutes: number; seconds: number }) => {
    actions.setCustomTime(time);
  };

  // 커스텀 타이머 시작
  const handleCustomStart = () => {
    actions.startTimer();
  };

  // 즐겨찾기 토글
  const handleToggleFavorite = (presetId: string) => {
    setFavoritePresets(prev => {
      const newFavorites = prev.includes(presetId)
        ? prev.filter(id => id !== presetId)
        : [...prev, presetId];
      
      // 프리셋 데이터 업데이트
      const updatedPresets = PRESET_DATA.map(preset => ({
        ...preset,
        isFavorite: newFavorites.includes(preset.id)
      }));
      
      return newFavorites;
    });
  };

  // 즐겨찾기 상태가 포함된 프리셋 데이터
  const presetsWithFavorites = PRESET_DATA.map(preset => ({
    ...preset,
    isFavorite: favoritePresets.includes(preset.id)
  }));

  return (
    <div className="space-y-8">
      {/* 타이머 디스플레이 */}
      <div className="text-center">
        <TimerDisplay
          timeLeft={state.timeLeft}
          totalTime={state.totalTime}
          isRunning={state.isRunning}
          isFullscreen={state.isFullscreen}
        />
      </div>

      {/* 타이머 컨트롤 */}
      <div className="flex justify-center">
        <TimerControls
          isRunning={state.isRunning}
          isPaused={state.isPaused}
          onStart={actions.startTimer}
          onPause={actions.pauseTimer}
          onReset={actions.resetTimer}
          onFullscreen={actions.toggleFullscreen}
        />
      </div>

      {/* 탭 네비게이션 */}
      <div className="flex justify-center">
        <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
          <button
            onClick={() => setActiveTab('presets')}
            className={`
              px-6 py-2 rounded-md transition-colors
              ${activeTab === 'presets'
                ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
              }
            `}
          >
            프리셋 선택
          </button>
          <button
            onClick={() => setActiveTab('custom')}
            className={`
              px-6 py-2 rounded-md transition-colors
              ${activeTab === 'custom'
                ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
              }
            `}
          >
            커스텀 타이머
          </button>
        </div>
      </div>

      {/* 탭 컨텐츠 */}
      <div className="mt-8">
        {activeTab === 'presets' ? (
          <PresetSelector
            presets={presetsWithFavorites}
            selectedPreset={state.currentPreset}
            onSelectPreset={handleSelectPreset}
            onToggleFavorite={handleToggleFavorite}
          />
        ) : (
          <CustomTimer
            customTime={state.customTime}
            onTimeChange={handleCustomTimeChange}
            onStart={handleCustomStart}
          />
        )}
      </div>

      {/* 키보드 단축키 안내 */}
      <div className="mt-12 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-800 dark:text-blue-200 mb-2">
          키보드 단축키
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-blue-700 dark:text-blue-300">
          <div>
            <kbd className="px-2 py-1 bg-blue-100 dark:bg-blue-800 rounded text-xs">스페이스바</kbd>
            <span className="ml-2">시작/일시정지</span>
          </div>
          <div>
            <kbd className="px-2 py-1 bg-blue-100 dark:bg-blue-800 rounded text-xs">ESC</kbd>
            <span className="ml-2">전체화면 토글</span>
          </div>
          <div>
            <kbd className="px-2 py-1 bg-blue-100 dark:bg-blue-800 rounded text-xs">R</kbd>
            <span className="ml-2">리셋</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// App 컴포넌트
const App: React.FC = () => {
  return (
    <TimerProvider>
      <Layout>
        <TimerApp />
      </Layout>
    </TimerProvider>
  );
};

export default App;
