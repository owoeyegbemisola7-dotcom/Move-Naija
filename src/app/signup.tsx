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
import { registerUser } from "../services/authService";

export default function SignupScreen() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [acceptedTerms, setAcceptedTerms] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [loading, setLoading] = useState(false);

    const hasSixCharacters = password.length >= 6;
    const hasUppercase = /[A-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);

    const handleCreateAccount = async () => {
        // Validate required fields
        if (!name.trim() || !email.trim() || !password) {
            Alert.alert("Incomplete Details", "Please fill in all fields.");
            return;
        }

        // Validate email
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            Alert.alert("Invalid Email", "Please enter a valid email address.");
            return;
        }

        // Validate password
        if (!hasSixCharacters || !hasUppercase || !hasNumber) {
            Alert.alert(
                "Weak Password",
                "Please meet all three password requirements.",
            );
            return;
        }

        // Check terms and conditions
        if (!acceptedTerms) {
            Alert.alert(
                "Terms and Conditions",
                "Please agree to the Terms of Service and Privacy Policy.",
            );
            return;
        }

        // Send registration request
        try {
            setLoading(true);

            const userData = {
                fullName: name.trim(),
                email: email.trim().toLowerCase(),
                password,
            };

            await registerUser(userData);

            // Registration succeeded
            setShowSuccess(true);
        } catch (error) {
            // Handle registration errors
            const message =
                error instanceof Error
                    ? error.message
                    : "Unable to create your account. Please try again.";

            Alert.alert("Registration Failed", message);
        } finally {
            // Stop loading
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <Pressable style={styles.backButton} onPress={() => router.back()}>
                <Text style={styles.backText}>‹</Text>
            </Pressable>

            <Text style={styles.title}>Create your account</Text>

            <Text style={styles.subtitle}>
                Sign up to contribute routes and make
                {"\n"}commuting easier for everyone.
            </Text>

            <View style={styles.form}>
                <Text style={styles.label}>Full Name</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter your name"
                    placeholderTextColor="#777777"
                    value={name}
                    onChangeText={setName}
                />

                <Text style={styles.label}>Email</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter your email"
                    placeholderTextColor="#777777"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                />

                <Text style={styles.label}>Password</Text>
                <View style={styles.passwordContainer}>
                    <TextInput
                        style={styles.passwordInput}
                        placeholder="Create a password"
                        placeholderTextColor="#777777"
                        value={password}
                        onChangeText={setPassword}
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

                <View style={styles.requirements}>
                    <Text style={styles.requirement}>
                        {hasSixCharacters ? "✓" : "●"} At least 6 characters
                    </Text>
                    <Text style={styles.requirement}>
                        {hasUppercase ? "✓" : "●"} At least one uppercase letter
                    </Text>
                    <Text style={styles.requirement}>
                        {hasNumber ? "✓" : "●"} At least one number
                    </Text>
                </View>

                <Pressable
                    style={styles.termsRow}
                    onPress={() => setAcceptedTerms(!acceptedTerms)}
                >
                    <View style={styles.checkbox}>
                        {acceptedTerms && (
                            <Text style={styles.checkmark}>✓</Text>
                        )}
                    </View>

                    <Text style={styles.termsText}>
                        I agree to the Terms of Service and Privacy Policy.
                    </Text>
                </Pressable>

                <Pressable
                    style={styles.createButton}
                    onPress={handleCreateAccount}
                    disabled={loading}
                >
                    <Text style={styles.createButtonText}>
                        {loading ? "Creating Account..." : "Create Account"}
                    </Text>
                </Pressable>
            </View>

            <View style={styles.footer}>
                <Text style={styles.footerText}>Already have an account? </Text>

                <Pressable onPress={() => router.push("/login")}>
                    <Text style={styles.loginLink}>Log In</Text>
                </Pressable>
            </View>

            <Modal
                visible={showSuccess}
                transparent
                animationType="slide"
                onRequestClose={() => setShowSuccess(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.successModal}>
                        <View style={styles.successIcon}>
                            <Text style={styles.successCheck}>✓</Text>
                        </View>

                        <Text style={styles.successTitle}>
                            Account Created
                            {"\n"}Successfully!
                        </Text>

                        <Text style={styles.successMessage}>
                            Your MoveNaija account is
                            {"\n"}ready. Welcome aboard!
                        </Text>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F7FAFA",
        paddingHorizontal: 20,
        paddingTop: 55,
    },
    backButton: {
        width: 28,
        height: 28,
        borderRadius: 20,
        backgroundColor: "#FFFFFF",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 18,
    },
    backText: {
        fontFamily: "Inter",
        fontSize: 25,
        color: "#202729",
        lineHeight: 27,
    },
    title: {
        fontFamily: "Inter",
        fontSize: 20,
        fontWeight: "bold",
        color: "#202729",
        textAlign: "center",
        marginBottom: 8,
    },
    subtitle: {
        fontFamily: "Inter",
        fontSize: 12,
        color: "#333333",
        textAlign: "center",
        lineHeight: 17,
        marginBottom: 25,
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
        paddingHorizontal: 12,
        fontSize: 12,
        backgroundColor: "#FFFFFF",
        marginBottom: 12,
    },
    passwordContainer: {
        height: 43,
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
        fontSize: 12,
    },
    eyeIcon: {
        width: 24,
        height: 24,
    },
    requirements: {
        marginTop: 12,
        marginBottom: 18,
        gap: 7,
    },
    requirement: {
        fontFamily: "Inter",
        fontSize: 11,
        color: "#202729",
    },
    termsRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 22,
    },
    checkbox: {
        width: 14,
        height: 14,
        borderWidth: 1,
        borderColor: "#202729",
        borderRadius: 2,
        marginRight: 9,
        alignItems: "center",
        justifyContent: "center",
    },
    checkmark: {
        fontFamily: "Inter",
        fontSize: 11,
        color: "#078895",
        lineHeight: 12,
        textAlign: "center",
        textAlignVertical: "center",
        includeFontPadding: false,
    },
    termsText: {
        fontFamily: "Inter",
        flex: 1,
        fontSize: 10,
        color: "#333333",
        lineHeight: 15,
    },
    createButton: {
        height: 46,
        backgroundColor: "#078895",
        borderRadius: 25,
        alignItems: "center",
        justifyContent: "center",
    },
    createButtonText: {
        fontFamily: "Inter",
        color: "#FFFFFF",
        fontSize: 13,
        fontWeight: "bold",
    },
    footer: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        marginTop: "auto",
        marginBottom: 25,
    },
    footerText: {
        fontFamily: "Inter",
        fontSize: 10,
        color: "#333333",
    },
    loginLink: {
        fontFamily: "Inter",
        fontSize: 10,
        fontWeight: "bold",
        color: "#078895",
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0, 0, 0, 0.45)",
        justifyContent: "flex-end",
    },
    successModal: {
        height: "50%",
        backgroundColor: "#FFFFFF",
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        alignItems: "center",
        justifyContent: "center",
        padding: 25,
    },
    successIcon: {
        width: 55,
        height: 55,
        borderWidth: 2,
        borderColor: "#16A35A",
        borderRadius: 30,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 18,
    },
    successCheck: {
        fontFamily: "Inter",
        fontSize: 38,
        color: "#16A35A",
    },
    successTitle: {
        fontFamily: "Inter",
        fontSize: 18,
        fontWeight: "bold",
        color: "#202729",
        textAlign: "center",
        lineHeight: 24,
        marginBottom: 12,
    },
    successMessage: {
        fontFamily: "Inter",
        fontSize: 13,
        color: "#333333",
        textAlign: "center",
        lineHeight: 19,
    },
});
