import { Task, InterruptLog } from "../types";

// 2026-05-25 を「今日」として、相対日時でシードを作成
function isoMinutesAgo(min: number): string {
  return new Date(Date.now() - min * 60_000).toISOString();
}

export const SEED_TASKS: Task[] = [
  {
    id: "task-1",
    title: "企画書ドラフト v2",
    createdAt: isoMinutesAgo(60 * 24 * 2),
  },
  {
    id: "task-2",
    title: "英語学習：単語アプリ",
    createdAt: isoMinutesAgo(60 * 24 * 5),
  },
  {
    id: "task-3",
    title: "経費精算",
    createdAt: isoMinutesAgo(60 * 24 * 1),
  },
];

export const SEED_LOGS: InterruptLog[] = [
  {
    id: "log-1",
    taskId: "task-1",
    interruptedAt: isoMinutesAgo(180),
    memo: "3章まで書き終わった。図表は仮置き。",
    nextStep: "4章の見出しを書く",
    reason: "meeting",
  },
  {
    id: "log-2",
    taskId: "task-1",
    interruptedAt: isoMinutesAgo(60 * 6),
    resumedAt: isoMinutesAgo(60 * 6 - 25),
    memo: "2章の編集中、用語統一に悩む",
    nextStep: "2章後半を続ける",
    reason: "slack",
  },
  {
    id: "log-3",
    taskId: "task-2",
    interruptedAt: isoMinutesAgo(60 * 8),
    resumedAt: isoMinutesAgo(60 * 8 - 18),
    memo: "Unit 5の半分まで終了",
    nextStep: "Unit 5の残り＋小テスト",
    reason: "fatigue",
  },
  {
    id: "log-4",
    taskId: "task-3",
    interruptedAt: isoMinutesAgo(45),
    memo: "領収書3枚スキャン済み、未入力2枚",
    nextStep: "残り2枚をスマホ撮影",
    reason: "household",
  },
  {
    id: "log-5",
    taskId: "task-1",
    interruptedAt: isoMinutesAgo(60 * 26),
    resumedAt: isoMinutesAgo(60 * 26 - 15),
    memo: "1章書き終わり、構成見直し中",
    nextStep: "2章の構成を考える",
    reason: "fatigue",
  },
  {
    id: "log-6",
    taskId: "task-3",
    interruptedAt: isoMinutesAgo(60 * 30),
    resumedAt: isoMinutesAgo(60 * 30 - 40),
    memo: "去年の経費フォルダ探し中",
    nextStep: "経費フォルダから1月分抽出",
    reason: "errand",
  },
];
