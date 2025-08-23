// locations.ts
export interface LocationPoint {
    name: string;
    lat: number;
    lng: number;
  }
  
  export const approximateLocations: LocationPoint[] = [
    { name: "City Centre (CBD)", lat: -1.286389, lng: 36.817223 },
    { name: "Kawangware", lat: -1.2975, lng: 36.7511 },
    { name: "Westlands", lat: -1.2675, lng: 36.8060 },
    { name: "Rongai", lat: -1.3964, lng: 36.7700 },
    { name: "Juja", lat: -1.1016, lng: 37.0144 },
    { name: "Kayole", lat: -1.2778, lng: 36.8978 },
    { name: "Ruiru", lat: -1.1489, lng: 36.9636 },
    { name: "Syokimau", lat: -1.3486, lng: 36.9075 },
    { name: "Kangemi", lat: -1.2700, lng: 36.7300 },
    { name: "Lavington", lat: -1.2686, lng: 36.7789 },
    { name: "Ruaka", lat: -1.1833, lng: 36.8333 },
  ];
  
  // Helper function to calculate distance between two points (Haversine formula)
  function getDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }
  
  // Function to find the closest location from the user's coordinates
 // Function to find the closest location from the user's coordinates
export function findClosestLocation(userLat: number, userLng: number): string | null {
  let closestLocation: string | null = null;
  let smallestDistance = Infinity;

  for (const point of approximateLocations) {
    const distance = getDistance(userLat, userLng, point.lat, point.lng);
    if (distance < smallestDistance) {
      smallestDistance = distance;
      closestLocation = point.name;
    }
  }

  // Reduced threshold from 20km to 2km as requested
  if (smallestDistance > 2) { // Now only 2km radius
    return null; // User is too far from any known location
  }

  return closestLocation;
}