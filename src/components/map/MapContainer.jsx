import React from 'react';
import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';
import { useTrip } from '@/contexts/TripContext';

const containerStyle = {
  width: '100%',
  height: '100%'
};

const center = {
  lat: 35.6762,
  lng: 139.6503
};

const MapContainer = () => {
  const { currentTrip } = useTrip();

  // For verification/demo, we assume no key initially.
  // In real app, check localStorage or env.
  const apiKey = "";

  // In a real app, this key comes from env variables or user settings
  const { isLoaded, loadError } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: apiKey,
    preventGoogleFontsLoading: true
  });

  const [map, setMap] = React.useState(null);

  // If no API key is provided, show placeholder immediately
  if (!apiKey) {
      return (
        <div className="w-full h-full bg-gray-100 flex flex-col items-center justify-center p-6 text-center">
            <div className="text-4xl mb-4">🗺️</div>
            <h3 className="font-bold text-gray-600 mb-2">Map Unavailable</h3>
            <p className="text-sm text-gray-500">Add your Google Maps API Key in Settings to see the map.</p>
        </div>
      );
  }

  const onLoad = React.useCallback(function callback(map) {
    const bounds = new window.google.maps.LatLngBounds(center);
    map.fitBounds(bounds);
    setMap(map);
  }, []);

  const onUnmount = React.useCallback(function callback(map) {
    setMap(null);
  }, []);

  // Extract all locations from currentTrip
  const locations = React.useMemo(() => {
    if(!currentTrip) return [];
    const locs = [];
    currentTrip.days.forEach(day => {
        day.activities.forEach(act => {
            if(act.location) locs.push({...act.location, title: act.title});
        });
    });
    return locs;
  }, [currentTrip]);

  if (loadError) {
    return (
        <div className="w-full h-full bg-gray-100 flex flex-col items-center justify-center p-6 text-center">
            <div className="text-4xl mb-4">🗺️</div>
            <h3 className="font-bold text-gray-600 mb-2">Map Unavailable</h3>
            <p className="text-sm text-gray-500">Add your Google Maps API Key in Settings to see the map.</p>
        </div>
    )
  }

  if (!isLoaded) {
    return <div className="w-full h-full bg-gray-100 animate-pulse"></div>;
  }

  return (
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={center}
        zoom={10}
        onLoad={onLoad}
        onUnmount={onUnmount}
        options={{
            styles: [
                {
                    "featureType": "poi",
                    "stylers": [{ "visibility": "off" }]
                }
                // We can add "hand drawn" style JSON here later
            ]
        }}
      >
        {locations.map((loc, idx) => (
            <Marker
                key={idx}
                position={{lat: loc.lat, lng: loc.lng}}
                title={loc.title}
            />
        ))}
      </GoogleMap>
  );
};

export default React.memo(MapContainer);
