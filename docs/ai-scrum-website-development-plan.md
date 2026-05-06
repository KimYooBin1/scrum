# AI Scrum 웹사이트 개발 진행 문서

작성일: 2026-05-06  
대상 문서: `KDT 프로젝트 관리_AI 프로젝트 방법론 및 최신 Trend_Cloud1기.pdf`  
목적: 일일 스크럼을 중심으로 팀의 프로젝트 관리 도구(Jira 등)와 연결되는 AI 보조 스크럼 웹사이트 개발 계획 수립

---

## 1. PDF 핵심 내용 요약

### 1.1 AI 프로젝트의 본질

PDF는 AI 프로젝트를 일반 소프트웨어 프로젝트와 다르게 봐야 한다고 설명한다. 핵심 특성은 다음 5가지다.

| 특성 | 의미 | PM/팀 운영 시사점 |
| --- | --- | --- |
| 데이터 중심성 | 코드보다 데이터 품질이 성패를 좌우 | 데이터 수집, 정제, 검증을 별도 WBS 트랙으로 관리 |
| 불확실성 | 성능 목표와 도달 경로가 고정되지 않음 | 성능 KPI를 단일 수치가 아니라 최소/목표/이상적 구간으로 정의 |
| 반복성 | 학습, 검증, 피드백, 재학습이 반복됨 | 스프린트 기반 실험 로그와 변경 이력 관리 필요 |
| 융합성 | 개발자, 데이터, 도메인, PM, 법무 등 협업 필요 | 역할별 책임과 의사결정 구조 명확화 |
| 운영 지속성 | 개발 이후 MLOps/운영이 중요 | 착수 시점부터 운영 전환 기준과 책임 범위 정의 |

### 1.2 갈등 관리와 변경 관리

AI 프로젝트에서는 발주사와 수행사 간에 성능, 일정, 데이터 품질, PoC 이후 운영 전환을 두고 갈등이 반복된다. PDF는 이를 줄이기 위해 다음 장치를 제안한다.

- 성능 KPI를 `최소 - 목표 - 이상적` 3단계 Band로 정의
- 데이터 품질 기준서(DQA)를 요구사항 또는 계약 문서에 포함
- 변경관리위원회(CCB)와 공식 변경 요청 프로세스 운영
- Jira 또는 Confluence 같은 도구로 비즈니스 요구사항, 기술 작업, 테스트 케이스를 연결
- PoC와 운영 단계를 분리하고 전환 기준을 명문화
- MLOps 전환 비용과 운영 책임을 프로젝트 초기에 정의

### 1.3 AI 기반 Scrum 핵심

PDF의 AI 기반 Scrum 관점은 “AI가 Scrum을 운영하는 것이 아니라, Scrum Team이 AI를 활용해 더 잘 검사하고 적응하는 것”이다.

- Product Owner: 사용자 피드백 요약, 유사 제품 분석, 요구사항/유저스토리 초안 작성 보조
- Scrum Master: 회의 요약, 액션 아이템 정리, 팀 헬스 체크, 안티패턴 탐지 보조
- 개발팀/디자이너: 코드 리뷰 초안, 테스트 케이스 생성, 설계 대안 브레인스토밍, 문서화 보조
- Daily Scrum: 어제 한 일, 오늘 할 일, 장애물 공유를 구조화하고 이슈 패턴을 탐지
- Sprint Planning: 백로그 정리, 리스크 예측, 초기 일정 제안
- Sprint Review/Retrospective: 이해관계자 피드백과 개선 액션 관리

### 1.4 요구사항/WBS/테스트 전략

AI 프로젝트 요구사항은 일반 기능 요구사항만으로 부족하다. PDF는 다음 항목을 분리 정의해야 한다고 제시한다.

- 기능 요구사항
- 데이터 요구사항
- 모델/성능 요구사항
- 운영/MLOps 요구사항
- 윤리, 규제, 보안 요구사항

