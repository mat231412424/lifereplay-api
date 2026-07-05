import { create } from "zustand";

export interface NotificationEvent {
  id: string;
  appName: string;
  receivedAt: string;
}

interface NotificationState {
  events: NotificationEvent[];
  totalToday: number;
  appsCount: Record<string, number>;
  lastCollected: string | null;
  setEvents: (events: NotificationEvent[]) => void;
  addEvent: (event: NotificationEvent) => void;
  resetToday: () => void;
}

export const useNotificationStore = create<NotificationState>((set) => ({
  events: [],
  totalToday: 0,
  appsCount: {},
  lastCollected: null,
  setEvents: (events) =>
    set({
      events,
      totalToday: events.length,
      appsCount: events.reduce((acc, e) => {
        acc[e.appName] = (acc[e.appName] ?? 0) + 1;
        return acc;
      }, {} as Record<string, number>),
      lastCollected: new Date().toISOString(),
    }),
  addEvent: (event) =>
    set((state) => ({
      events: [...state.events, event],
      totalToday: state.totalToday + 1,
      appsCount: {
        ...state.appsCount,
        [event.appName]: (state.appsCount[event.appName] ?? 0) + 1,
      },
    })),
  resetToday: () => set({ events: [], totalToday: 0, appsCount: {}, lastCollected: null }),
}));
