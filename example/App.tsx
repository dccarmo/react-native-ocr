import { StatusBar } from "expo-status-bar";
import { Button, ScrollView, StyleSheet, Text, View } from "react-native";
import { OCR } from "@dccarmo/react-native-ocr";
import * as ImagePicker from "expo-image-picker";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import React from "react";

export default function App() {
  const [result, setResult] = React.useState("No Result");

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      quality: 1,
    });

    if (!result.canceled) {
      OCR.recognizeText(result.assets[0].uri).then(setResult);
    }
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Example App</Text>
          <Text>
            Tap on the button below to load an image and recognize text in it.
          </Text>
          <Button title="Select Image" onPress={pickImage} />
        </View>
        <View style={styles.resultBlock}>
          <ScrollView>
            <Text style={styles.resultText}>{result}</Text>
          </ScrollView>
        </View>
        <StatusBar style="auto" />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    padding: 10,
    gap: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  resultBlock: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    margin: 10,
    padding: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  resultText: {
    fontSize: 16,
  },
  title: {
    fontSize: 24,
  },
});