WBS는 `데이터 트랙 + 모델 트랙 + 서비스 트랙 + PM 트랙`의 병렬 구조가 적합하다. 테스트는 일반 SW 테스트에 더해 확률적 출력, 편향, 드리프트, 환각, 도구 호출 정확성, Human-in-the-Loop, 비용 통제까지 포함해야 한다.

---

## 2. 웹사이트 제품 목표

팀이 매일 짧은 스크럼을 진행하면서 작업 현황, 장애물, 리스크, 백로그 변경, AI 프로젝트 특화 이슈를 한 곳에서 확인하고 Jira류 프로젝트 관리 도구와 동기화하는 내부 웹사이트를 만든다.

핵심 목표는 다음과 같다.

- Daily Scrum 입력을 표준화해 회의 시간을 줄인다.
- Jira 이슈와 팀원의 일일 상태를 연결한다.
- AI 프로젝트 특화 리스크(데이터 품질, 모델 성능, 실험, 운영 전환)를 누락하지 않게 한다.
- 회의 요약, 액션 아이템, 장애물, 변경 요청을 자동 정리한다.
- 팀의 최종 판단과 책임은 유지하고 AI는 보조 역할로 제한한다.

---

## 3. 대상 사용자와 사용 시나리오

### 3.1 사용자 역할

| 역할 | 주요 니즈 |
| --- | --- |
| Product Owner | 스프린트 목표, 우선순위, 요구사항 변경 흐름 파악 |
| Scrum Master | Daily Scrum 진행, 장애물 추적, 회의 요약, 팀 헬스 확인 |
| 개발자/디자이너 | 오늘 할 일, 막힌 일, 관련 Jira 이슈 확인 |
| 데이터/AI 담당자 | 데이터 품질, 실험 로그, 모델 성능 이슈 공유 |
| PM/리더 | 일정, 리스크, 변경 요청, 산출물 상태 확인 |

### 3.2 핵심 시나리오

1. 팀원이 웹사이트에 접속해 오늘의 Daily Scrum 체크인을 작성한다.
2. 각 체크인은 Jira 이슈와 연결된다.
3. Scrum Master는 회의 화면에서 팀원별 상태, 장애물, 위험 신호를 확인한다.
4. 회의 후 AI가 요약, 액션 아이템, 이슈 업데이트 초안을 생성한다.
5. 사람이 승인하면 Jira 댓글, 상태 변경, 신규 이슈, 변경 요청으로 반영한다.
6. 스프린트 단위로 진행률, 반복 장애물, 리스크, 회고 후보가 누적된다.

---

## 4. 핵심 기능 범위

### 4.1 MVP 필수 기능

| 기능 | 설명 | 우선순위 |
| --- | --- | --- |
| 팀/프로젝트 공간 | 팀별 프로젝트, 스프린트, 멤버 관리 | P0 |
| Daily Scrum 체크인 | 어제 한 일, 오늘 할 일, 장애물, 자신감 점수 입력 | P0 |
| Jira 이슈 연결 | Jira 이슈 검색, 선택, 상태/담당자/요약 표시 | P0 |
| 회의 진행 화면 | 팀원별 체크인, 미작성자, 장애물, 리스크를 한 화면에 표시 | P0 |
| AI 회의 요약 초안 | Daily Scrum 내용을 요약하고 액션 아이템 후보 생성 | P0 |
| 사람 승인 게이트 | AI가 Jira에 쓰기 작업을 하기 전 승인 요구 | P0 |
| 액션 아이템 관리 | 담당자, 기한, 연결 이슈, 상태 관리 | P1 |
| 장애물/리스크 보드 | 반복 장애물, 데이터/모델/운영 리스크 분류 | P1 |
| 스프린트 리포트 | 진행률, 병목, 미해결 장애물, 회고 후보 요약 | P1 |

### 4.2 AI 프로젝트 특화 기능

