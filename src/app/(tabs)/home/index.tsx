import { router } from "expo-router";
import { useAppSelector, useAppDispatch } from "@/redux/hooks";
import {
    setStartingPoint,
    setDestination,
} from "@/redux/features/location/locationSlice";
import { useState } from "react";
import LocationAccessModal from "@/components/location/LocationAccessModal";
import { getCurrentLocation } from "@/utilities/currentLocation";

import {
    Alert,
    Image,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
    Linking,
    Platform,
    ActivityIndicator
} from "react-native";

// Temporary Data
import { recentSearches } from "@/constants/temporary/recentSearches";

export default function HomeScreen() {
    // Redux State
    const { startingPoint, destination } = useAppSelector(
        (state) => state.location,
    );

    // Redux Dispatch
    const dispatch = useAppDispatch();

    // Location Modal State
    const [locationModalVisible, setLocationModalVisible] = useState(false);

    // Current Location Loading State
    const [isFetchingLocation, setIsFetchingLocation] = useState(false);

    const [locationIssue, setLocationIssue] = useState<
        "permission" | "services" | null
    >(null);

    // Temporary user information
    const username = "Guest";

    // Check whether both inputs have values
    const canSearch =
        startingPoint.trim().length > 0 && destination.trim().length > 0;

    // Handle Current Location
    const handleCurrentLocation = async () => {
        if (isFetchingLocation) return;

        setIsFetchingLocation(true);

        try {
            const result = await getCurrentLocation();

            // 1. Location Successfully Retrieved
            if (result.success) {
                dispatch(setStartingPoint(result.address));
                return;
            }

            // 2. Permission Or GPS Disabled
            if (
                result.reason === "permission" ||
                result.reason === "services"
            ) {
                setLocationIssue(result.reason);
                setLocationModalVisible(true);
                return;
            }

            // 3. Location Could Not Be Retrieved
            Alert.alert(
                "Location Unavailable",
                "We couldn't retrieve your current location. Please try again.",
            );
        } catch (error) {
            console.error("Unable to retrieve current location:", error);

            Alert.alert(
                "Location Error",
                "Something went wrong while retrieving your location. Please try again.",
            );
        } finally {
            setIsFetchingLocation(false);
        }
    };

    // Handle Opening Location Settings
    const handleOpenLocationSettings = async () => {
        setLocationModalVisible(false);

        try {
            if (locationIssue === "services" && Platform.OS === "android") {
                await Linking.sendIntent(
                    "android.settings.LOCATION_SOURCE_SETTINGS",
                );
            } else {
                await Linking.openSettings();
            }
        } catch (error) {
            console.error("Unable to open location settings:", error);
            await Linking.openSettings();
        }
    };

    // Handle Searching For A Place
    const handleSearchPlace = () => {
        setLocationModalVisible(false);

        router.push({
            pathname: "/(tabs)/home/location-search",
            params: { field: "from" },
        });
    };

    // Handle route search
    const handleSearchRoutes = () => {
        if (!canSearch) return;

        Alert.alert(
            "Search Routes",
            `From: ${startingPoint}\nTo: ${destination}`,
        );
    };

    // Handle Recent Search Selection
    const handleRecentSearch = (from: string, to: string) => {
        dispatch(setStartingPoint(from));
        dispatch(setDestination(to));
    };

    // Handle clearing recent searches
    const handleClearRecentSearches = () => {
        Alert.alert(
            "Clear Recent Searches",
            "Recent searches will be cleared here.",
        );
    };

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
        >
            {/* Header */}
            <View style={styles.header}>
                {/* Move Naija Logo */}
                <Image
                    source={require("../../../../assets/images/move-naija-in-app-logo-image.png")}
                    style={styles.logo}
                    resizeMode="contain"
                />

                {/* User Account */}
                <View style={styles.userContainer}>
                    {/* User Icon */}
                    <Image
                        source={require("../../../../assets/icons/user-icon.png")}
                        style={styles.userIcon}
                        resizeMode="contain"
                    />

                    {/* Username */}
                    <Text style={styles.username}>{username}</Text>
                </View>
            </View>

            {/* Heading */}
            <View style={styles.heading}>
                <Text style={styles.title}>Where are you going?</Text>

                <Text style={styles.subtitle}>
                    Find a public transport route to your destination.
                </Text>
            </View>

            {/* Location Inputs */}
            <View style={styles.locationCard}>
                {/* Starting Point */}
                <Pressable
                    style={styles.inputRow}
                    onPress={() =>
                        router.push({
                            pathname: "/(tabs)/home/location-search",
                            params: { field: "from" },
                        })
                    }
                >
                    <Image
                        source={require("../../../../assets/icons/from-icon.png")}
                        style={styles.inputIcon}
                        resizeMode="contain"
                    />

                    <View style={styles.inputContent}>
                        <Text style={styles.inputLabel}>From</Text>

                        <Text
                            style={[
                                styles.input,
                                !startingPoint && styles.placeholder,
                            ]}
                        >
                            {startingPoint || "Choose starting point"}
                        </Text>
                    </View>
                </Pressable>

                <View style={styles.inputDivider} />

                {/* Destination */}
                <Pressable
                    style={styles.inputRow}
                    onPress={() =>
                        router.push({
                            pathname: "/(tabs)/home/location-search",
                            params: { field: "to" },
                        })
                    }
                >
                    <Image
                        source={require("../../../../assets/icons/to-icon.png")}
                        style={styles.inputIcon}
                        resizeMode="contain"
                    />

                    <View style={styles.inputContent}>
                        <Text style={styles.inputLabel}>To</Text>

                        <Text
                            style={[
                                styles.input,
                                !destination && styles.placeholder,
                            ]}
                        >
                            {destination || "Choose destination"}
                        </Text>
                    </View>
                </Pressable>
            </View>

            {/* Current Location */}
            <Pressable
                style={styles.currentLocation}
                onPress={handleCurrentLocation}
                disabled={isFetchingLocation}
            >
                <View style={styles.locationIconContainer}>
                    <Image
                        source={require("../../../../assets/icons/current-location-icon.png")}
                        style={styles.currentLocationIcon}
                        resizeMode="contain"
                    />
                </View>

                <View style={styles.locationText}>
                    <Text style={styles.locationTitle}>
                        {isFetchingLocation
                            ? "Fetching current location..."
                            : "Use my current location"}
                    </Text>

                    <Text style={styles.locationSubtitle}>
                        {isFetchingLocation
                            ? "Please wait while we find you"
                            : "Set your starting point automatically"}
                    </Text>
                </View>

                {isFetchingLocation ? (
                    <ActivityIndicator size="small" color="#078B98" />
                ) : (
                    <Image
                        source={require("../../../../assets/icons/arrow-right-icon.png")}
                        style={styles.arrowIcon}
                        resizeMode="contain"
                    />
                )}
            </Pressable>

            {/* Search Routes Button */}
            <Pressable
                style={[
                    styles.searchButton,
                    !canSearch && styles.disabledButton,
                ]}
                onPress={handleSearchRoutes}
                disabled={!canSearch}
            >
                <Text style={styles.searchButtonText}>Search Routes</Text>
            </Pressable>

            {/* Recent Searches Header */}
            <View style={styles.recentHeader}>
                <Text style={styles.recentTitle}>Recent searches</Text>

                <Pressable onPress={handleClearRecentSearches}>
                    <Text style={styles.clearText}>Clear</Text>
                </Pressable>
            </View>

            {/* Recent Searches */}
            <View style={styles.recentCard}>
                {recentSearches.map((item, index) => (
                    <Pressable
                        key={item.id}
                        style={[
                            styles.recentItem,
                            index !== recentSearches.length - 1 &&
                                styles.recentDivider,
                        ]}
                        onPress={() => handleRecentSearch(item.from, item.to)}
                    >
                        <View style={styles.recentIconContainer}>
                            <Image
                                source={require("../../../../assets/icons/clock-icon.png")}
                                style={styles.clockIcon}
                                resizeMode="contain"
                            />
                        </View>

                        <View style={styles.recentContent}>
                            <Text style={styles.routeText}>
                                {item.from} → {item.to}
                            </Text>

                            <Text style={styles.recentTime}>{item.time}</Text>
                        </View>

                        <Image
                            source={require("../../../../assets/icons/chevron-right-icon.png")}
                            style={styles.recentArrow}
                            resizeMode="contain"
                        />
                    </Pressable>
                ))}
            </View>

            <LocationAccessModal
                visible={locationModalVisible}
                onClose={() => setLocationModalVisible(false)}
                onOpenSettings={handleOpenLocationSettings}
                onSearchPlace={handleSearchPlace}
            />
        </ScrollView>
    );
}

