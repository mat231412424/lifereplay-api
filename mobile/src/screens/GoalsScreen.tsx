import { View, Text, StyleSheet } from "react-native";

import { useTheme } from "@/theme/ThemeProvider";
import { spacing } from "@/theme/tokens";

export default function GoalsScreen() {
  const { colors: c } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: c.background }]}>
      <Text style={[styles.title, { color: c.text }]}>Objectifs</Text>
      <Text style={[styles.subtitle, { color: c.textSecondary }]}>
        Suis tes objectifs de productivité
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.xl },
  title: { fontSize: 22, fontWeight: "600" },
  subtitle: { fontSize: 14, marginTop: spacing.sm },
});
