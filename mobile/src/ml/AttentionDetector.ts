export interface AttentionInput {
  appCategory: number;
  sessionDuration: number;
  switchesLast5Min: number;
  notificationsLast5Min: number;
  timeSinceLastBreak: number;
  isDeepWorkApp: number;
  hourWeight: number;
  calendarConflict: number;
}

export interface AttentionResult {
  focusClass: 0 | 1 | 2;
  focusScore: number;
  label: "low" | "medium" | "high";
}

export class AttentionDetector {
  private isLoaded = false;

  async load(): Promise<void> {
    this.isLoaded = true;
  }

  predict(input: AttentionInput): AttentionResult {
    const normalizedDur = Math.min(input.sessionDuration / 3600, 1);
    const switchPenalty = (input.switchesLast5Min / 10) * 20;
    const notifPenalty = (input.notificationsLast5Min / 8) * 15;
    const deepBonus = input.isDeepWorkApp ? 20 : 0;
    const hourBonus = input.hourWeight * 15;

    const raw = normalizedDur * 30 - switchPenalty - notifPenalty + deepBonus + hourBonus;
    const focusScore = Math.max(0, Math.min(100, raw));

    let focusClass: 0 | 1 | 2;
    let label: "low" | "medium" | "high";

    if (focusScore >= 70) {
      focusClass = 2;
      label = "high";
    } else if (focusScore >= 30) {
      focusClass = 1;
      label = "medium";
    } else {
      focusClass = 0;
      label = "low";
    }

    return { focusClass, focusScore, label };
  }
}
