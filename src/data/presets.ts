import { Preset } from '../types';

export const PRESET_DATA: Preset[] = [
  // 수능 프리셋
  {
    id: 'suneung-korean',
    name: '국어 영역',
    category: 'suneung',
    duration: 4800, // 80분
    description: '80분',
    isFavorite: true
  },
  {
    id: 'suneung-math',
    name: '수학 영역',
    category: 'suneung',
    duration: 6000, // 100분
    description: '100분',
    isFavorite: true
  },
  {
    id: 'suneung-english',
    name: '영어 영역',
    category: 'suneung',
    duration: 4200, // 70분
    description: '70분'
  },
  {
    id: 'suneung-korean-history',
    name: '한국사',
    category: 'suneung',
    duration: 1800, // 30분
    description: '30분'
  },
  {
    id: 'suneung-social',
    name: '사회탐구',
    category: 'suneung',
    duration: 1800, // 30분
    description: '30분'
  },
  {
    id: 'suneung-science',
    name: '과학탐구',
    category: 'suneung',
    duration: 1800, // 30분
    description: '30분'
  },

  // TOEIC 프리셋
  {
    id: 'toeic-listening',
    name: 'TOEIC 리스닝',
    category: 'toeic',
    duration: 2700, // 45분
    description: '45분',
    isFavorite: true
  },
  {
    id: 'toeic-reading',
    name: 'TOEIC 리딩',
    category: 'toeic',
    duration: 4500, // 75분
    description: '75분',
    isFavorite: true
  },
  {
    id: 'toeic-full',
    name: 'TOEIC 전체',
    category: 'toeic',
    duration: 7200, // 120분
    description: '120분'
  },

  // TOEFL 프리셋
  {
    id: 'toefl-reading',
    name: 'TOEFL 리딩',
    category: 'toefl',
    duration: 3600, // 60분
    description: '60분'
  },
  {
    id: 'toefl-listening',
    name: 'TOEFL 리스닝',
    category: 'toefl',
    duration: 3600, // 60분
    description: '60분'
  },
  {
    id: 'toefl-speaking',
    name: 'TOEFL 스피킹',
    category: 'toefl',
    duration: 1200, // 20분
    description: '20분'
  },
  {
    id: 'toefl-writing',
    name: 'TOEFL 라이팅',
    category: 'toefl',
    duration: 3000, // 50분
    description: '50분'
  },

  // 공무원시험 프리셋
  {
    id: 'gongmuwon-korean',
    name: '공무원 국어',
    category: 'gongmuwon',
    duration: 3600, // 60분
    description: '60분'
  },
  {
    id: 'gongmuwon-english',
    name: '공무원 영어',
    category: 'gongmuwon',
    duration: 3600, // 60분
    description: '60분'
  },
  {
    id: 'gongmuwon-korean-history',
    name: '공무원 한국사',
    category: 'gongmuwon',
    duration: 3600, // 60분
    description: '60분'
  },

  // 일반 학습 프리셋
  {
    id: 'pomodoro-25',
    name: '포모도로 25분',
    category: 'custom',
    duration: 1500, // 25분
    description: '25분',
    isFavorite: true
  },
  {
    id: 'pomodoro-50',
    name: '포모도로 50분',
    category: 'custom',
    duration: 3000, // 50분
    description: '50분'
  },
  {
    id: 'short-break',
    name: '짧은 휴식',
    category: 'custom',
    duration: 300, // 5분
    description: '5분'
  },
  {
    id: 'long-break',
    name: '긴 휴식',
    category: 'custom',
    duration: 900, // 15분
    description: '15분'
  }
];

// 카테고리별 프리셋 그룹화
export const PRESET_CATEGORIES = {
  suneung: '수능',
  toeic: 'TOEIC',
  toefl: 'TOEFL',
  gongmuwon: '공무원시험',
  custom: '일반'
} as const;

// 즐겨찾기 프리셋 필터링
export const getFavoritePresets = (presets: Preset[]): Preset[] => {
  return presets.filter(preset => preset.isFavorite);
};

// 카테고리별 프리셋 필터링
export const getPresetsByCategory = (presets: Preset[], category: string): Preset[] => {
  return presets.filter(preset => preset.category === category);
};

// 빠른 설정 시간 (초 단위)
export const QUICK_TIME_PRESETS = {
  '15분': 900,
  '30분': 1800,
  '1시간': 3600,
  '2시간': 7200
} as const;