| 기능 | 설명 |
| --- | --- |
| 데이터 품질 체크 항목 | 데이터 수집, 정제, 라벨링, DQA 관련 이슈를 Daily Scrum에서 별도 태그로 관리 |
| 모델 성능 KPI Band | 정확도/F1/응답시간 등 성능 목표를 최소/목표/이상적 구간으로 관리 |
| 실험 로그 연결 | 모델 학습/검증 실험 결과를 스프린트 이슈와 연결 |
| PoC → 운영 전환 체크리스트 | 운영 전환 기준, 인프라, 보안, MLOps 책임 상태 관리 |
| 변경 요청 흐름 | 요구사항 변경을 Jira 이슈 또는 별도 Change Request로 생성하고 승인 상태 추적 |
| AI 사용 감사 로그 | AI 요약, 추천, Jira 쓰기 초안, 승인자, 승인 시각 기록 |

### 4.3 추후 확장 기능

- Confluence/Notion 문서 연동
- Slack/Teams Daily Scrum 알림
- GitHub/GitLab PR 및 CI 상태 연동
- Sprint Planning AI 보조: 백로그 정리, 유사 이슈 탐지, 예상 리스크 제안
- Retrospective AI 보조: 반복 장애물, 협업 안티패턴, 개선 실험 후보 제안
- Multi-Agent 보조: 요구사항 정리 에이전트, 리스크 분석 에이전트, 테스트 제안 에이전트 분리

---

## 5. Jira류 프로젝트 관리 도구 연동 계획

### 5.1 1차 대상

1차 연동 대상은 Jira Cloud로 둔다. 이후 어댑터 구조를 통해 Linear, GitHub Issues/Projects, Azure DevOps로 확장한다.

### 5.2 Jira Cloud 연동 방식

공식 Atlassian 문서 기준으로 Jira Cloud는 외부 서비스가 사용자 대신 API에 접근할 때 OAuth 2.0 3LO를 사용할 수 있다. Jira 변경 이벤트는 Webhook으로 받을 수 있으며, 이슈 생성/수정 이벤트를 통해 로컬 상태를 갱신한다.

연동 범위:

- OAuth 2.0 3LO 로그인 및 토큰 갱신
- Jira 사이트/프로젝트 목록 조회
- 이슈 검색(JQL 기반)
- 이슈 상세, 상태, 담당자, 우선순위, 라벨 조회
- Daily Scrum 결과를 Jira 댓글 초안으로 생성
- 승인된 경우 Jira 댓글 작성 또는 이슈 상태 전환
- Jira Webhook으로 이슈 생성/수정/삭제 이벤트 수신

주의 사항:

- OAuth/Webhook 구현은 토큰, 시크릿, 서명 검증을 포함해야 한다.
- Jira Webhook은 HTTPS 수신 URL과 보안 검증이 필요하다.
- Webhook 기반 동기화 실패에 대비해 주기적 재동기화 작업을 둔다.
- Jira 쓰기 작업은 AI가 직접 실행하지 않고, 사용자 승인 후 실행한다.

참고 확인 출처:

- Atlassian OAuth 2.0 3LO 문서: https://developer.atlassian.com/cloud/jira/platform/three-legged-oauth/
- Atlassian OAuth 2.0 개요: https://developer.atlassian.com/cloud/oauth/
- Jira Cloud Webhooks 문서: https://developer.atlassian.com/cloud/jira/software/webhooks/
- Jira Software Cloud API 개요: https://developer.atlassian.com/cloud/jira/software/

### 5.3 연동 추상화

프로젝트 관리 도구별 차이를 줄이기 위해 내부에서는 공통 인터페이스를 둔다.

