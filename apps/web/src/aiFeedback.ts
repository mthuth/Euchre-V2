import type { AiDecisionResult } from "@euchre/ai";

export const AI_FEEDBACK_STORAGE_KEY = "euchre.aiFeedback.v1";
export const AI_FEEDBACK_RETENTION_LIMIT = 100;

export interface AiFeedbackEntry {
  readonly id: string;
  readonly text: string;
  readonly decisionId: string;
  readonly configId: string;
  readonly action: AiDecisionResult["action"];
  readonly explanation: AiDecisionResult["explanation"];
  readonly createdAt: string;
  readonly schemaVersion: 1;
}

export function loadAiFeedback(storage: Storage = window.localStorage): AiFeedbackEntry[] {
  const rawEntries = storage.getItem(AI_FEEDBACK_STORAGE_KEY);

  if (!rawEntries) {
    return [];
  }

  try {
    const parsedEntries = JSON.parse(rawEntries);

    return Array.isArray(parsedEntries) ? parsedEntries.filter(isAiFeedbackEntry) : [];
  } catch {
    return [];
  }
}

export function saveAiFeedback(
  decision: AiDecisionResult,
  text: string,
  storage: Storage = window.localStorage
): AiFeedbackEntry {
  const nextEntry: AiFeedbackEntry = {
    id: `feedback-${Date.now().toString(36)}`,
    text,
    decisionId: decision.decisionId,
    configId: decision.configId,
    action: decision.action,
    explanation: decision.explanation,
    createdAt: new Date().toISOString(),
    schemaVersion: 1
  };
  const nextEntries = [nextEntry, ...loadAiFeedback(storage)].slice(0, AI_FEEDBACK_RETENTION_LIMIT);

  storage.setItem(AI_FEEDBACK_STORAGE_KEY, JSON.stringify(nextEntries));

  return nextEntry;
}

export function exportAiFeedback(storage: Storage = window.localStorage): string {
  return JSON.stringify(
    {
      schemaVersion: 1,
      exportedAt: new Date().toISOString(),
      entries: loadAiFeedback(storage)
    },
    null,
    2
  );
}

export function clearAiFeedback(storage: Storage = window.localStorage) {
  storage.removeItem(AI_FEEDBACK_STORAGE_KEY);
}

function isAiFeedbackEntry(value: unknown): value is AiFeedbackEntry {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as Partial<AiFeedbackEntry>;

  return (
    typeof candidate.id === "string" &&
    typeof candidate.text === "string" &&
    typeof candidate.decisionId === "string" &&
    typeof candidate.configId === "string" &&
    candidate.schemaVersion === 1
  );
}
