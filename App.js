import React, { useEffect, useState } from "react";
import { View, Text } from "react-native";
import NetInfo from "@react-native-community/netinfo";

import TodoInput from "./src/components/TodoInput";
import TodoList from "./src/components/TodoList";

import { loadTasks, saveTasks } from "./src/storage/storage";
import { syncTasks } from "./src/services/syncService";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [isConnected, setIsConnected] = useState(true);

  useEffect(() => {
    loadLocal();
  }, []);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsConnected(state.isConnected);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (isConnected) {
      syncTasks(tasks, updateTasks);
    }
  }, [isConnected]);

  const loadLocal = async () => {
    const data = await loadTasks();
    setTasks(data);
  };

  const updateTasks = async (newTasks) => {
    setTasks(newTasks);
    await saveTasks(newTasks);
  };

  const addTask = async (text) => {
    const newTask = {
      id: Date.now().toString(),
      title: text,
      synced: false
    };

    const updated = [...tasks, newTask];
    updateTasks(updated);
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>{isConnected ? "🟢 Online" : "🔴 Offline"}</Text>

      <TodoInput onAdd={addTask} />
      <TodoList tasks={tasks} />
    </View>
  );
}