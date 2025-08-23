// components/SearchForm.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@iconify/react";
import { useGeolocation } from "@/hooks/useGeolocation";
import routesData from "@/data/routes.json";
import DestinationSearchPop from "./DestinationSearchPop";

export default function SearchPart() {
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [showOriginSearch, setShowOriginSearch] = useState(false);
  const [showDestinationSearch, setShowDestinationSearch] = useState(false);
  const [routeError, setRouteError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const {
    getLocation,
    currentLocationName,
    isGettingLocation,
    geolocationError,
    clearError,
  } = useGeolocation();

  // Auto-fill the origin input when geolocation succeeds
  useEffect(() => {
    if (currentLocationName) {
      setOrigin(currentLocationName);
    }
  }, [currentLocationName]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRouteError(""); // Clear previous errors
    setIsSubmitting(true);
    
    // Add a small delay to show the loading animation
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Find the route that matches both origin and destination
    const foundRoute = routesData.routes.find(route => 
      route.origin.toLowerCase() === origin.toLowerCase() && 
      route.destination.toLowerCase() === destination.toLowerCase()
    );

    if (foundRoute) {
      // Navigate to the route's slug page
      router.push(`/routes/${foundRoute.slug}`);
    } else {
      // Show error if route not found
      setRouteError("No route found between these locations");
    }
    
    setIsSubmitting(false);
  };

  const handleOriginSelect = (selectedOrigin: string) => {
    setOrigin(selectedOrigin);
    setShowOriginSearch(false);
    setRouteError(""); // Clear error when selecting new origin
  };

  const handleDestinationSelect = (selectedDestination: string) => {
    setDestination(selectedDestination);
    setShowDestinationSearch(false);
    setRouteError(""); // Clear error when selecting new destination
  };

  // Clear route error when inputs change
  useEffect(() => {
    setRouteError("");
  }, [origin, destination]);

  // Get unique origins and destinations from routes
  const allOrigins = Array.from(new Set(routesData.routes.map(route => route.origin)));
  const allDestinations = Array.from(new Set(routesData.routes.map(route => route.destination)));

  return (
    <div className="relative z-10 -mt-24 mb-8 rounded-xl">
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-[#F9DFBE] shadow-sm p-5 mx-auto max-w-md"
      >
        {/* Error displays */}
        {geolocationError && (
          <div className="bg-[#59302C] text-white p-3 rounded-lg mb-4 flex justify-between items-center">
            <span className="text-sm">{geolocationError}</span>
            <button
              type="button"
              onClick={clearError}
              className="text-[#FCE8CF] hover:text-white"
            >
              <Icon icon="mdi:close" />
            </button>
          </div>
        )}
        
        {routeError && (
          <div className="bg-[#59302C] text-white p-3 rounded-lg mb-4 flex justify-between items-center">
            <span className="text-sm">{routeError}</span>
            <button
              type="button"
              onClick={() => setRouteError("")}
              className="text-[#FCE8CF] hover:text-white"
            >
              <Icon icon="mdi:close" />
            </button>
          </div>
        )}

        {/* From Input */}
        <div className="mb-4">
          <div className="relative">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
              <Icon
                icon="gravity-ui:arrow-right-from-line"
                className="text-[#CC703D] text-lg"
              />
            </div>
            <input
              id="origin"
              type="text"
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              onFocus={() => setShowOriginSearch(true)}
              placeholder="Enter your Location"
              className="w-full p-3 pl-10 rounded-lg border border-[#CC703D] bg-white focus:outline-none focus:ring-2 focus:ring-[#BF4209] pr-12"
              required
            />
            <button
              type="button"
              onClick={getLocation}
              disabled={isGettingLocation}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-[#CC703D] hover:bg-[#BF4209] p-2 rounded-full transition-colors disabled:opacity-50"
              title="Use my current location"
            >
              <Icon
                icon={isGettingLocation ? "svg-spinners:3-dots-scale" : "mdi:crosshairs-gps"}
                className={
                  isGettingLocation ? "text-white" : "text-white"
                }
              />
            </button>
          </div>
        </div>

        {/* Destination Input */}
        <div className="mb-6">
          <div className="relative">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
              <Icon
                icon="gravity-ui:arrow-left-from-line"
                className="text-[#CC703D] text-lg"
              />
            </div>
            <input
              id="destination"
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              onFocus={() => setShowDestinationSearch(true)}
              placeholder="Enter Your Destination"
              className="w-full p-3 pl-10 rounded-lg bg-white border border-[#CC703D] focus:outline-none focus:ring-2 focus:ring-[#BF4209]"
              required
            />
          </div>
        </div>

        {/* Find My Matatu Button */}
        <button
          type="submit"
          disabled={isGettingLocation || isSubmitting}
          className="w-full bg-[#59302C] hover:bg-[#BF4209] text-white font-bold py-3 px-4 rounded-lg transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <Icon icon="svg-spinners:gooey-balls-1" className="text-xl" />
              Finding Route...
            </>
          ) : (
            <>
              <Icon icon="mdi:bus" />
              Find My Matatu
            </>
          )}
        </button>
      </form>

      {/* Origin Search Modal */}
      {showOriginSearch && (
        <DestinationSearchPop
          onClose={() => setShowOriginSearch(false)}
          onSelect={handleOriginSelect}
          initialQuery={origin}
          items={allOrigins}
          title="Enter Your Location"
        />
      )}

      {/* Destination Search Modal */}
      {showDestinationSearch && (
        <DestinationSearchPop
          onClose={() => setShowDestinationSearch(false)}
          onSelect={handleDestinationSelect}
          initialQuery={destination}
          items={allDestinations}
          title="Enter Your Destination"
        />
      )}
    </div>
  );
}