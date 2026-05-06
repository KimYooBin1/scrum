import type { ActionItem, DailyCheckin, JiraSettings, SprintRisk } from "./types";
import { initialActions, initialCheckins, initialJiraSettings, initialRisks } from "./seed";

const keys = {
  checkins: "ai-scrum-checkins",
  risks: "ai-scrum-risks",
  actions: "ai-scrum-actions",
  jira: "ai-scrum-jira"
};

function read<T>(key: string, fallback: T): T {
  const raw = window.localStorage.getItem(key);
  if (!raw) return fallback;

  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T): void {
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function loadCheckins(): DailyCheckin[] {
  return read(keys.checkins, initialCheckins);
}

export function saveCheckins(checkins: DailyCheckin[]): void {
  write(keys.checkins, checkins);
}

export function loadRisks(): SprintRisk[] {
  return read(keys.risks, initialRisks);
}

export function saveRisks(risks: SprintRisk[]): void {
  write(keys.risks, risks);
}

export function loadActions(): ActionItem[] {
  return read(keys.actions, initialActions);
}

export function saveActions(actions: ActionItem[]): void {
  write(keys.actions, actions);
}

export function loadJiraSettings(): JiraSettings {
  return read(keys.jira, initialJiraSettings);
}

export function saveJiraSettings(settings: JiraSettings): void {
  write(keys.jira, settings);
}
