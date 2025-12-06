import { StyleSheet, Text, View } from "react-native";
import { useTheme } from "../contexts/ThemeContext";
import { useThemeStyles } from "../hooks/useThemeStyles";
import { Assignment } from "../types/assignment.type";
import { IconSymbol } from "./icon-symbol";

interface UserAssignmentProps {
  assignment: Assignment
}

export function UserAssignment(
  props: UserAssignmentProps
) {
  const { theme, toggleTheme, isDark } = useTheme();

  const styles = useThemeStyles((theme) =>
    StyleSheet.create({

      assignmentRow: {
        flexDirection: "row",
        width: "100%",
        maxWidth: 600,
        marginBottom: 10,
        borderStyle: "solid",
        borderColor: theme.border,
        borderWidth: 1,
        borderRadius: 10,
        overflow: "hidden",
      },
      assignmentText: {
        flexDirection: "column",
        width: "50%",
        paddingTop: 10,
        paddingLeft: 10,
        paddingRight: 5,
        paddingBottom: 10,
        flexGrow: 1,
        color: theme.text,
      },
      assignmentTextTime: {
        flexDirection: "row",
        justifyContent: "flex-start",
      },
      assignmentStatus: {
        flex: 1,
        flexDirection: 'column',
        alignItems: 'center',
        padding: 5,
        justifyContent: "center",
        color: theme.text,
      },
    })
  );

  return (
    <View style={styles.assignmentRow}>
      <View style={styles.assignmentText}>
        <Text>{props.assignment.name}</Text>
        <View style={styles.assignmentTextTime}>
          <Text>{props.assignment.startTime}</Text>
          <Text>-</Text>
          <Text>{props.assignment.endTime}</Text>
        </View>
      </View>

      <View style={styles.assignmentStatus}>
        <IconSymbol color={theme.icon} name="calendar.badge.clock" size={24} />
        <Text>{props.assignment.status}</Text>
      </View>
    </View>
  );
}
