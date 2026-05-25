import React, { useMemo } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useApp } from "../../context/AppContext";
import { Colors } from "../../constants/Colors";
import { HeatmapGrid } from "../../components/HeatmapGrid";
import {
  buildHeatmap,
  computeTodayStats,
  rankInterruptedTasks,
} from "../../utils/stats";
import { REASON_BY_ID } from "../../constants/Reasons";

export default function SummaryScreen() {
  const { tasks, logs, ready, resetWithSeed } = useApp();
  const heat = useMemo(() => buildHeatmap(logs), [logs]);
  const ranking = useMemo(() => rankInterruptedTasks(tasks, logs), [tasks, logs]);
  const today = useMemo(() => computeTodayStats(logs), [logs]);

  const topReasons = useMemo(() => {
    const counter = new Map<string, number>();
    logs.forEach((l) => {
      counter.set(l.reason, (counter.get(l.reason) ?? 0) + 1);
    });
    return Array.from(counter.entries())
      .map(([id, count]) => {
        const meta = REASON_BY_ID[id as keyof typeof REASON_BY_ID];
        return {
          id,
          count,
          label: meta?.label ?? id,
          emoji: meta?.emoji ?? "",
        };
      })
      .sort((a, b) => b.count - a.count)
      .slice(0, 3);
  }, [logs]);

  const handleShare = async () => {
    const text =
      `📒 今週の再開マーカー\n` +
      `中断 ${logs.length} 回 / 再開成功率 ${Math.round(today.resumeSuccessRate * 100)}%\n` +
      `よく中断するタスク TOP3:\n` +
      ranking
        .slice(0, 3)
        .map((r, i) => `${i + 1}. ${r.task.title} (${r.count}回)`)
        .join("\n");
    try {
      await Share.share({ message: text });
    } catch {
      // noop
    }
  };

  if (!ready) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={Colors.primary} />
      </View>
    );
  }

  return (
    <SafeAreaView edges={["bottom"]} style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <View testID="summary-header" style={styles.heroCard}>
          <Text style={styles.heroLabel}>今週のあなた</Text>
          <Text style={styles.heroValue}>
            合計 {logs.length} <Text style={styles.heroUnit}>回中断</Text>
          </Text>
          <Text style={styles.heroSub}>
            再開成功率 {Math.round(today.resumeSuccessRate * 100)}% / 30分以内に再開
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>中断ヒートマップ</Text>
          <View style={styles.card}>
            <HeatmapGrid matrix={heat} />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>よく中断するタスク TOP3</Text>
          <View style={styles.card}>
            {ranking.length === 0 ? (
              <Text style={styles.empty}>まだ中断ログがありません。</Text>
            ) : (
              ranking.slice(0, 3).map((r, i) => (
                <View
                  key={r.task.id}
                  testID={`ranking-${i}`}
                  style={styles.rankRow}
                >
                  <Text style={styles.rankIdx}>{i + 1}</Text>
                  <Text style={styles.rankTitle} numberOfLines={1}>
                    {r.task.title}
                  </Text>
                  <Text style={styles.rankCount}>{r.count}回</Text>
                </View>
              ))
            )}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>中断の理由 TOP3</Text>
          <View style={styles.card}>
            {topReasons.length === 0 ? (
              <Text style={styles.empty}>まだログがありません。</Text>
            ) : (
              topReasons.map((r, i) => (
                <View key={r.id} style={styles.rankRow}>
                  <Text style={styles.rankIdx}>{i + 1}</Text>
                  <Text style={styles.rankTitle}>
                    {r.emoji} {r.label}
                  </Text>
                  <Text style={styles.rankCount}>{r.count}回</Text>
                </View>
              ))
            )}
          </View>
        </View>

        <Pressable
          testID="share-summary"
          onPress={handleShare}
          style={styles.shareBtn}
        >
          <Ionicons name="share-social" size={18} color="#FFFFFF" />
          <Text style={styles.shareText}>サマリーをシェア</Text>
        </Pressable>

        <Pressable onPress={resetWithSeed} style={styles.resetBtn}>
          <Text style={styles.resetText}>サンプルデータで初期化</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  container: { padding: 16, paddingBottom: 60 },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  heroCard: {
    backgroundColor: Colors.primary,
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
  },
  heroLabel: {
    color: "rgba(255,255,255,0.85)",
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 4,
  },
  heroValue: { color: "#FFFFFF", fontSize: 30, fontWeight: "700" },
  heroUnit: { fontSize: 14, fontWeight: "500" },
  heroSub: {
    color: "rgba(255,255,255,0.85)",
    fontSize: 12,
    marginTop: 6,
  },
  section: { marginBottom: 16 },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.text,
    marginBottom: 8,
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 12,
  },
  empty: {
    color: Colors.subtext,
    fontSize: 12,
    paddingVertical: 8,
    textAlign: "center",
  },
  rankRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
  },
  rankIdx: {
    width: 22,
    fontSize: 14,
    fontWeight: "700",
    color: Colors.primary,
  },
  rankTitle: { flex: 1, fontSize: 14, color: Colors.text },
  rankCount: { fontSize: 12, color: Colors.subtext, fontWeight: "600" },
  shareBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },
  shareText: {
    color: "#FFFFFF",
    fontWeight: "700",
    marginLeft: 6,
  },
  resetBtn: {
    alignItems: "center",
    marginTop: 16,
    paddingVertical: 10,
  },
  resetText: { color: Colors.subtext, fontSize: 12 },
});
