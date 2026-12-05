import { router } from "expo-router";
import { useState } from "react";
import {
    Image,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

export default function NewPasswordScreen() {
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [showMismatch, setShowMismatch] = useState(false);

    const hasLength = password.length >= 6;
    const hasUppercase = /[A-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);

    const handleResetPassword = () => {
        if (!password || !confirmPassword) {
            return;
        }

        if (!hasLength || !hasUppercase || !hasNumber) {
            return;
        }

        if (password !== confirmPassword) {
            setShowMismatch(true);
            return;
        }

        setShowMismatch(false);
        router.replace("/password-success");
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
                <Text style={styles.title}>Create a new password</Text>

                <Text style={styles.description}>
                    Choose a strong password to keep your
                    {"\n"}MoveNaija account secure.
                </Text>

                {/* New Password */}
                <Text style={styles.label}>New Password</Text>

                <View style={styles.passwordContainer}>
                    <TextInput
                        style={styles.input}
                        placeholder="Enter new password"
                        placeholderTextColor="#777777"
                        value={password}
                        onChangeText={(value) => {
                            setPassword(value);
                            setShowMismatch(false);
                        }}
                        secureTextEntry={!showPassword}
                    />

                    <Pressable onPress={() => setShowPassword(!showPassword)}>
                        <Text style={styles.eyeIcon}>
                            {showPassword ? "◉" : "⊘"}
                        </Text>
                    </Pressable>
                </View>

                {showMismatch && (
                    <Text style={styles.errorText}>
                        Passwords do not match.
                    </Text>
                )}

                {/* Confirm New Password */}
                <Text style={styles.label}>Confirm New Password</Text>

                <View style={styles.passwordContainer}>
                    <TextInput
                        style={styles.input}
                        placeholder="Confirm new password"
                        placeholderTextColor="#777777"
                        value={confirmPassword}
                        onChangeText={(value) => {
                            setConfirmPassword(value);
                            setShowMismatch(false);
                        }}
                        secureTextEntry={!showConfirmPassword}
                    />

                    <Pressable
                        onPress={() =>
                            setShowConfirmPassword(!showConfirmPassword)
                        }
                    >
                        <Text style={styles.eyeIcon}>
                            {showConfirmPassword ? "◉" : "⊘"}
                        </Text>
                    </Pressable>
                </View>

                {showMismatch && (
                    <Text style={styles.errorText}>
                        Passwords do not match.
                    </Text>
                )}

                {/* Password Requirements */}
                <View style={styles.requirements}>
                    <Text style={styles.requirement}>
                        <Text style={hasLength ? styles.green : styles.dark}>
                            {hasLength ? "●" : "●"}
                        </Text>
                        {"  "}At least 6 characters
                    </Text>

                    <Text style={styles.requirement}>
                        <Text style={hasUppercase ? styles.green : styles.dark}>
                            ●
                        </Text>
                        {"  "}At least one uppercase letter
                    </Text>

                    <Text style={styles.requirement}>
                        <Text style={hasNumber ? styles.green : styles.dark}>
                            ●
                        </Text>
                        {"  "}At least one number
                    </Text>
                </View>

                {/* Reset Password */}
                <Pressable style={styles.button} onPress={handleResetPassword}>
                    <Text style={styles.buttonText}>Reset Password</Text>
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
        marginBottom: 5,
    },

    content: {
        width: "100%",
        marginTop: 5,
    },

    title: {
        fontFamily: "Inter",
        fontSize: 17,
        fontWeight: "bold",
        color: "#202729",
        textAlign: "center",
        marginBottom: 10,
    },

    description: {
        fontFamily: "Inter",
        fontSize: 11,
        lineHeight: 15,
        color: "#333333",
        textAlign: "center",
        marginBottom: 22,
    },

    label: {
        fontFamily: "Inter",
        fontSize: 11,
        fontWeight: "600",
        color: "#202729",
        marginBottom: 6,
        marginTop: 10,
    },

    passwordContainer: {
        height: 42,
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#D9E0E1",
        borderRadius: 12,
        backgroundColor: "#FFFFFF",
        paddingHorizontal: 11,
    },

    input: {
        fontFamily: "Inter",
        flex: 1,
        height: "100%",
        fontSize: 12,
        color: "#202729",
    },

    eyeIcon: {
        fontFamily: "Inter",
        fontSize: 17,
        color: "#202729",
        paddingLeft: 8,
    },

    errorText: {
        fontFamily: "Inter",
        color: "#E34B4B",
        fontSize: 10,
        marginTop: 5,
    },

    requirements: {
        marginTop: 15,
        marginBottom: 20,
    },

    requirement: {
        fontFamily: "Inter",
        fontSize: 10,
        color: "#333333",
        marginBottom: 7,
    },

    green: {
        fontFamily: "Inter",
        color: "#20A464",
        fontSize: 11,
    },

    dark: {
        fontFamily: "Inter",
        color: "#343A40",
        fontSize: 11,
    },

    button: {
        height: 44,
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
