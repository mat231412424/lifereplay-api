import { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { useTheme } from "@/theme/ThemeProvider";
import { spacing } from "@/theme/tokens";

const PERMISSIONS = [
  { key: "screen_time", icon: "time-outline", label: "Temps d'ecran", desc: "Analyse tes applications utilisees" },
  { key: "calendar", icon: "calendar-outline", label: "Calendrier", desc: "Contexte de tes reunions" },
  { key: "location", icon: "location-outline", label: "Localisation", desc: "Detection de tes lieux (optionnel)" },
  { key: "notifications", icon: "notifications-outline", label: "Notifications", desc: "Mesure des interruptions" },
];

export default function OnboardingScreen({ navigation }: any) {
  const { colors: c } = useTheme();
  const [step, setStep] = useState(0);
  const [granted, setGranted] = useState<Record<string, boolean>>({});

  const isLastPermission = step >= PERMISSIONS.length;
  const permission = PERMISSIONS[step];

  const handleNext = () => {
    if (isLastPermission) {
      navigation.replace("MainTabs");
      return;
    }
    setGranted((g) => ({ ...g, [permission.key]: true }));
    setStep((s) => s + 1);
  };

  const handleSkip = () => {
    setStep((s) => s + 1);
  };

  return (
    <View style={[styles.container, { backgroundColor: c.background }]}>
      <View style={styles.content}>
        {isLastPermission ? (
          <>
            <Ionicons name="sparkles" size={64} color={c.primary} />
            <Text style={[styles.title, { color: c.text }]}>C'est parti !</Text>
            <Text style={[styles.subtitle, { color: c.textSecondary }]}>
              LifeReplay analyse deja ta journee. Decouvre ton premier replay.
            </Text>
            <TouchableOpacity
              style={[styles.button, { backgroundColor: c.primary }]}
              onPress={handleNext}
            >
              <Text style={styles.buttonText}>Voir mon premier replay</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <Ionicons name={permission.icon as any} size={64} color={c.primary} />
            <Text style={[styles.title, { color: c.text }]}>{permission.label}</Text>
            <Text style={[styles.subtitle, { color: c.textSecondary }]}>
              {permission.desc}
            </Text>
            <TouchableOpacity
              style={[styles.button, { backgroundColor: c.primary }]}
              onPress={handleNext}
            >
              <Text style={styles.buttonText}>Autoriser</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleSkip}>
              <Text style={[styles.skipText, { color: c.textTertiary }]}>
                Passer pour l'instant
              </Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      <View style={styles.dots}>
        {PERMISSIONS.map((_, i) => (
          <View
            key={i}
            style={[
              styles.dot,
              {
                backgroundColor: i <= step ? c.primary : c.border,
              },
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, justifyContent: "center", alignItems: "center", paddingHorizontal: spacing.xxl },
  title: { fontSize: 28, fontWeight: "700", marginTop: spacing.xl, textAlign: "center" },
  subtitle: { fontSize: 16, marginTop: spacing.md, textAlign: "center", lineHeight: 22 },
  button: { paddingHorizontal: spacing.xxl, paddingVertical: spacing.lg, borderRadius: 12, marginTop: spacing.xxl },
  buttonText: { color: "#FFF", fontSize: 16, fontWeight: "600" },
  skipText: { fontSize: 14, marginTop: spacing.lg },
  dots: { flexDirection: "row", justifyContent: "center", paddingBottom: spacing.xxxl },
  dot: { width: 8, height: 8, borderRadius: 4, marginHorizontal: 4 },
});
