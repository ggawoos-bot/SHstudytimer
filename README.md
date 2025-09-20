# StudyTimer - 학습용 타이머 애플리케이션

포모도로 기법과 다양한 시험 프리셋을 지원하는 React 기반 학습용 타이머 애플리케이션입니다.

## 🚀 주요 기능

### ⏰ 타이머 기능
- **포모도로 타이머**: 25분 집중 + 5분 휴식
- **커스텀 타이머**: 원하는 시간 설정
- **프리셋 타이머**: 수능, TOEIC, TOEFL, 공무원시험 등 다양한 시험 시간 프리셋
- **실시간 진행률 표시**: 원형 프로그래스바와 색상 변화

### 🎨 사용자 경험
- **다크/라이트 모드**: 시스템 설정 자동 감지
- **전체화면 모드**: 집중력 향상을 위한 전체화면 지원
- **키보드 단축키**: 스페이스바(시작/정지), ESC(전체화면), R(리셋)
- **반응형 디자인**: 모바일, 태블릿, 데스크톱 최적화

### 🔔 알림 시스템
- **브라우저 알림**: 타이머 완료 시 알림
- **오디오 알림**: 다양한 알림음 선택
- **시각적 알림**: 화면 깜빡임 효과

### 📊 프리셋 관리
- **즐겨찾기**: 자주 사용하는 프리셋 즐겨찾기
- **카테고리별 분류**: 수능, TOEIC, TOEFL, 공무원시험, 일반
- **빠른 설정**: 15분, 30분, 1시간, 2시간 빠른 설정

## 🛠 기술 스택

- **Frontend**: React 18 + TypeScript
- **상태관리**: React Context API + useReducer
- **스타일링**: Tailwind CSS
- **아이콘**: Lucide React
- **빌드도구**: Vite
- **배포**: Vercel (권장)

## 📦 설치 및 실행

### 1. 의존성 설치
```bash
npm install
```

### 2. 개발 서버 실행
```bash
npm run dev
```

### 3. 빌드
```bash
npm run build
```

### 4. 미리보기
```bash
npm run preview
```

## 🎯 사용법

### 기본 사용법
1. **프리셋 선택**: 원하는 시험 프리셋을 선택하거나 커스텀 타이머를 설정
2. **타이머 시작**: 시작 버튼을 클릭하거나 스페이스바를 누름
3. **일시정지/재시작**: 일시정지 버튼을 클릭하거나 스페이스바를 누름
4. **리셋**: 리셋 버튼을 클릭하거나 R 키를 누름

### 키보드 단축키
- `스페이스바`: 타이머 시작/일시정지
- `ESC`: 전체화면 토글
- `R`: 타이머 리셋

### 프리셋 관리
- **즐겨찾기**: 프리셋 카드의 하트 아이콘을 클릭하여 즐겨찾기 추가/제거
- **카테고리 필터**: 상단의 카테고리 버튼으로 원하는 시험 유형만 표시
- **빠른 설정**: 커스텀 타이머에서 15분, 30분, 1시간, 2시간 빠른 설정 가능

## 📱 PWA 지원

이 애플리케이션은 PWA(Progressive Web App)로 설치 가능합니다:

1. 브라우저에서 앱을 열기
2. 주소창의 설치 아이콘 클릭
3. "설치" 버튼 클릭
4. 데스크톱/모바일에 앱 설치 완료

## 🎨 테마 설정

- **라이트 모드**: 밝은 배경의 깔끔한 디자인
- **다크 모드**: 어두운 배경의 눈에 편한 디자인
- **시스템 모드**: 운영체제 설정에 따라 자동 전환

## 🔧 개발자 정보

### 프로젝트 구조
```
src/
├── components/          # React 컴포넌트
│   ├── common/         # 공통 컴포넌트
│   ├── timer/          # 타이머 관련 컴포넌트
│   ├── presets/        # 프리셋 관련 컴포넌트
│   └── layout/         # 레이아웃 컴포넌트
├── contexts/           # React Context
├── hooks/              # 커스텀 훅
├── types/              # TypeScript 타입 정의
├── utils/              # 유틸리티 함수
└── data/               # 정적 데이터
```

### 주요 컴포넌트
- `TimerDisplay`: 타이머 시각화 및 진행률 표시
- `TimerControls`: 타이머 제어 버튼
- `PresetSelector`: 프리셋 선택 인터페이스
- `CustomTimer`: 커스텀 시간 설정
- `TimerContext`: 전역 상태 관리

## 📄 라이선스

MIT License

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 문의

프로젝트에 대한 문의사항이나 버그 리포트는 GitHub Issues를 통해 제출해주세요.

---

**StudyTimer**로 더 효율적인 학습을 시작하세요! 🎓
