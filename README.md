# 버스링크 (Bus Link) - Hybrid App UI Architecture

버스링크 하이브리드 애플리케이션의 UI 아키텍처 구현입니다. HTML5, CSS3, Vanilla JavaScript를 사용하여 반응형 모바일 앱을 만들었습니다.

## 📋 프로젝트 구조

```
bus/
├── index.html              # 메인 HTML 마크업
├── styles/
│   └── main.css            # 스타일시트 (rem 기반 반응형 디자인)
├── scripts/
│   └── app.js              # 애플리케이션 로직
├── package.json            # 프로젝트 설정 및 스크립트
└── README.md              # 이 파일
```

## 🎨 디자인 특징

### REM 기반 디자인 시스템
- **기본 폰트 크기**: 16px (1rem)
- **반응형 스케일링**: 디바이스 크기에 따라 자동 조정
- **일관된 간격**: CSS 변수로 관리되는 통일된 간격 시스템

### 레이아웃 구성

1. **Status Bar** - 시간, 신호, 배터리 표시
2. **App Header** - 앱 타이틀 및 사용자 정보
3. **Map Section** - 인터랙티브 지도 마커 시각화
4. **Large Cards** - 주요 기능 (차량운행, NFC 카드승차)
5. **Small Cards** - 보조 기능 (공지사항, 배차조회, 출금등록)
6. **Expandable List** - 접을 수 있는 정보 섹션
7. **Bottom Navigation** - 마이페이지 탭

## 🔧 기술 스택

- **HTML5**: 시맨틱 마크업
- **CSS3**:
  - CSS Variables (커스텀 속성)
  - CSS Grid & Flexbox
  - Media Queries (반응형)
  - Gradients & Animations
- **JavaScript (ES6+)**:
  - DOM 조작
  - 이벤트 처리
  - 성능 최적화 (Debounce, Throttle)

## 📱 반응형 breakpoints

```css
/* Mobile: < 480px (30rem) */
- 기본 글꼴 크기: 14px
- 단일 열 카드 레이아웃
- 최소 패딩

/* Tablet: 480px - 768px (30rem - 48rem) */
- 기본 글꼴 크기: 15px
- 2-3 열 그리드

/* Desktop: > 768px (48rem) */
- 기본 글꼴 크기: 18px
- 최대 너비: 28rem (모바일 앱 시뮬레이션)
- 컨테이너 캐스팅
```

## 🎯 주요 기능

### 1. 확장 가능한 리스트 (Expandable Items)
- 클릭 시 내용 표시/숨김
- ARIA 속성으로 접근성 지원
- 부드러운 애니메이션

### 2. 카드 상호작용
- 터치 피드백
- 호버 효과
- 클릭 이벤트 처리

### 3. 실시간 시계
- 매초 업데이트되는 상태바 시간
- 12시간/24시간 형식 자동 변환

### 4. 방향 감지
- 세로/가로 모드 자동 감지
- 창 크기 변경 대응

### 5. 다크 모드 지원
```css
@media (prefers-color-scheme: dark)
```

## 🚀 실행 방법

### 로컬 개발 서버

```bash
# http-server 설치 (필요시)
npm install -g http-server

# 개발 서버 실행
npm start
# 또는
npm run dev

# http://localhost:8080 에서 접속
```

### 또는 간단하게
```bash
# Python 3
python -m http.server 8080

# Python 2
python -m SimpleHTTPServer 8080
```

## ⚙️ CSS 변수 커스터마이징

### 주요 색상
```css
:root {
  --color-primary: #2da562;           /* 메인 그린 */
  --color-primary-dark: #1e7a45;     /* 다크 그린 */
  --color-secondary: #f5f5f5;        /* 배경 그레이 */
  --color-text-dark: #333;           /* 어두운 텍스트 */
  --color-text-light: #666;          /* 밝은 텍스트 */
}
```

### 간격 (Spacing)
```css
--spacing-xs: 0.5rem;   /* 8px */
--spacing-sm: 1rem;     /* 16px */
--spacing-md: 1.5rem;   /* 24px */
--spacing-lg: 2rem;     /* 32px */
--spacing-xl: 3rem;     /* 48px */
```

## 🔄 하이브리드 앱 통합

### React Native 통합
```javascript
// WebView로 이 앱 로드
<WebView
  source={{ uri: 'http://localhost:8080' }}
  scalePageToFit={true}
/>
```

### Flutter 통합
```dart
WebViewController controller = WebViewController()
  ..loadRequest(Uri.parse('http://localhost:8080'));
```

### Cordova 통합
```bash
cordova create bus com.example.buslink BusLink
cordova platform add ios android
cordova plugin add cordova-plugin-whitelist
```

## ♿ 접근성 (Accessibility)

- ✅ ARIA 속성 (aria-expanded, aria-label)
- ✅ 시맨틱 HTML (header, nav, main, section)
- ✅ 키보드 네비게이션 지원
- ✅ 충분한 색상 대비
- ✅ 동작 감소 선호도 지원

## 📊 성능 최적화

- ✅ CSS-in-JS 최소화로 빠른 로딩
- ✅ 효율적인 애니메이션 (GPU 가속)
- ✅ 터치 이벤트 최적화
- ✅ 번들 크기 최소화

## 🐛 디버깅

### 콘솔 출력
```javascript
// 디바이스 정보 확인
getDeviceInfo()

// 성능 모니터링
performance.timing
```

### 개발자 도구
1. Chrome DevTools - 모바일 디바이스 에뮬레이션
2. Firefox Developer Edition
3. Safari Web Inspector

## 📝 라이선스

MIT License - 자유롭게 사용, 수정, 배포 가능

## 👨‍💻 개발자

SeonJuKim22

---

**마지막 업데이트**: 2026-01-15