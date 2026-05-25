import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Colors } from "../constants/Colors";
import { Task, InterruptLog } from "../types";
import { REASON_BY_ID } from "../constants/Reasons";
import { isInterrupting, relativeMinutes } from "../utils/stats";
import { ReasonChip } from "./ReasonChip";

interface Props {
  task: Task;
  latestLog?: InterruptLog;
  onPress: () => void;
  onInterrupt: () => void;
}

export function TaskCard({ task, latestLog, onPress, onInterrupt }: Props) {
  const interrupting = isInterrupting(latestLog);
  return (
    <Pressable testID={`task-card-${task.id}`} style={styles.card} onPress={onPress}>
      <View style={styles.headerRow}>
        <Text style={styles.title} numberOfLines={2}>
          {task.title}
        </Text>
        {interrupting ? (
          <View style={styles.statusInterrupt}>
            <Text style={styles.statusInterruptText}>中断中</Text>
          </View>
        ) : (
          <View style={styles.statusResumed}>
            <Text style={styles.statusResumedText}>再開済み</Text>
          </View>
        )}
      </View>

      {latestLog ? (
        <>
          <Text style={styles.memoLabel}>最新メモ</Text>
          <Text style={styles.memo} numberOfLines={2}>
            {latestLog.memo}
          </Text>
          <Text style={styles.nextStepLabel}>次にやる一手</Text>
          <Text style={styles.nextStep} numberOfLines={2}>
            ▶ {latestLog.nextStep}
          </Text>

          <View style={styles.footer}>
            <ReasonChip meta={REASON_BY_ID[latestLog.reason]} small />
            <Text style={styles.time}>{relativeMinutes(latestLog.interruptedAt)}</Text>
          </View>
        </>
      ) : (
        <Text style={styles.empty}>まだ中断ログはありません</Text>
      )}

      {interrupting ? (
        <Pressable
          testID={`resume-${task.id}`}
          style={({ pressed }) => [styles.cta, pressed && styles.ctaPressed]}
          onPress={onPress}
        >
          <Text style={styles.ctaText}>▶ 再開する</Text>
        </Pressable>
      ) : (
        <Pressable
          testID={`interrupt-${task.id}`}
          style={styles.secondary}
          onPress={onInterrupt}
        >
          <Text style={styles.secondaryText}>⏸ 中断する</Text>
        </Pressable>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  title: {
    flex: 1,
    fontSize: 18,
    fontWeight: "700",
    color: Colors.text,
    marginRight: 8,
  },
  statusInterrupt: {
    backgroundColor: Colors.accent,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 10,
  },
  statusInterruptText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },
  statusResumed: {
    backgroundColor: Colors.success,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 10,
  },
  statusResumedText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },
  memoLabel: {
    fontSize: 11,
    color: Colors.subtext,
    marginTop: 6,
  },
  memo: {
    fontSize: 14,
    color: Colors.text,
    marginBottom: 6,
  },
  nextStepLabel: {
    fontSize: 11,
    color: Colors.subtext,
    marginTop: 6,
  },
  nextStep: {
    fontSize: 15,
    color: Colors.primary,
    fontWeight: "600",
    marginBottom: 12,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  time: {
    fontSize: 12,
    color: Colors.subtext,
  },
  empty: {
    fontSize: 13,
    color: Colors.subtext,
    marginVertical: 8,
  },
  cta: {
    backgroundColor: Colors.accent,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  ctaPressed: {
    opacity: 0.8,
  },
  ctaText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  secondary: {
    borderWidth: 1.5,
    borderColor: Colors.primary,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  secondaryText: {
    color: Colors.primary,
    fontSize: 15,
    fontWeight: "700",
  },
});
