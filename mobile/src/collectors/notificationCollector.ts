import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import { useNotificationStore, type NotificationEvent } from "@/stores/useNotificationStore";

function generateId() {
  return "notif_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function extractAppName(request: Notifications.NotificationRequest): string {
  try {
    const data = request.content.data;
    if (data && typeof data === "object" && "app" in data) return String(data.app);
  } catch {}
  return request.content.title ?? "Inconnue";
}

export async function requestNotificationPermission(): Promise<boolean> {
  const { status } = await Notifications.requestPermissionsAsync();
  return status === "granted";
}

export async function collectDeliveredNotifications(): Promise<void> {
  const granted = await requestNotificationPermission();
  if (!granted) return;

  if (Platform.OS === "ios") {
    const delivered = await Notifications.getPresentedNotificationsAsync();
    const events: NotificationEvent[] = delivered.map((n) => ({
      id: generateId(),
      appName: extractAppName(n.request),
      receivedAt: new Date().toISOString(),
    }));
    useNotificationStore.getState().setEvents(events);
  }
}

export function setupNotificationListener(): () => void {
  const subscription = Notifications.addNotificationReceivedListener((notification) => {
    const event: NotificationEvent = {
      id: generateId(),
      appName: extractAppName(notification.request),
      receivedAt: new Date().toISOString(),
    };
    useNotificationStore.getState().addEvent(event);
  });

  return () => subscription.remove();
}

export function getInterruptionSummary() {
  const state = useNotificationStore.getState();
  const topApps = Object.entries(state.appsCount)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  const total = state.totalToday;

  if (total === 0) return null;

  return {
    total,
    topApps,
    insight:
      total > 20
        ? "Beaucoup de notifications aujourd'hui"
        : total > 10
          ? "Interruptions modérées"
          : "Peu d'interruptions",
  };
}
