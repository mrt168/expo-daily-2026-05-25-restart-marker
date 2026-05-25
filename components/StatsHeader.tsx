import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Colors } from "../constants/Colors";
import { DailyStats } from "../types";

interface Props {
  stats: DailyStats;
}

export function StatsHeader({ stats }: Props) {
  const ratePct = Math.round(stats.resumeSuccessRate * 100);
  return (
    <View testID="stats-header" style={styles.wrapper}>
      <View style={styles.col}>
        <Text style={styles.label}>今日の中断</Text>
        <Text style={styles.value}>
          {stats.interruptCount}
          <Text style={styles.unit}>回</Text>
        </Text>
      </View>
      <View style={styles.divider} />
      <View style={styles.col}>
        <Text style={styles.label}>再開成功率</Text>
        <Text style={styles.value}>
          {ratePct}
          <Text style={styles.unit}>%</Text>
        </Text>
        <Text style={styles.sub}>30分以内に再開</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: Colors.primary,
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    flexDirection: "row",
    alignItems: "center",
  },
  col: {
    flex: 1,
  },
  divider: {
    width: 1,
    height: 50,
    backgroundColor: "rgba(255,255,255,0.2)",
    marginHorizontal: 8,
  },
  label: {
    color: "rgba(255,255,255,0.85)",
    fontSize: 12,
    marginBottom: 4,
    fontWeight: "600",
  },
  value: {
    color: "#FFFFFF",
    fontSize: 34,
    fontWeight: "700",
  },
  unit: {
    fontSize: 16,
    fontWeight: "500",
  },
  sub: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 10,
    marginTop: 2,
  },
});
