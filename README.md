# XMFL — MVP 1 (mock web)

미국 증시 세션용 **읽기 전용** 트리거 피드 UI (모의 데이터).  
외부 API, Supabase, 결제는 **연결하지 않습니다.**

## 구조

| 경로 | 설명 |
| ----- | ----- |
| `apps/web` | Next.js + TypeScript + Tailwind |
| `worker` | Python worker **자리** (`main.py` 스텁) |
| `supabase` | DB 스키마 **참고용** 마이그레이션만 |
| `docs` | 기획 문서 자리 |

## 실행 방법

1. Node.js 20+ 및 npm 준비
2. 의존성 설치 후 개발 서버:

```bash
cd apps/web
npm install
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)

3. 멤버 전용 경로(`/feed`, `/alert/...`, `/admin`)는 **로그인(모의)** 후에만 접근 가능합니다.  
   랜딩의 카드 목업을 클릭하면 로그인으로 리디렉션됩니다.

4. 워커 스텁 확인 (선택):

```bash
cd worker
python main.py
```

## 환경 변수

MVP 1 기본 플로우에는 **불필요**합니다. (Supabase 등 없음.)
