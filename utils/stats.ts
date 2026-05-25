import { InterruptLog, Task, DailyStats } from "../types";

export function todayDateKey(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

export function computeTodayStats(logs: InterruptLog[]): DailyStats {
  const today = todayDateKey();
  const todays = logs.filter((l) => l.interruptedAt.startsWith(today));
  const interruptCount = todays.length;
  const resumeSuccessCount = todays.filter((l) => {
    if (!l.resumedAt) return false;
    const dt = new Date(l.resumedAt).getTime() - new Date(l.interruptedAt).getTime();
    return dt > 0 && dt <= 30 * 60_000;
  }).length;
  return {
    date: today,
    interruptCount,
    resumeSuccessCount,
    resumeSuccessRate: interruptCount === 0 ? 0 : resumeSuccessCount / interruptCount,
  };
}

export function latestLogByTask(logs: InterruptLog[]): Map<string, InterruptLog> {
  const map = new Map<string, InterruptLog>();
  const sorted = [...logs].sort(
    (a, b) => new Date(b.interruptedAt).getTime() - new Date(a.interruptedAt).getTime()
  );
  for (const l of sorted) {
    if (!map.has(l.taskId)) map.set(l.taskId, l);
  }
  return map;
}

export function buildHeatmap(logs: InterruptLog[]): number[][] {
  // 7曜日 × 24時間 の中断回数行列
  const matrix: number[][] = Array.from({ length: 7 }, () => Array(24).fill(0));
  const now = Date.now();
  const weekAgo = now - 7 * 24 * 60 * 60_000;
  for (const l of logs) {
    const t = new Date(l.interruptedAt).getTime();
    if (t < weekAgo) continue;
    const d = new Date(l.interruptedAt);
    matrix[d.getDay()][d.getHours()] += 1;
  }
  return matrix;
}

export function rankInterruptedTasks(
  tasks: Task[],
  logs: InterruptLog[]
): { task: Task; count: number }[] {
  const counts = new Map<string, number>();
  for (const l of logs) {
    counts.set(l.taskId, (counts.get(l.taskId) || 0) + 1);
  }
  return tasks
    .map((t) => ({ task: t, count: counts.get(t.id) || 0 }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);
}

export function isInterrupting(log: InterruptLog | undefined): boolean {
  return !!log && !log.resumedAt;
}

export function relativeMinutes(iso: string): string {
  const diff = Math.round((Date.now() - new Date(iso).getTime()) / 60_000);
  if (diff < 1) return "たった今";
  if (diff < 60) return `${diff}分前`;
  if (diff < 60 * 24) return `${Math.floor(diff / 60)}時間前`;
  return `${Math.floor(diff / 60 / 24)}日前`;
}
