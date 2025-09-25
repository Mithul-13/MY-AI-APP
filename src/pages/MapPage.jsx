import React, { useState } from 'react';
import Map from '../components/Map'; // This will be the main map component
import { FiLogOut, FiUser, FiAlertTriangle, FiShield, FiSearch, FiLayers } from 'react-icons/fi';
import SOSModal from '../components/SOSModal';
import ProfileModal from '../components/ProfileModal';

const MapPage = ({ user, onLogout }) => {
    const [destination, setDestination] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [showSOS, setShowSOS] = useState(false);
    const [showProfile, setShowProfile] = useState(false);
    const [showSafeZones, setShowSafeZones] = useState(true);
    const [showUnsafeZones, setShowUnsafeZones] = useState(true);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!searchQuery) return;
        try {
            const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${searchQuery}`);
            const data = await response.json();
            if (data && data.length > 0) {
                setDestination({ lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) });
            } else {
                alert('Location not found.');
            }
        } catch (error) {
            console.error("Error searching:", error);
            alert('Failed to search for location.');
        }
    };

    return (
        <div className="relative h-screen w-screen">
            <Map
                destination={destination}
                showSafeZones={showSafeZones}
                showUnsafeZones={showUnsafeZones}
            />

            {/* Top Search Bar */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-11/12 max-w-lg z-[1000]">
                <form onSubmit={handleSearch} className="flex items-center bg-white rounded-full shadow-lg overflow-hidden">
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search for a destination..."
                        className="w-full py-3 px-5 text-gray-700 focus:outline-none"
                    />
                    <button type="submit" className="px-5 text-gray-500">
                        <FiSearch size={20} />
                    </button>
                </form>
            </div>

            {/* Floating Action Buttons */}
            <div className="absolute bottom-6 right-6 flex flex-col items-center gap-4 z-[1000]">
                 <button onClick={() => setShowProfile(true)} className="bg-blue-500 text-white p-4 rounded-full shadow-lg hover:bg-blue-600">
                    <FiUser size={24} />
                </button>
                <button onClick={() => setShowSafeZones(!showSafeZones)} className={`p-4 rounded-full shadow-lg ${showSafeZones ? 'bg-green-500' : 'bg-gray-400'} text-white`}>
                    <FiShield size={24} />
                </button>
                 <button onClick={() => setShowUnsafeZones(!showUnsafeZones)} className={`p-4 rounded-full shadow-lg ${showUnsafeZones ? 'bg-yellow-500' : 'bg-gray-400'} text-white`}>
                    <FiLayers size={24} />
                </button>
                <button onClick={() => setShowSOS(true)} className="bg-red-600 text-white p-4 rounded-full shadow-lg animate-pulse">
                    <FiAlertTriangle size={24} />
                </button>
                 <button onClick={onLogout} className="bg-gray-700 text-white p-3 rounded-full shadow-lg hover:bg-gray-800">
                    <FiLogOut size={20} />
                </button>
            </div>

            {showSOS && <SOSModal onClose={() => setShowSOS(false)} />}
            {showProfile && <ProfileModal user={user} onClose={() => setShowProfile(false)} />}
        </div>
    );
};

export default MapPage;