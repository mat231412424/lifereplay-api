import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform } from "react-native";
import { useEffect } from "react";
import { Ionicons } from "@expo/vector-icons";

import { useTheme } from "@/theme/ThemeProvider";
import { spacing, borderRadius } from "@/theme/tokens";
import { useTimelineStore, ActivityBlock } from "@/stores/useTimelineStore";
import { useScoreStore } from "@/stores/useScoreStore";
import { useInsightStore } from "@/stores/useInsightStore";
import { useNotificationStore } from "@/stores/useNotificationStore";
import { syncCalendarToTimeline } from "@/collectors/calendarCollector";
import { collectDeliveredNotifications, setupNotificationListener, getInterruptionSummary } from "@/collectors/notificationCollector";

function FocusBar({ score }: { score: number }) {
  const { colors: c } = useTheme();
  const barColor = score >= 70 ? c.focusHigh : score >= 40 ? c.focusMedium : c.focusLow;
  return (
    <View style={[dashStyles.focusBarBg, { backgroundColor: c.surfaceSecondary }]}>
      <View style={[dashStyles.focusBarFill, { width: `${score}%`, backgroundColor: barColor }]} />
    </View>
  );
}

function TimelineBlock({ block }: { block: ActivityBlock }) {
  const { colors: c } = useTheme();
  const icons: Record<string, keyof typeof Ionicons.glyphMap> = {
    deep_work: "code-slash",
    meeting: "people",
    distraction: "phone-portrait",
    break: "cafe",
    social: "chatbubbles",
    entertainment: "film",
    commute: "car",
    meal: "restaurant",
    sleep: "moon",
    exercise: "fitness",
  };

  const startTime = new Date(block.startTime);
  const timeStr = `${startTime.getHours().toString().padStart(2, "0")}:${startTime.getMinutes().toString().padStart(2, "0")}`;

  return (
    <View style={[dashStyles.block, { borderLeftColor: c.primary }]}>
      <Text style={[dashStyles.blockTime, { color: c.textTertiary }]}>{timeStr}</Text>
      <View style={dashStyles.blockContent}>
        <View style={dashStyles.blockHeader}>
          <Ionicons name={icons[block.activityType] ?? "ellipse"} size={16} color={c.primary} />
          <Text style={[dashStyles.blockTitle, { color: c.text }]}>
            {block.activityType.replace("_", " ")}
          </Text>
        </View>
        {block.notes && !block.isManual && (
          <Text style={[dashStyles.blockApps, { color: c.textSecondary }]}>
            {block.notes}
          </Text>
        )}
        {block.location && (
          <View style={{ flexDirection: "row", alignItems: "center", gap: 4, marginTop: 2 }}>
            <Ionicons name="location-outline" size={10} color={c.textTertiary} />
            <Text style={[dashStyles.blockApps, { color: c.textTertiary }]}>{block.location}</Text>
          </View>
        )}
        {block.sourceApps.length > 0 && (
          <Text style={[dashStyles.blockApps, { color: c.textSecondary }]}>
            {block.sourceApps.join(" · ")}
          </Text>
        )}
        <FocusBar score={block.focusScore} />
      </View>
    </View>
  );
}

function ScoreRing({ score, label, color }: { score: number; label: string; color: string }) {
  return (
    <View style={dashStyles.scoreItem}>
      <View style={[dashStyles.scoreCircle, { borderColor: color, borderWidth: 3 }]}>
        <Text style={[dashStyles.scoreValue, { color }]}>{score}</Text>
      </View>
      <Text style={{ fontSize: 12, color: "#6B6B6B", marginTop: 4 }}>{label}</Text>
    </View>
  );
}

