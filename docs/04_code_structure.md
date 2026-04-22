# 4) 전체 코드 구조

```text
app/
  (public)/
    notices/
    board/
    gallery/
    events/
    bylaws/
    executives/
  admin/
    dashboard/
    members/
    notices/
    board/
    gallery/
    events/
    settings/
  api/
    auth/login/
    notices/
    board/
    gallery/
    events/
    members/
components/
  common/
  layout/
  board/
  gallery/
  events/
  admin/
lib/
  auth/
  db/
  services/
  validators/
prisma/
scripts/
docs/
```

## 유지보수 포인트
- 도메인별 service 레이어 분리
- Zod validator로 API 입력 강제
- Admin 기능을 `app/admin` 하위로 집중
- 공통 UI를 `components/common`으로 통일
