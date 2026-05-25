import { View, StyleSheet } from "react-native";

import { WebView } from "react-native-webview";

export default function MapScreen() {
  return (
    <View style={styles.container}>
      <WebView
        source={{
          uri: "https://www.google.com/maps",
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
