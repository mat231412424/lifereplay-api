import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "@/theme/ThemeProvider";

interface ScoreCardProps {
  label: string;
  value: number;
  subtitle?: string;
}

export default function ScoreCard({ label, value, subtitle }: ScoreCardProps) {
  const { colors: c, borderRadius } = useTheme();
  const radius = 4 * Math.min(value / 100, 1);

  return (
    <View style={[styles.card, { backgroundColor: c.surface }]}>
      <Text style={[styles.label, { color: c.textSecondary }]}>{label}</Text>
      <View style={styles.ring}>
        <View style={[styles.ringBg, { borderColor: c.border }]}>
          <View
            style={[
              styles.ringFill,
              {
                borderColor: c.primary,
                borderRadius: radius * 6,
                transform: [{ rotate: `${-90 + (value / 100) * 360}deg` }],
              },
            ]}
          />
        </View>
        <Text style={[styles.value, { color: c.text }]}>{Math.round(value)}</Text>
      </View>
      {subtitle && (
        <Text style={[styles.subtitle, { color: c.textTertiary }]}>{subtitle}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
  },
  label: { fontSize: 13, fontWeight: "500", marginBottom: 12 },
  ring: {
    width: 72,
    height: 72,
    justifyContent: "center",
    alignItems: "center",
  },
  ringBg: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 4,
    position: "absolute",
  },
  ringFill: {
    width: 72,
    height: 72,
    borderWidth: 4,
    borderLeftColor: "transparent",
    borderBottomColor: "transparent",
    position: "absolute",
  },
  value: { fontSize: 18, fontWeight: "700" },
  subtitle: { fontSize: 11, marginTop: 6 },
});