```ts
type ProjectToolIssue = {
  externalId: string;
  key: string;
  title: string;
  status: string;
  assigneeName?: string;
  priority?: string;
  url: string;
  updatedAt: string;
};

type ProjectToolAdapter = {
  listProjects(): Promise<ProjectToolProject[]>;
  searchIssues(query: string): Promise<ProjectToolIssue[]>;
  getIssue(issueId: string): Promise<ProjectToolIssue>;
  addComment(issueId: string, body: string): Promise<void>;
  transitionIssue(issueId: string, transitionId: string): Promise<void>;
};
```

---

## 6. 권장 기술 스택

| 영역 | 권장안 | 이유 |
| --- | --- | --- |
| Frontend | Next.js + TypeScript | 대시보드/폼/서버 라우트 구성에 적합 |
| UI | Tailwind CSS + shadcn/ui 또는 기존 디자인 시스템 | 빠른 내부 도구 개발, 일관된 컴포넌트 |
| Backend | Next.js API Routes 또는 NestJS | MVP는 Next.js 단일 앱으로 단순화 가능 |
| DB | PostgreSQL | 팀/체크인/스프린트/연동 상태 저장 |
| ORM | Prisma | 타입 안정성과 마이그레이션 관리 |
| Auth | NextAuth/Auth.js | OAuth 계정 연결과 세션 관리 |
| Queue | BullMQ + Redis 또는 managed queue | Webhook 처리, AI 요약, 재동기화 비동기화 |
| AI | OpenAI API 등 LLM Provider 추상화 | 요약/분류/리스크 후보 생성 |
| 배포 | Vercel/Railway/Fly.io 또는 사내 인프라 | MVP 속도와 HTTPS Webhook 수신 고려 |

MVP에서는 Next.js 단일 저장소로 시작하고, Webhook/Queue 부하가 커질 때 백엔드 서비스를 분리한다.

---

## 7. 데이터 모델 초안

| 엔티티 | 주요 필드 |
| --- | --- |
| User | id, name, email, role |
| Team | id, name |
| Project | id, teamId, name, projectToolType |
| Sprint | id, projectId, name, startDate, endDate, goal |
| IntegrationAccount | id, userId, provider, encryptedTokens, scopes, expiresAt |
| ExternalIssue | id, projectId, provider, externalId, key, title, status, assignee, url, raw |
| DailyCheckin | id, sprintId, userId, date, yesterday, today, blockers, confidence, linkedIssueIds |
| MeetingSummary | id, sprintId, date, summary, risks, decisions, aiModel, approvedBy |
| ActionItem | id, sprintId, title, ownerId, dueDate, status, linkedIssueId |
| Risk | id, projectId, category, severity, description, status, linkedIssueId |
| AuditLog | id, actorId, action, targetType, targetId, before, after, createdAt |

---

## 8. 개발 단계 계획

### Phase 0. 요구사항 확정 및 설계

기간: 1~2일

산출물:

- 기능 범위 확정
- 사용자 역할/권한 정의
- Jira 연동 범위 확정
- 화면 흐름 초안
- DB ERD 초안

완료 기준:

- MVP 범위가 P0/P1로 분리되어 있다.
- Jira에 쓰기 가능한 작업과 읽기 전용 작업이 구분되어 있다.
- AI가 자동 실행할 수 없는 작업과 승인 게이트가 명확하다.

### Phase 1. 프로젝트 기반 구축

기간: 2~3일

작업:

- Next.js + TypeScript 프로젝트 생성
- UI 컴포넌트/레이아웃 구성
- PostgreSQL/Prisma 설정
- 사용자/팀/프로젝트/스프린트 기본 모델 구현
- 인증 기본 구조 구현

완료 기준:

- 로그인 후 팀 프로젝트와 스프린트를 볼 수 있다.
- DB 마이그레이션과 기본 테스트가 통과한다.

### Phase 2. Daily Scrum MVP

기간: 3~5일

작업:

- Daily Scrum 체크인 작성/수정/조회
- 팀원별 체크인 현황 화면
- 미작성자 표시
- 장애물/자신감 점수 표시
- 회의 진행 화면 구현

완료 기준:

- 팀원이 날짜별 체크인을 작성할 수 있다.
- Scrum Master가 당일 회의 화면에서 전체 상태를 확인할 수 있다.

### Phase 3. Jira Cloud 읽기 연동

기간: 4~6일

작업:

- Jira OAuth 2.0 3LO 연결
- 연결된 Jira 사이트/프로젝트 조회
- JQL 또는 키워드 기반 이슈 검색
- 체크인에 Jira 이슈 연결
- 이슈 상태/담당자/링크 표시

완료 기준:

- 사용자가 Jira 계정을 연결할 수 있다.
- 체크인 작성 시 Jira 이슈를 검색해 연결할 수 있다.
- 연결된 이슈의 최신 상태를 확인할 수 있다.

### Phase 4. AI 요약 및 승인 흐름

기간: 4~6일

작업:

- Daily Scrum 내용을 요약하는 AI 프롬프트 설계
- 액션 아이템/장애물/리스크 후보 추출
- AI 출력물 검토 화면 구현
- 승인/반려/수정 흐름 구현
- AI 사용 감사 로그 저장

완료 기준:

- 회의 종료 후 요약 초안이 생성된다.
- 사용자가 초안을 수정하거나 승인할 수 있다.
- 승인 이력이 AuditLog에 남는다.

### Phase 5. Jira 쓰기 연동 및 Webhook

기간: 5~8일

작업:

- 승인된 요약을 Jira 댓글로 작성
- 승인된 액션 아이템을 Jira 이슈 또는 하위 작업으로 생성하는 옵션 검토
- Jira Webhook 수신 엔드포인트 구현
- Webhook 서명/토큰 검증
- 이슈 변경 이벤트 로컬 반영
- 재동기화 작업 구현

완료 기준:

- 사용자 승인 후 Jira에 댓글 또는 이슈 업데이트가 반영된다.
- Jira에서 이슈가 변경되면 웹사이트의 연결 이슈 상태가 갱신된다.

### Phase 6. AI 프로젝트 특화 리스크/리포트

기간: 4~7일

작업:

- 리스크 카테고리: 데이터, 모델, 서비스, 운영, 일정, 보안
- 데이터 품질/DQA 체크 항목 관리
- 모델 KPI Band 관리
- PoC → 운영 전환 체크리스트
- 스프린트 리포트 화면
- 회고 후보 자동 정리

완료 기준:

- AI 프로젝트 특화 리스크를 Daily Scrum과 연결해 추적할 수 있다.
- 스프린트 종료 시 리포트와 회고 후보를 확인할 수 있다.

---

## 9. 화면 구성 초안

| 화면 | 핵심 요소 |
| --- | --- |
| Dashboard | 오늘의 체크인 상태, 미해결 장애물, 스프린트 목표, Jira 동기화 상태 |
| Daily Check-in | 어제 한 일, 오늘 할 일, 장애물, 자신감, Jira 이슈 연결 |
| Scrum Meeting | 팀원별 상태, 장애물 그룹핑, 액션 후보, 회의 종료 버튼 |
| AI Summary Review | 요약 초안, 액션 아이템 후보, Jira 반영 대상, 승인/수정/반려 |
| Sprint Board | 스프린트 목표, 연결 이슈, 진행률, 리스크, 산출물 |
| Risk Board | 데이터/모델/운영/보안/일정 리스크 분류 및 상태 |
| Integrations | Jira 연결, 프로젝트 매핑, Webhook 상태, 토큰 만료 상태 |
| Reports | 스프린트 요약, 반복 장애물, 회고 후보, KPI Band 상태 |

---

## 10. AI 기능 설계 원칙

- AI는 회의 진행자나 의사결정자가 아니라 보조자다.
- Jira 쓰기 작업은 반드시 사람 승인 후 실행한다.
- AI 출력물에는 근거가 되는 체크인/이슈 링크를 함께 표시한다.
- 민감 정보는 LLM 전송 전 마스킹하거나 전송하지 않는다.
- 프롬프트, 모델명, 입력 요약, 출력, 승인자를 감사 로그로 남긴다.
- AI 요약은 틀릴 수 있으므로 수정 가능한 초안으로만 제공한다.

