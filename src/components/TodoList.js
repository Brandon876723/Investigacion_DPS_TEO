import React from "react";
import { FlatList, Text } from "react-native";

export default function TodoList({ tasks }) {
  return (
    <FlatList
      data={tasks}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <Text>
          {item.title} {item.synced ? "✅" : "⏳"}
        </Text>
      )}
    />
  );
}