import React from 'react';
import { FiX, FiUser, FiHeart, FiPhone } from 'react-icons/fi';

const ProfileModal = ({ user, onClose }) => {
  if (!user || !user.profile) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-[2000]">
      <div className="bg-white rounded-lg shadow-2xl p-6 m-4 max-w-sm w-full relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800">
          <FiX size={24} />
        </button>
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-primary">Your Profile</h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center">
            <FiUser className="text-primary mr-4" size={20} />
            <div>
              <p className="font-semibold">{user.profile.fullName}</p>
              <p className="text-sm text-gray-500">Full Name</p>
            </div>
          </div>
          <div className="flex items-center">
            <FiHeart className="text-primary mr-4" size={20} />
            <div>
              <p className="font-semibold">{user.profile.bloodGroup}</p>
              <p className="text-sm text-gray-500">Blood Group</p>
            </div>
          </div>
          <div className="flex items-start">
            <FiPhone className="text-primary mr-4 mt-1" size={20} />
            <div>
              <p className="font-semibold">Emergency Contacts</p>
              <ul className="list-disc list-inside text-sm text-gray-600">
                {user.profile.emergencyContact1 && <li>{user.profile.emergencyContact1}</li>}
                {user.profile.emergencyContact2 && <li>{user.profile.emergencyContact2}</li>}
                {user.profile.emergencyContact3 && <li>{user.profile.emergencyContact3}</li>}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;