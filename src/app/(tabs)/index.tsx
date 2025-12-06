import { UserAssignmentList } from "@/src/components/UserAssignmentList";
import { ASSIGNMENTS } from "@/src/data/assignments";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "../../contexts/ThemeContext";
import { useThemeStyles } from "../../hooks/useThemeStyles";

export default function Index() {
  const { theme, toggleTheme, isDark } = useTheme();

  const styles = useThemeStyles((theme) =>
    StyleSheet.create({
      container: {
        flex: 1,
        width: "100%",
        paddingRight: 15,
        paddingLeft: 15,
      },
    })
  );

  return (
    <SafeAreaView style={styles.container}>
      <UserAssignmentList assignments={ASSIGNMENTS} />
    </SafeAreaView>
  );
}
