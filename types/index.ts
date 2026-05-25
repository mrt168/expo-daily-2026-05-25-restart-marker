export type InterruptReason =
  | "meeting"
  | "slack"
  | "fatigue"
  | "household"
  | "errand"
  | "self"
  | "other";

export interface Task {
  id: string;
  title: string;
  createdAt: string;
  archivedAt?: string;
}

export interface InterruptLog {
  id: string;
  taskId: string;
  interruptedAt: string;
  resumedAt?: string;
  memo: string;
  nextStep: string;
  reason: InterruptReason;
}

export interface DailyStats {
  date: string;
  interruptCount: number;
  resumeSuccessCount: number;
  resumeSuccessRate: number;
}
