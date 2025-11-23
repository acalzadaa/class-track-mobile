import { Colors, Theme } from "@/src/constants/theme";
import { createContext, ReactNode, useContext, useState } from "react";
import { Appearance } from "react-native";

interface ThemeContextType {
  colorScheme: "light" | "dark";
  setColorScheme: (scheme: "light" | "dark") => void;
  theme: Theme;
  toggleTheme: () => void;
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const [colorScheme, setColorScheme] = useState<"light" | "dark">(
    Appearance.getColorScheme() || "light"
  );

  const theme = colorScheme === "dark" ? Colors.dark : Colors.light;
  const isDark = colorScheme === "dark";

  const toggleTheme = () => {
    setColorScheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider
      value={{
        colorScheme,
        setColorScheme,
        theme,
        toggleTheme,
        isDark,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};

export { ThemeContext };

