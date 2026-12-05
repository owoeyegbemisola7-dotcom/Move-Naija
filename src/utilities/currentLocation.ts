import * as Location from "expo-location";

// Possible outcomes when retrieving the user's location
export type CurrentLocationResult =
    | {
          success: true;
          address: string;
      }
    | {
          success: false;
          reason: "permission" | "services" | "unavailable";
      };

// Get Current Location
export const getCurrentLocation = async (): Promise<CurrentLocationResult> => {
    try {
        // 1. Check Location Permission
        const { status } = await Location.getForegroundPermissionsAsync();

        if (status !== "granted") {
            return {
                success: false,
                reason: "permission",
            };
        }

        // 2. Check Device Location Services
        const servicesEnabled = await Location.hasServicesEnabledAsync();

        if (!servicesEnabled) {
            return {
                success: false,
                reason: "services",
            };
        }

        // 3. Retrieve Current Coordinates
        const location = await Location.getCurrentPositionAsync({
            accuracy: Location.Accuracy.Balanced,
        });

        // 4. Convert Coordinates Into A Readable Address
        const addresses = await Location.reverseGeocodeAsync({
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
        });

        const place = addresses[0];

        // 5. Build Address
        const addressParts = [
            place?.name,
            place?.street,
            place?.district,
            place?.city,
        ].filter(
            (part, index, array): part is string =>
                Boolean(part) && array.indexOf(part) === index,
        );

        const address =
            addressParts.length > 0
                ? addressParts.join(", ")
                : `${location.coords.latitude.toFixed(5)}, ${location.coords.longitude.toFixed(5)}`;

        return {
            success: true,
            address,
        };
    } catch (error) {
        console.error("Unable to retrieve current location:", error);

        return {
            success: false,
            reason: "unavailable",
        };
    }
};
