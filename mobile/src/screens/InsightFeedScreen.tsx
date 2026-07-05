import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { useTheme } from "@/theme/ThemeProvider";
import { spacing, borderRadius } from "@/theme/tokens";
import { useInsightStore } from "@/stores/useInsightStore";

export default function InsightFeedScreen({ navigation }: any) {
  const { colors: c } = useTheme();
  const insights = useInsightStore((s) => s.insights);

  return (
    <View style={[styles.container, { backgroundColor: c.background }]}>
      <FlatList
        data={insights}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: spacing.lg }}
        ListEmptyComponent={
          <View style={[styles.empty, { backgroundColor: c.surface }]}>
            <Ionicons name="bulb-outline" size={48} color={c.textTertiary} />
            <Text style={[styles.emptyText, { color: c.textSecondary }]}>
              Pas encore d'insights
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={[styles.card, { backgroundColor: c.surface }]}>
            <Text style={[styles.cardTitle, { color: c.text }]}>{item.title}</Text>
            <Text style={[styles.cardBody, { color: c.textSecondary }]}>{item.body}</Text>
          </View>
        )}
      />
      <TouchableOpacity
        style={[styles.simulateBtn, { backgroundColor: c.primary }]}
        onPress={() => navigation.navigate("Simulation")}
      >
        <Ionicons name="flask" size={20} color="#FFF" />
        <Text style={styles.simulateText}>Simuler un changement</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  card: { padding: spacing.lg, borderRadius: borderRadius.lg, marginBottom: spacing.md },
  cardTitle: { fontSize: 16, fontWeight: "600" },
  cardBody: { fontSize: 14, marginTop: spacing.sm, lineHeight: 20 },
  empty: { padding: spacing.xxl, borderRadius: borderRadius.lg, alignItems: "center", gap: spacing.md },
  emptyText: { fontSize: 14 },
  simulateBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: spacing.sm, margin: spacing.lg, padding: spacing.lg, borderRadius: borderRadius.md },
  simulateText: { color: "#FFF", fontSize: 16, fontWeight: "600" },
});
