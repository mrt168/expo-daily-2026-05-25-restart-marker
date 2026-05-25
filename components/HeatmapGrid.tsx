import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Colors } from "../constants/Colors";

interface Props {
  matrix: number[][]; // [7曜日][24時間]
}

const WEEKDAY = ["日", "月", "火", "水", "木", "金", "土"];

export function HeatmapGrid({ matrix }: Props) {
  const maxValue = Math.max(1, ...matrix.flat());

  const cellColor = (n: number): string => {
    if (n === 0) return "#EEF1F4";
    const ratio = n / maxValue;
    if (ratio < 0.25) return "#C6D8FB";
    if (ratio < 0.5) return "#7AA0F3";
    if (ratio < 0.75) return "#3B5BDB";
    return "#1E3AAB";
  };

  return (
    <View testID="heatmap" style={styles.wrapper}>
      <View style={styles.hourLabels}>
        <View style={styles.weekdaySpacer} />
        {[0, 6, 12, 18, 23].map((h) => (
          <Text key={h} style={styles.hourLabel}>
            {h}時
          </Text>
        ))}
      </View>
      {matrix.map((row, dIdx) => (
        <View key={dIdx} style={styles.row}>
          <Text style={styles.weekday}>{WEEKDAY[dIdx]}</Text>
          {row.map((v, hIdx) => (
            <View
              key={hIdx}
              style={[
                styles.cell,
                { backgroundColor: cellColor(v) },
              ]}
            />
          ))}
        </View>
      ))}
      <View style={styles.legend}>
        <Text style={styles.legendText}>少ない</Text>
        <View style={[styles.legendCell, { backgroundColor: "#EEF1F4" }]} />
        <View style={[styles.legendCell, { backgroundColor: "#C6D8FB" }]} />
        <View style={[styles.legendCell, { backgroundColor: "#7AA0F3" }]} />
        <View style={[styles.legendCell, { backgroundColor: "#3B5BDB" }]} />
        <View style={[styles.legendCell, { backgroundColor: "#1E3AAB" }]} />
        <Text style={styles.legendText}>多い</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingVertical: 8,
  },
  hourLabels: {
    flexDirection: "row",
    marginBottom: 4,
    alignItems: "center",
    justifyContent: "space-between",
  },
  weekdaySpacer: {
    width: 18,
  },
  hourLabel: {
    fontSize: 9,
    color: Colors.subtext,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 2,
  },
  weekday: {
    width: 18,
    fontSize: 10,
    color: Colors.subtext,
    fontWeight: "600",
  },
  cell: {
    flex: 1,
    height: 14,
    marginHorizontal: 0.6,
    borderRadius: 2,
  },
  legend: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
  },
  legendCell: {
    width: 14,
    height: 14,
    marginHorizontal: 1.5,
    borderRadius: 2,
  },
  legendText: {
    fontSize: 10,
    color: Colors.subtext,
    marginHorizontal: 6,
  },
});
