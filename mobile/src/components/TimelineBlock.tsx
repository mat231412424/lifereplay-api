import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { useTheme } from "@/theme/ThemeProvider";
import type { ActivityBlock } from "@/stores/useTimelineStore";

interface TimelineBlockProps {
  block: ActivityBlock;
  onPress: (block: ActivityBlock) => void;
}

const FOCUS_COLORS: Record<string, string> = {
  focus: "#34C759",
  neutral: "#8E8E93",
  distraction: "#FF3A2D",
};

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function TimelineBlock({ block, onPress }: TimelineBlockProps) {
  const { colors: c } = useTheme();
  const attentionType = block.attentionType ?? "neutral";
  const activityType = block.activityType ?? "unknown";
  const color = FOCUS_COLORS[attentionType] ?? FOCUS_COLORS.neutral;

  return (
    <TouchableOpacity
      style={[styles.block, { backgroundColor: c.surface }]}
      onPress={() => onPress(block)}
      activeOpacity={0.7}
    >
      <View style={[styles.indicator, { backgroundColor: color }]} />
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={[styles.activity, { color: c.text }]}>
            {activityType.replace("_", " ")}
          </Text>
          <Text style={[styles.time, { color: c.textTertiary }]}>
            {formatTime(block.startTime ?? "")} – {formatTime(block.endTime ?? "")}
          </Text>
        </View>
        <View style={styles.footer}>
          <Ionicons name="flash" size={12} color={color} />
          <Text style={[styles.score, { color }]}>
            {Math.round(block.focusScore ?? 0)}
          </Text>
          {(block.confidence ?? 1) < 0.7 && (
            <Text style={[styles.lowConfidence, { color: c.textTertiary }]}>
              estimation basse
            </Text>
          )}
        </View>
      </View>
      <Ionicons name="chevron-forward" size={16} color={c.textTertiary} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  block: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    marginHorizontal: 16,
    marginVertical: 3,
    borderRadius: 12,
  },
  indicator: { width: 4, height: 40, borderRadius: 2, marginRight: 12 },
  content: { flex: 1 },
  header: { flexDirection: "row", justifyContent: "space-between" },
  activity: { fontSize: 15, fontWeight: "500", textTransform: "capitalize" },
  time: { fontSize: 12 },
  footer: { flexDirection: "row", alignItems: "center", marginTop: 4, gap: 4 },
  score: { fontSize: 12, fontWeight: "600" },
  lowConfidence: { fontSize: 11, fontStyle: "italic" },
});
