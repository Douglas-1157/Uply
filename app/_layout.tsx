import { useEffect, useState } from "react";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { View } from "react-native";
import LottieView from "lottie-react-native";

SplashScreen.preventAutoHideAsync();

export default function Layout() {
  const [isAnimationFinished, setIsAnimationFinished] = useState(false);

  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);


  if (!isAnimationFinished) {
    return (
      <View style={{ flex: 1, backgroundColor: "#000", justifyContent: "center", alignItems: "center" }}>
        <LottieView
          source={require("../src/assets/animations/Hexagon Website Spinner.json")} 
          autoPlay
          loop={false}
          onAnimationFinish={() => setIsAnimationFinished(true)}
          style={{ width: 300, height: 300 }}
          speed={2}
        />
      </View>
    );
  }


  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: "#000" },
      }}
    >
      <Stack.Screen name="index" />
    </Stack>
  );
}