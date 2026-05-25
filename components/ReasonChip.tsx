import React from "react";
import { Text, View, StyleSheet, Pressable } from "react-native";
import { ReasonMeta } from "../constants/Reasons";

interface Props {
  meta: ReasonMeta;
  selected?: boolean;
  onPress?: () => void;
  small?: boolean;
}

export function ReasonChip({ meta, selected, onPress, small }: Props) {
  const Wrapper = onPress ? Pressable : View;
  return (
    <Wrapper
      onPress={onPress}
      style={[
        styles.chip,
        small && styles.chipSmall,
        { borderColor: meta.color },
        selected && { backgroundColor: meta.color },
      ]}
    >
      <Text
        style={[
          styles.label,
          small && styles.labelSmall,
          { color: selected ? "#FFFFFF" : meta.color },
        ]}
      >
        {meta.emoji} {meta.label}
      </Text>
    </Wrapper>
  );
}

const styles = StyleSheet.create({
  chip: {
    borderWidth: 2,
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginRight: 8,
    marginBottom: 8,
  },
  chipSmall: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginRight: 6,
    marginBottom: 6,
    borderWidth: 1.5,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
  },
  labelSmall: {
    fontSize: 12,
  },
});
