import { View, Text, StyleSheet } from "react-native";

import { useTheme } from "@/theme/ThemeProvider";
import { spacing } from "@/theme/tokens";

export default function WeeklyReportScreen() {
  const { colors: c } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: c.background }]}>
      <Text style={[styles.title, { color: c.text }]}>Rapport hebdomadaire</Text>
      <Text style={[styles.subtitle, { color: c.textSecondary }]}>
        Tes 7 derniers jours en chiffres
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.xl },
  title: { fontSize: 22, fontWeight: "600" },
  subtitle: { fontSize: 14, marginTop: spacing.sm },
});
