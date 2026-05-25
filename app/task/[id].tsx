import React, { useMemo } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useApp } from "../../context/AppContext";
import { Colors } from "../../constants/Colors";
import { REASON_BY_ID } from "../../constants/Reasons";

function formatDateTime(iso: string): string {
  const d = new Date(iso);
  const m = `${d.getMonth() + 1}`.padStart(2, "0");
  const day = `${d.getDate()}`.padStart(2, "0");
  const h = `${d.getHours()}`.padStart(2, "0");
  const mm = `${d.getMinutes()}`.padStart(2, "0");
  return `${m}/${day} ${h}:${mm}`;
}

export default function TaskDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id: string }>();
  const { tasks, logs } = useApp();
  const task = useMemo(
    () => tasks.find((t) => t.id === params.id),
    [tasks, params.id]
  );
  const taskLogs = useMemo(
    () =>
      logs
        .filter((l) => l.taskId === params.id)
        .sort(
          (a, b) =>
            new Date(b.interruptedAt).getTime() -
            new Date(a.interruptedAt).getTime()
        ),
    [logs, params.id]
  );

  if (!task) {
    return (
      <View style={styles.center}>
        <Text style={styles.empty}>タスクが見つかりません。</Text>
      </View>
    );
  }

  return (
    <View style={styles.flex}>
      <View style={styles.header}>
        <Text style={styles.taskTitle}>{task.title}</Text>
        <Text style={styles.taskMeta}>これまでに {taskLogs.length} 回中断</Text>
      </View>

      <FlatList
        contentContainerStyle={styles.list}
        data={taskLogs}
        keyExtractor={(l) => l.id}
        ListEmptyComponent={
          <Text style={styles.empty}>まだ中断ログがありません。</Text>
        }
        renderItem={({ item }) => {
          const reason = REASON_BY_ID[item.reason];
          return (
            <View testID={`log-${item.id}`} style={styles.logCard}>
              <View style={styles.logHeader}>
                <View
                  style={[
                    styles.reasonBadge,
                    reason && { backgroundColor: reason.color },
                  ]}
                >
                  <Text style={styles.reasonText}>
                    {reason?.emoji} {reason?.label}
                  </Text>
                </View>
                <Text style={styles.time}>
                  {formatDateTime(item.interruptedAt)}
                </Text>
              </View>
              <Text style={styles.logLabel}>次の一手</Text>
              <Text style={styles.logNext}>{item.nextStep}</Text>
              <Text style={styles.logLabel}>メモ</Text>
              <Text style={styles.logMemo}>{item.memo}</Text>
              {item.resumedAt && (
                <Text style={styles.resumed}>
                  ✅ {formatDateTime(item.resumedAt)} に再開済み
                </Text>
              )}
            </View>
          );
        }}
      />

      <Pressable
        testID="interrupt-from-detail"
        onPress={() => router.push(`/interrupt?taskId=${task.id}`)}
        style={styles.fab}
      >
        <Ionicons name="bookmark" size={22} color="#FFFFFF" />
        <Text style={styles.fabText}>中断を残す</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: Colors.background },
  header: {
    backgroundColor: Colors.card,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  taskTitle: { color: Colors.text, fontSize: 18, fontWeight: "700" },
  taskMeta: { color: Colors.subtext, fontSize: 12, marginTop: 4 },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.background,
  },
  empty: { color: Colors.subtext, fontSize: 13, padding: 24, textAlign: "center" },
  list: { padding: 16, paddingBottom: 120 },
  logCard: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
    marginBottom: 12,
  },
  logHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  reasonBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    backgroundColor: Colors.subtext,
  },
  reasonText: { color: "#FFFFFF", fontSize: 11, fontWeight: "700" },
  time: { color: Colors.subtext, fontSize: 11 },
  logLabel: {
    color: Colors.subtext,
    fontSize: 10,
    fontWeight: "700",
    marginTop: 4,
  },
  logNext: {
    color: Colors.text,
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 6,
  },
  logMemo: { color: Colors.text, fontSize: 13, lineHeight: 18 },
  resumed: {
    color: Colors.success,
    fontSize: 11,
    fontWeight: "700",
    marginTop: 8,
  },
  fab: {
    position: "absolute",
    bottom: 24,
    left: 20,
    right: 20,
    backgroundColor: Colors.primary,
    paddingVertical: 14,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  fabText: { color: "#FFFFFF", fontWeight: "700", marginLeft: 6, fontSize: 15 },
});
