import React, { useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useApp } from "../../context/AppContext";
import { Colors } from "../../constants/Colors";
import { TaskCard } from "../../components/TaskCard";
import { StatsHeader } from "../../components/StatsHeader";
import { computeTodayStats, latestLogByTask, isInterrupting } from "../../utils/stats";

export default function HomeScreen() {
  const router = useRouter();
  const { tasks, logs, ready, addTask } = useApp();
  const [addOpen, setAddOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");

  const todayStats = useMemo(() => computeTodayStats(logs), [logs]);
  const latestByTask = useMemo(() => latestLogByTask(logs), [logs]);

  const sortedTasks = useMemo(() => {
    return [...tasks].sort((a, b) => {
      const la = latestByTask.get(a.id);
      const lb = latestByTask.get(b.id);
      // 中断中を先に
      const aI = isInterrupting(la) ? 1 : 0;
      const bI = isInterrupting(lb) ? 1 : 0;
      if (aI !== bI) return bI - aI;
      const ta = la ? new Date(la.interruptedAt).getTime() : 0;
      const tb = lb ? new Date(lb.interruptedAt).getTime() : 0;
      return tb - ta;
    });
  }, [tasks, latestByTask]);

  if (!ready) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={Colors.primary} />
      </View>
    );
  }

  return (
    <SafeAreaView edges={["bottom"]} style={styles.safe}>
      <FlatList
        contentContainerStyle={styles.list}
        data={sortedTasks}
        keyExtractor={(t) => t.id}
        ListHeaderComponent={
          <View>
            <StatsHeader stats={todayStats} />
            <Text style={styles.sectionTitle}>今日扱うタスク</Text>
          </View>
        }
        renderItem={({ item }) => {
          const log = latestByTask.get(item.id);
          return (
            <TaskCard
              task={item}
              latestLog={log}
              onPress={() => {
                if (isInterrupting(log) && log) {
                  router.push(`/resume/${log.id}`);
                } else {
                  router.push(`/task/${item.id}`);
                }
              }}
              onInterrupt={() => router.push(`/interrupt?taskId=${item.id}`)}
            />
          );
        }}
      />

      <Pressable
        testID="add-task-fab"
        onPress={() => setAddOpen(true)}
        style={styles.fab}
      >
        <Ionicons name="add" size={28} color="#FFFFFF" />
      </Pressable>

      <Modal
        visible={addOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setAddOpen(false)}
      >
        <View style={styles.modalBack}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>新しいタスク</Text>
            <TextInput
              value={newTitle}
              onChangeText={setNewTitle}
              placeholder="タスク名"
              placeholderTextColor={Colors.subtext}
              style={styles.input}
              autoFocus
            />
            <View style={styles.modalActions}>
              <Pressable
                onPress={() => {
                  setAddOpen(false);
                  setNewTitle("");
                }}
                style={[styles.modalBtn, styles.cancelBtn]}
              >
                <Text style={styles.cancelText}>キャンセル</Text>
              </Pressable>
              <Pressable
                disabled={!newTitle.trim()}
                onPress={async () => {
                  await addTask(newTitle.trim());
                  setAddOpen(false);
                  setNewTitle("");
                }}
                style={[
                  styles.modalBtn,
                  styles.addBtn,
                  !newTitle.trim() && { opacity: 0.5 },
                ]}
              >
                <Text style={styles.addText}>追加</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  list: { padding: 16, paddingBottom: 120 },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.text,
    marginBottom: 10,
  },
  fab: {
    position: "absolute",
    bottom: 20,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  modalBack: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  modalCard: {
    width: "100%",
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.text,
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    color: Colors.text,
    marginBottom: 16,
  },
  modalActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  modalBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    marginLeft: 8,
  },
  cancelBtn: { backgroundColor: Colors.border },
  cancelText: { color: Colors.text, fontWeight: "600" },
  addBtn: { backgroundColor: Colors.primary },
  addText: { color: "#FFFFFF", fontWeight: "700" },
});
