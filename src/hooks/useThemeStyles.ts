import { StyleSheet } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

export function useThemeStyles<T extends ReturnType<typeof StyleSheet.create>>(
  createStyles: (theme: ReturnType<typeof useTheme>['theme']) => T
) {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  return styles;
}