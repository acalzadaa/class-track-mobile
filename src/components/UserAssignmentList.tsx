import { FlatList, Text, View } from "react-native";
import { Assignment } from "../types/assignment.type";
import { UserAssignment } from "./UserAssignment";

interface UserAssignmentListProps {
  assignments: Assignment[]
}

export function UserAssignmentList(
  props: UserAssignmentListProps
) { 
    return (
      <View>
        <FlatList
          data={props.assignments}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
              <UserAssignment assignment={item} />
          )}
          contentContainerStyle={{padding: 10}}
          ListEmptyComponent={
            <Text>
                No assignments found
            </Text>
          }
        />
      </View>
    );
}
