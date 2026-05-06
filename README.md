# AI Scrum Ops

Daily Scrum, Jira 연결 준비, AI 프로젝트 리스크 관리를 한 화면에서 운영하는 팀 내부용 정적 웹사이트입니다.

## 주요 기능

- Daily Scrum 체크인 작성
- 팀원별 회의 진행 화면
- 장애물 기반 AI 요약 초안과 승인 흐름
- 액션 아이템 관리
- AI 프로젝트 특화 리스크 보드
- Jira Cloud 연동 입력 상태 점검
- GitHub Pages 배포 워크플로우

## 로컬 실행

```bash
npm install
npm run dev
```

## 검증

```bash
npm test
npm run build
```

## GitHub Pages 배포

`main` 브랜치에 push하면 `.github/workflows/deploy.yml`이 테스트와 빌드를 실행한 뒤 `dist`를 GitHub Pages에 배포합니다.

저장소 이름이 `scrum`이므로 Vite `base`는 `/scrum/`으로 설정되어 있습니다.

## 업로드 금지 파일

다음 파일은 `.gitignore`로 제외되어 커밋되지 않아야 합니다.

- `*.pdf`
- `local-inputs/`
- `.env`
- `.env.*`

Jira token, OAuth client secret, Webhook secret, 실제 Webhook 주소는 `local-inputs/jira-integration-inputs.local.md`에만 기록하세요.

## Jira 연동 제한

GitHub Pages는 정적 호스팅입니다. 따라서 Jira OAuth 토큰 교환, refresh token 보관, Webhook 수신은 이 저장소만으로 처리할 수 없습니다.

실제 Jira 쓰기 연동을 운영하려면 별도 HTTPS 백엔드나 서버리스 함수가 필요합니다. 현재 앱은 팀 운영 화면과 승인 기반 Jira 반영 초안을 제공하며, 민감한 연동 값은 로컬 입력 문서에 분리합니다.
