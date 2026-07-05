import { create } from "zustand";

interface Insight {
  id: string;
  insightType: string;
  category: string;
  title: string;
  body: string;
  isActionable: boolean;
  confidence: number;
}

interface InsightState {
  insights: Insight[];
  dailyInsight: Insight | null;
  setDailyInsight: (insight: Insight) => void;
  setInsights: (insights: Insight[]) => void;
  rateInsight: (id: string, rating: "helpful" | "not_helpful") => void;
}

export const useInsightStore = create<InsightState>((set) => ({
  insights: [],
  dailyInsight: null,
  setDailyInsight: (insight) => set({ dailyInsight: insight }),
  setInsights: (insights) => set({ insights }),
  rateInsight: (id, rating) =>
    set((state) => ({
      insights: state.insights.map((i) =>
        i.id === id ? { ...i, rating } : i
      ),
    })),
}));
