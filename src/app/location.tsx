import * as Location from "expo-location";
import { router } from "expo-router";
import { useState } from "react";
import {
    Alert,
    Linking,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    View,
    Image
} from "react-native";

export default function LocationScreen() {
    const [loading, setLoading] = useState(false);

    // 1. Handle Enabling Location
    const handleEnableLocation = async () => {
        try {
            setLoading(true);

            // 1. Check Existing Permission
            let { status, canAskAgain } =
                await Location.getForegroundPermissionsAsync();

            // 2. Request Permission If Not Granted
            if (status !== "granted" && canAskAgain) {
                const permission =
                    await Location.requestForegroundPermissionsAsync();

                status = permission.status;
                canAskAgain = permission.canAskAgain;
            }

            // 3. Handle Permission Denied
            if (status !== "granted") {
                Alert.alert(
                    "Location Permission Denied",
                    "Move Naija needs access to your location to find nearby bus stops. You can try again or continue without it.",
                    [
                        {
                            text: "Skip for Now",
                            style: "cancel",
                            onPress: () => router.replace("/(tabs)/home"),
                        },
                        canAskAgain
                            ? {
                                  text: "Try Again",
                                  onPress: handleEnableLocation,
                              }
                            : {
                                  text: "Open Settings",
                                  onPress: () => Linking.openSettings(),
                              },
                    ],
                );

                return;
            }

            // 4. Check If Device Location Services Are Enabled
            let servicesEnabled = await Location.hasServicesEnabledAsync();

            // 5. Ask Android To Enable High Accuracy Location
            if (!servicesEnabled && Platform.OS === "android") {
                try {
                    await Location.enableNetworkProviderAsync();
                } catch (error) {
                    // User may have cancelled the Android prompt
                    Alert.alert(
                        "Location Is Turned Off",
                        "Please enable your device location to find nearby bus stops.",
                        [
                            {
                                text: "Skip for Now",
                                style: "cancel",
                                onPress: () => router.replace("/(tabs)/home"),
                            },
                            {
                                text: "Try Again",
                                onPress: handleEnableLocation,
                            },
                        ],
                    );

                    return;
                }

                // Check Again After Android Prompt
                servicesEnabled = await Location.hasServicesEnabledAsync();
            }

            // 6. Handle Location Services Still Disabled
            if (!servicesEnabled) {
                Alert.alert(
                    "Location Services Disabled",
                    "Please turn on Location in your device settings to continue.",
                    [
                        {
                            text: "Skip for Now",
                            style: "cancel",
                            onPress: () => router.replace("/(tabs)/home"),
                        },
                        {
                            text: "Open Settings",
                            onPress: () => Linking.openSettings(),
                        },
                    ],
                );

                return;
            }

            // 7. Retrieve Current Location
            await Location.getCurrentPositionAsync({
                accuracy: Location.Accuracy.Balanced,
            });

            // 8. Location Successfully Enabled
            router.replace("/(tabs)/home");
        } catch (error) {
            console.error("Location Error:", error);

            Alert.alert(
                "Location Error",
                "Unable to retrieve your location. Please check your device settings and try again.",
                [
                    {
                        text: "Skip for Now",
                        style: "cancel",
                        onPress: () => router.replace("/(tabs)/home"),
                    },
                    {
                        text: "Try Again",
                        onPress: handleEnableLocation,
                    },
                ],
            );
        } finally {
            setLoading(false);
        }
    };

    // 9. Handle Skipping Location
    const handleSkipLocation = () => {
        router.replace("/(tabs)/home");
    };

return (
        <View style={styles.container}>
            {/* Map Illustration */}
            <Image
                source={require("../../assets/images/map-image.png")}
                style={styles.mapImage}
                resizeMode="contain"
            />

            {/* Heading */}
            <Text style={styles.title}>Enable Location</Text>

            {/* Description */}
            <Text style={styles.description}>
                Allow Move Naija to use your location so we can find the nearest bus
                stop. You can also search for a place instead.
            </Text>

            {/* Enable Location Button */}
            <Pressable
                style={styles.button}
                onPress={handleEnableLocation}
                disabled={loading}
            >
                <Text style={styles.buttonText}>
                    {loading ? "Requesting..." : "Enable Location"}
                </Text>
            </Pressable>

            {/* Skip Button */}
            <Pressable
                style={styles.skipButton}
                onPress={handleSkipLocation}
                disabled={loading}
            >
                <Text style={styles.skipText}>Skip for Now</Text>
            </Pressable>

            {/* Note */}
            <Text style={styles.note}>You can search manually anytime.</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#FFFFFF",
        justifyContent: "center",
        alignItems: "center",
        padding: 24,
    },
    mapImage: {
        width: 260,
        height: 190,
        marginBottom: 20,
    },
    title: {
        fontFamily: "Inter",
        fontSize: 25,
        fontWeight: "bold",
        marginBottom: 15,
    },
    description: {
        fontFamily: "Inter",
        fontSize: 15,
        textAlign: "center",
        marginBottom: 30,
    },
    button: {
        width: "100%",
        padding: 16,
        backgroundColor: "#087F8C",
        borderRadius: 10,
        alignItems: "center",
        marginBottom: 15,
    },
    buttonText: {
        fontFamily: "Inter",
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "bold",
    },
    skipButton: {
        padding: 14,
    },
    skipText: {
        fontFamily: "Inter",
        fontSize: 16,
        fontWeight: "bold",
    },
    note: {
        fontFamily: "Inter",
        fontSize: 13,
        marginTop: 15,
    },
});