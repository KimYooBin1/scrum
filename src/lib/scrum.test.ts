import { describe, expect, it } from "vitest";
import {
  buildDailySummary,
  calculateCheckinStats,
  classifyRiskCategory,
  validateJiraSettings
} from "./scrum";
import type { DailyCheckin, JiraSettings } from "./types";

const checkins: DailyCheckin[] = [
  {
    id: "c1",
    memberName: "Yubin",
    role: "Scrum Master",
    date: "2026-05-06",
    yesterday: "Jira 이슈 연결 설계를 정리했다",
    today: "Daily Scrum 화면을 구현한다",
    blockers: "Jira OAuth 토큰 교환 백엔드가 필요하다",
    confidence: 3,
    linkedIssues: ["SCRUM-12"],
    riskTags: ["operation"]
  },
  {
    id: "c2",
    memberName: "Mina",
    role: "AI Engineer",
    date: "2026-05-06",
    yesterday: "모델 성능 KPI Band를 정의했다",
    today: "실험 로그 연결 방식을 검토한다",
    blockers: "",
    confidence: 4,
    linkedIssues: ["SCRUM-18"],
    riskTags: ["model"]
  }
];

describe("calculateCheckinStats", () => {
  it("counts submitted checkins, blockers, average confidence, and linked issues", () => {
    expect(calculateCheckinStats(checkins, 3)).toEqual({
      submitted: 2,
      missing: 1,
      blockers: 1,
      averageConfidence: 3.5,
      linkedIssueCount: 2
    });
  });
});

describe("buildDailySummary", () => {
  it("creates a human-reviewable summary with blockers, actions, and Jira references", () => {
    const summary = buildDailySummary(checkins);

    expect(summary.headline).toBe("2명이 체크인했고 1개의 장애물이 있습니다.");
    expect(summary.blockers).toContain("Yubin: Jira OAuth 토큰 교환 백엔드가 필요하다");
    expect(summary.actionItems).toContain("Yubin: Jira OAuth 토큰 교환 백엔드가 필요하다 해결 담당자 지정");
    expect(summary.jiraReferences).toEqual(["SCRUM-12", "SCRUM-18"]);
    expect(summary.requiresApproval).toBe(true);
  });
});

describe("classifyRiskCategory", () => {
  it("maps AI project risk text into the strongest matching category", () => {
    expect(classifyRiskCategory("라벨링 데이터 품질 기준서가 아직 없습니다")).toBe("data");
    expect(classifyRiskCategory("모델 F1 score가 목표 Band보다 낮습니다")).toBe("model");
    expect(classifyRiskCategory("Webhook secret 검증이 필요합니다")).toBe("security");
    expect(classifyRiskCategory("PoC 이후 운영 전환 책임이 불명확합니다")).toBe("operation");
  });
});

describe("validateJiraSettings", () => {
  it("returns missing setup items without exposing token values", () => {
    const settings: JiraSettings = {
      siteUrl: "https://example.atlassian.net",
      cloudId: "",
      clientId: "abc",
      webhookUrl: "",
      writePolicy: "comment-only"
    };

    expect(validateJiraSettings(settings)).toEqual({
      isReady: false,
      missing: ["cloudId", "webhookUrl"],
      safeDisplay: {
        siteUrl: "https://example.atlassian.net",
        cloudId: "미입력",
        clientId: "입력됨",
        webhookUrl: "미입력",
        writePolicy: "comment-only"
      }
    });
  });
});
