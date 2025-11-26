// constants/theme.ts

// Base color palette - define your core colors once
const BaseColors = {
  // Primary brand colors
  primary: {
    50: "hsla(126, 80%, 95%, 1.00)",
    100: "hsla(126, 80%, 85%, 1.00)",
    200: "hsla(126, 80%, 75%, 1.00)",
    300: "hsla(126, 80%, 65%, 1.00)",
    400: "hsla(126, 80%, 55%, 1.00)",
    500: "hsla(126, 50%, 45%, 1.00)", // Main primary
    600: "hsla(126, 50%, 35%, 1.00)",
    700: "hsla(126, 50%, 25%, 1.00)",
    800: "hsla(126, 50%, 15%, 1.00)",
    900: "hsla(126, 50%, 10%, 1.00)",
  },
  // Secondary accent colors
  secondary: {
    50: "hsla(280, 80%, 95%, 1.00)",
    100: "hsla(280, 80%, 85%, 1.00)",
    200: "hsla(280, 80%, 75%, 1.00)",
    300: "hsla(280, 80%, 65%, 1.00)",
    400: "hsla(280, 80%, 55%, 1.00)",
    500: "hsla(280, 50%, 45%, 1.00)", // Main secondary
    600: "hsla(280, 50%, 35%, 1.00)",
    700: "hsla(280, 50%, 25%, 1.00)",
    800: "hsla(280, 50%, 15%, 1.00)",
    900: "hsla(280, 50%, 10%, 1.00)",
  },
  // Neutral colors
  neutral: {
    50: "hsla(0, 0%, 98%, 1.00)",
    100: "hsla(0, 0%, 95%, 1.00)",
    200: "hsla(0, 0%, 90%, 1.00)",
    300: "hsla(0, 0%, 80%, 1.00)",
    400: "hsla(0, 0%, 60%, 1.00)",
    500: "hsla(0, 0%, 50%, 1.00)",
    600: "hsla(0, 0%, 40%, 1.00)",
    700: "hsla(0, 0%, 30%, 1.00)",
    800: "hsla(0, 0%, 20%, 1.00)",
    900: "hsla(0, 0%, 10%, 1.00)",
  },
  // Semantic colors
  success: "hsla(142, 76%, 36%, 1.00)",
  warning: "hsla(38, 92%, 50%, 1.00)",
  error: "hsla(0, 84%, 60%, 1.00)",
  info: "hsla(221, 83%, 53%, 1.00)",
} as const;

export const Colors = {
  light: {
    // Core semantic colors
    primary: BaseColors.primary[500],
    primaryContainer: BaseColors.primary[100],
    secondary: BaseColors.secondary[500],
    secondaryContainer: BaseColors.secondary[100],

    // Background colors
    background: BaseColors.neutral[50],
    surface: BaseColors.neutral[100],
    surfaceVariant: BaseColors.neutral[200],

    // Text colors
    text: BaseColors.neutral[900],
    textSecondary: BaseColors.neutral[600],
    textOnPrimary: BaseColors.neutral[50],
    textOnSecondary: BaseColors.neutral[50],

    // Icon colors
    icon: BaseColors.neutral[700],
    iconOnPrimary: BaseColors.neutral[50],
    iconOnSecondary: BaseColors.neutral[50],

    // Button colors
    button: BaseColors.primary[500],
    buttonText: BaseColors.neutral[50],
    buttonSecondary: BaseColors.secondary[500],
    buttonSecondaryText: BaseColors.neutral[50],
    buttonOutline: "transparent",
    buttonOutlineText: BaseColors.primary[500],

    // Border and divider
    border: BaseColors.neutral[300],
    divider: BaseColors.neutral[200],

    // State colors
    success: BaseColors.success,
    warning: BaseColors.warning,
    error: BaseColors.error,
    info: BaseColors.info,

    // Your existing colors (kept for backward compatibility)
    tint: BaseColors.primary[100],
  },
  dark: {
    // Core semantic colors
    primary: BaseColors.primary[300],
    primaryContainer: BaseColors.primary[800],
    secondary: BaseColors.secondary[300],
    secondaryContainer: BaseColors.secondary[800],

    // Background colors
    background: BaseColors.neutral[900],
    surface: BaseColors.neutral[800],
    surfaceVariant: BaseColors.neutral[700],

    // Text colors
    text: BaseColors.neutral[100],
    textSecondary: BaseColors.neutral[400],
    textOnPrimary: BaseColors.neutral[900],
    textOnSecondary: BaseColors.neutral[900],

    // Icon colors
    icon: BaseColors.neutral[300],
    iconOnPrimary: BaseColors.neutral[900],
    iconOnSecondary: BaseColors.neutral[900],

    // Button colors
    button: BaseColors.primary[300],
    buttonText: BaseColors.neutral[900],
    buttonSecondary: BaseColors.secondary[300],
    buttonSecondaryText: BaseColors.neutral[900],
    buttonOutline: "transparent",
    buttonOutlineText: BaseColors.primary[300],

    // Border and divider
    border: BaseColors.neutral[600],
    divider: BaseColors.neutral[700],

    // State colors
    success: BaseColors.success,
    warning: BaseColors.warning,
    error: BaseColors.error,
    info: BaseColors.info,

    // Your existing colors (kept for backward compatibility)
    tint: BaseColors.primary[900],
  },
} as const;

// Use the actual type from your colors
export type Theme = typeof Colors.light | typeof Colors.dark;

// Theme type name
export type ThemeType = "light" | "dark";

// Helper function to get theme by scheme
export const getTheme = (colorScheme: ThemeType | null | undefined): Theme =>
  colorScheme === "dark" ? Colors.dark : Colors.light;

// Optional: Export the base colors if you need direct access
export { BaseColors };