export default function DashboardScreen({ navigation }: any) {
  const { colors: c, mode } = useTheme();
  const selectedDate = useTimelineStore((s) => s.selectedDate);
  const blocksMap = useTimelineStore((s) => s.blocks);
  const blocks = blocksMap[selectedDate] ?? [];
  const score = useScoreStore((s) => s.getScore(selectedDate));
  const dailyInsight = useInsightStore((s) => s.dailyInsight);

  const notifTotal = useNotificationStore((s) => s.totalToday);
  const notifInsight = getInterruptionSummary();

  useEffect(() => {
    syncCalendarToTimeline(selectedDate);
    collectDeliveredNotifications();
    const cleanup = setupNotificationListener();
    return cleanup;
  }, []);

  return (
    <ScrollView style={[dashStyles.container, { backgroundColor: c.background }]}>
      <View style={dashStyles.header}>
        <Text style={[dashStyles.greeting, { color: c.text }]}>Bonjour</Text>
        <Text style={[dashStyles.date, { color: c.textSecondary }]}>
          {new Date(selectedDate).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })}
        </Text>
      </View>

      {score && (
        <View style={[dashStyles.scoreCard, { backgroundColor: c.surface }]}>
          <Text style={[dashStyles.scoreTitle, { color: c.text }]}>
            Score du jour: {score.overallScore}/100
          </Text>
          <View style={dashStyles.scoreRow}>
            <ScoreRing score={score.productivity} label="Productivite" color={c.scoreProductivity} />
            <ScoreRing score={score.focus} label="Focus" color={c.scoreFocus} />
            <ScoreRing score={score.energy} label="Energie" color={c.scoreEnergy} />
            <ScoreRing score={score.stability} label="Stabilite" color={c.scoreStability} />
          </View>
        </View>
      )}

      {dailyInsight && (
        <TouchableOpacity
          style={[dashStyles.insightCard, { backgroundColor: c.primaryLight }]}
          onPress={() => {}}
        >
          <View style={dashStyles.insightHeader}>
            <Ionicons name="bulb" size={20} color={c.primary} />
            <Text style={[dashStyles.insightTitle, { color: c.primary }]}>
              Insight du jour
            </Text>
          </View>
          <Text style={[dashStyles.insightBody, { color: c.text }]}>
            {dailyInsight.body}
          </Text>
        </TouchableOpacity>
      )}

      {notifInsight && notifInsight.total > 3 && (
        <View style={[dashStyles.insightCard, { backgroundColor: c.surface }]}>
          <View style={dashStyles.insightHeader}>
            <Ionicons name="notifications" size={20} color={c.warning} />
            <Text style={[dashStyles.insightTitle, { color: c.warning }]}>
              Interruptions
            </Text>
          </View>
          <Text style={[dashStyles.insightBody, { color: c.text }]}>
            {notifInsight.total} notification{notifInsight.total > 1 ? "s" : ""} aujourd'hui
          </Text>
          {notifInsight.topApps.length > 0 && (
            <Text style={[dashStyles.blockApps, { color: c.textSecondary, marginTop: 4 }]}>
              {notifInsight.topApps.map(([app, count]) => `${app} (${count})`).join(" · ")}
            </Text>
          )}
        </View>
      )}

      <View style={dashStyles.timelineSection}>
        <View style={dashStyles.timelineHeader}>
          <Text style={[dashStyles.timelineTitle, { color: c.text }]}>Timeline</Text>
          <TouchableOpacity onPress={() => navigation.navigate("Replay", { date: selectedDate })}>
            <Text style={[dashStyles.replayLink, { color: c.primary }]}>Replay</Text>
          </TouchableOpacity>
        </View>

        {blocks.length === 0 ? (
          <View style={[dashStyles.emptyState, { backgroundColor: c.surface }]}>
            <Ionicons name="time-outline" size={40} color={c.textTertiary} />
            <Text style={[dashStyles.emptyText, { color: c.textSecondary }]}>
              Pas encore de donnees pour ce jour
            </Text>
          </View>
        ) : (
          blocks.map((block) => (
            <TouchableOpacity
              key={block.id}
              onPress={() => navigation.navigate("BlockDetail", { blockId: block.id })}
            >
              <TimelineBlock block={block} />
            </TouchableOpacity>
          ))
        )}
      </View>

      <TouchableOpacity
        style={[dashStyles.fab, { backgroundColor: c.primary }]}
        onPress={() => navigation.navigate("AddBlock", { date: selectedDate })}
        activeOpacity={0.8}
      >
        <Ionicons name="add" size={28} color="#FFF" />
      </TouchableOpacity>
    </ScrollView>
  );
}

const dashStyles = StyleSheet.create({
  container: { flex: 1 },
  header: { padding: spacing.xl, paddingTop: spacing.xxxl },
  greeting: { fontSize: 28, fontWeight: "700" },
  date: { fontSize: 14, marginTop: spacing.xs, textTransform: "capitalize" },
  scoreCard: { margin: spacing.xl, padding: spacing.lg, borderRadius: borderRadius.lg },
  scoreTitle: { fontSize: 18, fontWeight: "600", marginBottom: spacing.lg },
  scoreRow: { flexDirection: "row", justifyContent: "space-around" },
  scoreItem: { alignItems: "center" },
  scoreCircle: { width: 60, height: 60, borderRadius: 30, justifyContent: "center", alignItems: "center" },
  scoreValue: { fontSize: 20, fontWeight: "700" },
  insightCard: { margin: spacing.xl, padding: spacing.lg, borderRadius: borderRadius.lg, marginTop: 0 },
  insightHeader: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  insightTitle: { fontSize: 14, fontWeight: "600" },
  insightBody: { fontSize: 14, marginTop: spacing.sm, lineHeight: 20 },
  timelineSection: { padding: spacing.xl, paddingTop: 0 },
  timelineHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: spacing.md },
  timelineTitle: { fontSize: 20, fontWeight: "600" },
  replayLink: { fontSize: 14, fontWeight: "500" },
  block: { flexDirection: "row", marginBottom: spacing.sm, borderLeftWidth: 3, paddingLeft: spacing.md },
  blockTime: { fontSize: 12, width: 36, marginTop: 2 },
  blockContent: { flex: 1 },
  blockHeader: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  blockTitle: { fontSize: 15, fontWeight: "500", textTransform: "capitalize" },
  blockApps: { fontSize: 12, marginTop: 2 },
  focusBarBg: { height: 4, borderRadius: 2, marginTop: spacing.sm },
  focusBarFill: { height: 4, borderRadius: 2 },
  emptyState: { padding: spacing.xxl, borderRadius: borderRadius.lg, alignItems: "center", gap: spacing.md },
  emptyText: { fontSize: 14, textAlign: "center" },
  fab: {
    position: "absolute", bottom: Platform.OS === "ios" ? 100 : 24, right: 24,
    width: 56, height: 56, borderRadius: 28,
    justifyContent: "center", alignItems: "center",
    elevation: 6, shadowColor: "#000", shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25, shadowRadius: 5,
  },
});
