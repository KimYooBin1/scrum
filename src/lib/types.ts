export type RiskCategory = "data" | "model" | "service" | "operation" | "security" | "schedule";

export type DailyCheckin = {
  id: string;
  memberName: string;
  role: string;
  date: string;
  yesterday: string;
  today: string;
  blockers: string;
  confidence: number;
  linkedIssues: string[];
  riskTags: RiskCategory[];
};

export type CheckinStats = {
  submitted: number;
  missing: number;
  blockers: number;
  averageConfidence: number;
  linkedIssueCount: number;
};

export type DailySummary = {
  headline: string;
  blockers: string[];
  actionItems: string[];
  jiraReferences: string[];
  risks: Array<{
    category: RiskCategory;
    description: string;
  }>;
  requiresApproval: boolean;
};

export type JiraSettings = {
  siteUrl: string;
  cloudId: string;
  clientId: string;
  webhookUrl: string;
  writePolicy: "comment-only" | "comment-and-create" | "comment-create-transition";
};

export type JiraValidation = {
  isReady: boolean;
  missing: Array<keyof Omit<JiraSettings, "writePolicy">>;
  safeDisplay: {
    siteUrl: string;
    cloudId: string;
    clientId: string;
    webhookUrl: string;
    writePolicy: JiraSettings["writePolicy"];
  };
};

export type SprintRisk = {
  id: string;
  category: RiskCategory;
  severity: "low" | "medium" | "high";
  title: string;
  owner: string;
  status: "open" | "watching" | "resolved";
  linkedIssue?: string;
};

export type ActionItem = {
  id: string;
  title: string;
  owner: string;
  dueDate: string;
  status: "open" | "done";
  linkedIssue?: string;
};
