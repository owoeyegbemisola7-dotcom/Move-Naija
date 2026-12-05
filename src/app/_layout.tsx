import { Stack } from "expo-router";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { Provider } from "react-redux";
import { store } from "@/redux/store";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
    const [fontsLoaded] = useFonts({
        Inter: require("../../assets/fonts/Inter/Inter-VariableFont_opsz,wght.ttf"),
    });

    useEffect(() => {
        if (!fontsLoaded) return;

        const timeout = setTimeout(() => {
            SplashScreen.hideAsync();
        }, 5000);

        return () => clearTimeout(timeout);
    }, [fontsLoaded]);

    if (!fontsLoaded) {
        return null;
    }

    return (
        <Provider store={store}>
            <Stack screenOptions={{ headerShown: false }} />
        </Provider>
    );
}
