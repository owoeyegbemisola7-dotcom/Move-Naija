import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function PasswordSuccessScreen() {
    return (
        <View style={styles.container}>
            <View style={styles.content}>
                {/* Green Success Checkmark */}
                <View style={styles.successIcon}>
                    <Text style={styles.checkMark}>✓</Text>
                </View>

                {/* Success Heading */}
                <Text style={styles.title}>
                    Password Changed
                    {"\n"}
                    Successfully!
                </Text>

                {/* Confirmation Message */}
                <Text style={styles.description}>
                    Your password has been updated. You can now log in to your
                    MoveNaija account.
                </Text>

                {/* Back to Login */}
                <Pressable
                    style={styles.button}
                    onPress={() => router.replace("/login")}
                >
                    <Text style={styles.buttonText}>Back to Log In</Text>
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F1F9F9",
        paddingHorizontal: 22,
        justifyContent: "center",
    },

    content: {
        width: "100%",
        alignItems: "center",
    },

    successIcon: {
        width: 65,
        height: 65,
        borderRadius: 33,
        borderWidth: 2,
        borderColor: "#20A464",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 27,
    },

    checkMark: {
        fontFamily: "Inter",
        fontSize: 43,
        color: "#20A464",
        fontWeight: "300",
        marginTop: -5,
    },

    title: {
        fontFamily: "Inter",
        fontSize: 18,
        fontWeight: "bold",
        color: "#202729",
        textAlign: "center",
        lineHeight: 23,
        marginBottom: 17,
    },

    description: {
        fontFamily: "Inter",
        fontSize: 11,
        lineHeight: 16,
        color: "#333333",
        textAlign: "center",
        paddingHorizontal: 10,
        marginBottom: 35,
    },

    button: {
        width: "100%",
        height: 45,
        backgroundColor: "#078895",
        borderRadius: 25,
        justifyContent: "center",
        alignItems: "center",
    },

    buttonText: {
        fontFamily: "Inter",
        color: "#FFFFFF",
        fontSize: 12,
        fontWeight: "bold",
    },
});
