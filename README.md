# 크리스피 프레시 - 단체 주문 취합

## 셋업

### 1. Firebase 프로젝트 생성
1. [Firebase Console](https://console.firebase.google.com) → 새 프로젝트
2. Firestore Database → 데이터베이스 만들기 → **테스트 모드**로 시작
3. 프로젝트 설정 → 웹 앱 추가 → Firebase config 값 복사

### 2. 환경변수 설정
```bash
cp .env.example .env
```
`.env` 파일에 Firebase config 값 입력:
```
VITE_FIREBASE_API_KEY=AIza...
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project
VITE_FIREBASE_STORAGE_BUCKET=your-project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
```

### 3. 로컬 실행
```bash
npm install
npm run dev
```

### 4. 배포 (Vercel)
```bash
npm i -g vercel
vercel
```
Vercel 대시보드에서 Environment Variables에 `.env` 값들 추가.
