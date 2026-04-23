import React, { useEffect, useState } from "react";
import { View, Text } from "react-native";
import NetInfo from "@react-native-community/netinfo";

import TodoInput from "./src/components/TodoInput";
import TodoList from "./src/components/TodoList";

import { loadTasks, saveTasks } from "./src/storage/storage";
import { syncTasks } from "./src/services/syncService";

import { SafeAreaView, StyleSheet } from "react-native";
import EstadoIndicador from "./src/components/EstadoIndicador";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [isConnected, setIsConnected] = useState(true);
  const [status, setStatus] = useState("offline");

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
    // Simulación de cambios de estado
    const timer1 = setTimeout(() => setStatus("syncing"), 2000);
    const timer2 = setTimeout(() => setStatus("synced"), 5000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);



  useEffect(() => {
    if (isConnected) {
      setStatus("syncing"); // empieza sincronización
      syncTasks(tasks, updateTasks)
      .then(() => {
        setStatus("synced"); // éxito → ya no se queda en "syncing"
      })
      .catch(() => {
        setStatus("offline"); // si falla, vuelve a offline
      });
  } else {
    setStatus("offline");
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

     if (isConnected) {
    setStatus("syncing");
    syncTasks(updated, updateTasks)
      .then(() => {
        setStatus("synced"); //  cambia al terminar
      })
      .catch(() => {
        setStatus("offline");
      });
    }
  };

const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 20,
    },
  });

  return (
    <SafeAreaView style={styles.container}>
      <Text>{isConnected ? "🟢 Online" : "🔴 Offline"}</Text>
      <EstadoIndicador status={status} />
      <TodoInput onAdd={addTask} />
      <TodoList tasks={tasks} />
    </SafeAreaView>
  );
}