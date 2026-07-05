import * as Calendar from "expo-calendar";
import { useTimelineStore, type ActivityBlock } from "@/stores/useTimelineStore";
import { getCurrentLocationName } from "./locationCollector";

const KEYWORD_MAP: Record<string, string> = {
  réunion: "meeting",
  meeting: "meeting",
  reunion: "meeting",
  sprint: "meeting",
  standup: "meeting",
  call: "meeting",
  visio: "meeting",
  déjeuner: "meal",
  diner: "meal",
  repas: "meal",
  lunch: "meal",
  café: "break",
  cafe: "break",
  pause: "break",
  break: "break",
  sport: "exercise",
  gym: "exercise",
  running: "exercise",
  vélo: "exercise",
  velo: "exercise",
  yoga: "exercise",
  trajet: "commute",
  transport: "commute",
  commute: "commute",
  film: "entertainment",
  série: "entertainment",
  serie: "entertainment",
  divertissement: "entertainment",
};

function guessActivityType(title: string): string {
  const lower = title.toLowerCase();
  for (const [keyword, type] of Object.entries(KEYWORD_MAP)) {
    if (lower.includes(keyword)) return type;
  }
  return "meeting";
}

function guessAttentionType(activityType: string): string {
  const focused = ["deep_work", "meeting", "exercise"];
  return focused.includes(activityType) ? "focus" : "neutral";
}

function generateId() {
  return "cal_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

async function requestPermission(): Promise<boolean> {
  const { status } = await Calendar.requestCalendarPermissionsAsync();
  return status === "granted";
}

export async function syncCalendarToTimeline(dateStr: string): Promise<number> {
  const granted = await requestPermission();
  if (!granted) return 0;

  const state = useTimelineStore.getState();
  const existingBlocks = state.blocks[dateStr] ?? [];
  const existingEventIds = new Set(
    existingBlocks.filter((b: ActivityBlock) => b.calendarEventId).map((b: ActivityBlock) => b.calendarEventId)
  );

  const startDate = new Date(`${dateStr}T00:00:00`);
  const endDate = new Date(`${dateStr}T23:59:59`);

  const calendars = await Calendar.getCalendarsAsync(Calendar.EntityTypes.EVENT);
  const sourceCalendars = calendars.filter((cal) => cal.allowsModifications);

  let addedCount = 0;

  for (const cal of sourceCalendars) {
    const events = await Calendar.getEventsAsync([cal.id], startDate, endDate);

    for (const event of events) {
      if (!event.startDate || !event.endDate) continue;
      if (event.allDay) continue;
      if (existingEventIds.has(event.id)) continue;

      const startMs = new Date(event.startDate as string).getTime();
      const endMs = new Date(event.endDate as string).getTime();
      const durationSec = Math.round((endMs - startMs) / 1000);
      if (durationSec <= 0) continue;

      const title = event.title ?? "Événement";
      const activityType = guessActivityType(title);
      const locationName = event.location ?? await getCurrentLocationName();

      const block: ActivityBlock = {
        id: generateId(),
        calendarEventId: event.id,
        activityType,
        attentionType: guessAttentionType(activityType),
        startTime: typeof event.startDate === "string" ? event.startDate : (event.startDate as Date).toISOString(),
        endTime: typeof event.endDate === "string" ? event.endDate : (event.endDate as Date).toISOString(),
        durationSeconds: durationSec,
        focusScore: 50,
        confidence: 0.6,
        sourceApps: [],
        apps: [],
        isManual: false,
        location: locationName ?? undefined,
        notes: title,
      };

      useTimelineStore.getState().addBlock(dateStr, block);
      addedCount++;
    }
  }

  return addedCount;
}
