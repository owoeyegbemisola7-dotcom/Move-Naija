import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

type LocationAccessModalProps = {
    visible: boolean;
    onClose: () => void;
    onOpenSettings: () => void;
    onSearchPlace: () => void;
};

export default function LocationAccessModal({
    visible,
    onClose,
    onOpenSettings,
    onSearchPlace,
}: LocationAccessModalProps) {
    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            statusBarTranslucent
            onRequestClose={onClose}
        >
            <View style={styles.overlay}>
                {/* Background */}
                <Pressable style={styles.backdrop} onPress={onClose} />

                {/* Bottom Sheet */}
                <View style={styles.bottomSheet}>
                    <View style={styles.handle} />

                    {/* Location Off Icon */}
                    <View style={styles.iconContainer}>
                        <Text style={styles.locationIcon}>⊘</Text>
                    </View>

                    {/* Heading */}
                    <Text style={styles.title}>Location access is off</Text>

                    {/* Description */}
                    <Text style={styles.description}>
                        Allow Move Naija to use your location so we can find the
                        nearest bus stop. You can also search for a place
                        instead.
                    </Text>

                    {/* Open Settings */}
                    <Pressable
                        style={styles.settingsButton}
                        onPress={onOpenSettings}
                    >
                        <Text style={styles.settingsButtonText}>
                            Open Settings
                        </Text>
                    </Pressable>

                    {/* Search Manually */}
                    <Pressable
                        style={styles.searchButton}
                        onPress={onSearchPlace}
                    >
                        <Text style={styles.searchButtonText}>
                            Search for a Place
                        </Text>
                    </Pressable>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: "flex-end",
    },

    backdrop: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: "rgba(0, 0, 0, 0.45)",
    },

    bottomSheet: {
        backgroundColor: "#FFFFFF",
        borderTopLeftRadius: 22,
        borderTopRightRadius: 22,
        paddingHorizontal: 12,
        paddingTop: 8,
        paddingBottom: 20,
        alignItems: "center",
    },

    handle: {
        width: 38,
        height: 4,
        borderRadius: 2,
        backgroundColor: "#D1D8D8",
        marginBottom: 10,
    },

    iconContainer: {
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: "#FFF0F0",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 12,
    },

    locationIcon: {
        fontSize: 25,
        color: "#F04444",
    },

    title: {
        fontFamily: "Inter",
        fontSize: 14,
        fontWeight: "700",
        color: "#202729",
        marginBottom: 10,
    },

    description: {
        fontFamily: "Inter",
        fontSize: 10,
        lineHeight: 15,
        color: "#657174",
        textAlign: "center",
        marginBottom: 15,
        paddingHorizontal: 4,
    },

    settingsButton: {
        width: "100%",
        height: 43,
        borderRadius: 24,
        backgroundColor: "#078B98",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 8,
    },

    settingsButtonText: {
        fontFamily: "Inter",
        fontSize: 12,
        fontWeight: "700",
        color: "#FFFFFF",
    },

    searchButton: {
        width: "100%",
        height: 43,
        borderRadius: 24,
        borderWidth: 1,
        borderColor: "#078B98",
        alignItems: "center",
        justifyContent: "center",
    },

    searchButtonText: {
        fontFamily: "Inter",
        fontSize: 12,
        fontWeight: "700",
        color: "#078B98",
    },
});