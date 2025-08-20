import { View, Text, StyleSheet } from "react-native";
import { Link } from "expo-router";
import {
  openBrowserAsync,
  WebBrowserPresentationStyle,
} from "expo-web-browser";

export default function Tab() {
  return (
    <View style={styles.container}>
      <Link
        target="_blank"
        href="https://www.expo.dev"
        onPress={async (event) => {
          if (process.env.EXPO_OS !== "web") {
            event.preventDefault();
            await openBrowserAsync("https://www.expo.dev", {
              presentationStyle: WebBrowserPresentationStyle.FULL_SCREEN,
            });
          }
        }}
      >
        <Text>Open Expo Website</Text>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
