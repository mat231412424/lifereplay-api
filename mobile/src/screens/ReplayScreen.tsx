import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { useTheme } from "@/theme/ThemeProvider";
import { spacing, borderRadius } from "@/theme/tokens";
import { useTimelineStore } from "@/stores/useTimelineStore";

function ReplayBlock({ block, index }: { block: any; index: number }) {
  const { colors: c } = useTheme();
  const startTime = new Date(block.startTime ?? Date.now());
  const endTime = new Date(block.endTime ?? Date.now());
  const timeStr = `${startTime.getHours().toString().padStart(2, "0")}:${startTime.getMinutes().toString().padStart(2, "0")} - ${endTime.getHours().toString().padStart(2, "0")}:${endTime.getMinutes().toString().padStart(2, "0")}`;

  const score = block.focusScore ?? 0;
  const focusEmoji = score >= 70 ? "🟢" : score >= 40 ? "🟡" : "🔴";
  const activityType = block.activityType ?? "unknown";
  const sourceApps: string[] = block.sourceApps ?? [];
  const appUsages: { name: string; durationMinutes: number }[] = block.apps ?? [];
  const locationName = block.location;

  return (
    <View style={[replayStyles.block, { borderLeftColor: c.primary }]}>
      <View style={replayStyles.timeColumn}>
        <View style={[replayStyles.dot, { backgroundColor: c.primary }]} />
        {index > 0 && <View style={[replayStyles.line, { backgroundColor: c.border }]} />}
      </View>
      <View style={replayStyles.content}>
        <Text style={[replayStyles.time, { color: c.textTertiary }]}>{timeStr}</Text>
        <View style={replayStyles.row}>
          <Ionicons
            name={activityType === "deep_work" ? "code-slash" : "ellipse"}
            size={18}
            color={c.primary}
          />
          <Text style={[replayStyles.activity, { color: c.text }]}>
            {activityType.replace("_", " ")}
          </Text>
        </View>
        <Text style={[replayStyles.focus, { color: c.textSecondary }]}>
          {focusEmoji} Focus {score}%
        </Text>
        <Text style={[replayStyles.duration, { color: c.textTertiary }]}>
          {Math.round((block.durationSeconds ?? 0) / 60)} min
        </Text>
        {locationName && (
          <View style={[replayStyles.locationRow, { gap: replayStyles.locationRow.gap ?? spacing.xs }]}>
            <Ionicons name="location-outline" size={12} color={c.textTertiary} />
            <Text style={[replayStyles.locationText, { color: c.textTertiary }]}>{locationName}</Text>
          </View>
        )}
        {appUsages.length > 0 && (
          <View style={replayStyles.apps}>
            {appUsages.map((app, i) => (
              <View key={i} style={[replayStyles.appTag, { backgroundColor: c.surfaceSecondary }]}>
                <Text style={[replayStyles.appTagText, { color: c.textSecondary }]}>
                  {app.name} · {app.durationMinutes}min
                </Text>
              </View>
            ))}
          </View>
        )}
        {appUsages.length === 0 && sourceApps.length > 0 && (
          <View style={replayStyles.apps}>
            {sourceApps.map((app, i) => (
              <View key={i} style={[replayStyles.appTag, { backgroundColor: c.surfaceSecondary }]}>
                <Text style={[replayStyles.appTagText, { color: c.textSecondary }]}>{app}</Text>
              </View>
            ))}
          </View>
        )}
      </View>
    </View>
  );
}

export default function ReplayScreen({ route, navigation }: any) {
  const { colors: c } = useTheme();
  const date = route.params?.date;
  const blocksMap = useTimelineStore((s) => s.blocks);
  const blocks = date ? blocksMap[date] ?? [] : [];

  return (
    <ScrollView style={[replayStyles.container, { backgroundColor: c.background }]}>
      <View style={replayStyles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={24} color={c.text} />
        </TouchableOpacity>
        <Text style={[replayStyles.title, { color: c.text }]}>
          {new Date(date).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })}
        </Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={replayStyles.controls}>
        <TouchableOpacity style={[replayStyles.controlBtn, { backgroundColor: c.surface }]}>
          <Ionicons name="play" size={20} color={c.primary} />
          <Text style={[replayStyles.controlText, { color: c.primary }]}>Rejouer</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[replayStyles.controlBtn, { backgroundColor: c.surface }]}>
          <Ionicons name="git-compare" size={20} color={c.primary} />
          <Text style={[replayStyles.controlText, { color: c.primary }]}>Comparer</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[replayStyles.controlBtn, { backgroundColor: c.surface }]}>
          <Ionicons name="analytics" size={20} color={c.primary} />
          <Text style={[replayStyles.controlText, { color: c.primary }]}>Analyser</Text>
        </TouchableOpacity>
      </View>

      {blocks.map((block, index) => (
        <ReplayBlock key={block.id} block={block} index={index} />
      ))}

      {blocks.length === 0 && (
        <View style={[replayStyles.empty, { backgroundColor: c.surface }]}>
          <Ionicons name="film-outline" size={48} color={c.textTertiary} />
          <Text style={[replayStyles.emptyText, { color: c.textSecondary }]}>
            Aucune donnee pour cette journee
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const replayStyles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: spacing.lg, paddingTop: spacing.xxxl },
  title: { fontSize: 16, fontWeight: "600", textTransform: "capitalize" },
  controls: { flexDirection: "row", gap: spacing.sm, paddingHorizontal: spacing.lg, marginBottom: spacing.lg },
  controlBtn: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: spacing.xs, padding: spacing.md, borderRadius: borderRadius.md },
  controlText: { fontSize: 12, fontWeight: "500" },
  block: { flexDirection: "row", paddingHorizontal: spacing.lg, marginBottom: spacing.md },
  timeColumn: { width: 20, alignItems: "center" },
  dot: { width: 12, height: 12, borderRadius: 6, marginTop: 4 },
  line: { width: 2, flex: 1 },
  content: { flex: 1, marginLeft: spacing.md },
  time: { fontSize: 12 },
  row: { flexDirection: "row", alignItems: "center", gap: spacing.sm, marginTop: spacing.xs },
  activity: { fontSize: 16, fontWeight: "600", textTransform: "capitalize" },
  focus: { fontSize: 14, marginTop: spacing.xs },
  duration: { fontSize: 12, marginTop: 2 },
  locationRow: { flexDirection: "row", alignItems: "center", gap: spacing.xs, marginTop: spacing.xs },
  locationText: { fontSize: 11 },
  apps: { flexDirection: "row", flexWrap: "wrap", gap: spacing.xs, marginTop: spacing.sm },
  appTag: { paddingHorizontal: spacing.sm, paddingVertical: 2, borderRadius: borderRadius.sm },
  appTagText: { fontSize: 12 },
  empty: { margin: spacing.xl, padding: spacing.xxl, borderRadius: borderRadius.lg, alignItems: "center", gap: spacing.md },
  emptyText: { fontSize: 14 },
});
