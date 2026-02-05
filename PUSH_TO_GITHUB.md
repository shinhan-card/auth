# GitHub 푸시 가이드

## GitHub 리포지토리 생성 후 실행할 명령어

### 1. GitHub에서 리포지토리 URL 복사
예: `https://github.com/YOUR_USERNAME/auth-ops-portal.git`

### 2. 아래 명령어 실행 (YOUR_USERNAME을 본인 계정으로 변경)

```bash
cd c:\Users\82104\Desktop\Cursor\auth-ops-portal

# remote 추가
git remote add origin https://github.com/YOUR_USERNAME/auth-ops-portal.git

# 브랜치 이름을 main으로 변경
git branch -M main

# 코드 푸시
git push -u origin main
```

### 3. GitHub 인증
- 푸시 시 GitHub 로그인 창이 나타날 수 있습니다
- GitHub 계정으로 로그인하세요
- Personal Access Token이 필요할 수도 있습니다

### 4. 푸시 완료 확인
- GitHub 리포지토리 페이지 새로고침
- 70개 파일이 업로드된 것을 확인

---

## 다음 단계: Vercel 배포

### 1. Vercel 접속
https://vercel.com

### 2. GitHub으로 로그인
"Continue with GitHub" 클릭

### 3. New Project
- "New Project" 또는 "Add New..." > "Project" 클릭
- GitHub 리포지토리 목록에서 `auth-ops-portal` 찾기
- "Import" 클릭

### 4. 프로젝트 설정 (기본값 사용)
- **Framework Preset**: Next.js (자동 감지됨)
- **Root Directory**: `./`
- **Build Command**: `npm run build` (자동)
- **Output Directory**: `.next` (자동)
- **Environment Variables**: 없음 (필요 없음)

### 5. Deploy 클릭!
- 빌드 시작 (2-3분 소요)
- 완료 후 배포 URL 제공됨
- 예: `https://auth-ops-portal-xxx.vercel.app`

---

## 자동 배포 설정 완료!

이제부터:
- `main` 브랜치에 푸시하면 **자동으로 프로덕션 배포**
- PR 생성하면 **미리보기 배포 자동 생성**
- 커밋마다 배포 히스토리 저장

---

## 트러블슈팅

### Git 푸시 실패 시
```bash
# Personal Access Token 필요 시
# GitHub > Settings > Developer settings > Personal access tokens > Generate new token
# repo 권한 선택 후 토큰 생성
# 푸시 시 비밀번호 대신 토큰 입력
```

### Vercel 빌드 실패 시
- 로컬에서 `npm run build` 재확인
- Node.js 버전 확인 (18.0 이상 필요)
- Vercel 대시보드에서 빌드 로그 확인
