# StudyTimer React 애플리케이션 기능요구명세서

## 1. 개요

### 1.1 문서 목적
StudyTimer React 애플리케이션 개발을 위한 상세 기능 요구사항 정의 및 개발 가이드라인 제시

### 1.2 기술 스택
- **Frontend**: React 18 + TypeScript
- **상태관리**: React Context API + useReducer
- **스타일링**: Tailwind CSS
- **아이콘**: Lucide React
- **빌드도구**: Vite
- **배포**: Vercel

## 2. 컴포넌트 구조

### 2.1 애플리케이션 아키텍처
```
src/
├── components/
│   ├── common/          # 공통 컴포넌트
│   ├── timer/           # 타이머 관련 컴포넌트
│   ├── presets/         # 프리셋 관련 컴포넌트
│   └── layout/          # 레이아웃 컴포넌트
├── contexts/            # React Context
├── hooks/               # 커스텀 훅
├── types/               # TypeScript 타입 정의
├── utils/               # 유틸리티 함수
└── data/                # 정적 데이터
```

### 2.2 주요 컴포넌트 계층구조
```
App
├── Layout
│   ├── Header
│   └── Main
│       ├── PresetSelector
│       ├── CustomTimer
│       ├── TimerDisplay
│       ├── TimerControls
│       └── Statistics
└── NotificationManager
```

## 3. 기능별 상세 요구사항

### 3.1 타이머 핵심 기능

#### 3.1.1 TimerContext (상태 관리)
```typescript
interface TimerState {
  // 현재 상태
  isRunning: boolean;
  isPaused: boolean;
  timeLeft: number; // 초 단위
  totalTime: number; // 초 단위
  currentSession: string;
  
  // 설정
  currentPreset: PresetType | null;
  customTime: { hours: number; minutes: number; seconds: number };
  
  // UI 상태
  isFullscreen: boolean;
  theme: 'light' | 'dark';
  soundEnabled: boolean;
  notificationEnabled: boolean;
}

interface TimerActions {
  startTimer: () => void;
  pauseTimer: () => void;
  resetTimer: () => void;
  setCustomTime: (time: CustomTime) => void;
  setPreset: (preset: PresetType) => void;
  toggleFullscreen: () => void;
  toggleTheme: () => void;
  toggleSound: () => void;
}
```

#### 3.1.2 useTimer 커스텀 훅
**기능**: 타이머 로직 관리
- 매초마다 시간 감소 (setInterval 사용)
- 브라우저 탭 비활성화 대응 (Page Visibility API)
- 타이머 완료 시 알림 실행
- 키보드 단축키 처리 (스페이스바: 시작/정지, ESC: 전체화면)

```typescript
function useTimer() {
  const [state, dispatch] = useContext(TimerContext);
  
  // 타이머 로직 구현
  useEffect(() => {
    let intervalId: NodeJS.Timeout;
    
    if (state.isRunning && !state.isPaused && state.timeLeft > 0) {
      intervalId = setInterval(() => {
        dispatch({ type: 'TICK' });
      }, 1000);
    }
    
    return () => clearInterval(intervalId);
  }, [state.isRunning, state.isPaused]);
  
  // 타이머 완료 처리
  useEffect(() => {
    if (state.timeLeft === 0 && state.isRunning) {
      dispatch({ type: 'TIMER_COMPLETE' });
      // 알림 실행
    }
  }, [state.timeLeft, state.isRunning]);
}
```

### 3.2 프리셋 기능

#### 3.2.1 PresetSelector 컴포넌트
**기능**: 미리 정의된 시험 프리셋 선택
- 카테고리별 프리셋 표시 (수능, 토익, 공무원시험 등)
- 프리셋 카드 UI로 직관적 선택
- 즐겨찾기 프리셋 상단 고정

```typescript
interface Preset {
  id: string;
  name: string;
  category: 'suneung' | 'toeic' | 'toefl' | 'gongmuwon' | 'custom';
  duration: number; // 초 단위
  description: string;
  isFavorite?: boolean;
}

const PRESET_DATA: Preset[] = [
  { id: 'suneung-korean', name: '국어 영역', category: 'suneung', duration: 4800, description: '80분' },
  { id: 'suneung-math', name: '수학 영역', category: 'suneung', duration: 6000, description: '100분' },
  { id: 'toeic-listening', name: 'TOEIC 리스닝', category: 'toeic', duration: 2700, description: '45분' },
  // ... 더 많은 프리셋
];
```

#### 3.2.2 CustomTimer 컴포넌트
**기능**: 사용자 정의 시간 설정
- 시/분/초 개별 입력 (드롭다운 또는 인풋)
- 시간 유효성 검증
- 빠른 설정 버튼 (15분, 30분, 1시간, 2시간)

### 3.3 타이머 디스플레이

#### 3.3.1 TimerDisplay 컴포넌트
**기능**: 시간 시각화 및 진행상황 표시
- 대형 디지털 시계 형태로 남은 시간 표시
- 원형 프로그래스 바로 진행률 시각화
- 시간대별 색상 변화 (정상: 파랑, 주의: 노랑, 위험: 빨강)
- 전체화면 모드 지원

```typescript
interface TimerDisplayProps {
  timeLeft: number;
  totalTime: number;
  isRunning: boolean;
  isFullscreen: boolean;
}

// 색상 로직
const getTimerColor = (timeLeft: number, totalTime: number) => {
  const percentage = (timeLeft / totalTime) * 100;
  if (percentage > 50) return 'text-blue-500';
  if (percentage > 20) return 'text-yellow-500';
  return 'text-red-500';
};
```

