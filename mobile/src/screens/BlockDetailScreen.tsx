import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { useTheme } from "@/theme/ThemeProvider";
import { spacing, borderRadius } from "@/theme/tokens";

export default function BlockDetailScreen({ route, navigation }: any) {
  const { colors: c } = useTheme();
  const blockId = route.params?.blockId ?? "inconnu";

  return (
    <View style={[styles.container, { backgroundColor: c.background }]}>
      <Text style={[styles.title, { color: c.text }]}>Détail du bloc</Text>
      <Text style={[styles.id, { color: c.textSecondary }]}>ID: {blockId}</Text>
      <TouchableOpacity
        style={[styles.button, { backgroundColor: c.primary }]}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.buttonText}>Retour</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: spacing.xl },
  title: { fontSize: 22, fontWeight: "600" },
  id: { fontSize: 14, marginTop: spacing.sm },
  button: { paddingHorizontal: spacing.xxl, paddingVertical: spacing.md, borderRadius: borderRadius.md, marginTop: spacing.xl },
  buttonText: { color: "#FFF", fontSize: 16, fontWeight: "600" },
});
