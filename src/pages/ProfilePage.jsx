import React, { useState } from 'react';

const ProfilePage = ({ onComplete }) => {
  const [profile, setProfile] = useState({
    fullName: '',
    bloodGroup: 'O+',
    emergencyContact1: '',
    emergencyContact2: '',
    emergencyContact3: '',
  });

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (profile.fullName && profile.emergencyContact1) {
      onComplete(profile);
    } else {
      alert('Please fill in your Full Name and at least one Emergency Contact.');
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md">
        <div className="text-center">
          <h2 className="text-2xl font-bold">Complete Profile</h2>
          <p className="text-gray-500">Help us keep you safe</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="fullName"
            value={profile.fullName}
            onChange={handleChange}
            placeholder="Full Name"
            className="w-full px-4 py-2 text-gray-700 bg-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />
          <select
            name="bloodGroup"
            value={profile.bloodGroup}
            onChange={handleChange}
            className="w-full px-4 py-2 text-gray-700 bg-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option>O+</option> <option>O-</option> <option>A+</option>
            <option>A-</option> <option>B+</option> <option>B-</option>
            <option>AB+</option> <option>AB-</option>
          </select>
          <input
            type="tel"
            name="emergencyContact1"
            value={profile.emergencyContact1}
            onChange={handleChange}
            placeholder="Emergency Contact 1"
            className="w-full px-4 py-2 text-gray-700 bg-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />
          <input
            type="tel"
            name="emergencyContact2"
            value={profile.emergencyContact2}
            onChange={handleChange}
            placeholder="Emergency Contact 2"
            className="w-full px-4 py-2 text-gray-700 bg-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <input
            type="tel"
            name="emergencyContact3"
            value={profile.emergencyContact3}
            onChange={handleChange}
            placeholder="Emergency Contact 3"
            className="w-full px-4 py-2 text-gray-700 bg-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button type="submit" className="w-full py-3 font-bold text-white uppercase bg-primary rounded-md hover:bg-pink-700 focus:outline-none">
            Complete Setup
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProfilePage;