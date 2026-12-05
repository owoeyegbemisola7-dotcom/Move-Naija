import {
    setDestination,
    setStartingPoint,
} from "@/redux/features/location/locationSlice";
import { useAppDispatch } from "@/redux/hooks";
import { useMemo, useState } from "react";

import {
    Image,
    Linking,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
    ActivityIndicator
} from "react-native";

import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Temporary Data
import { locations } from "@/constants/temporary/locations";
import { recentLocations } from "@/constants/temporary/recentLocations";
import { getCurrentLocation } from "@/utilities/currentLocation";
import LocationAccessModal from "@/components/location/LocationAccessModal";

type LocationType = "Bus stop" | "Terminal" | "Landmark";

type LocationItem = {
    id: string;
    name: string;
    type: string;
    area: string;
    icon: string;
};

export default function LocationSearchScreen() {
    // Redux Dispatch
    const dispatch = useAppDispatch();

    // Safe Area
    const insets = useSafeAreaInsets();

    // Search State
    const [searchQuery, setSearchQuery] = useState("");

    // Recent Locations State
    const [recentItems, setRecentItems] = useState(recentLocations);

    // Location Modal State
    const [locationModalVisible, setLocationModalVisible] = useState(false);

    // Current Location Loading State
    const [isFetchingLocation, setIsFetchingLocation] = useState(false);

    const [locationIssue, setLocationIssue] = useState<
        "permission" | "services" | null
    >(null);

    // Location Unavailable Banner
    const [locationUnavailable, setLocationUnavailable] = useState(false);

    // Navigation Parameters
    const { field } = useLocalSearchParams<{
        field: "from" | "to";
    }>();

    // Check Whether User Is Searching
    const isSearching = searchQuery.trim().length > 0;

    // Filter Locations
    const filteredLocations = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();

        if (!query) return [];

        return locations.filter((item) =>
            `${item.name} ${item.type} ${item.area}`
                .toLowerCase()
                .includes(query),
        );
    }, [searchQuery]);

    // Get Location Icon
    const getLocationIcon = (type: string) => {
        switch (type) {
            case "Bus stop":
                return require("../../../../assets/icons/bus-stop-icon.png");

            case "Terminal":
                return require("../../../../assets/icons/terminal-icon.png");

            case "Landmark":
                return require("../../../../assets/icons/landmark-icon.png");

            default:
                return require("../../../../assets/icons/bus-stop-icon.png");
        }
    };

    // Handle Back Navigation
    const handleGoBack = () => {
        router.back();
    };

    // Handle Current Location
    const handleCurrentLocation = async () => {
        if (isFetchingLocation) return;

        setIsFetchingLocation(true);
        setLocationUnavailable(false);

        try {
            const result = await getCurrentLocation();

            // 1. Location Successfully Retrieved
            if (result.success) {
                if (field === "to") {
                    dispatch(setDestination(result.address));
                } else {
                    dispatch(setStartingPoint(result.address));
                }

                router.back();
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

            // 3. Location Unavailable
            setLocationUnavailable(true);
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

        // The user is already on the location search screen.
        // They can simply use the search input.
    };

    // Handle Clearing Recent Locations
    const handleClearRecent = () => {
        setRecentItems([]);
    };

    // Handle Selecting a Location
    const handleSelectLocation = (item: LocationItem) => {
        if (field === "to") {
            dispatch(setDestination(item.name));
        } else {
            dispatch(setStartingPoint(item.name));
        }

        router.back();
    };

    // Render Location Item
    const renderLocationItem = (
        item: LocationItem,
        index: number,
        total: number,
    ) => (
        <Pressable
            key={item.id}
            style={[
                styles.locationItem,
                index !== total - 1 && styles.locationDivider,
            ]}
            onPress={() => handleSelectLocation(item)}
        >
            {/* Location Category Icon */}
            <View style={styles.locationIconContainer}>
                <Image
                    source={getLocationIcon(item.type)}
                    style={styles.locationIcon}
                    resizeMode="contain"
                />
            </View>

            {/* Location Information */}
            <View style={styles.locationInfo}>
                <Text style={styles.locationName}>{item.name}</Text>

                <View style={styles.locationMeta}>
                    <Text style={styles.locationType}>{item.type}</Text>

                    <Text style={styles.locationArea}>{item.area}</Text>
                </View>
            </View>

            {/* Chevron Icon */}
            <Image
                source={require("../../../../assets/icons/chevron-right-icon.png")}
                style={styles.chevronIcon}
                resizeMode="contain"
            />
        </Pressable>
    );

    return (
        <View
            style={[
                styles.container,
                {
                    paddingTop: insets.top,
                    paddingBottom: insets.bottom,
                },
            ]}
        >
            {/* Header */}
            <View style={styles.header}>
                <Pressable style={styles.backButton} onPress={handleGoBack}>
                    <Image
                        source={require("../../../../assets/icons/back-icon.png")}
                        style={styles.backIcon}
                        resizeMode="contain"
                    />
                </Pressable>

                <Text style={styles.headerTitle}>
                    Choose {field === "to" ? "destination" : "starting point"}
                </Text>
            </View>

            {/* Search Input */}
            <View style={styles.searchContainer}>
                <Image
                    source={require("../../../../assets/icons/search-icon.png")}
                    style={styles.searchIcon}
                    resizeMode="contain"
                />

                <TextInput
                    style={styles.searchInput}
                    placeholder="Search bus stop, terminal or landmark"
                    placeholderTextColor="#899598"
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                    autoFocus
                    returnKeyType="search"
                />

                {isSearching && (
                    <Pressable
                        onPress={() => setSearchQuery("")}
                        style={styles.clearSearchButton}
                    >
                        <Image
                            source={require("../../../../assets/icons/clear-icon.png")}
                            style={styles.clearSearchIcon}
                            resizeMode="contain"
                        />
                    </Pressable>
                )}
            </View>

            {/* Location Unavailable Banner */}
            {locationUnavailable && (
                <View style={styles.locationUnavailable}>
                    <Text style={styles.unavailableIcon}>⌖</Text>

                    <View style={styles.unavailableContent}>
                        <Text style={styles.unavailableTitle}>
                            Current location unavailable
                        </Text>

                        <Text style={styles.unavailableDescription}>
                            Turn on GPS or move to an open area, then try again.
                            You can still search for a place below.
                        </Text>

                        <Pressable onPress={handleCurrentLocation}>
                            <Text style={styles.tryAgainText}>Try again</Text>
                        </Pressable>
                    </View>
                </View>
            )}

            {/* Current Location */}
            <Pressable
                style={styles.currentLocation}
                onPress={handleCurrentLocation}
                disabled={isFetchingLocation}
            >
                <View style={styles.currentLocationIconContainer}>
                    <Image
                        source={require("../../../../assets/icons/current-location-icon.png")}
                        style={styles.currentLocationIcon}
                        resizeMode="contain"
                    />
                </View>

                <View style={styles.currentLocationText}>
                    <Text style={styles.currentLocationTitle}>
                        {isFetchingLocation
                            ? "Fetching current location..."
                            : "Use my current location"}
                    </Text>

                    <Text style={styles.currentLocationSubtitle}>
                        {isFetchingLocation
                            ? "Please wait while we find you"
                            : "Find the nearest stop around you"}
                    </Text>
                </View>

                {isFetchingLocation ? (
                    <ActivityIndicator size="small" color="#078B98" />
                ) : (
                    <Image
                        source={require("../../../../assets/icons/chevron-right-icon.png")}
                        style={styles.currentLocationArrow}
                        resizeMode="contain"
                    />
                )}
            </Pressable>

            {/* Search Results */}
            {isSearching ? (
                <>
                    <Text style={styles.resultCount}>
                        {filteredLocations.length}{" "}
                        {filteredLocations.length === 1 ? "place" : "places"}{" "}
                        match "{searchQuery.trim()}"
                    </Text>

                    <ScrollView
                        style={styles.resultsScroll}
                        showsVerticalScrollIndicator={false}
                        keyboardShouldPersistTaps="handled"
                    >
                        <View style={styles.locationsCard}>
                            {filteredLocations.length > 0 ? (
                                filteredLocations.map((item, index) =>
                                    renderLocationItem(
                                        item,
                                        index,
                                        filteredLocations.length,
                                    ),
                                )
                            ) : (
                                <View style={styles.emptySearchState}>
                                    <View
                                        style={styles.emptySearchIconContainer}
                                    >
                                        <Image
                                            source={require("../../../../assets/icons/search-icon.png")}
                                            style={styles.emptySearchIcon}
                                            resizeMode="contain"
                                        />
                                    </View>

                                    <Text style={styles.emptySearchTitle}>
                                        No places found
                                    </Text>

                                    <Text style={styles.emptySearchDescription}>
                                        We couldn't find "{searchQuery.trim()}".
                                        Check the spelling or try a nearby bus
                                        stop, terminal or landmark.
                                    </Text>

                                    <Text style={styles.emptySearchHelper}>
                                        Try searching again
                                    </Text>
                                </View>
                            )}
                        </View>

                        <Text style={styles.helperText}>
                            Can't find it? Try a nearby landmark or a major bus
                            stop.
                        </Text>
                    </ScrollView>
                </>
            ) : (
                <>
                    {/* Recent Locations Header */}
                    <View style={styles.recentHeader}>
                        <Text style={styles.sectionTitle}>Recent</Text>

                        <Pressable onPress={handleClearRecent}>
                            <Text style={styles.clearText}>Clear</Text>
                        </Pressable>
                    </View>

                    {/* Recent Locations */}
                    <ScrollView
                        style={styles.resultsScroll}
                        showsVerticalScrollIndicator={false}
                    >
                        <View style={styles.locationsCard}>
                            {recentItems.length > 0 ? (
                                recentItems.map((item, index) =>
                                    renderLocationItem(
                                        item,
                                        index,
                                        recentItems.length,
                                    ),
                                )
                            ) : (
                                <View style={styles.emptyResults}>
                                    <Text style={styles.emptyResultsText}>
                                        No recent locations.
                                    </Text>
                                </View>
                            )}
                        </View>
                    </ScrollView>
                </>
            )}

            <LocationAccessModal
                visible={locationModalVisible}
                onClose={() => setLocationModalVisible(false)}
                onOpenSettings={handleOpenLocationSettings}
                onSearchPlace={handleSearchPlace}
            />
        </View>
    );
}

// Styles
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F7F9F9",
        paddingHorizontal: 16,
    },

    // Header
    header: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 14,
        marginBottom: 14,
        gap: 10,
    },

    backButton: {
        width: 34,
        height: 34,
        borderRadius: 17,
        borderWidth: 1,
        borderColor: "#E1E7E7",
        backgroundColor: "#FFFFFF",
        alignItems: "center",
        justifyContent: "center",
    },

    backIcon: {
        width: 17,
        height: 17,
    },

    headerTitle: {
        fontSize: 15,
        fontWeight: "700",
        color: "#202729",
    },

    // Search Input
    searchContainer: {
        height: 40,
        borderWidth: 1,
        borderColor: "#078B98",
        borderRadius: 12,
        backgroundColor: "#FFFFFF",
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 11,
        marginBottom: 12,
    },

    searchIcon: {
        width: 16,
        height: 16,
        marginRight: 8,
    },

    searchInput: {
        flex: 1,
        fontSize: 11,
        color: "#202729",
        paddingVertical: 0,
    },

    clearSearchButton: {
        width: 25,
        height: 25,
        alignItems: "center",
        justifyContent: "center",
    },

    clearSearchIcon: {
        width: 16,
        height: 16,
    },

    // Current Location
    currentLocation: {
        height: 44,
        backgroundColor: "#E6F3F4",
        borderRadius: 12,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 10,
        marginBottom: 14,
    },

    currentLocationIconContainer: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: "#FFFFFF",
        alignItems: "center",
        justifyContent: "center",
    },

    currentLocationIcon: {
        width: 16,
        height: 16,
    },

    currentLocationText: {
        flex: 1,
        marginLeft: 7,
    },

    currentLocationTitle: {
        fontSize: 10,
        fontWeight: "700",
        color: "#078B98",
    },

    currentLocationSubtitle: {
        fontSize: 9,
        color: "#718083",
        marginTop: 2,
    },

    currentLocationArrow: {
        width: 13,
        height: 13,
    },

    // Section Headers
    recentHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 10,
    },

    sectionTitle: {
        fontSize: 12,
        fontWeight: "700",
        color: "#202729",
    },

    clearText: {
        fontSize: 10,
        fontWeight: "600",
        color: "#078B98",
    },

    resultCount: {
        fontSize: 9,
        color: "#899598",
        marginBottom: 10,
    },

    // Location List
    resultsScroll: {
        flex: 1,
    },

    locationsCard: {
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#E4E9E9",
        borderRadius: 14,
        paddingHorizontal: 10,
    },

    locationItem: {
        minHeight: 58,
        flexDirection: "row",
        alignItems: "center",
    },

    locationDivider: {
        borderBottomWidth: 1,
        borderBottomColor: "#E9EEEE",
    },

    locationIconContainer: {
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: "#E6F3F4",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 9,
    },

    locationIcon: {
        width: 17,
        height: 17,
    },

    locationInfo: {
        flex: 1,
        justifyContent: "center",
    },

    locationName: {
        fontSize: 10,
        fontWeight: "700",
        color: "#202729",
        marginBottom: 3,
    },

    locationMeta: {
        flexDirection: "row",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 6,
    },

    locationType: {
        fontSize: 8,
        color: "#078B98",
        backgroundColor: "#E6F3F4",
        borderRadius: 5,
        paddingHorizontal: 5,
        paddingVertical: 2,
        overflow: "hidden",
    },

    locationArea: {
        fontSize: 8,
        color: "#899598",
    },

    chevronIcon: {
        width: 13,
        height: 13,
        marginLeft: 8,
    },

    // Empty Results
    emptyResults: {
        paddingVertical: 24,
        alignItems: "center",
    },

    emptyResultsText: {
        fontSize: 11,
        color: "#899598",
    },

    helperText: {
        fontSize: 9,
        color: "#899598",
        textAlign: "center",
        marginTop: 12,
        marginBottom: 20,
    },

    // Location Unavailable Banner
    locationUnavailable: {
        flexDirection: "row",
        alignItems: "flex-start",
        backgroundColor: "#FFF9E8",
        borderRadius: 12,
        padding: 12,
        marginBottom: 12,
    },

    unavailableIcon: {
        fontSize: 19,
        color: "#D99419",
        marginRight: 9,
    },

    unavailableContent: {
        flex: 1,
    },

    unavailableTitle: {
        fontSize: 10,
        fontWeight: "700",
        color: "#202729",
        marginBottom: 4,
    },

    unavailableDescription: {
        fontSize: 9,
        lineHeight: 13,
        color: "#657174",
    },

    tryAgainText: {
        fontSize: 10,
        fontWeight: "700",
        color: "#078B98",
        marginTop: 7,
    },

    // Empty Search State
    emptySearchState: {
        alignItems: "center",
        paddingHorizontal: 18,
        paddingVertical: 35,
    },

    emptySearchIconContainer: {
        width: 65,
        height: 65,
        borderRadius: 33,
        backgroundColor: "#E6F3F4",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 12,
    },

    emptySearchIcon: {
        width: 24,
        height: 24,
        tintColor: "#078B98",
    },

    emptySearchTitle: {
        fontSize: 13,
        fontWeight: "700",
        color: "#202729",
        marginBottom: 8,
    },

    emptySearchDescription: {
        fontSize: 9,
        lineHeight: 15,
        color: "#718083",
        textAlign: "center",
    },

    emptySearchHelper: {
        fontSize: 9,
        color: "#718083",
        marginTop: 10,
    },
});
