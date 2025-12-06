// Fallback for using MaterialIcons on Android and web.

import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { SymbolViewProps, SymbolWeight } from 'expo-symbols';
import { ComponentProps } from 'react';
import { OpaqueColorValue, type StyleProp, type TextStyle } from 'react-native';

type IconMapping = Record<SymbolViewProps['name'], ComponentProps<typeof MaterialIcons>['name']>;
type IconSymbolName = keyof typeof MAPPING;

/**
 * Add your SF Symbols to Material Icons mappings here.
 * - see Material Icons in the [Icons Directory](https://icons.expo.fyi).
 * - see SF Symbols in the [SF Symbols](https://developer.apple.com/sf-symbols/) app.
 */
const MAPPING = {

  // Scheduled
  "calendar.badge.clock": "event-available",
  // Active
  "play.circle.fill": "play-circle-outline",
  // Ended
  "stop.circle.fill": "stop-circle",
  // Processed
  "checkmark.circle.fill": "check-circle",

  "house.fill": "home",
  "paperplane.fill": "send",
  "chevron.left.forwardslash.chevron.right": "code",
  "chevron.right": "chevron-right",
  "magnifyingglass": "search",
  "heart.fill": "favorite", //like
  "bell.fill": "notifications", //notifications
  "map.fill": "map",
  "cart.circle.fill": "shopping-cart",
  "trash": "delete",
  //password visibility
  "eye": "visibility",
  "eye.slash": "visibility-off",
  "envelope": "email",
  "lock.fill": "lock",
  "phone": "phone",
  "map.circle": "map",
  "calendar": "calendar-today",
  "clock.fill": "access-time",
  //ratings
  "star.fill": "star",
  "star.lefthalf.fill": "star-half",
  //dark mode
  "sun.max.fill": "wb-sunny",
  "moon.fill": "nights-stay",
  "list.bullet.clipboard.fill": "list",
} as IconMapping;

/**
 * An icon component that uses native SF Symbols on iOS, and Material Icons on Android and web.
 * This ensures a consistent look across platforms, and optimal resource usage.
 * Icon `name`s are based on SF Symbols and require manual mapping to Material Icons.
 */
export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}: {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight;
}) {

  return <MaterialIcons color={color} size={size} name={MAPPING[name]} style={style} />;
}
