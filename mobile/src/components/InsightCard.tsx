import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { useTheme } from "@/theme/ThemeProvider";

export interface Insight {
  id: string;
  type: "pattern" | "suggestion" | "alert" | "weekly";
  title: string;
  body: string;
  sentiment: "positive" | "neutral" | "negative";
  created_at: string;
}

interface InsightCardProps {
  insight: Insight;
  onPress?: () => void;
}

const SENTIMENT_COLORS: Record<string, string> = {
  positive: "#34C759",
  neutral: "#8E8E93",
  negative: "#FF9F0A",
};

const SENTIMENT_ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  positive: "sunny",
  neutral: "remove",
  negative: "warning",
};

export default function InsightCard({ insight, onPress }: InsightCardProps) {
  const { colors: c } = useTheme();
  const color = SENTIMENT_COLORS[insight.sentiment];

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: c.surface }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.header}>
        <Ionicons name={SENTIMENT_ICONS[insight.sentiment]} size={18} color={color} />
        <Text style={[styles.type, { color: c.textSecondary }]}>
          {insight.type}
        </Text>
      </View>
      <Text style={[styles.title, { color: c.text }]}>{insight.title}</Text>
      <Text style={[styles.body, { color: c.textSecondary }]} numberOfLines={3}>
        {insight.body}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, marginHorizontal: 16, marginVertical: 4, borderRadius: 16 },
  header: { flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 8 },
  type: { fontSize: 12, fontWeight: "500", textTransform: "uppercase" },
  title: { fontSize: 16, fontWeight: "600", marginBottom: 4 },
  body: { fontSize: 14, lineHeight: 20 },
});