// Styles
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F7F9F9",
    },

    content: {
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 110,
    },

    // Header
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 24,
    },

    logo: {
        width: 105,
        height: 40,
    },

    userContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
    },

    userIcon: {
        width: 16,
        height: 16,
    },

    username: {
        fontSize: 14,
        fontWeight: "600",
        color: "#202729",
    },

    // Heading
    heading: {
        marginBottom: 14,
    },

    title: {
        fontSize: 19,
        fontWeight: "700",
        color: "#202729",
        marginBottom: 5,
    },

    subtitle: {
        fontSize: 11,
        color: "#505D60",
    },

    // Location Inputs
    locationCard: {
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#E4E9E9",
        borderRadius: 14,
        paddingHorizontal: 12,
        marginBottom: 10,
    },

    inputRow: {
        flexDirection: "row",
        alignItems: "center",
        minHeight: 66,
    },

    inputIcon: {
        width: 13,
        height: 13,
        marginRight: 7,
    },

    inputContent: {
        flex: 1,
    },

    inputLabel: {
        fontSize: 11,
        color: "#899598",
        marginBottom: 2,
    },

    input: {
        fontSize: 12,
        color: "#202729",
        paddingVertical: 3,
    },

    inputDivider: {
        height: 1,
        backgroundColor: "#DCE2E2",
        marginLeft: 20,
    },

    // Current Location
    currentLocation: {
        height: 48,
        backgroundColor: "#E6F3F4",
        borderRadius: 12,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 10,
        marginBottom: 10,
    },

    locationIconContainer: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: "#FFFFFF",
        alignItems: "center",
        justifyContent: "center",
    },

    currentLocationIcon: {
        width: 18,
        height: 18,
    },

    locationText: {
        flex: 1,
        marginLeft: 8,
    },

    locationTitle: {
        fontSize: 11,
        fontWeight: "700",
        color: "#078B98",
    },

    locationSubtitle: {
        fontSize: 9,
        color: "#718083",
        marginTop: 2,
    },

    placeholder: {
        color: "#899598",
        fontWeight: "400",
    },

    arrowIcon: {
        width: 14,
        height: 14,
        marginRight: 2,
    },

    // Search Button
    searchButton: {
        height: 48,
        backgroundColor: "#078B98",
        borderRadius: 30,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 20,
    },

    disabledButton: {
        backgroundColor: "#9BCDCF",
    },

    searchButtonText: {
        fontSize: 14,
        fontWeight: "700",
        color: "#FFFFFF",
    },

    // Recent Searches Header
    recentHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 10,
    },

    recentTitle: {
        fontSize: 13,
        fontWeight: "700",
        color: "#202729",
    },

    clearText: {
        fontSize: 11,
        fontWeight: "600",
        color: "#078B98",
    },

    // Recent Searches Card
    recentCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 14,
        borderWidth: 1,
        borderColor: "#E4E9E9",
        paddingHorizontal: 10,
    },

    recentItem: {
        flexDirection: "row",
        alignItems: "center",
        minHeight: 54,
    },

    recentDivider: {
        borderBottomWidth: 1,
        borderBottomColor: "#EDF0F0",
    },

    recentIconContainer: {
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: "#E6F3F4",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 10,
    },

    clockIcon: {
        width: 18,
        height: 18,
    },

    recentContent: {
        flex: 1,
    },

    routeText: {
        fontSize: 11,
        fontWeight: "600",
        color: "#202729",
    },

    recentTime: {
        fontSize: 9,
        color: "#899598",
        marginTop: 3,
    },

    recentArrow: {
        width: 14,
        height: 14,
        marginLeft: 8,
    },
});
