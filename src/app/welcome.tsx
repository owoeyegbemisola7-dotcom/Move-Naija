import { router } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function WelcomeScreen() {
    return (
        <View style={styles.container}>
            <Image
                source={require("../../assets/images/move-naija-transparent-logo-image.png")}
                style={styles.logo}
                resizeMode="contain"
            />

            <Text style={styles.title}>Welcome to Move Naija</Text>

            <Text style={styles.subtitle}>Your journey, made simpler.</Text>

            <Pressable
                style={styles.button}
                onPress={() => router.push("/login")}
            >
                <Text style={styles.buttonText}>Log In</Text>
            </Pressable>

            <Pressable
                style={styles.button}
                onPress={() => router.push("/location")}
            >
                <Text style={styles.buttonText}>Continue As Guest</Text>
            </Pressable>

            <Pressable
                style={styles.button}
                onPress={() => router.push("/signup")}
            >
                <Text style={styles.buttonText}>Create an Account</Text>
            </Pressable>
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
    logo: {
        width: 180,
        height: 120,
        marginBottom: 25,
    },
    title: {
        fontFamily: "Inter",
        fontSize: 25,
        fontWeight: "bold",
        marginBottom: 10,
    },
    subtitle: {
        fontFamily: "Inter",
        fontSize: 15,
        marginBottom: 35,
    },
    button: {
        fontFamily: "Inter",
        width: "100%",
        padding: 16,
        backgroundColor: "#087F8C",
        borderRadius: 10,
        marginBottom: 15,
        alignItems: "center",
    },
    buttonText: {
        fontFamily: "Inter",
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "bold",
    },
});
