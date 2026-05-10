# Worker (placeholder)

이 디렉터리는 향후 **Python worker** 배포 자리입니다. MVP 1 단계에서는 실제 실행 경로 없이 빈 패키지 레이아웃만 유지합니다.

## 단계별 계획

- MVP 2: `pipelines/`, `jobs/`, `db/` 재도입 후 Supabase 업서트
- 레일웨어·cron 등 실행 환경은 별도 정의 예정

## 실행 (스모크)

Python 3.10+ 에서만 메시지를 출력합니다.

```bash
cd worker
python main.py
```
