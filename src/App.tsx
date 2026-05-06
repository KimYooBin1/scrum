import { FormEvent, useMemo, useState } from "react";
import {
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  GitBranch,
  Lock,
  MessageSquareText,
  Plus,
  ShieldCheck,
  Sparkles,
  Users
} from "lucide-react";
import { buildDailySummary, calculateCheckinStats, classifyRiskCategory, formatJiraComment, validateJiraSettings } from "./lib/scrum";
import { teamSize } from "./lib/seed";
import {
  loadActions,
  loadCheckins,
  loadJiraSettings,
  loadRisks,
  saveActions,
  saveCheckins,
  saveJiraSettings,
  saveRisks
} from "./lib/storage";
import type { ActionItem, DailyCheckin, JiraSettings, RiskCategory, SprintRisk } from "./lib/types";

const riskLabels: Record<RiskCategory, string> = {
  data: "데이터",
  model: "모델",
  service: "서비스",
  operation: "운영",
  security: "보안",
  schedule: "일정"
};

function today() {
  return "2026-05-06";
}

export default function App() {
  const [checkins, setCheckins] = useState<DailyCheckin[]>(loadCheckins);
  const [risks, setRisks] = useState<SprintRisk[]>(loadRisks);
  const [actions, setActions] = useState<ActionItem[]>(loadActions);
  const [jiraSettings, setJiraSettings] = useState<JiraSettings>(loadJiraSettings);
  const [approvedComment, setApprovedComment] = useState("");

  const stats = useMemo(() => calculateCheckinStats(checkins, teamSize), [checkins]);
  const summary = useMemo(() => buildDailySummary(checkins), [checkins]);
  const jiraValidation = useMemo(() => validateJiraSettings(jiraSettings), [jiraSettings]);

  function addCheckin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const blockers = String(form.get("blockers") || "");
    const linkedIssues = String(form.get("linkedIssues") || "")
      .split(",")
      .map((issue) => issue.trim())
      .filter(Boolean);

    const checkin: DailyCheckin = {
      id: crypto.randomUUID(),
      memberName: String(form.get("memberName") || "팀원"),
      role: String(form.get("role") || "Developer"),
      date: today(),
      yesterday: String(form.get("yesterday") || ""),
      today: String(form.get("today") || ""),
      blockers,
      confidence: Number(form.get("confidence") || 3),
      linkedIssues,
      riskTags: blockers ? [classifyRiskCategory(blockers)] : []
    };

    const next = [checkin, ...checkins];
    setCheckins(next);
    saveCheckins(next);
    event.currentTarget.reset();
  }

  function approveSummary() {
    const comment = formatJiraComment(summary);
    setApprovedComment(comment);
    const newActions = summary.actionItems.map((title) => ({
      id: crypto.randomUUID(),
      title,
      owner: "Scrum Master",
      dueDate: "2026-05-08",
      status: "open" as const,
      linkedIssue: summary.jiraReferences[0]
    }));
    const nextActions = [...newActions, ...actions];
    setActions(nextActions);
    saveActions(nextActions);
  }

  function updateActionStatus(id: string) {
    const next: ActionItem[] = actions.map((action) =>
      action.id === id ? { ...action, status: action.status === "open" ? "done" : "open" } : action
    );
    setActions(next);
    saveActions(next);
  }

  function resolveRisk(id: string) {
    const next = risks.map((risk) => (risk.id === id ? { ...risk, status: "resolved" as const } : risk));
    setRisks(next);
    saveRisks(next);
  }

  function saveJira(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const next: JiraSettings = {
      siteUrl: String(form.get("siteUrl") || ""),
      cloudId: String(form.get("cloudId") || ""),
      clientId: String(form.get("clientId") || ""),
      webhookUrl: String(form.get("webhookUrl") || ""),
      writePolicy: String(form.get("writePolicy") || "comment-only") as JiraSettings["writePolicy"]
    };
    setJiraSettings(next);
    saveJiraSettings(next);
  }

  return (
    <main>
      <header className="app-header">
        <div>
          <p className="eyebrow">AI Scrum Ops</p>
          <h1>Daily Scrum과 Jira 연결을 한 화면에서 운영</h1>
        </div>
        <div className="deploy-badge">
          <GitBranch size={18} />
          GitHub Pages Ready
        </div>
      </header>

      <section className="metrics-grid" aria-label="Daily Scrum metrics">
        <Metric icon={<Users />} label="체크인" value={`${stats.submitted}/${teamSize}`} detail={`미작성 ${stats.missing}명`} />
        <Metric icon={<AlertTriangle />} label="장애물" value={`${stats.blockers}건`} detail="회의에서 먼저 확인" />
        <Metric icon={<BarChart3 />} label="자신감" value={stats.averageConfidence.toFixed(1)} detail="5점 만점 평균" />
        <Metric icon={<ClipboardCheck />} label="Jira 연결" value={`${stats.linkedIssueCount}개`} detail="이슈 키 기준" />
      </section>

      <section className="workspace">
        <div className="panel span-7">
          <div className="panel-title">
            <MessageSquareText size={20} />
            <h2>Daily Scrum 체크인</h2>
          </div>
          <form className="checkin-form" onSubmit={addCheckin}>
            <label>
              이름
              <input name="memberName" placeholder="예: Yubin" required />
            </label>
            <label>
              역할
              <input name="role" placeholder="예: Frontend" required />
            </label>
            <label>
              어제 한 일
              <textarea name="yesterday" rows={3} required />
            </label>
            <label>
              오늘 할 일
              <textarea name="today" rows={3} required />
            </label>
            <label>
              장애물
              <textarea name="blockers" rows={3} placeholder="없으면 비워두세요" />
            </label>
            <label>
              Jira 이슈
              <input name="linkedIssues" placeholder="SCRUM-12, SCRUM-18" />
            </label>
            <label>
              자신감
              <input name="confidence" type="range" min="1" max="5" defaultValue="3" />
            </label>
            <button className="primary" type="submit">
              <Plus size={18} />
              체크인 추가
            </button>
          </form>
        </div>

        <div className="panel span-5">
          <div className="panel-title">
            <Sparkles size={20} />
            <h2>AI 요약 초안</h2>
          </div>
          <p className="summary-headline">{summary.headline}</p>
          <List title="장애물" items={summary.blockers} empty="장애물이 없습니다." />
          <List title="액션 후보" items={summary.actionItems} empty="추가 액션 후보가 없습니다." />
          <div className="approval-box">
            <ShieldCheck size={18} />
            <span>Jira 반영은 사람 승인 후 실행됩니다.</span>
          </div>
          <button className="primary full" onClick={approveSummary} type="button">
            <CheckCircle2 size={18} />
            요약 승인
          </button>
          {approvedComment && <pre className="jira-comment">{approvedComment}</pre>}
        </div>
      </section>

      <section className="workspace">
        <div className="panel span-7">
          <div className="panel-title">
            <Users size={20} />
            <h2>회의 진행 화면</h2>
          </div>
          <div className="checkin-list">
            {checkins.map((checkin) => (
              <article className="checkin-card" key={checkin.id}>
                <div className="card-head">
                  <div>
                    <strong>{checkin.memberName}</strong>
                    <span>{checkin.role}</span>
                  </div>
                  <b>{checkin.confidence}/5</b>
                </div>
                <p><span>어제</span>{checkin.yesterday}</p>
                <p><span>오늘</span>{checkin.today}</p>
                {checkin.blockers && <p className="blocker"><span>장애물</span>{checkin.blockers}</p>}
                <div className="chips">
                  {checkin.linkedIssues.map((issue) => <span key={issue}>{issue}</span>)}
                  {checkin.riskTags.map((tag) => <span className="risk" key={tag}>{riskLabels[tag]}</span>)}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="panel span-5">
          <div className="panel-title">
            <AlertTriangle size={20} />
            <h2>AI 프로젝트 리스크</h2>
          </div>
          <div className="risk-list">
            {risks.map((risk) => (
              <article className={`risk-card ${risk.severity}`} key={risk.id}>
                <div>
                  <span>{riskLabels[risk.category]}</span>
                  <strong>{risk.title}</strong>
                  <small>{risk.owner} · {risk.linkedIssue || "연결 이슈 없음"}</small>
                </div>
                <button type="button" onClick={() => resolveRisk(risk.id)} disabled={risk.status === "resolved"}>
                  {risk.status === "resolved" ? "해결됨" : "해결"}
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="workspace">
        <div className="panel span-6">
          <div className="panel-title">
            <ClipboardCheck size={20} />
            <h2>액션 아이템</h2>
          </div>
          <div className="action-list">
            {actions.map((action) => (
              <label className="action-item" key={action.id}>
                <input checked={action.status === "done"} onChange={() => updateActionStatus(action.id)} type="checkbox" />
                <span>
                  <strong>{action.title}</strong>
                  <small>{action.owner} · {action.dueDate} · {action.linkedIssue || "연결 이슈 없음"}</small>
                </span>
              </label>
            ))}
          </div>
        </div>

        <div className="panel span-6">
          <div className="panel-title">
            <Lock size={20} />
            <h2>Jira 연동 준비</h2>
          </div>
          <form className="jira-form" onSubmit={saveJira}>
            <label>
              Atlassian Site URL
              <input defaultValue={jiraSettings.siteUrl} name="siteUrl" placeholder="https://team.atlassian.net" />
            </label>
            <label>
              Cloud ID
              <input defaultValue={jiraSettings.cloudId} name="cloudId" placeholder="커밋 금지 입력값" />
            </label>
            <label>
              OAuth Client ID
              <input defaultValue={jiraSettings.clientId} name="clientId" placeholder="커밋 금지 입력값" />
            </label>
            <label>
              Webhook Receiver URL
              <input defaultValue={jiraSettings.webhookUrl} name="webhookUrl" placeholder="별도 HTTPS 백엔드 주소" />
            </label>
            <label>
              Jira 쓰기 정책
              <select defaultValue={jiraSettings.writePolicy} name="writePolicy">
                <option value="comment-only">댓글만</option>
                <option value="comment-and-create">댓글 + 이슈 생성</option>
                <option value="comment-create-transition">댓글 + 이슈 생성 + 상태 변경</option>
              </select>
            </label>
            <button className="primary" type="submit">설정 저장</button>
          </form>
          <div className={jiraValidation.isReady ? "ready-box" : "warning-box"}>
            {jiraValidation.isReady ? "Jira 연동 입력값이 준비되었습니다." : `필요 입력: ${jiraValidation.missing.join(", ")}`}
          </div>
          <p className="privacy-note">토큰과 Webhook secret은 `local-inputs/jira-integration-inputs.local.md`에만 기록하세요.</p>
        </div>
      </section>
    </main>
  );
}

function Metric({ icon, label, value, detail }: { icon: React.ReactNode; label: string; value: string; detail: string }) {
  return (
    <article className="metric-card">
      <div>{icon}</div>
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{detail}</small>
    </article>
  );
}

function List({ title, items, empty }: { title: string; items: string[]; empty: string }) {
  return (
    <div className="summary-list">
      <h3>{title}</h3>
      {items.length === 0 ? <p>{empty}</p> : items.map((item) => <p key={item}>{item}</p>)}
    </div>
  );
}
