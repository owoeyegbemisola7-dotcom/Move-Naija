import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function ResetLinkSentScreen() {
    const { email } = useLocalSearchParams<{ email: string }>();

    const [seconds, setSeconds] = useState(30);
    const [showMessage, setShowMessage] = useState(false);

    // Countdown timer
    useEffect(() => {
        if (seconds <= 0) return;

        const timer = setTimeout(() => {
            setSeconds((previous) => previous - 1);
        }, 1000);

        return () => clearTimeout(timer);
    }, [seconds]);

    // Hide resend notification after 3 seconds
    useEffect(() => {
        if (!showMessage) return;

        const timer = setTimeout(() => {
            setShowMessage(false);
        }, 3000);

        return () => clearTimeout(timer);
    }, [showMessage]);

    // Resend link demonstration
    const handleResend = () => {
        setSeconds(30);
        setShowMessage(true);
    };

    return (
        <View style={styles.container}>
            {/* Back Arrow */}
            <Pressable style={styles.backButton} onPress={() => router.back()}>
                <Text style={styles.backText}>‹</Text>
            </Pressable>

            {/* Move Naija Logo */}
            <Image
                source={require("../../assets/images/move-naija-transparent-logo-image.png")}
                style={styles.logo}
                resizeMode="contain"
            />

            {/* Main Content */}
            <View style={styles.content}>
                <Text style={styles.title}>Reset Link Sent!</Text>

                <Text style={styles.description}>
                    We've sent a password reset link to
                    {"\n"}
                    <Text style={styles.email}>{email}</Text>. Check your inbox
                    and follow the instructions to reset your password.
                </Text>

                {/* Countdown and Resend Button */}
                <Pressable
                    style={[
                        styles.resendButton,
                        seconds > 0 && styles.disabledResendButton,
                    ]}
                    disabled={seconds > 0}
                    onPress={handleResend}
                >
                    <Text style={styles.resendText}>
                        {seconds > 0
                            ? `Resend link in 0:${String(seconds).padStart(2, "0")}`
                            : "Resend Link"}
                    </Text>
                </Pressable>

                {/* Back to Login */}
                <Pressable
                    style={styles.loginButton}
                    onPress={() => router.replace("/login")}
                >
                    <Text style={styles.loginText}>Back to Log In</Text>
                </Pressable>
            </View>

            {/* Resend Confirmation Notification */}
            {showMessage && (
                <View style={styles.notification}>
                    <Text style={styles.notificationIcon}>✓</Text>
                    <Text style={styles.notificationText}>
                        A new reset link has been sent
                    </Text>
                </View>
            )}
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
        alignItems: "center",
        marginTop: 12,
        width: "100%",
    },

    title: {
        fontFamily: "Inter",
        fontSize: 18,
        fontWeight: "bold",
        color: "#202729",
        marginBottom: 12,
    },

    description: {
        fontFamily: "Inter",
        fontSize: 11,
        lineHeight: 15,
        color: "#333333",
        textAlign: "center",
        marginBottom: 35,
        paddingHorizontal: 5,
    },

    email: {
        fontFamily: "Inter",
        fontWeight: "bold",
        color: "#202729",
    },

    resendButton: {
        width: "100%",
        height: 45,
        borderRadius: 25,
        backgroundColor: "#078895",
        justifyContent: "center",
        alignItems: "center",
    },

    disabledResendButton: {
        backgroundColor: "#91C9CD",
    },

    resendText: {
        fontFamily: "Inter",
        color: "#FFFFFF",
        fontSize: 12,
        fontWeight: "bold",
    },

    loginButton: {
        marginTop: 18,
        padding: 8,
    },

    loginText: {
        fontFamily: "Inter",
        color: "#078895",
        fontSize: 12,
        fontWeight: "bold",
    },

    notification: {
        position: "absolute",
        bottom: 20,
        left: 10,
        right: 10,
        minHeight: 48,
        backgroundColor: "#172020",
        borderRadius: 10,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 14,
        gap: 10,
    },

    notificationIcon: {
        fontFamily: "Inter",
        color: "#20A464",
        fontSize: 16,
        fontWeight: "bold",
    },

    notificationText: {
        fontFamily: "Inter",
        color: "#FFFFFF",
        fontSize: 11,
        flex: 1,
    },
});
