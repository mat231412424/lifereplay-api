import { useState } from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert, KeyboardAvoidingView, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { useTheme } from "@/theme/ThemeProvider";
import { spacing, borderRadius } from "@/theme/tokens";
import { useAuthStore } from "@/stores/useAuthStore";

export default function SignInScreen({ navigation }: any) {
  const { colors: c } = useTheme();
  const signIn = useAuthStore((s) => s.signIn);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignIn = async () => {
    if (!email || !password) return;
    setLoading(true);
    const err = await signIn(email, password);
    setLoading(false);
    if (err) Alert.alert("Erreur", err);
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: c.background }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.content}>
        <Ionicons name="sparkles" size={48} color={c.primary} />
        <Text style={[styles.title, { color: c.text }]}>LifeReplay</Text>
        <Text style={[styles.subtitle, { color: c.textSecondary }]}>
          Connecte-toi pour retrouver ton historique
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
        <TextInput
          style={[styles.input, { backgroundColor: c.surface, color: c.text, borderColor: c.border }]}
          placeholder="Mot de passe"
          placeholderTextColor={c.textTertiary}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          style={[styles.button, { backgroundColor: c.primary, opacity: loading ? 0.6 : 1 }]}
          onPress={handleSignIn}
          disabled={loading}
        >
          <Text style={styles.buttonText}>{loading ? "Connexion..." : "Se connecter"}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("ForgotPassword")}>
          <Text style={[styles.link, { color: c.textSecondary }]}>Mot de passe oublié ?</Text>
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity onPress={() => navigation.navigate("SignUp")}>
          <Text style={[styles.link, { color: c.primary }]}>
            Pas encore de compte ? <Text style={{ fontWeight: "600" }}>S'inscrire</Text>
          </Text>
        </TouchableOpacity>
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
  button: { width: "100%", padding: spacing.lg, borderRadius: borderRadius.md, alignItems: "center", marginTop: spacing.sm },
  buttonText: { color: "#FFF", fontSize: 16, fontWeight: "600" },
  link: { fontSize: 14, marginTop: spacing.lg, textAlign: "center" },
  divider: { height: 1, width: "60%", backgroundColor: "#E6E5E0", marginVertical: spacing.xl },
});
