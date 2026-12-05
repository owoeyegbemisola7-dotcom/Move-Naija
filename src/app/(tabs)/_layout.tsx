import CustomTabBar from "@/components/navigation/CustomTabBar";
import { Tabs, useSegments } from "expo-router";

export default function TabLayout() {
    // Current Navigation Segments
    const segments = useSegments();

    // Check Whether Location Search Is Active
    const hideTabBar = segments.some(
        (segment) => String(segment) === "location-search",
    );

    return (
        <Tabs
            screenOptions={{ headerShown: false }}
            tabBar={(props) =>
                hideTabBar ? null : <CustomTabBar {...props} />
            }
        >
            <Tabs.Screen name="home" options={{ title: "Home" }} />
            <Tabs.Screen name="saved" options={{ title: "Saved" }} />
            <Tabs.Screen name="profile" options={{ title: "Profile" }} />
        </Tabs>
    );
}