#### 3.3.2 ProgressRing 컴포넌트
**기능**: SVG 기반 원형 진행률 표시
- 매끄러운 애니메이션으로 진행률 업데이트
- 시간대별 색상 변화 동기화

### 3.4 타이머 제어

#### 3.4.1 TimerControls 컴포넌트
**기능**: 타이머 제어 버튼 인터페이스
- 시작/일시정지 토글 버튼
- 리셋 버튼 (확인 대화상자 포함)
- 전체화면 토글 버튼
- 설정 버튼

```typescript
interface TimerControlsProps {
  isRunning: boolean;
  isPaused: boolean;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  onFullscreen: () => void;
}
```

### 3.5 설정 기능

#### 3.5.1 Settings 컴포넌트
**기능**: 애플리케이션 개인화 설정
- 테마 선택 (라이트/다크 모드)
- 알림음 on/off 및 소리 선택
- 브라우저 알림 권한 요청
- 키보드 단축키 안내

#### 3.5.2 useTheme 커스텀 훅
**기능**: 테마 관리
- 시스템 테마 감지
- localStorage에 테마 설정 저장
- 테마 변경 시 HTML 클래스 토글

### 3.6 알림 시스템

#### 3.6.1 NotificationManager 컴포넌트
**기능**: 타이머 완료 시 알림 처리
- 브라우저 push 알림
- 오디오 알림 (선택 가능한 알림음)
- 시각적 알림 (화면 깜빡임 효과)

```typescript
interface NotificationOptions {
  sound: boolean;
  browser: boolean;
  visual: boolean;
  soundType: 'bell' | 'chime' | 'alarm';
}

const useNotification = () => {
  const requestPermission = async () => {
    if ('Notification' in window) {
      await Notification.requestPermission();
    }
  };
  
  const showNotification = (title: string, options?: NotificationOptions) => {
    // 알림 로직 구현
  };
};
```

### 3.7 통계 및 기록 (Phase 2)

#### 3.7.1 Statistics 컴포넌트
**기능**: 학습 기록 통계 표시
- 일일/주간/월간 학습 시간 차트
- 과목별 학습 시간 분포
- 학습 연속일 기록

#### 3.7.2 useLocalStorage 커스텀 훅
**기능**: 로컬 스토리지 데이터 관리
- 학습 기록 저장/로드
- 즐겨찾기 프리셋 관리
- 사용자 설정 영속화

## 4. 상태 관리 명세

### 4.1 전역 상태 구조
```typescript
interface AppState {
  timer: TimerState;
  settings: SettingsState;
  statistics: StatisticsState;
}

interface SettingsState {
  theme: 'light' | 'dark' | 'system';
  notifications: NotificationOptions;
  favoritePresets: string[];
  keyboardShortcuts: boolean;
}

interface StatisticsState {
  sessions: StudySession[];
  totalStudyTime: number;
  streakDays: number;
}
```

### 4.2 액션 타입 정의
```typescript
type TimerAction =
  | { type: 'START_TIMER' }
  | { type: 'PAUSE_TIMER' }
  | { type: 'RESET_TIMER' }
  | { type: 'TICK' }
  | { type: 'TIMER_COMPLETE' }
  | { type: 'SET_PRESET'; payload: Preset }
  | { type: 'SET_CUSTOM_TIME'; payload: CustomTime }
  | { type: 'TOGGLE_FULLSCREEN' };
```

## 5. 반응형 디자인 요구사항

### 5.1 브레이크포인트
- **모바일**: < 768px
- **태블릿**: 768px - 1024px
- **데스크톱**: > 1024px

### 5.2 디바이스별 최적화
```typescript
// 모바일
- 타이머 디스플레이: 세로 중심 레이아웃
- 터치 친화적인 큰 버튼 (최소 44px)
- 스와이프 제스처로 프리셋 전환

// 태블릿
- 가로/세로 모드 모두 지원
- 사이드바 형태의 프리셋 선택

// 데스크톱
- 키보드 단축키 전면 지원
- 마우스 호버 효과
- 큰 화면 활용한 대형 타이머
```

## 6. 성능 요구사항

### 6.1 최적화 전략
- **코드 스플리팅**: 라우트별 지연 로딩
- **메모이제이션**: React.memo, useMemo, useCallback 적절 사용
- **번들 크기**: 전체 번들 크기 500KB 이하
- **렌더링 최적화**: 불필요한 리렌더링 방지

### 6.2 타이머 정확도
- setInterval 대신 Date 객체 기반 시간 계산으로 정확도 보장
- 백그라운드 실행 시에도 정확한 시간 유지
- 브라우저 throttling 대응

## 7. 접근성 요구사항

### 7.1 WCAG 2.1 AA 준수
- **색상 대비**: 4.5:1 이상
- **키보드 내비게이션**: 모든 기능 키보드로 접근 가능
- **스크린 리더**: aria-label, aria-live 속성 적용
- **포커스 관리**: 명확한 포커스 표시

### 7.2 시각적 접근성
- 색맹 사용자를 위한 색상 + 패턴 조합
- 고대비 모드 지원
- 텍스트 크기 조절 가능

## 8. PWA 기능 (Phase 2)

### 8.1 서비스 워커 구현
- 오프라인에서도 기본 타이머 기능 사용 가능
- 앱 업데이트 자동 감지 및 설치 프롬프트
- 캐시 전략: Cache First (정적 리소스), Network First (동적 데이터)

### 8.2 앱 매니페스트
```json
{
  "name": "StudyTimer",
  "short_name": "StudyTimer",
  "description": "학습용 타이머 애플리케이션",
  "theme_color": "#3B82F6",
  "background_color": "#FFFFFF",
  "display": "standalone",
  "start_url": "/",
  "icons": [...]
}
```
