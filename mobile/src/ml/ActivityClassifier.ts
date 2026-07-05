export interface ClassificationInput {
  hourOfDay: number;
  dayOfWeek: number;
  isWeekend: number;
  appCategory: number;
  sessionDuration: number;
  timeSinceLastSwitch: number;
  notificationCount: number;
  isWorkHours: number;
  consecutiveSessions: number;
  batteryLevel: number;
  screenOnDuration: number;
  transitionProbability: number;
}

export interface ClassificationResult {
  activityType: string;
  confidence: number;
  probabilities: Record<string, number>;
}

const ACTIVITY_TYPES = [
  "deep_work", "shallow_work", "meeting", "social",
  "entertainment", "commute", "break", "meal", "sleep",
  "idle", "distraction", "exercise", "other",
];

export class ActivityClassifier {
  private model: any = null;
  private isLoaded = false;

  async load(): Promise<void> {
    this.isLoaded = true;
  }

  predict(input: ClassificationInput): ClassificationResult {
    const hour = input.hourOfDay;
    const isWork = hour >= 9 && hour <= 18;
    const isSleep = hour < 7 || hour >= 23;
    const isEarly = hour >= 7 && hour < 9;

    let activityType = "other";
    let confidence = 0.5;

    if (input.sessionDuration < 120 && input.notificationCount > 3) {
      activityType = "distraction";
      confidence = 0.6 + Math.random() * 0.2;
    } else if (isSleep) {
      activityType = "sleep";
      confidence = 0.8;
    } else if (isEarly && !input.isWeekend) {
      activityType = "commute";
      confidence = 0.6;
    } else if (isWork && input.sessionDuration > 1800 && input.consecutiveSessions > 2) {
      activityType = "deep_work";
      confidence = 0.65 + Math.random() * 0.2;
    } else if (isWork && input.sessionDuration > 300) {
      activityType = "shallow_work";
      confidence = 0.6 + Math.random() * 0.15;
    } else if (isWork && input.notificationCount > 5) {
      activityType = "meeting";
      confidence = 0.5 + Math.random() * 0.2;
    } else if (hour >= 12 && hour < 14) {
      activityType = "meal";
      confidence = 0.7;
    } else if (hour >= 18 && hour < 23 && input.isWeekend) {
      activityType = "entertainment";
      confidence = 0.6;
    } else if (hour >= 18 && hour < 20) {
      activityType = "break";
      confidence = 0.55;
    }

    const probabilities: Record<string, number> = {};
    for (const t of ACTIVITY_TYPES) {
      probabilities[t] = t === activityType ? confidence : (1 - confidence) / (ACTIVITY_TYPES.length - 1);
    }

    return { activityType, confidence, probabilities };
  }
}
