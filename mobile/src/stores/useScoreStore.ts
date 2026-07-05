import { create } from "zustand";

interface DailyScore {
  date: string;
  productivity: number;
  focus: number;
  energy: number;
  stability: number;
  overallScore: number;
  deepWorkHours: number;
  fragmentationIndex: number;
  scoreExplanation?: string;
}

interface ScoreState {
  scores: Record<string, DailyScore>;
  setScore: (date: string, score: DailyScore) => void;
  getScore: (date: string) => DailyScore | null;
}

export const useScoreStore = create<ScoreState>((set, get) => ({
  scores: {},
  setScore: (date, score) =>
    set((state) => ({ scores: { ...state.scores, [date]: score } })),
  getScore: (date) => get().scores[date] ?? null,
}));
