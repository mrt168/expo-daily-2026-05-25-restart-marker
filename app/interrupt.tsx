import React, { useMemo, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useApp } from "../context/AppContext";
import { Colors } from "../constants/Colors";
import { REASONS } from "../constants/Reasons";
import { InterruptReason } from "../types";

export default function InterruptScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ taskId?: string }>();
  const { tasks, addInterruptLog } = useApp();
  const targetTask = useMemo(
    () => tasks.find((t) => t.id === params.taskId),
    [tasks, params.taskId]
  );

  const [memo, setMemo] = useState("");
  const [nextStep, setNextStep] = useState("");
  const [reasonId, setReasonId] = useState<InterruptReason>("meeting");
  const [submitting, setSubmitting] = useState(false);

  const canSubmit = memo.trim().length > 0 && nextStep.trim().length > 0;

  const handleSave = async () => {
    if (!params.taskId || !canSubmit) return;
    setSubmitting(true);
    try {
      await addInterruptLog({
        taskId: params.taskId,
        memo: memo.trim(),
        nextStep: nextStep.trim(),
        reason: reasonId,
      });
      router.back();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={styles.flex}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.taskLabel}>中断するタスク</Text>
        <Text testID="interrupt-task-title" style={styles.taskTitle}>
          {targetTask?.title ?? "(タスク不明)"}
        </Text>

        <Text style={styles.label}>いまどこまでやった？</Text>
        <TextInput
          testID="memo-input"
          value={memo}
          onChangeText={setMemo}
          placeholder="例: 1章のスライド構成まで作った"
          placeholderTextColor={Colors.subtext}
          style={styles.input}
          multiline
        />

        <Text style={styles.label}>次の一手</Text>
        <TextInput
          testID="next-step-input"
          value={nextStep}
          onChangeText={setNextStep}
          placeholder="例: 2章の見出しを書き始める"
          placeholderTextColor={Colors.subtext}
          style={styles.input}
          multiline
        />

        <Text style={styles.label}>中断の理由</Text>
        <View style={styles.reasonGrid}>
          {REASONS.map((r) => {
            const active = reasonId === r.id;
            return (
              <Pressable
                key={r.id}
                testID={`reason-${r.id}`}
                onPress={() => setReasonId(r.id)}
                style={[
                  styles.reasonChip,
                  active && {
                    backgroundColor: r.color,
                    borderColor: r.color,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.reasonText,
                    active && { color: "#FFFFFF" },
                  ]}
                >
                  {r.emoji} {r.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Pressable
          testID="save-interrupt"
          onPress={handleSave}
          disabled={!canSubmit || submitting}
          style={[
            styles.saveBtn,
            (!canSubmit || submitting) && { opacity: 0.5 },
          ]}
        >
          <Ionicons name="bookmark" size={18} color="#FFFFFF" />
          <Text style={styles.saveText}>中断マーカーを残す</Text>
        </Pressable>

        <Pressable onPress={() => router.back()} style={styles.cancelBtn}>
          <Text style={styles.cancelText}>キャンセル</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: Colors.background },
  container: { padding: 20, paddingBottom: 60 },
  taskLabel: { color: Colors.subtext, fontSize: 12, fontWeight: "600" },
  taskTitle: {
    color: Colors.text,
    fontSize: 20,
    fontWeight: "700",
    marginTop: 4,
    marginBottom: 16,
  },
  label: {
    color: Colors.text,
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 6,
    marginTop: 8,
  },
  input: {
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    color: Colors.text,
    minHeight: 80,
    textAlignVertical: "top",
    marginBottom: 6,
  },
  reasonGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 16,
  },
  reasonChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
    marginRight: 8,
    marginBottom: 8,
  },
  reasonText: { color: Colors.text, fontSize: 12, fontWeight: "600" },
  saveBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },
  saveText: { color: "#FFFFFF", fontWeight: "700", marginLeft: 6 },
  cancelBtn: { alignItems: "center", marginTop: 12, paddingVertical: 10 },
  cancelText: { color: Colors.subtext, fontSize: 13 },
});
