import { Image, Pressable, StyleSheet, Text, View } from "react-native";

import type { ComponentProps } from "react";
import type { ImageSourcePropType } from "react-native";

import { Tabs } from "expo-router";

// Safe Area
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Derive the correct Expo Router tab bar props
type CustomTabBarProps = Parameters<
    NonNullable<ComponentProps<typeof Tabs>["tabBar"]>
>[0];

// Tab icon configuration
const tabIcons: Record<string, ImageSourcePropType> = {
    home: require("../../../assets/icons/home-icon.png"),
    saved: require("../../../assets/icons/saved-icon.png"),
    profile: require("../../../assets/icons/profile-icon.png"),
};

// Tab labels
const tabLabels: Record<string, string> = {
    home: "Home",
    saved: "Saved",
    profile: "Profile",
};

// Custom Tab Bar component
export default function CustomTabBar({
    state,
    descriptors,
    emitter,
    navigateToTab,
}: CustomTabBarProps) {
    // Get device safe area
    const insets = useSafeAreaInsets();

    return (
        <View
            style={[styles.container, { bottom: Math.max(insets.bottom, 12) }]}
        >
            <View style={styles.tabBar}>
                {/* Loop through available tabs */}
                {state.routes.map((route, index) => {
                    // Check whether this tab is active
                    const isFocused = state.index === index;

                    // Get screen options
                    const { options } = descriptors[route.key];

                    // Handle tab press
                    const onPress = () => {
                        const event = emitter.emit({
                            type: "tabPress",
                            target: route.key,
                            canPreventDefault: true,
                        });

                        if (!event.defaultPrevented) {
                            navigateToTab(route.key);
                        }
                    };

                    // Handle long press
                    const onLongPress = () => {
                        emitter.emit({
                            type: "tabLongPress",
                            target: route.key,
                        });
                    };

                    return (
                        <Pressable
                            key={route.key}
                            onPress={onPress}
                            onLongPress={onLongPress}
                            accessibilityRole="tab"
                            accessibilityState={{
                                selected: isFocused,
                            }}
                            accessibilityLabel={
                                options.tabBarAccessibilityLabel
                            }
                            style={[
                                styles.tabItem,
                                isFocused && styles.activeTab,
                            ]}
                        >
                            {/* Tab icon */}
                            <Image
                                source={tabIcons[route.name]}
                                style={[
                                    styles.tabIcon,
                                    {
                                        tintColor: isFocused
                                            ? "#FFFFFF"
                                            : "#7B898C",
                                    },
                                ]}
                                resizeMode="contain"
                            />

                            {/* Show label only for active tab */}
                            {isFocused && (
                                <Text style={styles.activeLabel}>
                                    {tabLabels[route.name]}
                                </Text>
                            )}
                        </Pressable>
                    );
                })}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: "absolute",
        left: 0,
        right: 0,
        alignItems: "center",
    },

    tabBar: {
        width: "76%",
        maxWidth: 360,
        height: 60,
        backgroundColor: "#FFFFFF",
        borderRadius: 999,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-around",
        paddingHorizontal: 8,

        // iOS shadow
        shadowColor: "#000000",
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.12,
        shadowRadius: 8,

        // Android shadow
        elevation: 8,
    },

    tabItem: {
        flex: 1,
        height: 44,
        borderRadius: 999,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
    },

    activeTab: {
        backgroundColor: "#078B98",
    },

    tabIcon: {
        width: 20,
        height: 20,
    },

    activeLabel: {
        color: "#FFFFFF",
        fontSize: 12,
        fontWeight: "600",
    },
});
