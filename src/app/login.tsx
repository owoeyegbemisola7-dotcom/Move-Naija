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

export default function LoginScreen() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showError, setShowError] = useState(false);

    const handleLogin = () => {
        router.replace("/(tabs)/home");
    };

    return (
        <View style={styles.container}>
            <Image
                source={require("../../assets/images/move-naija-transparent-logo-image.png")}
                style={styles.logo}
                resizeMode="contain"
            />

            <Text style={styles.title}>Welcome back</Text>

            <Text style={styles.subtitle}>
                Log in to continue your journey
                {"\n"}with Move Naija.
            </Text>

            <View style={styles.form}>
                <Text style={styles.label}>Email</Text>

                <TextInput
                    style={[styles.input, showError && styles.errorInput]}
                    placeholder="Enter your email"
                    placeholderTextColor="#777777"
                    value={email}
                    onChangeText={(value) => {
                        setEmail(value);
                        setShowError(false);
                    }}
                    keyboardType="email-address"
                    autoCapitalize="none"
                />

                <Text style={styles.label}>Password</Text>

                <View
                    style={[
                        styles.passwordContainer,
                        showError && styles.errorInput,
                    ]}
                >
                    <TextInput
                        style={styles.passwordInput}
                        placeholder="Enter your password"
                        placeholderTextColor="#777777"
                        value={password}
                        onChangeText={(value) => {
                            setPassword(value);
                            setShowError(false);
                        }}
                        secureTextEntry={!showPassword}
                    />

                    <Pressable
                        onPress={() => setShowPassword((prev) => !prev)}
                        hitSlop={10}
                    >
                        <Image
                            source={
                                showPassword
                                    ? require("../../assets/icons/shown-icon.png")
                                    : require("../../assets/icons/hidden-icon.png")
                            }
                            style={styles.eyeIcon}
                            resizeMode="contain"
                        />
                    </Pressable>
                </View>

                {showError && (
                    <Text style={styles.errorMessage}>
                        The email or password is incorrect
                    </Text>
                )}

                {/* Navigate to Phase 2 Password Recovery */}
                <Pressable
                    style={styles.forgotButton}
                    onPress={() => router.push("/forgot-password")}
                >
                    <Text style={styles.forgotText}>Forgot Password?</Text>
                </Pressable>

                <Pressable style={styles.loginButton} onPress={handleLogin}>
                    <Text style={styles.loginButtonText}>Log In</Text>
                </Pressable>
            </View>

            <View style={styles.footer}>
                <Text style={styles.footerText}>Don't have an account? </Text>

                <Pressable onPress={() => router.push("/signup")}>
                    <Text style={styles.createAccount}>Create Account</Text>
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F7FAFA",
        paddingHorizontal: 20,
        paddingTop: 65,
    },
    logo: {
        width: 170,
        height: 90,
        alignSelf: "center",
        marginBottom: 10,
    },
    title: {
        fontFamily: "Inter",
        fontSize: 22,
        fontWeight: "bold",
        color: "#202729",
        textAlign: "center",
        marginTop: 8,
        marginBottom: 10,
    },
    subtitle: {
        fontFamily: "Inter",
        fontSize: 14,
        color: "#333333",
        textAlign: "center",
        lineHeight: 20,
        marginBottom: 28,
    },
    form: {
        width: "100%",
    },
    label: {
        fontFamily: "Inter",
        fontSize: 12,
        fontWeight: "600",
        color: "#202729",
        marginBottom: 8,
    },
    input: {
        fontFamily: "Inter",
        height: 44,
        borderWidth: 1,
        borderColor: "#D9E0E1",
        borderRadius: 12,
        paddingHorizontal: 12,
        fontSize: 13,
        backgroundColor: "#FFFFFF",
        marginBottom: 16,
    },
    errorInput: {
        borderColor: "#FF7777",
    },
    passwordContainer: {
        height: 44,
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#D9E0E1",
        borderRadius: 12,
        backgroundColor: "#FFFFFF",
        paddingHorizontal: 12,
    },
    passwordInput: {
        fontFamily: "Inter",
        flex: 1,
        height: "100%",
        fontSize: 13,
    },
    eyeIcon: {
        fontFamily: "Inter",
        fontSize: 19,
        color: "#202729",
        paddingLeft: 8,
    },
    errorMessage: {
        fontFamily: "Inter",
        color: "#E34B4B",
        fontSize: 12,
        marginTop: 8,
    },
    forgotButton: {
        alignSelf: "flex-end",
        marginTop: 10,
        marginBottom: 20,
    },
    forgotText: {
        fontFamily: "Inter",
        color: "#078895",
        fontSize: 12,
        fontWeight: "600",
    },
    loginButton: {
        height: 48,
        backgroundColor: "#078895",
        borderRadius: 25,
        alignItems: "center",
        justifyContent: "center",
    },
    loginButtonText: {
        fontFamily: "Inter",
        color: "#FFFFFF",
        fontSize: 14,
        fontWeight: "bold",
    },
    footer: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        marginTop: "auto",
        marginBottom: 28,
    },
    footerText: {
        fontFamily: "Inter",
        fontSize: 11,
        color: "#333333",
    },
    createAccount: {
        fontFamily: "Inter",
        fontSize: 11,
        fontWeight: "bold",
        color: "#078895",
    },
});
