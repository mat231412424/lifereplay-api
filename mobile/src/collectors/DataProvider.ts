import { Platform } from "react-native";

export interface AppUsage {
  appName: string;
  appCategory: string;
  durationSeconds: number;
  startTime: string;
  endTime: string;
}

export interface NotificationEvent {
  appName: string;
  appCategory: string;
  receivedAt: string;
  wasOpened: boolean;
}

export interface ScreenTimeSnapshot {
  time: string;
  isForeground: boolean;
  batteryLevel: number;
}

export abstract class DataProvider {
  abstract platform: "ios" | "android";

  abstract getCurrentApp(): Promise<string | null>;
  abstract getAppUsage(since: Date): Promise<AppUsage[]>;
  abstract getNotifications(since: Date): Promise<NotificationEvent[]>;
  abstract getScreenTimeSnapshot(): Promise<ScreenTimeSnapshot>;

  static create(): DataProvider {
    if (Platform.OS === "ios") {
      return new iOSDataProvider();
    }
    return new AndroidDataProvider();
  }
}

class iOSDataProvider extends DataProvider {
  platform = "ios" as const;

  async getCurrentApp(): Promise<string | null> {
    return null;
  }

  async getAppUsage(since: Date): Promise<AppUsage[]> {
    return [];
  }

  async getNotifications(since: Date): Promise<NotificationEvent[]> {
    return [];
  }

  async getScreenTimeSnapshot(): Promise<ScreenTimeSnapshot> {
    return {
      time: new Date().toISOString(),
      isForeground: true,
      batteryLevel: 0.8,
    };
  }
}

class AndroidDataProvider extends DataProvider {
  platform = "android" as const;

  async getCurrentApp(): Promise<string | null> {
    return null;
  }

  async getAppUsage(since: Date): Promise<AppUsage[]> {
    return [];
  }

  async getNotifications(since: Date): Promise<NotificationEvent[]> {
    return [];
  }

  async getScreenTimeSnapshot(): Promise<ScreenTimeSnapshot> {
    return {
      time: new Date().toISOString(),
      isForeground: true,
      batteryLevel: 0.8,
    };
  }
}
