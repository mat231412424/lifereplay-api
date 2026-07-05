import { useState, useEffect } from "react";
import {
  View, Text, TextInput, ScrollView, TouchableOpacity, StyleSheet, Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { useTheme } from "@/theme/ThemeProvider";
import { spacing, borderRadius } from "@/theme/tokens";
import { useTimelineStore, type AppUsage } from "@/stores/useTimelineStore";
import { getCurrentLocationName } from "@/collectors/locationCollector";

const ACTIVITIES = [
  { id: "deep_work", icon: "code-slash", label: "Travail profond" },
  { id: "meeting", icon: "people", label: "Réunion" },
  { id: "distraction", icon: "phone-portrait", label: "Distraction" },
  { id: "social", icon: "chatbubbles", label: "Social" },
  { id: "entertainment", icon: "film", label: "Divertissement" },
  { id: "break", icon: "cafe", label: "Pause" },
  { id: "meal", icon: "restaurant", label: "Repas" },
  { id: "commute", icon: "car", label: "Trajet" },
  { id: "exercise", icon: "fitness", label: "Sport" },
  { id: "sleep", icon: "moon", label: "Sommeil" },
];

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function timeToMinutes(t: string) {
  const p = t.split(":").map(Number);
  return p[0] * 60 + (p[1] ?? 0);
}

function minutesToTime(m: number) {
  const h = Math.floor(m / 60);
  const mn = m % 60;
  return `${h.toString().padStart(2, "0")}:${mn.toString().padStart(2, "0")}`;
}

export default function AddBlockScreen({ navigation, route }: any) {
  const { colors: c, spacing: s, borderRadius: br } = useTheme();
  const selectedDate = route.params?.date ?? new Date().toISOString().split("T")[0];
  const addBlock = useTimelineStore((st) => st.addBlock);

  const [activityType, setActivityType] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [focusScore, setFocusScore] = useState("70");
  const [apps, setApps] = useState<AppUsage[]>([]);
  const [appName, setAppName] = useState("");
  const [appDuration, setAppDuration] = useState("");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    getCurrentLocationName().then((name) => {
      if (name) setLocation(name);
    });
  }, []);

  const addApp = () => {
    const name = appName.trim();
    const dur = parseInt(appDuration, 10);
    if (!name || !dur || dur <= 0) return;
    setApps([...apps, { name, durationMinutes: dur }]);
    setAppName("");
    setAppDuration("");
  };

  const removeApp = (index: number) => {
    setApps(apps.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    if (!activityType) { Alert.alert("Choisis une activité"); return; }
    const st = startTime || minutesToTime(timeToMinutes(new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })) - timeToMinutes("00:00"));
    const et = endTime || minutesToTime(timeToMinutes(st) + 30);
    const durationSec = (timeToMinutes(et) - timeToMinutes(st)) * 60;
    if (durationSec <= 0) { Alert.alert("L'heure de fin doit être après le début"); return; }

    const block = {
      id: generateId(),
      activityType,
      attentionType: activityType === "distraction" ? "distraction" : "focus",
      startTime: `${selectedDate}T${st}:00`,
      endTime: `${selectedDate}T${et}:00`,
      durationSeconds: durationSec,
      focusScore: Math.min(100, Math.max(0, parseInt(focusScore, 10) || 0)),
      confidence: 1,
      sourceApps: apps.map((a) => a.name),
      apps,
      isManual: true,
      location: location.trim() || undefined,
      notes: notes.trim() || undefined,
    };

    addBlock(selectedDate, block);
    navigation.goBack();
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: c.background }]}>
      <View style={[styles.header, { borderBottomColor: c.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={24} color={c.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: c.text }]}>Ajouter un bloc</Text>
        <TouchableOpacity onPress={handleSave}>
          <Text style={[styles.saveBtn, { color: c.primary }]}>Enregistrer</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={[styles.label, { color: c.textSecondary }]}>Activité</Text>
        <View style={styles.activityGrid}>
          {ACTIVITIES.map((a) => {
            const selected = activityType === a.id;
            return (
              <TouchableOpacity
                key={a.id}
                style={[
                  styles.activityItem,
                  { backgroundColor: c.surface, borderColor: selected ? c.primary : c.border },
                ]}
                onPress={() => setActivityType(a.id)}
              >
                <Ionicons name={a.icon as any} size={20} color={selected ? c.primary : c.textSecondary} />
                <Text style={[styles.activityLabel, { color: selected ? c.primary : c.textSecondary }]}>
                  {a.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <View style={styles.row}>
        <View style={styles.halfField}>
          <Text style={[styles.label, { color: c.textSecondary }]}>Début (HH:MM)</Text>
          <TextInput
            style={[styles.input, { backgroundColor: c.surface, color: c.text, borderColor: c.border }]}
            placeholder="09:00"
            placeholderTextColor={c.textTertiary}
            value={startTime}
            onChangeText={setStartTime}
            keyboardType="numbers-and-punctuation"
            maxLength={5}
          />
        </View>
        <View style={styles.halfField}>
          <Text style={[styles.label, { color: c.textSecondary }]}>Fin (HH:MM)</Text>
          <TextInput
            style={[styles.input, { backgroundColor: c.surface, color: c.text, borderColor: c.border }]}
            placeholder="09:30"
            placeholderTextColor={c.textTertiary}
            value={endTime}
            onChangeText={setEndTime}
            keyboardType="numbers-and-punctuation"
            maxLength={5}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.label, { color: c.textSecondary }]}>Focus (0-100)</Text>
        <TextInput
          style={[styles.input, { backgroundColor: c.surface, color: c.text, borderColor: c.border }]}
          placeholder="70"
          placeholderTextColor={c.textTertiary}
          value={focusScore}
          onChangeText={setFocusScore}
          keyboardType="number-pad"
          maxLength={3}
        />
      </View>

      <View style={styles.section}>
        <Text style={[styles.label, { color: c.textSecondary }]}>Lieu (optionnel)</Text>
        <TextInput
          style={[styles.input, { backgroundColor: c.surface, color: c.text, borderColor: c.border }]}
          placeholder="Détecté automatiquement..."
          placeholderTextColor={c.textTertiary}
          value={location}
          onChangeText={setLocation}
        />
      </View>

      <View style={styles.section}>
        <Text style={[styles.label, { color: c.textSecondary }]}>Apps utilisées</Text>
        <View style={styles.addAppRow}>
          <TextInput
            style={[styles.appInput, { backgroundColor: c.surface, color: c.text, borderColor: c.border }]}
            placeholder="Nom de l'app"
            placeholderTextColor={c.textTertiary}
            value={appName}
            onChangeText={setAppName}
          />
          <TextInput
            style={[styles.durInput, { backgroundColor: c.surface, color: c.text, borderColor: c.border }]}
            placeholder="min"
            placeholderTextColor={c.textTertiary}
            value={appDuration}
            onChangeText={setAppDuration}
            keyboardType="number-pad"
          />
          <TouchableOpacity style={[styles.addBtn, { backgroundColor: c.primary }]} onPress={addApp}>
            <Ionicons name="add" size={20} color="#FFF" />
          </TouchableOpacity>
        </View>
        {apps.map((app, i) => (
          <View key={i} style={[styles.appItem, { backgroundColor: c.surfaceSecondary }]}>
            <Ionicons name="logo-apple" size={16} color={c.textSecondary} />
            <Text style={[styles.appItemName, { color: c.text }]}>{app.name}</Text>
            <Text style={[styles.appItemDur, { color: c.textTertiary }]}>{app.durationMinutes} min</Text>
            <TouchableOpacity onPress={() => removeApp(i)}>
              <Ionicons name="close-circle" size={20} color={c.error} />
            </TouchableOpacity>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={[styles.label, { color: c.textSecondary }]}>Notes (optionnel)</Text>
        <TextInput
          style={[styles.textArea, { backgroundColor: c.surface, color: c.text, borderColor: c.border }]}
          placeholder="Commentaire..."
          placeholderTextColor={c.textTertiary}
          value={notes}
          onChangeText={setNotes}
          multiline
          numberOfLines={3}
        />
      </View>

      <TouchableOpacity style={[styles.saveBottom, { backgroundColor: c.primary }]} onPress={handleSave}>
        <Ionicons name="checkmark-circle" size={20} color="#FFF" />
        <Text style={styles.saveBottomText}>Enregistrer le bloc</Text>
      </TouchableOpacity>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row", justifyContent: "space-between", alignItems: "center",
    paddingHorizontal: spacing.lg, paddingTop: spacing.xxxl, paddingBottom: spacing.md,
    borderBottomWidth: 1,
  },
  headerTitle: { fontSize: 17, fontWeight: "600" },
  saveBtn: { fontSize: 16, fontWeight: "600" },
  section: { paddingHorizontal: spacing.lg, paddingTop: spacing.lg },
  label: { fontSize: 13, fontWeight: "500", marginBottom: spacing.sm, textTransform: "uppercase", letterSpacing: 0.5 },
  activityGrid: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  activityItem: {
    flexDirection: "row", alignItems: "center", gap: spacing.xs,
    paddingHorizontal: spacing.md, paddingVertical: spacing.sm,
    borderRadius: borderRadius.md, borderWidth: 1.5,
  },
  activityLabel: { fontSize: 13, fontWeight: "500" },
  row: { flexDirection: "row", gap: spacing.md, paddingHorizontal: spacing.lg, paddingTop: spacing.lg },
  halfField: { flex: 1 },
  input: {
    borderWidth: 1, borderRadius: borderRadius.md, paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm, fontSize: 16,
  },
  addAppRow: { flexDirection: "row", gap: spacing.sm, alignItems: "center" },
  appInput: { flex: 1, borderWidth: 1, borderRadius: borderRadius.md, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, fontSize: 14 },
  durInput: { width: 60, borderWidth: 1, borderRadius: borderRadius.md, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, fontSize: 14, textAlign: "center" },
  addBtn: { width: 36, height: 36, borderRadius: 18, justifyContent: "center", alignItems: "center" },
  appItem: {
    flexDirection: "row", alignItems: "center", gap: spacing.sm,
    padding: spacing.sm, borderRadius: borderRadius.sm, marginTop: spacing.xs,
  },
  appItemName: { flex: 1, fontSize: 14 },
  appItemDur: { fontSize: 13, marginRight: spacing.xs },
  textArea: { borderWidth: 1, borderRadius: borderRadius.md, padding: spacing.md, fontSize: 14, minHeight: 72, textAlignVertical: "top" },
  saveBottom: {
    flexDirection: "row", alignItems: "center", justifyContent: "center", gap: spacing.sm,
    margin: spacing.lg, padding: spacing.md, borderRadius: borderRadius.md,
  },
  saveBottomText: { color: "#FFF", fontSize: 16, fontWeight: "600" },
});
