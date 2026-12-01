
import * as Location from 'expo-location';
import { router } from 'expo-router';
import { useState } from 'react';
import {
    Alert,
    Pressable,
    StyleSheet,
    Text,
    View,
} from 'react-native';

export default function LocationScreen() {
  const [loading, setLoading] = useState(false);

  const handleEnableLocation = async () => {
    try {
      setLoading(true);

      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status === 'granted') {
        router.push('/login');
      } else {
        Alert.alert(
          'Location Permission',
          'Location access was not granted. You can continue without it.',
        );
      }
    } catch (error) {
      Alert.alert(
        'Location Error',
        'Unable to request location permission. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSkipLocation = () => {
    router.push('/login');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enable Location</Text>

      <Text style={styles.description}>
        Allow Move Naija to use your location so we can find the nearest bus stop.
        You can also search for a place instead.
      </Text>

      <Pressable
        style={styles.button}
        onPress={handleEnableLocation}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? 'Requesting...' : 'Enable Location'}
        </Text>
      </Pressable>

      <Pressable
        style={styles.skipButton}
        onPress={handleSkipLocation}
      >
        <Text style={styles.skipText}>Skip for Now</Text>
      </Pressable>

      <Text style={styles.note}>
        You can search manually anytime.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  description: {
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 30,
  },
  button: {
    width: '100%',
    padding: 16,
    backgroundColor: '#087F8C',
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  skipButton: {
    padding: 14,
  },
  skipText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  note: {
    fontSize: 13,
    marginTop: 15,
  },
});
