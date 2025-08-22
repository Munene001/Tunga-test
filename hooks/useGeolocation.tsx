// useGeolocation.ts
import { useState } from 'react';
import { findClosestLocation } from '@/data/location';

export function useGeolocation() {
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const [geolocationError, setGeolocationError] = useState<string | null>(null);
  const [currentLocationName, setCurrentLocationName] = useState<string | null>(null);

  const getLocation = () => {
    if (!navigator.geolocation) {
      setGeolocationError("Geolocation is not supported by your browser.");
      return;
    }

    setIsGettingLocation(true);
    setGeolocationError(null);

    navigator.geolocation.getCurrentPosition(
      // Success callback
      (position) => {
        const { latitude, longitude } = position.coords;
        const locationName = findClosestLocation(latitude, longitude);

        if (locationName) {
          setCurrentLocationName(locationName);
        } else {
          setGeolocationError("You seem to be outside Nairobi. Please enter your location manually.");
        }
        setIsGettingLocation(false);
      },
      // Error callback
      (error) => {
        let errorMessage = "Unable to retrieve your location. Please enter it manually.";
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = "Location request denied. Please enable permissions in your browser or enter manually.";
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = "Location information is unavailable. Please enter your location manually.";
            break;
          case error.TIMEOUT:
            errorMessage = "Location request timed out. Please try again or enter manually.";
            break;
        }
        setGeolocationError(errorMessage);
        setIsGettingLocation(false);
      },
      // Options
      { timeout: 10000 } // 10 second timeout
    );
  };

  return {
    getLocation,
    currentLocationName,
    isGettingLocation,
    geolocationError,
    clearError: () => setGeolocationError(null),
    clearLocation: () => setCurrentLocationName(null)
  };
}