# 2) 디자인 시안 (텍스트 와이어프레임)

## 디자인 컨셉
- 키워드: 신뢰감, 역사성, 가독성, 모바일 우선
- 컬러
  - Primary: #1D4ED8
  - Secondary: #0F172A
  - Accent: #F59E0B
  - Neutral: Slate 계열
- 타이포그래피
  - 제목: 700
  - 본문: 400~500
  - line-height 1.6

## 레이아웃 규칙
- Desktop(1280+): 12 column grid
- Tablet(768~1279): 8 column
- Mobile(<768): 4 column, sticky bottom CTA 최소화

## 주요 화면 와이어프레임

### 홈
[헤더: 로고 | 메뉴 | 로그인]
[Hero: 동문회 소개 + CTA]
[공지/자유게시판 2열]
[행사 일정 + 사진첩]
[푸터: 회칙/개인정보/문의]

### 게시판 목록
[상단: 제목 + 검색]
[필터: 기수/말머리]
[테이블(모바일은 카드)]
[페이지네이션]

### 게시글 상세
[제목/작성자/작성일/조회수]
[본문 + 첨부]
[댓글 영역]
[이전/다음]

### 관리자 대시보드
[사이드바: 회원/게시판/행사/설정]
[상단바: 알림/관리자 프로필]
[KPI 카드 4개]
[최근 승인 대기 회원]
[신고 게시글]

## 컴포넌트 시스템
- 공통: Button, Input, Select, Modal, Badge, Pagination, EmptyState
- 도메인: BoardCard, GalleryTile, EventCalendar, MemberTable
- 접근성: WCAG AA 대비, 키보드 탐색, aria-label 제공
