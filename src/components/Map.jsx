import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet-routing-machine';

// Mock Data for Zones
const safeZones = [
    { id: 1, name: "City Hospital", lat: 11.3410, lng: 77.7172 },
    { id: 2, name: "Central Police Station", lat: 11.3455, lng: 77.7222 },
];
const unsafeZones = [
    { id: 1, name: "Dark Alley", lat: 11.3380, lng: 77.7100 },
    { id: 2, name: "Isolated Park", lat: 11.3510, lng: 77.7305 },
];

// Custom Icons
const createIcon = (color) => new L.Icon({
    iconUrl: `https://cdn.rawgit.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-${color}.png`,
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

const blueIcon = createIcon('blue');
const redIcon = createIcon('red');
const greenIcon = createIcon('green');
const orangeIcon = createIcon('orange');


const Routing = ({ start, end }) => {
    const map = useMap();
    const routingControlRef = useRef(null);

    useEffect(() => {
        if (!map || !start || !end) return;

        if (routingControlRef.current) {
            map.removeControl(routingControlRef.current);
        }

        routingControlRef.current = L.Routing.control({
            waypoints: [
                L.latLng(start.lat, start.lng),
                L.latLng(end.lat, end.lng)
            ],
            routeWhileDragging: true,
            lineOptions: {
                styles: [{ color: '#3f51b5', opacity: 0.8, weight: 7 }]
            },
            show: true, // Show the instructions panel
            createMarker: () => null, // No default markers for start/end
            addWaypoints: false,
            draggableWaypoints: false,
            fitSelectedRoutes: true,
            showAlternatives: false,
            containerClassName: 'leaflet-routing-container'
        }).addTo(map);

        return () => {
            if (routingControlRef.current) {
                map.removeControl(routingControlRef.current);
            }
        };
    }, [map, start, end]);

    return null;
};


const Map = ({ destination, showSafeZones, showUnsafeZones }) => {
    const [userLocation, setUserLocation] = useState(null);
    const mapRef = useRef(null);

    useEffect(() => {
        // Find user's location
        const map = mapRef.current;
        if (!map) return;

        map.locate({ setView: true, maxZoom: 16 });

        const onLocationFound = (e) => setUserLocation({ lat: e.latlng.lat, lng: e.latlng.lng });
        map.on('locationfound', onLocationFound);

        return () => {
            map.off('locationfound', onLocationFound);
        };
    }, [mapRef]);

    return (
        <MapContainer center={[11.3410, 77.7172]} zoom={13} ref={mapRef} className="h-full w-full z-0">
            <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />

            {/* User's Location */}
            {userLocation && (
                <Marker position={[userLocation.lat, userLocation.lng]} icon={blueIcon}>
                    <Popup>You are here.</Popup>
                </Marker>
            )}

            {/* Destination */}
            {destination && (
                <Marker position={[destination.lat, destination.lng]} icon={redIcon}>
                    <Popup>Your destination.</Popup>
                </Marker>
            )}

            {/* Safe Zones */}
            {showSafeZones && safeZones.map(zone => (
                <Marker key={zone.id} position={[zone.lat, zone.lng]} icon={greenIcon}>
                    <Popup>{zone.name}</Popup>
                </Marker>
            ))}

            {/* Unsafe Zones */}
            {showUnsafeZones && unsafeZones.map(zone => (
                <Marker key={zone.id} position={[zone.lat, zone.lng]} icon={orangeIcon}>
                    <Popup>{zone.name}</Popup>
                </Marker>
            ))}

            {/* Routing */}
            {userLocation && destination && <Routing start={userLocation} end={destination} />}

        </MapContainer>
    );
};

export default Map;