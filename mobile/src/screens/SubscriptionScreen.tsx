import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { useTheme } from "@/theme/ThemeProvider";
import { spacing, borderRadius } from "@/theme/tokens";
import { useAuthStore } from "@/stores/useAuthStore";

const PLANS = [
  {
    id: "free",
    name: "Gratuit",
    price: "0 €",
    period: "",
    color: "#8E8E93",
    features: [
      "Timeline quotidienne",
      "3 insights par jour",
      "7 jours d'historique",
      "Mode sombre",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: "9,99 €",
    period: "/mois",
    color: "#D9A24B",
    features: [
      "Timeline illimitée",
      "Insights illimités",
      "Historique complet",
      "Simulations de scénarios",
      "Objectifs personnalisés",
      "Rapport hebdomadaire",
      "Export de données",
      "Priorité support",
    ],
  },
  {
    id: "annual",
    name: "Annuel",
    price: "89,99 €",
    period: "/an",
    color: "#D9A24B",
    badge: "-25%",
    features: [
      "Tout Premium",
      "2 mois offerts",
    ],
  },
];

const FEATURE_ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  "Timeline quotidienne": "today-outline",
  "Timeline illimitée": "today-outline",
  "3 insights par jour": "bulb-outline",
  "Insights illimités": "bulb-outline",
  "7 jours d'historique": "time-outline",
  "Historique complet": "time-outline",
  "Mode sombre": "moon-outline",
  "Simulations de scénarios": "git-compare-outline",
  "Objectifs personnalisés": "flag-outline",
  "Rapport hebdomadaire": "calendar-outline",
  "Export de données": "download-outline",
  "Priorité support": "chatbubble-ellipses-outline",
  "Tout Premium": "sparkles-outline",
  "2 mois offerts": "gift-outline",
};

export default function SubscriptionScreen() {
  const { colors: c } = useTheme();
  const plan = useAuthStore((s) => s.plan);

  const handleSubscribe = (planId: string) => {
    if (planId === "free") return;
    Alert.alert("Paiement", "Le paiement sera intégré avec Stripe prochainement.");
  };

  return (
    <View style={[styles.container, { backgroundColor: c.background }]}>
      <Text style={[styles.pageTitle, { color: c.text }]}>Abonnement</Text>
      <Text style={[styles.pageSubtitle, { color: c.textSecondary }]}>
        {plan === "premium" ? "Tu es déjà Premium 🎉" : "Passe à Premium et débloque tout le potentiel de LifeReplay"}
      </Text>

      <View style={styles.plansContainer}>
        {PLANS.map((p) => {
          const isActive = plan === p.id;
          const isCurrentPlan = plan === p.id;

          return (
            <TouchableOpacity
              key={p.id}
              style={[
                styles.planCard,
                {
                  backgroundColor: c.surface,
                  borderColor: isActive ? p.color : c.border,
                  borderWidth: isActive ? 2 : 1,
                },
              ]}
              onPress={() => handleSubscribe(p.id)}
              activeOpacity={p.id === "free" ? 1 : 0.7}
            >
              <View style={styles.planHeader}>
                <View>
                  <Text style={[styles.planName, { color: c.text }]}>{p.name}</Text>
                  <View style={styles.planPriceRow}>
                    <Text style={[styles.planPrice, { color: c.text }]}>{p.price}</Text>
                    <Text style={[styles.planPeriod, { color: c.textTertiary }]}>{p.period}</Text>
                  </View>
                </View>
                {p.badge && (
                  <View style={[styles.badge, { backgroundColor: p.color }]}>
                    <Text style={styles.badgeText}>{p.badge}</Text>
                  </View>
                )}
                {isCurrentPlan && (
                  <Ionicons name="checkmark-circle" size={24} color={c.success} />
                )}
              </View>

              <View style={styles.featureList}>
                {p.features.map((f, i) => (
                  <View key={i} style={styles.featureRow}>
                    <Ionicons
                      name={FEATURE_ICONS[f] ?? "ellipse"}
                      size={14}
                      color={c.primary}
                    />
                    <Text style={[styles.featureText, { color: c.textSecondary }]}>{f}</Text>
                  </View>
                ))}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.lg },
  pageTitle: { fontSize: 22, fontWeight: "700", marginBottom: spacing.xs },
  pageSubtitle: { fontSize: 13, lineHeight: 18, marginBottom: spacing.xl },
  plansContainer: { gap: spacing.md },
  planCard: { borderRadius: borderRadius.lg, padding: spacing.lg },
  planHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  planName: { fontSize: 18, fontWeight: "600" },
  planPriceRow: { flexDirection: "row", alignItems: "baseline", gap: 2, marginTop: 4 },
  planPrice: { fontSize: 24, fontWeight: "700" },
  planPeriod: { fontSize: 13 },
  badge: { paddingHorizontal: spacing.sm, paddingVertical: 2, borderRadius: borderRadius.sm },
  badgeText: { color: "#FFF", fontSize: 11, fontWeight: "600" },
  featureList: { marginTop: spacing.lg, gap: spacing.sm },
  featureRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  featureText: { fontSize: 13 },
});
