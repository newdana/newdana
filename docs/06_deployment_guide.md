# 6) 배포 가이드

## 권장 인프라
- App: Node.js 20 + PM2 또는 Docker
- DB: MySQL 8.0 (RDS/CloudSQL 권장)
- Storage: S3 호환 오브젝트 스토리지 (사진)
- CDN: CloudFront/Cloudflare

## 환경변수
- DATABASE_URL=mysql://USER:PASS@HOST:3306/newdana
- NEXTAUTH_SECRET=...
- NEXT_PUBLIC_SITE_URL=https://alumni.example.com
- S3_ENDPOINT=...
- S3_BUCKET=...

## 배포 절차
1. `npm ci`
2. `npx prisma migrate deploy`
3. `npm run build`
4. `npm run start` (또는 PM2 reload)

## 운영 체크리스트
- SSL/TLS 강제, HSTS
- DB 백업(일간) + PITR
- 파일 스토리지 수명주기
- 에러 모니터링(Sentry) 적용
