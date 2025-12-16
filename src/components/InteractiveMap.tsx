import { useState, useCallback, useEffect, useMemo } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

interface InteractiveMapProps {
  onLocationChange?: (latitude: number, longitude: number) => void;
  initialPosition?: { lat: number; lng: number } | null;
  className?: string;
}

interface MarkerPosition {
  lat: number;
  lng: number;
}

// Component to handle map click events
function MapClickHandler({
  onMarkerPlace,
}: {
  onMarkerPlace: (latlng: { lat: number; lng: number }) => void;
}) {
  useMapEvents({
    click(e: any) {
      onMarkerPlace({ lat: e.latlng.lat, lng: e.latlng.lng });
    },
  });
  return null;
}

// Keeps the map centered when the desired center changes
function MapCenterUpdater({ centerLat, centerLng }: { centerLat: number; centerLng: number }) {
  const map = useMapEvents({});
  useEffect(() => {
    map.setView([centerLat, centerLng]);
  }, [map, centerLat, centerLng]);
  return null;
}

const InteractiveMap: React.FC<InteractiveMapProps> = ({ onLocationChange, initialPosition = null, className }) => {
  const defaultCenter: MarkerPosition = { lat: 20.5937, lng: 78.9629 }; // India center
  const [markerPosition, setMarkerPosition] = useState<MarkerPosition | null>(
    initialPosition
  );
  const [mapCenter, setMapCenter] = useState<MarkerPosition>(initialPosition ?? defaultCenter);

  const markerIcon = useMemo(
    () =>
      L.divIcon({
        html:
          '<div style="width:18px;height:18px;border-radius:50%;background:#d32f2f;border:2px solid #ffffff;box-shadow:0 0 0 2px #d32f2f33;"></div>',
        className: "",
        iconSize: [18, 18],
        iconAnchor: [9, 9],
      }),
    []
  );

  useEffect(() => {
    if (initialPosition) {
      setMarkerPosition(initialPosition);
      setMapCenter(initialPosition);
      onLocationChange?.(initialPosition.lat, initialPosition.lng);
    }
  }, [initialPosition, onLocationChange]);

  const handleMapClick = useCallback((latlng: { lat: number; lng: number }) => {
    const newPosition = { lat: latlng.lat, lng: latlng.lng };
    setMarkerPosition(newPosition);
    setMapCenter(newPosition);
    onLocationChange?.(newPosition.lat, newPosition.lng);
  }, [onLocationChange]);

  const handleMarkerDragEnd = useCallback(
    (e: any) => {
      const latlng = e.target.getLatLng();
      const newPosition = { lat: latlng.lat, lng: latlng.lng };
      setMarkerPosition(newPosition);
      setMapCenter(newPosition);
      onLocationChange?.(newPosition.lat, newPosition.lng);
    },
    [onLocationChange]
  );

  return (
    <div className={className ?? "w-full h-screen"}>
      <MapContainer
        center={[mapCenter.lat, mapCenter.lng]}
        zoom={5}
        className="w-full h-full"
        style={{ zIndex: 0 }}
      >
        <MapCenterUpdater centerLat={mapCenter.lat} centerLng={mapCenter.lng} />
        {/* OpenStreetMap Tile Layer */}
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
          maxZoom={19}
        />

        {/* Map click handler */}
        <MapClickHandler onMarkerPlace={handleMapClick} />

        {/* Marker */}
        {markerPosition && (
          <Marker
            position={[markerPosition.lat, markerPosition.lng] as [number, number]}
            icon={markerIcon}
            draggable
            eventHandlers={{
              dragend: handleMarkerDragEnd,
            }}
          >
            <Popup>
              <div className="text-sm font-semibold">Selected Location</div>
              <div className="text-xs mt-1">
                Latitude: {markerPosition.lat.toFixed(4)}
              </div>
              <div className="text-xs">
                Longitude: {markerPosition.lng.toFixed(4)}
              </div>
            </Popup>
          </Marker>
        )}
      </MapContainer>

      {/* Location Display Card */}
      {markerPosition && (
        <div className="absolute bottom-8 left-8 bg-white p-4 rounded-lg shadow-lg z-10">
          <h3 className="font-semibold text-gray-800 mb-2">Selected Location</h3>
          <p className="text-sm text-gray-600">
            <span className="font-medium">Latitude:</span>{" "}
            {markerPosition.lat.toFixed(6)}
          </p>
          <p className="text-sm text-gray-600">
            <span className="font-medium">Longitude:</span>{" "}
            {markerPosition.lng.toFixed(6)}
          </p>
        </div>
      )}
    </div>
  );
};

export default InteractiveMap;
