import { supabase } from "@/lib/supabase";

const API_BASE = process.env.EXPO_PUBLIC_API_URL || "http://localhost:8000/v1";

async function getAuthHeaders(): Promise<Record<string, string>> {
  const { data } = await supabase.auth.getSession();
  const token = data?.session?.access_token;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const authHeaders = await getAuthHeaders();
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...authHeaders,
      ...options.headers,
    },
    ...options,
  });
  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

export const api = {
  sync: (data: any) => request("/sync", { method: "POST", body: JSON.stringify(data) }),

  getTimeline: (date: string) => request(`/timeline/${date}`),

  getScores: (date: string) => request(`/scores/${date}`),

  getInsights: (date: string) => request(`/insights/${date}`),

  getLatestInsights: (limit = 5) => request(`/insights/latest?limit=${limit}`),

  getActivePatterns: () => request("/patterns/active"),

  simulate: (scenario: any) => request("/simulate", { method: "POST", body: JSON.stringify({ scenario }) }),

  getGoals: () => request("/goals"),

  createGoal: (goal: any) => request("/goals", { method: "POST", body: JSON.stringify(goal) }),

  exportData: (format = "json") => request(`/export?format=${format}`, { method: "POST" }),

  getSubscription: () => request("/subscription"),

  getProfile: () => request("/auth/me"),

  updateProfile: (data: any) => request("/auth/me", { method: "PUT", body: JSON.stringify(data) }),
};
