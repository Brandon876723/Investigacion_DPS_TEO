import React from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";

const EstadoIndicador = ({ status }) => {
  const getEstadoConfig = () => {
    switch (status) {
      case "offline":
        return { color: "red", icon: "❌", text: "Sin conexión" };
      case "syncing":
        return { color: "orange", icon: "⏳", text: "Sincronizando..." };
      case "synced":
        return { color: "green", icon: "✅", text: "Sincronizado" };
      default:
        return { color: "gray", icon: "❔", text: "Desconocido" };
    }
};

     const { color, icon, text } = getEstadoConfig();

      return (
    <View style={styles.container}>
      {status === "syncing" ? (
        <ActivityIndicator size="small" color={color} />
      ) : (
        <Text style={[styles.icon, { color }]}>{icon}</Text>
      )}
      <Text style={[styles.text, { color }]}>{text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
  },
  icon: {
    marginRight: 8,
    fontSize: 18,
  },
  text: {
    fontSize: 16,
    fontWeight: "500",
  },
});

export default EstadoIndicador;