import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import Greeting from "./files/Greeting";

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Hello</Text>
      <Greeting name="Alan" />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#cce5ff",
    alignItems: "center",
    justifyContent: "center",
  },
});
