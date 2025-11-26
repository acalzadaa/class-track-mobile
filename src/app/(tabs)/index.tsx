import { ASSIGNMENTS } from "@/src/data/assignments";
import { FlatList, StyleSheet, Text, View } from "react-native";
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

      header: {
        paddingTop: 10,
        paddingBottom: 10,
        flexDirection: 'row'
      },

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
        flexDirection: 'row',
        justifyContent: 'flex-start',
      },
      assignmentStatus: {
        flex: 1,
        padding: 5,
        justifyContent: 'center',
        color: theme.text,
      },
    })
  );



  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        ListHeaderComponent={<Text style={styles.header}>Assignments</Text>}
        data={ASSIGNMENTS}
        keyExtractor={(text) => text.id}
        renderItem={({ item }) => (
          <View style={styles.assignmentRow}>
            <View style={styles.assignmentText}>
              <Text>{item.name}</Text>
              <View style={styles.assignmentTextTime}>
                <Text>{item.startTime}</Text>
                <Text>-</Text>
                <Text>{item.endTime}</Text>
              </View>
            </View>

            <View style={styles.assignmentStatus}>
              <Text>{item.status}</Text>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}
