import React, { useState } from "react";
import { View, TextInput, Button } from "react-native";

export default function TodoInput({ onAdd }) {
  const [text, setText] = useState("");

  return (
    <View>
      <TextInput
        placeholder="Nueva tarea"
        value={text}
        onChangeText={setText}
        style={{ borderWidth: 1, marginVertical: 10 }}
      />

      <Button
        title="Agregar"
        onPress={() => {
          if (!text) return;
          onAdd(text);
          setText("");
        }}
      />
    </View>
  );
}