import { InterruptReason } from "../types";
import { Colors } from "./Colors";

export interface ReasonMeta {
  id: InterruptReason;
  label: string;
  color: string;
  emoji: string;
}

export const REASONS: ReasonMeta[] = [
  { id: "meeting", label: "会議", color: Colors.reasons.meeting, emoji: "💼" },
  { id: "slack", label: "Slack", color: Colors.reasons.slack, emoji: "💬" },
  { id: "fatigue", label: "疲労", color: Colors.reasons.fatigue, emoji: "😮‍💨" },
  { id: "household", label: "家事", color: Colors.reasons.household, emoji: "🏠" },
  { id: "errand", label: "用事", color: Colors.reasons.errand, emoji: "🛍️" },
  { id: "self", label: "自分時間", color: Colors.reasons.self, emoji: "🌸" },
  { id: "other", label: "その他", color: Colors.reasons.other, emoji: "•" },
];

export const REASON_BY_ID = REASONS.reduce((acc, r) => {
  acc[r.id] = r;
  return acc;
}, {} as Record<InterruptReason, ReasonMeta>);
