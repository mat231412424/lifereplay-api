import { useState } from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert, KeyboardAvoidingView, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { useTheme } from "@/theme/ThemeProvider";
import { spacing, borderRadius } from "@/theme/tokens";
import { useAuthStore } from "@/stores/useAuthStore";

export default function SignUpScreen({ navigation }: any) {
  const { colors: c } = useTheme();
  const signUp = useAuthStore((s) => s.signUp);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    if (!name || !email || !password) return;
    if (password.length < 6) {
      Alert.alert("Erreur", "Le mot de passe doit faire au moins 6 caractères");
      return;
    }
    setLoading(true);
    const err = await signUp(email, password, name);
    setLoading(false);
    if (err) {
      Alert.alert("Erreur", err);
    } else {
      Alert.alert(
        "Inscription réussie !",
        "Vérifie ta boîte mail pour confirmer ton adresse email.",
        [{ text: "OK", onPress: () => navigation.navigate("SignIn") }]
      );
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: c.background }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.content}>
        <Ionicons name="person-add-outline" size={48} color={c.primary} />
        <Text style={[styles.title, { color: c.text }]}>Créer un compte</Text>
        <Text style={[styles.subtitle, { color: c.textSecondary }]}>
          Rejoins LifeReplay et découvre tes patterns
        </Text>

        <TextInput
          style={[styles.input, { backgroundColor: c.surface, color: c.text, borderColor: c.border }]}
          placeholder="Prénom"
          placeholderTextColor={c.textTertiary}
          autoCapitalize="words"
          value={name}
          onChangeText={setName}
        />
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
          placeholder="Mot de passe (6 caractères min)"
          placeholderTextColor={c.textTertiary}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          style={[styles.button, { backgroundColor: c.primary, opacity: loading ? 0.6 : 1 }]}
          onPress={handleSignUp}
          disabled={loading}
        >
          <Text style={styles.buttonText}>{loading ? "Inscription..." : "Créer mon compte"}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("SignIn")}>
          <Text style={[styles.link, { color: c.primary }]}>
            Déjà un compte ? <Text style={{ fontWeight: "600" }}>Se connecter</Text>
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
  link: { fontSize: 14, marginTop: spacing.xl, textAlign: "center" },
});
