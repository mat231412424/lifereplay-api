import { createContext, useContext, useState, useMemo, ReactNode } from "react";
import { useColorScheme } from "react-native";

import { colors, typography, spacing, borderRadius } from "./tokens";

type ThemeMode = "light" | "dark";

interface ThemeContextValue {
  mode: ThemeMode;
  colors: typeof colors.light;
  typography: typeof typography;
  spacing: typeof spacing;
  borderRadius: typeof borderRadius;
  toggleMode: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const systemPreference = useColorScheme();
  const systemMode: ThemeMode = systemPreference === "dark" ? "dark" : "light";
  const [mode, setMode] = useState<ThemeMode>(systemMode);

  const value = useMemo(
    () => ({
      mode,
      colors: colors[mode],
      typography,
      spacing,
      borderRadius,
      toggleMode: () => setMode((m) => (m === "light" ? "dark" : "light")),
    }),
    [mode]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
