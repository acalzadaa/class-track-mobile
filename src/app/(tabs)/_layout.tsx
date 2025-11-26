import { IconSymbol } from "@/src/components/icon-symbol";
import { useTheme } from "@/src/contexts/ThemeContext";
import { Tabs } from "expo-router";

export default function TabsLayout() {

  const { theme, toggleTheme, isDark } = useTheme();


  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          headerShown: false,
          tabBarIcon: ({ focused, color }) => (
            <IconSymbol name={"list.bullet.clipboard.fill"} color={focused ? theme.icon : theme.text } />
          ),
          title: 'Assignment',
          tabBarActiveTintColor: theme.background,
        }}
      />
    </Tabs>
  );
}
