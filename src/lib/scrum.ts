import type { CheckinStats, DailyCheckin, DailySummary, JiraSettings, JiraValidation, RiskCategory } from "./types";

const riskKeywords: Record<RiskCategory, string[]> = {
  data: ["데이터", "라벨", "품질", "정제", "수집", "dqa"],
  model: ["모델", "성능", "정확도", "f1", "실험", "학습", "환각"],
  service: ["ui", "api", "서비스", "배포", "화면"],
  operation: ["운영", "mlops", "poc", "전환", "백엔드", "책임"],
  security: ["보안", "secret", "webhook", "token", "토큰", "권한", "oauth", "민감"],
  schedule: ["일정", "지연", "마감", "스프린트", "병목"]
};

export function calculateCheckinStats(checkins: DailyCheckin[], teamSize: number): CheckinStats {
  const submitted = checkins.length;
  const blockers = checkins.filter((checkin) => checkin.blockers.trim().length > 0).length;
  const confidenceSum = checkins.reduce((sum, checkin) => sum + checkin.confidence, 0);
  const linkedIssueCount = new Set(checkins.flatMap((checkin) => checkin.linkedIssues)).size;

  return {
    submitted,
    missing: Math.max(teamSize - submitted, 0),
    blockers,
    averageConfidence: submitted === 0 ? 0 : Number((confidenceSum / submitted).toFixed(1)),
    linkedIssueCount
  };
}

export function buildDailySummary(checkins: DailyCheckin[]): DailySummary {
  const blockers = checkins
    .filter((checkin) => checkin.blockers.trim().length > 0)
    .map((checkin) => `${checkin.memberName}: ${checkin.blockers.trim()}`);

  const actionItems = blockers.map((blocker) => `${blocker} 해결 담당자 지정`);
  const jiraReferences = Array.from(new Set(checkins.flatMap((checkin) => checkin.linkedIssues))).sort();
  const risks = blockers.map((blocker) => ({
    category: classifyRiskCategory(blocker),
    description: blocker
  }));

  return {
    headline: `${checkins.length}명이 체크인했고 ${blockers.length}개의 장애물이 있습니다.`,
    blockers,
    actionItems,
    jiraReferences,
    risks,
    requiresApproval: actionItems.length > 0 || jiraReferences.length > 0
  };
}

export function classifyRiskCategory(text: string): RiskCategory {
  const normalized = text.toLowerCase();
  const scores = Object.entries(riskKeywords).map(([category, keywords]) => ({
    category: category as RiskCategory,
    score: keywords.filter((keyword) => normalized.includes(keyword.toLowerCase())).length
  }));

  scores.sort((a, b) => b.score - a.score);
  return scores[0]?.score > 0 ? scores[0].category : "schedule";
}

export function validateJiraSettings(settings: JiraSettings): JiraValidation {
  const required: Array<keyof Omit<JiraSettings, "writePolicy">> = ["siteUrl", "cloudId", "clientId", "webhookUrl"];
  const missing = required.filter((key) => settings[key].trim().length === 0);

  return {
    isReady: missing.length === 0,
    missing,
    safeDisplay: {
      siteUrl: settings.siteUrl || "미입력",
      cloudId: settings.cloudId ? "입력됨" : "미입력",
      clientId: settings.clientId ? "입력됨" : "미입력",
      webhookUrl: settings.webhookUrl ? "입력됨" : "미입력",
      writePolicy: settings.writePolicy
    }
  };
}

export function formatJiraComment(summary: DailySummary): string {
  const lines = [
    `Daily Scrum 요약: ${summary.headline}`,
    "",
    "장애물",
    ...summary.blockers.map((blocker) => `- ${blocker}`),
    "",
    "액션 아이템",
    ...summary.actionItems.map((item) => `- ${item}`),
    "",
    `연결 이슈: ${summary.jiraReferences.length > 0 ? summary.jiraReferences.join(", ") : "없음"}`
  ];

  return lines.join("\n");
}
