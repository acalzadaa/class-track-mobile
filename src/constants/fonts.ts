import { Platform } from "react-native";

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  android: {
    sans: 'sans-serif',
    serif: 'serif',
    rounded: 'sans-serif',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
});

// Helper functions for easier usage
export const getFontFamily = (type: keyof typeof Fonts) => {
  return Fonts[type];
};

// Predefined text styles
export const TextStyles = {
  heading: {
    fontFamily: getFontFamily('sans'),
    fontSize: 24,
    fontWeight: 'bold' as const,
  },
  body: {
    fontFamily: getFontFamily('sans'),
    fontSize: 16,
    lineHeight: 24,
  },
  caption: {
    fontFamily: getFontFamily('mono'),
    fontSize: 12,
  },
  serifText: {
    fontFamily: getFontFamily('serif'),
    fontSize: 16,
  },
};