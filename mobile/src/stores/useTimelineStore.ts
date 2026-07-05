import { create } from "zustand";

export interface AppUsage {
  name: string;
  durationMinutes: number;
}

export interface ActivityBlock {
  id: string;
  calendarEventId?: string;
  activityType: string;
  attentionType: string;
  startTime: string;
  endTime: string;
  durationSeconds: number;
  focusScore: number;
  confidence: number;
  sourceApps: string[];
  apps: AppUsage[];
  isManual: boolean;
  location?: string;
  notes?: string;
}

interface TimelineState {
  blocks: Record<string, ActivityBlock[]>;
  selectedDate: string;
  isLoading: boolean;
  setSelectedDate: (date: string) => void;
  setBlocks: (date: string, blocks: ActivityBlock[]) => void;
  addBlock: (date: string, block: ActivityBlock) => void;
  removeBlock: (date: string, blockId: string) => void;
  updateBlock: (blockId: string, updates: Partial<ActivityBlock>) => void;
}

export const useTimelineStore = create<TimelineState>((set) => ({
  blocks: {},
  selectedDate: new Date().toISOString().split("T")[0],
  isLoading: false,
  setSelectedDate: (date) => set({ selectedDate: date }),
  setBlocks: (date, blocks) =>
    set((state) => ({ blocks: { ...state.blocks, [date]: blocks } })),
  addBlock: (date, block) =>
    set((state) => {
      const existing = state.blocks[date] ?? [];
      return { blocks: { ...state.blocks, [date]: [...existing, block] } };
    }),
  removeBlock: (date, blockId) =>
    set((state) => {
      const existing = state.blocks[date] ?? [];
      return { blocks: { ...state.blocks, [date]: existing.filter((b) => b.id !== blockId) } };
    }),
  updateBlock: (blockId, updates) =>
    set((state) => {
      const newBlocks = { ...state.blocks };
      for (const date in newBlocks) {
        newBlocks[date] = newBlocks[date].map((b) =>
          b.id === blockId ? { ...b, ...updates } : b
        );
      }
      return { blocks: newBlocks };
    }),
}));
