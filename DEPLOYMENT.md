# 🚀 배포 & 도메인 설정 가이드

## 📍 목표 도메인
**https://sunreung-joayo.com**

---

## 1️⃣ Vercel 배포

### Step 1: Vercel 계정 연결
1. [Vercel](https://vercel.com) 접속
2. GitHub으로 로그인
3. "Add New" → "Project" 클릭

### Step 2: 저장소 임포트
1. `tlsvmfh11-cyber/sunreung-joayo` 선택
2. Framework Preset: **Vite** (자동 감지)
3. Build Command: `npm run build` (자동 설정됨)
4. Output Directory: `dist` (자동 설정됨)
5. "Deploy" 클릭

### Step 3: 배포 완료
- 자동으로 빌드 시작 (약 2~3분)
- 완료 후 임시 도메인 생성: `sunreung-joayo.vercel.app`

---

## 2️⃣ 커스텀 도메인 연결

### 사전 준비
- ✅ 도메인 구매: `sunreung-joayo.com`
- ✅ 도메인 관리 페이지 접근 권한

### Step 1: Vercel에서 도메인 추가
1. Vercel 프로젝트 페이지 → **Settings** 탭
2. **Domains** 메뉴 클릭
3. `sunreung-joayo.com` 입력 후 "Add" 클릭

### Step 2: DNS 레코드 설정
Vercel이 제공하는 DNS 설정 정보를 도메인 등록 업체(가비아, 호스팅KR 등)에 추가합니다.

#### A 레코드 (권장)
```
Type: A
Name: @ (또는 루트)
Value: 76.76.21.21
TTL: 3600
```

#### CNAME 레코드 (www)
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
TTL: 3600
```

#### 선택적: AAAA 레코드 (IPv6)
```
Type: AAAA
Name: @
Value: 2606:4700:4700::76
TTL: 3600
```

### Step 3: DNS 전파 대기
- 일반적으로 10분~24시간 소요
- 빠르면 5분 내 적용

### Step 4: SSL 인증서 자동 발급
- Vercel이 자동으로 Let's Encrypt SSL 인증서 발급
- HTTPS 자동 적용

---

## 3️⃣ 도메인 등록 업체별 설정 (한국)

### 🔷 가비아 (gabia.com)
1. My가비아 로그인
2. 서비스 관리 → 도메인
3. `sunreung-joayo.com` 선택 → DNS 정보 → DNS 설정
4. A 레코드 추가:
   - 호스트: `@`
   - 값: `76.76.21.21`
5. CNAME 레코드 추가:
   - 호스트: `www`
   - 값: `cname.vercel-dns.com`

### 🔷 호스팅KR (hosting.kr)
1. 로그인 → 도메인 관리
2. DNS 레코드 관리
3. A 레코드 추가:
   - 레코드: `@`
   - IP: `76.76.21.21`
4. CNAME 추가:
   - 레코드: `www`
   - 대상: `cname.vercel-dns.com`

### 🔷 Cloudflare (cloudflare.com) - 권장
Cloudflare를 통해 DNS 관리 시 추가 이점:
- ✅ 무료 CDN
- ✅ DDoS 방어
- ✅ SSL 강화
- ✅ 빠른 DNS 전파

1. Cloudflare에 도메인 추가
2. 네임서버 변경 (도메인 등록 업체에서)
3. Cloudflare DNS 설정:
   - A 레코드: `@` → `76.76.21.21` (Proxied ✅)
   - CNAME: `www` → `cname.vercel-dns.com` (Proxied ✅)

---

## 4️⃣ 검증 방법

### DNS 전파 확인
```bash
# Windows
nslookup sunreung-joayo.com

# 결과 예시:
# Address: 76.76.21.21
```

온라인 도구:
- https://dnschecker.org
- https://www.whatsmydns.net

### SSL 인증서 확인
1. https://sunreung-joayo.com 접속
2. 주소창 왼쪽 자물쇠 아이콘 클릭
3. "연결이 안전함" 확인

### Vercel 배포 확인
1. Vercel 대시보드 → Domains
2. `sunreung-joayo.com` 상태: **Active** ✅

---

## 5️⃣ 자동 배포 설정

### GitHub 연동 (이미 완료)
- ✅ `main` 브랜치에 푸시하면 자동 배포
- ✅ Pull Request 미리보기 URL 자동 생성

### 배포 트리거
```bash
# 로컬에서 작업 후
git add .
git commit -m "업데이트 내용"
git push

# → Vercel이 자동으로 감지하고 배포 시작
```

### 배포 완료 알림
- GitHub Commit에 배포 상태 표시
- Vercel 이메일 알림 (설정 시)

---

## 6️⃣ 성능 최적화 (Vercel 기본 제공)

### ✅ 자동 적용되는 최적화
- Gzip/Brotli 압축
- HTTP/2 지원
- Global CDN (전 세계 Edge 서버)
- 이미지 캐싱 (31536000초 = 1년)
- 자동 스케일링

### 📊 예상 성능
- **TTFB**: < 200ms (한국 기준)
- **LCP**: < 1.5초
- **Lighthouse Performance**: 95+

---

## 7️⃣ 환경 변수 설정 (필요 시)

### Vercel 대시보드
1. Project Settings → Environment Variables
2. 변수 추가:
   - `VITE_API_URL`: (API 주소)
   - `VITE_GA_ID`: (Google Analytics ID)

### 로컬 개발
```bash
# .env.local 파일 생성
VITE_API_URL=https://api.example.com
VITE_GA_ID=G-XXXXXXXXXX
```

---

## 8️⃣ 문제 해결

### ❌ 도메인이 연결되지 않을 때
1. DNS 레코드 재확인
2. DNS 전파 대기 (최대 24시간)
3. Vercel 대시보드에서 "Refresh DNS" 클릭

### ❌ SSL 인증서 오류
1. 도메인이 완전히 전파되었는지 확인
2. Vercel에서 "Renew Certificate" 클릭
3. 브라우저 캐시 삭제 (Ctrl + Shift + Delete)

### ❌ 빌드 실패
1. Vercel 대시보드 → Deployments → 실패한 배포 클릭
2. 에러 로그 확인
3. 로컬에서 `npm run build` 테스트

---

## 9️⃣ 체크리스트

### 배포 전
- [x] 로컬 빌드 테스트 (`npm run build`)
- [x] 이미지 최적화 완료
- [x] 파비콘 설정 완료
- [x] SEO 메타 태그 확인

### 배포 후
- [ ] Vercel 배포 성공 확인
- [ ] 임시 도메인 접속 테스트
- [ ] 커스텀 도메인 DNS 설정
- [ ] DNS 전파 확인
- [ ] SSL 인증서 확인
- [ ] Lighthouse 테스트 (95+ 목표)
- [ ] Google Search Console 등록
- [ ] 네이버 서치어드바이저 등록

---

## 🎯 최종 목표

### 도메인
- ✅ https://sunreung-joayo.com (메인)
- ✅ https://www.sunreung-joayo.com (리디렉션)

### 성능
- ✅ Lighthouse: 95+
- ✅ Core Web Vitals: Green
- ✅ TTFB: < 200ms

### SEO
- ✅ 구글 검색: 1~5위 독점
- ✅ S등급 (575~600점)

---

## 📞 지원

문제 발생 시:
1. Vercel 공식 문서: https://vercel.com/docs
2. GitHub Issues: https://github.com/tlsvmfh11-cyber/sunreung-joayo/issues
3. Vercel 지원팀: support@vercel.com

---

**배포 완료 후 이 문서는 GitHub 저장소에 보관됩니다.**
