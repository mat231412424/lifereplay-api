import { useState } from "react";
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { useTheme } from "@/theme/ThemeProvider";
import { spacing, borderRadius } from "@/theme/tokens";

export default function SimulationScreen() {
  const { colors: c } = useTheme();
  const [appName, setAppName] = useState("instagram");
  const [reduction, setReduction] = useState("50");
  const [result, setResult] = useState<null | { productivity: string; focus: string; time: string }>(null);

  const handleSimulate = () => {
    const red = parseInt(reduction) / 100;
    const liberatedMinutes = 45 * red;
    setResult({
      productivity: `+${Math.round(liberatedMinutes * 0.015)}%`,
      focus: `+${Math.round(5 * red * 2)}%`,
      time: `+${Math.round(liberatedMinutes)}min/jour`,
    });
  };

  return (
    <View style={[styles.container, { backgroundColor: c.background }]}>
      <Text style={[styles.title, { color: c.text }]}>Simulation "What if"</Text>
      <Text style={[styles.subtitle, { color: c.textSecondary }]}>
        Simule l'impact d'un changement d'habitude
      </Text>

      <View style={[styles.card, { backgroundColor: c.surface }]}>
        <Text style={[styles.label, { color: c.text }]}>Application</Text>
        <TextInput
          style={[styles.input, { backgroundColor: c.surfaceSecondary, color: c.text, borderColor: c.border }]}
          value={appName}
          onChangeText={setAppName}
          autoCapitalize="none"
        />

        <Text style={[styles.label, { color: c.text, marginTop: spacing.lg }]}>
          Reduction souhaitée
        </Text>
        <View style={styles.reductionRow}>
          {["25", "50", "75"].map((val) => (
            <TouchableOpacity
              key={val}
              style={[
                styles.reductionBtn,
                { backgroundColor: reduction === val ? c.primary : c.surfaceSecondary },
              ]}
              onPress={() => setReduction(val)}
            >
              <Text style={{ color: reduction === val ? "#FFF" : c.text, fontWeight: "600" }}>
                {val}%
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={[styles.simulateBtn, { backgroundColor: c.primary }]}
          onPress={handleSimulate}
        >
          <Ionicons name="play" size={20} color="#FFF" />
          <Text style={styles.simulateText}>Simuler</Text>
        </TouchableOpacity>

        {result && (
          <View style={styles.result}>
            <Text style={[styles.resultTitle, { color: c.text }]}>Impact prévu</Text>
            <View style={styles.resultRow}>
              <View style={[styles.resultItem, { backgroundColor: c.surfaceSecondary }]}>
                <Text style={[styles.resultValue, { color: c.accent }]}>{result.productivity}</Text>
                <Text style={[styles.resultLabel, { color: c.textSecondary }]}>Productivité</Text>
              </View>
              <View style={[styles.resultItem, { backgroundColor: c.surfaceSecondary }]}>
                <Text style={[styles.resultValue, { color: c.scoreFocus }]}>{result.focus}</Text>
                <Text style={[styles.resultLabel, { color: c.textSecondary }]}>Focus</Text>
              </View>
              <View style={[styles.resultItem, { backgroundColor: c.surfaceSecondary }]}>
                <Text style={[styles.resultValue, { color: c.scoreEnergy }]}>{result.time}</Text>
                <Text style={[styles.resultLabel, { color: c.textSecondary }]}>Temps gagné</Text>
              </View>
            </View>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.lg },
  title: { fontSize: 22, fontWeight: "600" },
  subtitle: { fontSize: 14, marginTop: spacing.sm },
  card: { marginTop: spacing.xl, padding: spacing.lg, borderRadius: borderRadius.lg },
  label: { fontSize: 14, fontWeight: "500", marginBottom: spacing.sm },
  input: { padding: spacing.md, borderRadius: borderRadius.sm, borderWidth: 1, fontSize: 16 },
  reductionRow: { flexDirection: "row", gap: spacing.sm },
  reductionBtn: { flex: 1, padding: spacing.md, borderRadius: borderRadius.sm, alignItems: "center" },
  simulateBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: spacing.sm, padding: spacing.lg, borderRadius: borderRadius.md, marginTop: spacing.lg },
  simulateText: { color: "#FFF", fontSize: 16, fontWeight: "600" },
  result: { marginTop: spacing.xl },
  resultTitle: { fontSize: 18, fontWeight: "600", marginBottom: spacing.md },
  resultRow: { flexDirection: "row", gap: spacing.sm },
  resultItem: { flex: 1, padding: spacing.md, borderRadius: borderRadius.md, alignItems: "center" },
  resultValue: { fontSize: 20, fontWeight: "700" },
  resultLabel: { fontSize: 11, marginTop: spacing.xs },
});
