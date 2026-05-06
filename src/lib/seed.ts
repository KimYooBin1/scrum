import type { ActionItem, DailyCheckin, JiraSettings, SprintRisk } from "./types";

export const teamSize = 5;

export const initialCheckins: DailyCheckin[] = [
  {
    id: "checkin-1",
    memberName: "Yubin",
    role: "Scrum Master",
    date: "2026-05-06",
    yesterday: "PDF 기반 개발 계획과 Jira 연동 범위를 정리했습니다.",
    today: "Daily Scrum 대시보드와 회의 요약 승인 흐름을 구현합니다.",
    blockers: "GitHub Pages에서는 Jira Webhook을 직접 받을 수 없어 별도 HTTPS 백엔드가 필요합니다.",
    confidence: 3,
    linkedIssues: ["SCRUM-12", "SCRUM-21"],
    riskTags: ["operation", "security"]
  },
  {
    id: "checkin-2",
    memberName: "Mina",
    role: "AI Engineer",
    date: "2026-05-06",
    yesterday: "모델 KPI Band와 실험 로그 관리 항목을 정리했습니다.",
    today: "스프린트 리포트에 모델 성능 리스크를 표시합니다.",
    blockers: "F1 Score 목표 Band를 팀에서 아직 합의하지 않았습니다.",
    confidence: 4,
    linkedIssues: ["SCRUM-18"],
    riskTags: ["model"]
  },
  {
    id: "checkin-3",
    memberName: "Jae",
    role: "Frontend",
    date: "2026-05-06",
    yesterday: "체크인 폼의 입력 항목을 설계했습니다.",
    today: "회의 진행 화면과 리스크 보드를 연결합니다.",
    blockers: "",
    confidence: 4,
    linkedIssues: ["SCRUM-9"],
    riskTags: ["service"]
  }
];

export const initialRisks: SprintRisk[] = [
  {
    id: "risk-1",
    category: "operation",
    severity: "high",
    title: "Jira Webhook 수신 백엔드 미정",
    owner: "Yubin",
    status: "open",
    linkedIssue: "SCRUM-21"
  },
  {
    id: "risk-2",
    category: "model",
    severity: "medium",
    title: "모델 KPI Band 합의 필요",
    owner: "Mina",
    status: "watching",
    linkedIssue: "SCRUM-18"
  },
  {
    id: "risk-3",
    category: "data",
    severity: "medium",
    title: "DQA 체크리스트 초안 필요",
    owner: "Data Team",
    status: "open"
  }
];

export const initialActions: ActionItem[] = [
  {
    id: "action-1",
    title: "Jira 쓰기 범위를 댓글 전용으로 시작할지 결정",
    owner: "Product Owner",
    dueDate: "2026-05-08",
    status: "open",
    linkedIssue: "SCRUM-12"
  },
  {
    id: "action-2",
    title: "Webhook 수신용 서버리스 후보 검토",
    owner: "Scrum Master",
    dueDate: "2026-05-09",
    status: "open",
    linkedIssue: "SCRUM-21"
  }
];

export const initialJiraSettings: JiraSettings = {
  siteUrl: "",
  cloudId: "",
  clientId: "",
  webhookUrl: "",
  writePolicy: "comment-only"
};
