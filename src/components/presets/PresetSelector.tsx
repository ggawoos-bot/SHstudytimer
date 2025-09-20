import React, { useState } from 'react';
import { PresetSelectorProps, Preset } from '../../types';
import { PRESET_CATEGORIES } from '../../data/presets';
import { Heart, Clock, Star } from 'lucide-react';

const PresetSelector: React.FC<PresetSelectorProps> = ({
  presets,
  selectedPreset,
  onSelectPreset,
  onToggleFavorite
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  // 카테고리별 프리셋 필터링
  const filteredPresets = presets.filter(preset => {
    const categoryMatch = selectedCategory === 'all' || preset.category === selectedCategory;
    const favoriteMatch = !showFavoritesOnly || preset.isFavorite;
    return categoryMatch && favoriteMatch;
  });

  // 즐겨찾기 프리셋만 필터링
  const favoritePresets = presets.filter(preset => preset.isFavorite);

  const formatDuration = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    
    if (hours > 0) {
      return `${hours}시간 ${minutes}분`;
    }
    return `${minutes}분`;
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6">
      {/* 헤더 */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">
          타이머 프리셋 선택
        </h2>
        
        {/* 즐겨찾기 토글 */}
        <div className="flex items-center space-x-4 mb-4">
          <button
            onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
            className={`
              flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors
              ${showFavoritesOnly 
                ? 'bg-yellow-500 text-white' 
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }
            `}
          >
            <Star className="w-4 h-4" />
            <span>즐겨찾기만 보기</span>
          </button>
        </div>

        {/* 카테고리 필터 */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`
              px-4 py-2 rounded-lg transition-colors
              ${selectedCategory === 'all'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
              }
            `}
          >
            전체
          </button>
          {Object.entries(PRESET_CATEGORIES).map(([key, name]) => (
            <button
              key={key}
              onClick={() => setSelectedCategory(key)}
              className={`
                px-4 py-2 rounded-lg transition-colors
                ${selectedCategory === key
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }
              `}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      {/* 프리셋 그리드 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredPresets.map((preset) => (
          <div
            key={preset.id}
            onClick={() => onSelectPreset(preset)}
            className={`
              p-4 rounded-lg border-2 cursor-pointer transition-all duration-200
              hover:shadow-lg transform hover:scale-105
              ${selectedPreset?.id === preset.id
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-gray-300 dark:hover:border-gray-600'
              }
            `}
          >
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-semibold text-gray-800 dark:text-gray-200">
                {preset.name}
              </h3>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavorite(preset.id);
                }}
                className={`
                  p-1 rounded transition-colors
                  ${preset.isFavorite 
                    ? 'text-yellow-500 hover:text-yellow-600' 
                    : 'text-gray-400 hover:text-yellow-500'
                  }
                `}
                aria-label={preset.isFavorite ? '즐겨찾기 제거' : '즐겨찾기 추가'}
              >
                <Heart 
                  className={`w-4 h-4 ${preset.isFavorite ? 'fill-current' : ''}`} 
                />
              </button>
            </div>
            
            <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 mb-2">
              <Clock className="w-4 h-4" />
              <span>{formatDuration(preset.duration)}</span>
            </div>
            
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {preset.description}
            </p>
          </div>
        ))}
      </div>

      {/* 프리셋이 없는 경우 */}
      {filteredPresets.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">
            {showFavoritesOnly ? '즐겨찾기된 프리셋이 없습니다.' : '해당 카테고리의 프리셋이 없습니다.'}
          </p>
        </div>
      )}
    </div>
  );
};

export default PresetSelector;
