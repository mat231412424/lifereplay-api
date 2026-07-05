import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { useTheme } from "@/theme/ThemeProvider";

interface EmptyStateProps {
  icon?: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
}

export default function EmptyState({
  icon = "hourglass-outline",
  title,
  subtitle,
}: EmptyStateProps) {
  const { colors: c } = useTheme();

  return (
    <View style={styles.container}>
      <Ionicons name={icon} size={48} color={c.textTertiary} />
      <Text style={[styles.title, { color: c.textSecondary }]}>{title}</Text>
      {subtitle && (
        <Text style={[styles.subtitle, { color: c.textTertiary }]}>{subtitle}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 32 },
  title: { fontSize: 16, fontWeight: "500", marginTop: 16, textAlign: "center" },
  subtitle: { fontSize: 14, marginTop: 8, textAlign: "center" },
});
