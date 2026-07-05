import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { useTheme } from "@/theme/ThemeProvider";
import { spacing, borderRadius } from "@/theme/tokens";
import { useAuthStore } from "@/stores/useAuthStore";

export default function ProfileScreen({ navigation }: any) {
  const { colors: c, mode, toggleMode } = useTheme();
  const user = useAuthStore((s) => s.user);
  const plan = useAuthStore((s) => s.plan);
  const signOut = useAuthStore((s) => s.signOut);

  const handleSignOut = () => {
    Alert.alert("Déconnexion", "Tu veux vraiment te déconnecter ?", [
      { text: "Annuler", style: "cancel" },
      { text: "Se déconnecter", style: "destructive", onPress: () => signOut() },
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: c.background }]}>
      <View style={[styles.profileHeader, { backgroundColor: c.surface }]}>
        <View style={[styles.avatar, { backgroundColor: c.primary }]}>
          <Text style={styles.avatarText}>
            {(user?.email?.[0] ?? "?").toUpperCase()}
          </Text>
        </View>
        <Text style={[styles.email, { color: c.text }]}>{user?.email ?? "Invité"}</Text>
        <View style={[styles.planBadge, { backgroundColor: plan === "premium" ? c.accent : c.border }]}>
          <Text style={[styles.planText, { color: plan === "premium" ? "#FFF" : c.textSecondary }]}>
            {plan === "premium" ? "Premium" : "Gratuit"}
          </Text>
        </View>
      </View>

      <View style={[styles.card, { backgroundColor: c.surface }]}>
        <TouchableOpacity style={styles.row} onPress={() => navigation.navigate("Goals")}>
          <Ionicons name="flag-outline" size={22} color={c.primary} />
          <Text style={[styles.rowText, { color: c.text }]}>Objectifs</Text>
          <Ionicons name="chevron-forward" size={20} color={c.textTertiary} />
        </TouchableOpacity>
      </View>

      <View style={[styles.card, { backgroundColor: c.surface }]}>
        <TouchableOpacity style={styles.row} onPress={toggleMode}>
          <Ionicons name="moon-outline" size={22} color={c.primary} />
          <Text style={[styles.rowText, { color: c.text }]}>
            Mode {mode === "light" ? "sombre" : "clair"}
          </Text>
          <Ionicons
            name={mode === "light" ? "toggle-outline" : "toggle"}
            size={24}
            color={c.primary}
          />
        </TouchableOpacity>
      </View>

      <View style={[styles.card, { backgroundColor: c.surface }]}>
        <TouchableOpacity style={styles.row} onPress={() => navigation.navigate("Subscription")}>
          <Ionicons name="card-outline" size={22} color={c.primary} />
          <Text style={[styles.rowText, { color: c.text }]}>Abonnement</Text>
          <Text style={[styles.planLabel, { color: plan === "premium" ? c.accent : c.textTertiary }]}>
            {plan === "premium" ? "Premium" : "Gratuit"}
          </Text>
          <Ionicons name="chevron-forward" size={20} color={c.textTertiary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.row}>
          <Ionicons name="lock-closed-outline" size={22} color={c.primary} />
          <Text style={[styles.rowText, { color: c.text }]}>Confidentialité</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.row}>
          <Ionicons name="download-outline" size={22} color={c.primary} />
          <Text style={[styles.rowText, { color: c.text }]}>Exporter mes données</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.signOutRow} onPress={handleSignOut}>
        <Ionicons name="log-out-outline" size={22} color={c.error} />
        <Text style={[styles.signOutText, { color: c.error }]}>Se déconnecter</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.lg },
  profileHeader: { alignItems: "center", padding: spacing.xl, borderRadius: borderRadius.lg, marginBottom: spacing.md },
  avatar: { width: 64, height: 64, borderRadius: 32, justifyContent: "center", alignItems: "center", marginBottom: spacing.md },
  avatarText: { color: "#FFF", fontSize: 24, fontWeight: "700" },
  email: { fontSize: 16, fontWeight: "500" },
  planBadge: { paddingHorizontal: spacing.md, paddingVertical: 4, borderRadius: borderRadius.full, marginTop: spacing.sm },
  planText: { fontSize: 12, fontWeight: "600" },
  card: { borderRadius: borderRadius.lg, marginBottom: spacing.md, overflow: "hidden" },
  row: { flexDirection: "row", alignItems: "center", padding: spacing.lg, gap: spacing.md },
  rowText: { flex: 1, fontSize: 16 },
  planLabel: { fontSize: 13, fontWeight: "500" },
  signOutRow: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: spacing.sm, padding: spacing.lg, marginTop: spacing.md },
  signOutText: { fontSize: 16, fontWeight: "500" },
});
