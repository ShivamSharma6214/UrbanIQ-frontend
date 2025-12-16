import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

interface Place {
  id: number;
  name: string;
  lat: number;
  lng: number;
  category: string;
}

interface City {
  name: string;
  lat: number;
  lng: number;
  bbox: [number, number, number, number] | null; // [south, west, north, east]
}

interface RouteCoordinates {
  lat: number;
  lng: number;
}

interface GeocodingResult {
  lat: string;
  lon: string;
  display_name: string;
  boundingbox: [string, string, string, string];
}

type Category = "cafes" | "restaurants" | "parks" | "museums";

const CATEGORY_QUERIES: Record<Category, string> = {
  cafes: 'node["amenity"="cafe"]',
  restaurants: 'node["amenity"="restaurant"]',
  parks: 'node["leisure"="park"]',
  museums: 'node["tourism"="museum"]',
};

const DEFAULT_CITY: City = {
  name: "New Delhi, India",
  lat: 28.7041,
  lng: 77.1025,
  bbox: [28.4, 76.8, 28.9, 77.4],
};

// Category-specific emoji icons
const CATEGORY_EMOJIS: Record<Category, string> = {
  cafes: "☕",
  restaurants: "🍽️",
  parks: "🌳",
  museums: "🏛️",
};

// Create category-specific Leaflet icon
function getCategoryIcon(category: Category) {
  return L.divIcon({
    html: `<div style="
      width:32px; height:32px; 
      display:flex; align-items:center; justify-content:center;
      background:white; 
      border-radius:50%; 
      box-shadow:0 2px 8px rgba(0,0,0,0.3);
      font-size:20px;
      border:2px solid #333;
    ">${CATEGORY_EMOJIS[category]}</div>`,
    className: "",
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    popupAnchor: [0, -16],
  });
}

// Map interaction component
function MapInteractionHandler({
  onMapClick,
}: {
  onMapClick: (e: L.LeafletMouseEvent) => void;
}) {
  useMap().on("click", onMapClick);
  return null;
}

function MapCenterUpdater({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, map.getZoom());
  }, [map, center]);
  return null;
}