---

## 11. 품질 및 테스트 전략

### 11.1 일반 기능 테스트

- 체크인 생성/수정/조회 단위 테스트
- 권한별 접근 제어 테스트
- Jira 이슈 연결/해제 테스트
- 회의 요약 승인/반려 상태 전이 테스트

### 11.2 연동 테스트

- OAuth 성공/실패/토큰 만료 테스트
- Jira API rate limit 및 장애 응답 처리 테스트
- Webhook 서명 검증 테스트
- 중복 Webhook 이벤트 멱등 처리 테스트
- 재동기화 작업 테스트

### 11.3 AI 기능 테스트

- 회의 요약 형식 검증
- 액션 아이템 추출 정확도 샘플 테스트
- 환각 방지: 존재하지 않는 Jira 이슈를 만들거나 언급하지 않는지 검증
- Human-in-the-Loop 승인 게이트 테스트
- 비용 통제: 요청당 토큰/비용 상한 테스트

---

## 12. 보안/프라이버시 요구사항

- Jira OAuth 토큰은 암호화 저장
- Webhook secret 또는 bearer token 검증 필수
- 팀/프로젝트 단위 데이터 접근 제어
- AI 입력에서 민감 정보 마스킹 정책 적용
- 감사 로그는 수정 불가능한 append-only 방식 권장
- 외부 AI API 사용 시 고객/내부 코드/민감 회의 내용 전송 기준 명시

---

## 13. 우선순위가 낮은 범위

MVP에서 제외한다.

- 완전 자동 Scrum Master
- Jira 외 모든 도구 동시 연동
- 복잡한 Multi-Agent 실행 자동화
- 자동 상태 전환의 무승인 실행
- 대규모 MLOps 실험 관리 플랫폼
- 정교한 조직 KPI/인사 평가 기능

---

## 14. 권장 MVP 일정

| 주차 | 목표 |
| --- | --- |
| 1주차 | 요구사항 확정, 프로젝트 기반, DB/인증, 기본 UI |
| 2주차 | Daily Scrum 체크인, 회의 화면, Jira 읽기 연동 |
| 3주차 | AI 요약/승인 흐름, Jira 쓰기 초안, 감사 로그 |
| 4주차 | Webhook 동기화, 리스크 보드, 스프린트 리포트, 통합 테스트 |

---

## 15. 다음 결정 필요 사항

개발 착수 전에 아래 사항을 결정해야 한다.

1. 1차 연동 도구를 Jira Cloud로 확정할지 여부
2. 배포 위치: 로컬/학교 서버/클라우드/Vercel 등
3. 로그인 방식: 이메일 로그인, Google OAuth, 사내 계정 중 선택
4. AI API 사용 가능 여부와 민감 정보 처리 기준
5. Jira 쓰기 범위: 댓글만 허용할지, 이슈 생성/상태 변경까지 허용할지
6. 팀의 실제 스프린트 주기와 Daily Scrum 운영 방식

---

## 16. 제안 결론

이 웹사이트는 단순한 회의록 도구가 아니라 `Daily Scrum + Jira 연결 + AI 프로젝트 리스크 관리 + 사람 승인 기반 AI 보조`를 결합한 내부 프로젝트 운영 도구로 개발하는 것이 적합하다.

MVP는 Daily Scrum과 Jira 읽기 연동을 먼저 완성하고, 그 다음 AI 요약과 승인된 Jira 쓰기 기능을 추가한다. AI 프로젝트 특화 기능은 데이터 품질, 모델 KPI Band, PoC 운영 전환 체크리스트처럼 PDF에서 강조한 리스크 관리 항목을 중심으로 확장한다.
