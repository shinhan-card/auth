# Authentication Ops Portal

인증 업무 포털 - 인증수단 관리 및 모니터링 웹 애플리케이션

## 📋 목차

- [개요](#개요)
- [기술 스택](#기술-스택)
- [주요 기능](#주요-기능)
- [시작하기](#시작하기)
- [프로젝트 구조](#프로젝트-구조)
- [콘텐츠 관리](#콘텐츠-관리)
- [배포](#배포)
- [보안 및 개인정보](#보안-및-개인정보)

## 개요

Authentication Ops Portal은 신한카드의 인증 수단을 효율적으로 관리하고 모니터링하기 위한 내부 포털입니다.

### 관리 대상
- 10개 인증 서비스 (본인확인, 전자서명, 가입, 플랫폼 등)
- 9개 협력 업체 (KCB, 라온시큐어, 다우데이타, 이니시스 등)
- 21개 운영 이슈 (비용, 보안, UX, 인프라 등)

### 페이지 구성
1. **Dashboard** (`/`) - 전체 현황 요약 및 KPI
2. **Services** (`/services`) - 인증 서비스 카탈로그 및 상세 정보
3. **Issues** (`/issues`) - 이슈 추적 및 관리 (칸반 보드/테이블)
4. **Vendors** (`/vendors`) - 협력 업체 디렉토리

## 기술 스택

### 프레임워크 & 언어
- **Next.js 15.1.6** (App Router)
- **TypeScript 5.7**
- **React 19.0**

### 스타일링
- **TailwindCSS 3.4** - 유틸리티 기반 CSS
- **shadcn/ui** - 고품질 UI 컴포넌트 라이브러리

### 콘텐츠 관리
- **Contentlayer 2** - MDX 기반 콘텐츠 관리
- **MDX** - 마크다운 + React 컴포넌트

### 기타
- **Lucide React** - 아이콘
- **date-fns** - 날짜 포맷팅
- **Framer Motion** - 애니메이션 (선택적)

## 주요 기능

### 1. Dashboard
- 관리 서비스 수, 미해결 이슈, 월간 순비용/매출, 갱신 예정 계약 등 KPI 표시
- 전체 서비스 카드 그리드
- Top 5 미해결 이슈
- 최근 업데이트된 서비스

### 2. Services (서비스 카탈로그)
- **검색**: 서비스명, 설명, 태그
- **필터**: 카테고리, 비용/수익, 상태, 채널
- **정렬**: 최근 업데이트, 이용 단가, 월 이용량
- **상세 페이지**: 6개 탭
  - Overview: 개요 및 역할
  - Pricing & Billing: 과금 기준
  - Current Issues: 연관 이슈
  - BAU Checklist: 평시 업무 체크리스트
  - Progress: 진척 현황 및 로드맵
  - Vendors & Owners: 관련 업체/담당자 (개인정보 마스킹 기능)

### 3. Issues (이슈 트래커)
- **검색**: 이슈명, 담당자, 태그
- **필터**: 상태, 심각도, 관련 서비스
- **보기 모드**: 칸반 보드 (Open/Monitoring/Resolved) 또는 테이블
- **상세 페이지**: 배경, 영향, 원인 가설, 대응 현황, 다음 액션

### 4. Vendors (업체 디렉토리)
- **검색**: 업체명, 유형, 계약 범위
- **상세 페이지**: 업체 정보, 계약 조건, SLA, 담당자 정보 (마스킹), 관련 서비스

### 5. 개인정보 보호
- 담당자 연락처는 기본적으로 마스킹 (`ki***@company.com`)
- "Show contact" 토글 버튼으로 전체 정보 표시 가능

## 시작하기

### 필수 요구사항
- Node.js 18.0 이상
- npm 또는 yarn

### 설치 및 실행

```bash
# 1. 의존성 설치
npm install

# 2. 개발 서버 실행
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

### 빌드

```bash
# 프로덕션 빌드
npm run build

# 빌드 결과물 실행
npm start
```

## 프로젝트 구조

```
auth-ops-portal/
├── app/                          # Next.js App Router
│   ├── page.tsx                  # Dashboard
│   ├── layout.tsx                # 전체 레이아웃
│   ├── globals.css               # 전역 스타일
│   ├── services/
│   │   ├── page.tsx              # 서비스 목록
│   │   └── [slug]/
│   │       └── page.tsx          # 서비스 상세
│   ├── issues/
│   │   ├── page.tsx              # 이슈 목록
│   │   └── [slug]/
│   │       └── page.tsx          # 이슈 상세
│   └── vendors/
│       ├── page.tsx              # 업체 목록
│       └── [slug]/
│           └── page.tsx          # 업체 상세
├── components/
│   └── ui/                       # shadcn/ui 컴포넌트
│       ├── card.tsx
│       ├── badge.tsx
│       ├── tabs.tsx
│       ├── input.tsx
│       ├── button.tsx
│       ├── switch.tsx
│       └── separator.tsx
├── content/                      # MDX 콘텐츠
│   ├── services/                 # 서비스 MDX (10개)
│   ├── issues/                   # 이슈 MDX (21개)
│   └── vendors/                  # 업체 MDX (9개)
├── lib/
│   └── utils.ts                  # 유틸리티 함수
├── contentlayer.config.ts        # Contentlayer 설정
├── tailwind.config.ts            # Tailwind 설정
└── package.json
```

## 콘텐츠 관리

### MDX 파일 수정

모든 콘텐츠는 `content/` 폴더에 MDX 파일로 관리됩니다. 수정 후 자동으로 반영됩니다.

#### 1. 서비스 추가/수정

```bash
content/services/my-service.mdx
```

**Frontmatter 예시:**
```yaml
---
title: 서비스 이름
slug: my-service
subtitle: 한줄 설명
category: 본인확인
cost_type: Cost
status: Stable
channels: ["Web", "App"]
tags: ["태그1", "태그2"]
billing_unit: 원/건
unit_cost: 100
monthly_volume: 1000000
monthly_cost_or_revenue: 100000000
kpi_notes: KPI 산정 메모
owners:
  - name: 홍길동
    role: 서비스 Owner
    org: 인증본부
    contact: hong@company.com
vendors:
  - name: 업체명
    slug: vendor-slug
    role: 역할
renew_date: 2026-12-31
last_updated: 2026-02-05
---

# Overview
서비스 개요 내용...

# Pricing & Billing
과금 기준...
```

#### 2. 이슈 추가/수정

```bash
content/issues/issue-xxx.mdx
```

#### 3. 업체 추가/수정

```bash
content/vendors/vendor-slug.mdx
```

### Contentlayer

Contentlayer는 MDX 파일을 자동으로 파싱하여 TypeScript 타입과 함께 JSON으로 변환합니다.

- 개발 모드에서는 파일 변경 시 자동으로 재생성
- 빌드 시 `.contentlayer/` 폴더에 생성됨

## 배포

### Vercel 배포 (권장)

1. GitHub에 프로젝트 푸시
2. [Vercel](https://vercel.com)에서 프로젝트 임포트
3. 자동으로 빌드 및 배포됨

### 환경 변수

현재 프로젝트는 환경 변수가 필요하지 않지만, 추후 API 연동 시 `.env.local`에 추가:

```env
# .env.local
NEXT_PUBLIC_API_URL=https://api.example.com
```

## 보안 및 개인정보

### 개인정보 보호

⚠️ **중요**: 이 프로젝트는 내부 포털용으로 설계되었습니다.

- **연락처 정보**: 기본적으로 마스킹 처리 (`ki***@company.com`)
- **"Show contact" 토글**: 사용자가 명시적으로 활성화해야 전체 정보 표시
- **외부 공유 금지**: MDX 파일에 실제 개인정보를 포함하지 마세요

### 외부 공유 시 주의사항

외부에 공유하거나 오픈소스로 공개할 경우:

1. `content/` 폴더의 모든 MDX 파일에서 실제 연락처 제거
2. 샘플 데이터로 대체 (예: `sample@example.com`)
3. 실제 업체명을 가명으로 변경
4. 실제 비용/매출 수치를 샘플 데이터로 변경

## 라이선스

이 프로젝트는 내부 사용 목적으로 제작되었습니다.

---

## 문의

프로젝트 관련 문의사항은 개발팀으로 연락해 주세요.

**⚠️ 샘플 데이터 안내**: 이 포털의 모든 수치 및 정보는 샘플 데이터(임시)이며, 실제 운영 데이터가 아닙니다.
