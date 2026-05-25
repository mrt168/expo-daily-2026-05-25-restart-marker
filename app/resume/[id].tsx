import React, { useMemo } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useApp } from "../../context/AppContext";
import { Colors } from "../../constants/Colors";
import { REASON_BY_ID } from "../../constants/Reasons";
import { relativeMinutes } from "../../utils/stats";

export default function ResumeScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id: string }>();
  const { logs, tasks, markResumed } = useApp();
  const log = useMemo(
    () => logs.find((l) => l.id === params.id),
    [logs, params.id]
  );
  const task = useMemo(
    () => tasks.find((t) => t.id === log?.taskId),
    [tasks, log]
  );
  const reason = log ? REASON_BY_ID[log.reason] : undefined;
  const elapsedLabel = log ? relativeMinutes(log.interruptedAt) : "";

  const handleResume = async () => {
    if (!log) return;
    await markResumed(log.id);
    router.replace("/(tabs)");
  };

  if (!log || !task) {
    return (
      <View style={styles.center}>
        <Text style={styles.empty}>ログが見つかりません。</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.taskLabel}>再開するタスク</Text>
      <Text testID="resume-task-title" style={styles.taskTitle}>
        {task.title}
      </Text>

      <View style={styles.meta}>
        <View style={[styles.reasonBadge, reason && { backgroundColor: reason.color }]}>
          <Text style={styles.reasonText}>
            {reason?.emoji ?? ""} {reason?.label ?? "—"}
          </Text>
        </View>
        <Text style={styles.elapsed}>中断から {elapsedLabel}</Text>
      </View>

      <View testID="next-step-card" style={styles.bigCard}>
        <Text style={styles.bigLabel}>次の一手</Text>
        <Text style={styles.bigValue}>{log.nextStep}</Text>
      </View>

      <View style={styles.memoCard}>
        <Text style={styles.memoLabel}>中断時のメモ</Text>
        <Text style={styles.memoValue}>{log.memo}</Text>
      </View>

      <Pressable
        testID="resume-button"
        onPress={handleResume}
        style={styles.resumeBtn}
      >
        <Ionicons name="play" size={20} color="#FFFFFF" />
        <Text style={styles.resumeText}>このタスクを再開する</Text>
      </Pressable>

      <Pressable onPress={() => router.back()} style={styles.backBtn}>
        <Text style={styles.backText}>戻る</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, paddingBottom: 60, backgroundColor: Colors.background },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.background,
  },
  empty: { color: Colors.subtext, fontSize: 14 },
  taskLabel: { color: Colors.subtext, fontSize: 12, fontWeight: "600" },
  taskTitle: {
    color: Colors.text,
    fontSize: 22,
    fontWeight: "700",
    marginTop: 4,
  },
  meta: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    marginBottom: 18,
  },
  reasonBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: Colors.subtext,
  },
  reasonText: { color: "#FFFFFF", fontSize: 12, fontWeight: "700" },
  elapsed: { color: Colors.subtext, fontSize: 12, marginLeft: 8 },
  bigCard: {
    backgroundColor: Colors.primary,
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
  },
  bigLabel: {
    color: "rgba(255,255,255,0.85)",
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 8,
  },
  bigValue: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "700",
    lineHeight: 30,
  },
  memoCard: {
    backgroundColor: Colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
    marginBottom: 20,
  },
  memoLabel: {
    color: Colors.subtext,
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 6,
  },
  memoValue: { color: Colors.text, fontSize: 14, lineHeight: 20 },
  resumeBtn: {
    backgroundColor: Colors.accent,
    borderRadius: 14,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  resumeText: { color: "#FFFFFF", fontWeight: "700", marginLeft: 6, fontSize: 16 },
  backBtn: { alignItems: "center", marginTop: 14, paddingVertical: 8 },
  backText: { color: Colors.subtext, fontSize: 12 },
});
