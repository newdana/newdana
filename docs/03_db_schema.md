# 3) DB 설계

## 핵심 원칙
- Soft delete + 감사 로그 기본
- 게시물/댓글/사진은 작성자 추적
- 역할 기반 접근제어(RBAC): SUPER_ADMIN, ADMIN, MEMBER

## ERD 요약
- users 1:N posts
- users 1:N comments
- boards 1:N posts
- posts 1:N comments
- albums 1:N photos
- events N:M users (event_registrations)
- bylaws 1:N bylaw_revisions
- executives N:1 users(옵션 매핑)

## 테이블 정의
- users(id, login_id, password_hash, name, class_year, phone, email, role, status, created_at)
- boards(id, key, name, read_level, write_level)
- posts(id, board_id, author_id, title, content, is_notice, view_count, created_at)
- comments(id, post_id, author_id, parent_id, content, created_at)
- albums(id, title, description, cover_photo_id, created_at)
- photos(id, album_id, uploader_id, file_url, thumb_url, caption, taken_at)
- events(id, title, description, location, starts_at, ends_at, capacity, created_at)
- event_registrations(id, event_id, user_id, status, checked_in_at)
- bylaws(id, title, current_revision_id)
- bylaw_revisions(id, bylaw_id, version, content, effective_date)
- executives(id, user_id, role_name, term_start, term_end, display_order)
- admin_logs(id, admin_id, action, target_type, target_id, payload_json, created_at)

## 인덱스 전략
- posts(board_id, created_at desc)
- posts(author_id, created_at desc)
- comments(post_id, created_at)
- events(starts_at)
- users(class_year, status)
