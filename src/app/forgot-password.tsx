import { router } from "expo-router";
import { useState } from "react";
import {
    Alert,
    Image,
    Modal,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

export default function ForgotPasswordScreen() {
    const [email, setEmail] = useState("");
    const [showNotFound, setShowNotFound] = useState(false);

    const handleSendResetLink = () => {
        if (!email.trim()) {
            Alert.alert("Email Required", "Please enter your email address.");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.trim())) {
            Alert.alert("Invalid Email", "Please enter a valid email address.");
            return;
        }

        // Temporary demonstration of the Email Not Found state.
        // Real account checking requires backend authentication.
        if (email.trim().toLowerCase() === "notfound@example.com") {
            setShowNotFound(true);
            return;
        }

        router.push({
            pathname: "/reset-link-sent",
            params: { email: email.trim() },
        });
    };

    return (
        <View style={styles.container}>
            <Pressable style={styles.backButton} onPress={() => router.back()}>
                <Text style={styles.backText}>‹</Text>
            </Pressable>

            <Image
                source={require("../../assets/images/move-naija-transparent-logo-image.png")}
                style={styles.logo}
                resizeMode="contain"
            />

            <View style={styles.content}>
                <Text style={styles.title}>Forgot your password?</Text>

                <Text style={styles.description}>
                    No worries! Enter the email address associated with your
                    MoveNaija account and we'll send you a link to reset your
                    password.
                </Text>

                <View style={styles.form}>
                    <Text style={styles.label}>Email</Text>

                    <TextInput
                        style={styles.input}
                        placeholder="Enter your email"
                        placeholderTextColor="#777777"
                        keyboardType="email-address"
                        autoCapitalize="none"
                        autoCorrect={false}
                        value={email}
                        onChangeText={setEmail}
                    />

                    <Pressable
                        style={styles.button}
                        onPress={handleSendResetLink}
                    >
                        <Text style={styles.buttonText}>Send Reset Link</Text>
                    </Pressable>
                </View>
            </View>

            {/* Email Not Found Bottom Sheet */}
            <Modal
                visible={showNotFound}
                transparent
                animationType="slide"
                onRequestClose={() => setShowNotFound(false)}
            >
                <View style={styles.modalOverlay}>
                    <Pressable
                        style={styles.dismissArea}
                        onPress={() => setShowNotFound(false)}
                    />

                    <View style={styles.bottomSheet}>
                        <View style={styles.errorIcon}>
                            <Text style={styles.errorIconText}>!</Text>
                        </View>

                        <Text style={styles.errorTitle}>Email Not Found</Text>

                        <Text style={styles.errorDescription}>
                            We couldn't find a MoveNaija account with this email
                            account
                        </Text>

                        <Pressable
                            style={styles.tryAgainButton}
                            onPress={() => setShowNotFound(false)}
                        >
                            <Text style={styles.tryAgainText}>Try Again</Text>
                        </Pressable>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F1F9F9",
        paddingHorizontal: 22,
    },
    backButton: {
        marginTop: 38,
        width: 38,
        height: 38,
        borderRadius: 19,
        backgroundColor: "#FFFFFF",
        justifyContent: "center",
        alignItems: "center",
    },
    backText: {
        fontFamily: "Inter",
        fontSize: 29,
        color: "#202729",
        marginTop: -3,
    },
    logo: {
        width: 165,
        height: 85,
        alignSelf: "center",
        marginTop: 12,
        marginBottom: 8,
    },
    content: {
        width: "100%",
        alignItems: "center",
        marginTop: 12,
    },
    title: {
        fontFamily: "Inter",
        fontSize: 18,
        fontWeight: "bold",
        color: "#202729",
        textAlign: "center",
        marginBottom: 14,
    },
    description: {
        fontFamily: "Inter",
        fontSize: 12,
        lineHeight: 16,
        color: "#333333",
        textAlign: "center",
        paddingHorizontal: 5,
        marginBottom: 30,
    },
    form: {
        width: "100%",
    },
    label: {
        fontFamily: "Inter",
        fontSize: 11,
        fontWeight: "600",
        color: "#202729",
        marginBottom: 7,
    },
    input: {
        fontFamily: "Inter",
        height: 43,
        borderWidth: 1,
        borderColor: "#D9E0E1",
        borderRadius: 12,
        backgroundColor: "#FFFFFF",
        paddingHorizontal: 12,
        fontSize: 12,
        color: "#202729",
        marginBottom: 25,
    },
    button: {
        height: 45,
        backgroundColor: "#078895",
        borderRadius: 25,
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
    },
    buttonText: {
        fontFamily: "Inter",
        color: "#FFFFFF",
        fontSize: 12,
        fontWeight: "bold",
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.48)",
        justifyContent: "flex-end",
    },
    dismissArea: {
        flex: 1,
    },
    bottomSheet: {
        backgroundColor: "#FFFFFF",
        borderTopLeftRadius: 22,
        borderTopRightRadius: 22,
        paddingHorizontal: 20,
        paddingTop: 35,
        paddingBottom: 38,
        alignItems: "center",
    },
    errorIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: "#E92727",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 20,
    },
    errorIconText: {
        fontFamily: "Inter",
        color: "#FFFFFF",
        fontSize: 34,
        fontWeight: "bold",
    },
    errorTitle: {
        fontFamily: "Inter",
        fontSize: 17,
        fontWeight: "bold",
        color: "#202729",
        marginBottom: 12,
    },
    errorDescription: {
        fontFamily: "Inter",
        fontSize: 12,
        lineHeight: 17,
        color: "#333333",
        textAlign: "center",
        marginBottom: 25,
    },
    tryAgainButton: {
        width: "100%",
        height: 45,
        backgroundColor: "#078895",
        borderRadius: 25,
        justifyContent: "center",
        alignItems: "center",
    },
    tryAgainText: {
        fontFamily: "Inter",
        color: "#FFFFFF",
        fontSize: 12,
        fontWeight: "bold",
    },
});
