import * as Location from "expo-location";

export async function getCurrentLocationName(): Promise<string | null> {
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== "granted") return null;

  try {
    const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
    const geocode = await Location.reverseGeocodeAsync({
      latitude: pos.coords.latitude,
      longitude: pos.coords.longitude,
    });

    if (geocode.length > 0) {
      const place = geocode[0];
      const parts = [place.street, place.city, place.name].filter(Boolean);
      return parts.length > 0 ? parts.slice(0, 2).join(", ") : null;
    }
    return null;
  } catch {
    return null;
  }
}
