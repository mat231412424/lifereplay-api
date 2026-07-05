import { useState } from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert, KeyboardAvoidingView, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { useTheme } from "@/theme/ThemeProvider";
import { spacing, borderRadius } from "@/theme/tokens";
import { useAuthStore } from "@/stores/useAuthStore";

export default function ForgotPasswordScreen({ navigation }: any) {
  const { colors: c } = useTheme();
  const forgotPassword = useAuthStore((s) => s.forgotPassword);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleReset = async () => {
    if (!email) return;
    setLoading(true);
    const err = await forgotPassword(email);
    setLoading(false);
    if (err) {
      Alert.alert("Erreur", err);
    } else {
      setSent(true);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: c.background }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.content}>
        <Ionicons name="lock-open-outline" size={48} color={c.primary} />
        <Text style={[styles.title, { color: c.text }]}>Mot de passe oublié</Text>

        {sent ? (
          <>
            <Ionicons name="mail-outline" size={40} color={c.success} style={{ marginTop: spacing.xxl }} />
            <Text style={[styles.successText, { color: c.text }]}>
              Email envoyé ! Vérifie ta boîte de réception (et les spams) pour réinitialiser ton mot de passe.
            </Text>
            <TouchableOpacity
              style={[styles.button, { backgroundColor: c.primary }]}
              onPress={() => navigation.navigate("SignIn")}
            >
              <Text style={styles.buttonText}>Retour à la connexion</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <Text style={[styles.subtitle, { color: c.textSecondary }]}>
              Saisis ton email, on t'envoie un lien de réinitialisation.
            </Text>

            <TextInput
              style={[styles.input, { backgroundColor: c.surface, color: c.text, borderColor: c.border }]}
              placeholder="Email"
              placeholderTextColor={c.textTertiary}
              autoCapitalize="none"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />

            <TouchableOpacity
              style={[styles.button, { backgroundColor: c.primary, opacity: loading ? 0.6 : 1 }]}
              onPress={handleReset}
              disabled={loading}
            >
              <Text style={styles.buttonText}>{loading ? "Envoi..." : "Envoyer le lien"}</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate("SignIn")}>
              <Text style={[styles.link, { color: c.primary }]}>Retour à la connexion</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, justifyContent: "center", alignItems: "center", padding: spacing.xxl },
  title: { fontSize: 28, fontWeight: "700", marginTop: spacing.md },
  subtitle: { fontSize: 14, marginTop: spacing.sm, textAlign: "center", marginBottom: spacing.xxl },
  input: { width: "100%", borderWidth: 1, borderRadius: borderRadius.md, padding: spacing.lg, fontSize: 16, marginBottom: spacing.md },
  button: { width: "100%", padding: spacing.lg, borderRadius: borderRadius.md, alignItems: "center", marginTop: spacing.md },
  buttonText: { color: "#FFF", fontSize: 16, fontWeight: "600" },
  link: { fontSize: 14, marginTop: spacing.xl, textAlign: "center" },
  successText: { fontSize: 14, textAlign: "center", lineHeight: 20, marginTop: spacing.lg, marginBottom: spacing.xxl },
});
