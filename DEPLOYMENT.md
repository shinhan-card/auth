# 🚀 배포 가이드

## Vercel 배포 방법

### 방법 1: Vercel CLI로 배포 (추천)

1. **Vercel 로그인**
   ```bash
   vercel login
   ```
   - 이메일을 입력하면 확인 이메일이 전송됩니다
   - 이메일의 "Verify" 버튼을 클릭하여 인증하세요

2. **프로젝트 배포**
   ```bash
   vercel
   ```
   - 프로젝트 설정 질문에 답변:
     - Set up and deploy? **Y**
     - Which scope? (본인 계정 선택)
     - Link to existing project? **N**
     - Project name? **auth-ops-portal** (또는 원하는 이름)
     - In which directory is your code located? **./**
     - Want to override settings? **N**

3. **배포 완료!**
   - 배포 URL이 표시됩니다 (예: `https://auth-ops-portal-xxx.vercel.app`)
   - 프로덕션 배포: `vercel --prod`

### 방법 2: GitHub + Vercel 웹 인터페이스 (권장)

1. **GitHub 리포지토리 생성**
   - https://github.com/new 에서 새 리포지토리 생성
   - 리포지토리 이름: `auth-ops-portal`
   - Public 또는 Private 선택

2. **코드 푸시**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/auth-ops-portal.git
   git branch -M main
   git push -u origin main
   ```

3. **Vercel에서 임포트**
   - https://vercel.com 접속 및 로그인
   - "New Project" 클릭
   - GitHub 리포지토리 선택: `auth-ops-portal`
   - "Deploy" 클릭

4. **자동 배포 설정 완료!**
   - 이후 GitHub에 푸시하면 자동으로 배포됩니다
   - PR 생성 시 미리보기 배포도 자동 생성됩니다

## 배포 환경 변수 (선택 사항)

현재 프로젝트는 환경 변수가 필요 없지만, 추후 API 연동 시:

```env
# Vercel 대시보드 > Settings > Environment Variables에서 설정
NEXT_PUBLIC_API_URL=https://api.example.com
```

## 배포 후 확인 사항

✅ **페이지 확인**
- Dashboard: `/`
- Services: `/services`
- Issues: `/issues`
- Vendors: `/vendors`

✅ **기능 테스트**
- 검색 기능
- 필터링 기능
- 칸반 보드 (Issues)
- "Show contact" 토글

## 트러블슈팅

### Contentlayer 빌드 경고
```
Warning: Contentlayer might not work as expected on Windows
```
→ **무시해도 됩니다.** Vercel(Linux)에서는 정상 작동합니다.

### 빌드 실패 시
```bash
# 로컬에서 먼저 테스트
npm run build

# 성공하면 다시 배포
vercel --prod
```

## 현재 상태

✅ Git 리포지토리 초기화 완료
✅ 코드 커밋 완료 (70개 파일, 17,027줄)
✅ Vercel CLI 설치 완료

## 다음 단계

1. **Vercel 로그인**: `vercel login`
2. **배포 실행**: `vercel`
3. **프로덕션 배포**: `vercel --prod`

또는

1. **GitHub 리포지토리 생성**
2. **코드 푸시**
3. **Vercel에서 임포트**

---

**배포 완료 후 URL**: `https://auth-ops-portal-[random].vercel.app`