const ExplorePlaces: React.FC = () => {
  const [city, setCity] = useState<City>(DEFAULT_CITY);
  const [citySearchInput, setCitySearchInput] = useState(DEFAULT_CITY.name);
  const [searchInput, setSearchInput] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category>("cafes");
  const [openDrawer, setOpenDrawer] = useState<Category | null>("cafes");
  const [places, setPlaces] = useState<Place[]>([]);
  const [mapCenter, setMapCenter] = useState<[number, number]>([DEFAULT_CITY.lat, DEFAULT_CITY.lng]);
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [userLocationAccuracy, setUserLocationAccuracy] = useState<number | null>(null);
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const [route, setRoute] = useState<RouteCoordinates[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [manualLocation, setManualLocation] = useState<[number, number] | null>(null);
  const markerRefs = useRef<Record<number, L.Marker>>({});

  // Custom marker icons
  const userMarkerIcon = useMemo(
    () =>
      L.divIcon({
        html: '<div style="width:20px;height:20px;border-radius:50%;background:#2563eb;border:3px solid #ffffff;box-shadow:0 0 8px rgba(37,99,235,0.6);"></div>',
        className: "",
        iconSize: [20, 20],
        iconAnchor: [10, 10],
      }),
    []
  );

  // Get geolocation on mount
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const coords: [number, number] = [
            position.coords.latitude,
            position.coords.longitude,
          ];
          const accuracy = position.coords.accuracy;
          setUserLocation(coords);
          setUserLocationAccuracy(accuracy);

          if (accuracy > 1000) {
            setError(
              `Your detected location appears slightly approximate (${Math.round(accuracy)}m). You may continue, or manually adjust it if needed.`
            );
          }
        },
        (err) => {
          console.warn("Geolocation error:", err);
          setError("Location permission denied. Use city/landmark search instead.");
        },
        { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 }
      );
    }
  }, []);

  // Fetch city from Nominatim
  const searchCity = useCallback(async (cityName: string) => {
    if (!cityName.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(cityName)}&format=json&limit=1`
      );

      if (!response.ok) throw new Error("Failed to search city");

      const results: GeocodingResult[] = await response.json();

      if (results.length === 0) {
        setError("City not found. Please try another search.");
        return;
      }

      const result = results[0];
      const bbox: [number, number, number, number] = [
        parseFloat(result.boundingbox[0]),
        parseFloat(result.boundingbox[2]),
        parseFloat(result.boundingbox[1]),
        parseFloat(result.boundingbox[3]),
      ];

      const newCity: City = {
        name: result.display_name,
        lat: parseFloat(result.lat),
        lng: parseFloat(result.lon),
        bbox,
      };

      setCity(newCity);
      setMapCenter([newCity.lat, newCity.lng]);
      setCitySearchInput(newCity.name);
      setSelectedPlace(null);
      setRoute([]);
      setError(null);
    } catch (err) {
      console.error("Error searching city:", err);
      setError("Failed to search city. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch places from Overpass API
  const fetchPlaces = useCallback(
    async (category: Category) => {
      setLoading(true);
      setError(null);
      setPlaces([]);
      setRoute([]);
      setSelectedPlace(null);

      try {
        if (!city.bbox) {
          setError("No valid city selected for place discovery.");
          setLoading(false);
          return;
        }

        const [south, west, north, east] = city.bbox;
        const query = CATEGORY_QUERIES[category];

        const overpassQuery = `
          [out:json][timeout:25];
          (
            ${query}(${south},${west},${north},${east});
          );
          out center 100;
        `;

        const response = await fetch(
          "https://overpass-api.de/api/interpreter",
          { method: "POST", body: overpassQuery }
        );

        if (!response.ok) throw new Error("Failed to fetch places");

        const data = await response.json();

        const fetchedPlaces: Place[] = data.elements
          .map((el: any) => {
            let lat, lon, name;

            // Handle nodes
            if (el.lat !== undefined && el.lon !== undefined) {
              lat = el.lat;
              lon = el.lon;
            }
            // Handle ways and relations with center
            else if (el.center?.lat !== undefined && el.center?.lon !== undefined) {
              lat = el.center.lat;
              lon = el.center.lon;
            } else {
              return null;
            }

            name = el.tags?.name || "Unnamed place";

            return {
              id: el.id,
              name,
              lat,
              lng: lon,
              category,
            };
          })
          .filter((p: Place | null) => p !== null);

        setPlaces(fetchedPlaces);
      } catch (err) {
        console.error("Error fetching places:", err);
        setError("Failed to fetch places. Please try again.");
      } finally {
        setLoading(false);
      }
    },
    [city]
  );

  // Search for landmarks/places using Nominatim
  const searchLandmark = useCallback(async () => {
    if (!searchInput.trim()) {
      setError("Please enter a place name.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      let query = searchInput;
      if (city.name) {
        query = `${searchInput}, ${city.name}`;
      }

      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=1`
      );

      if (!response.ok) throw new Error("Failed to search landmark");

      const results: GeocodingResult[] = await response.json();

      if (results.length === 0) {
        setError("Place not found in this city. Try another search.");
        return;
      }

      const result = results[0];
      const coords: [number, number] = [
        parseFloat(result.lat),
        parseFloat(result.lon),
      ];

      setManualLocation(coords);
      setMapCenter(coords);
      setSelectedPlace(null);
      setRoute([]);
      setError(null);
    } catch (err) {
      console.error("Error searching landmark:", err);
      setError("Failed to search landmark. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [searchInput, city]);

  // Fetch route from OSRM
  const fetchRoute = useCallback(
    async (destination: Place) => {
      const sourceLocation = manualLocation || userLocation;
      if (!sourceLocation) {
        setError("Please select or enable a location to view routes.");
        return;
      }

      setLoading(true);
      try {
        const url = `https://router.project-osrm.org/route/v1/driving/${sourceLocation[1]},${sourceLocation[0]};${destination.lng},${destination.lat}?overview=full&geometries=geojson`;

        const response = await fetch(url);
        if (!response.ok) throw new Error("Failed to fetch route");

        const data = await response.json();

        if (data.routes && data.routes.length > 0) {
          const coords = data.routes[0].geometry.coordinates.map(
            (coord: [number, number]) => ({
              lat: coord[1],
              lng: coord[0],
            })
          );
          setRoute(coords);
          setSelectedPlace(destination);
        } else {
          setError("No route found.");
        }
      } catch (err) {
        console.error("Error fetching route:", err);
        setError("Failed to calculate route.");
      } finally {
        setLoading(false);
      }
    },
    [userLocation, manualLocation]
  );

  // Load places when category changes
  useEffect(() => {
    fetchPlaces(selectedCategory);
  }, [selectedCategory, fetchPlaces]);

  const handleCitySearch = () => {
    searchCity(citySearchInput);
  };

  const handleLandmarkSearch = () => {
    searchLandmark();
  };

  const handleMapClick = useCallback((e: L.LeafletMouseEvent) => {
    const coords: [number, number] = [e.latlng.lat, e.latlng.lng];
    setManualLocation(coords);
    setSelectedPlace(null);
    setRoute([]);
  }, []);

  const focusPlaceFromList = useCallback((place: Place) => {
    setMapCenter([place.lat, place.lng]);
    markerRefs.current[place.id]?.openPopup();
  }, []);

  return (
    <div className="flex h-screen bg-[var(--bg-main)] pt-16">
      {/* Left Sidebar */}
      <aside className="w-72 bg-[var(--bg-surface)] border-r border-[var(--border-default)] shadow-lg overflow-y-auto">
        <div className="p-6">
          <h2 className="text-2xl font-semibold text-[var(--text-primary)] mb-6">
            Explore Places
          </h2>

          {/* City Selection */}
          <div className="mb-6 pb-6 border-b border-[var(--border-default)]">
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
              Select City
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Search city..."
                value={citySearchInput}
                onChange={(e) => setCitySearchInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleCitySearch()}
                className="flex-1 px-3 py-2 text-sm rounded-lg border border-[var(--border-default)] 
                           bg-[var(--bg-main)] text-[var(--text-primary)]
                           focus:border-[var(--accent-primary)] focus:outline-none"
              />
              <button
                onClick={handleCitySearch}
                disabled={loading}
                className="px-3 py-2 bg-[var(--accent-primary)] text-white 
                           rounded-lg text-sm font-medium hover:opacity-90 disabled:opacity-50 transition">
                Go
              </button>
            </div>
            <p className="text-xs text-[var(--text-secondary)] mt-2">
              Current: <strong>{city.name}</strong>
            </p>
          </div>

          {/* Categories */}
          <div className="mb-6">
            <p className="text-sm font-medium text-[var(--text-primary)] mb-3">
              Categories
            </p>
            <div className="space-y-2">
              {(["cafes", "restaurants", "parks", "museums"] as Category[]).map(
                (category) => (
                  <div key={category}>
                    <button
                      onClick={() => {
                        setSelectedCategory(category);
                        setOpenDrawer(openDrawer === category ? null : category);
                      }}
                      className={`w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition flex justify-between items-center ${
                        selectedCategory === category
                          ? "bg-[var(--accent-primary)] text-white"
                          : "bg-[var(--bg-main)] text-[var(--text-primary)] border border-[var(--border-default)] hover:bg-[var(--accent-primary)]/20"
                      }`}
                    >
                      <span>
                        {CATEGORY_EMOJIS[category]} {category.charAt(0).toUpperCase() + category.slice(1)}
                      </span>
                      <span className="text-xs">({places.filter(p => p.category === category).length})</span>
                    </button>

                    {/* Category Drawer */}
                    {openDrawer === category && (
                      <div className="bg-[var(--bg-main)] border-l-2 border-[var(--accent-primary)] max-h-64 overflow-y-auto">
                        {places.filter(p => p.category === category).length === 0 ? (
                          <p className="px-4 py-3 text-xs text-[var(--text-secondary)]">
                            No places found
                          </p>
                        ) : (
                          places
                            .filter(p => p.category === category)
                            .map((place) => (
                              <div
                                key={place.id}
                                onClick={() => focusPlaceFromList(place)}
                                className="px-4 py-2 text-xs text-[var(--text-primary)] hover:bg-[var(--accent-primary)]/20 cursor-pointer border-b border-[var(--border-default)] transition"
                              >
                                {place.name}
                              </div>
                            ))
                        )}
                      </div>
                    )}
                  </div>
                )
              )}
            </div>
          </div>

          {/* Stats */}
          <div className="pt-6 border-t border-[var(--border-default)]">
            <p className="text-xs text-[var(--text-secondary)]">
              📍 {places.length} places found
            </p>
            {userLocation && (
              <p className="text-xs text-[var(--text-secondary)] mt-1">
                Your location: {userLocation[0].toFixed(3)}, {userLocation[1].toFixed(3)}
              </p>
            )}
            {userLocationAccuracy && userLocationAccuracy > 1000 && (
              <p className="text-xs text-[var(--text-muted)] mt-1">
                ℹ️ Accuracy: {Math.round(userLocationAccuracy)}m (approximate)
              </p>
            )}
            {selectedPlace && (
              <p className="text-xs text-[var(--accent-primary)] mt-2">
                🛣️ Route to: {selectedPlace.name}
              </p>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Top Search Bar */}
        <div className="bg-[var(--bg-surface)] border-b border-[var(--border-default)] shadow-md p-4 flex gap-3">
          <input
            type="text"
            placeholder="Search places (buildings, restaurants, parks...)"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleLandmarkSearch()}
            className="flex-1 px-4 py-2 rounded-lg border border-[var(--border-default)] 
                       bg-[var(--bg-main)] text-[var(--text-primary)]
                       focus:border-[var(--accent-primary)] focus:outline-none"
          />
          <button
            onClick={handleLandmarkSearch}
            disabled={loading}
            className="px-6 py-2 bg-[var(--accent-primary)] text-white 
                       rounded-lg font-medium hover:opacity-90 disabled:opacity-50 transition">
            {loading ? "Searching..." : "Find"}
          </button>
        </div>

        {/* Advisory Message */}
        {error && (
          <div className="bg-[var(--bg-surface)] border border-[var(--border-default)] text-[var(--text-secondary)] px-4 py-3 text-sm rounded">
            ℹ️ {error}
          </div>
        )}

        {/* Map */}
        <div className="flex-1 relative">
          <MapContainer
            center={mapCenter}
            zoom={13}
            className="w-full h-full"
            style={{ zIndex: 0 }}
          >
            <MapCenterUpdater center={mapCenter} />
            <MapInteractionHandler onMapClick={handleMapClick} />

            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="&copy; OpenStreetMap contributors"
              maxZoom={19}
            />

            {/* User Location Marker */}
            {userLocation && !manualLocation && (
              <Marker position={userLocation} icon={userMarkerIcon}>
                <Popup>Your Location (accuracy: {userLocationAccuracy}m)</Popup>
              </Marker>
            )}

            {/* Manual Location Marker */}
            {manualLocation && (
              <Marker position={manualLocation} icon={userMarkerIcon}>
                <Popup>
                  Selected Location
                  <div
                    onClick={() => {
                      setManualLocation(null);
                      setRoute([]);
                      setSelectedPlace(null);
                    }}
                    className="text-xs text-blue-500 cursor-pointer mt-2"
                  >
                    Clear
                  </div>
                </Popup>
              </Marker>
            )}

            {/* Place Markers */}
            {places.map((place) => (
              <Marker
                key={place.id}
                ref={(marker) => {
                  if (marker) markerRefs.current[place.id] = marker;
                }}
                position={[place.lat, place.lng]}
                icon={getCategoryIcon(place.category as Category)}
                eventHandlers={{
                  click: () => fetchRoute(place),
                }}
              >
                <Popup>
                  <div className="text-sm">
                    <div className="font-semibold">{place.name}</div>
                    <div className="text-xs text-gray-600 mt-1">
                      {place.category}
                    </div>
                    <button
                      onClick={() => fetchRoute(place)}
                      className="mt-2 text-xs bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
                    >
                      Get Directions
                    </button>
                  </div>
                </Popup>
              </Marker>
            ))}

            {/* Route Polyline */}
            {route.length > 0 && (
              <Polyline
                positions={route.map((coord) => [coord.lat, coord.lng])}
                color="#2563eb"
                weight={4}
                opacity={0.7}
              />
            )}
          </MapContainer>
        </div>
      </main>
    </div>
  );
};

export default ExplorePlaces;

