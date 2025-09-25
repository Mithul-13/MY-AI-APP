import React from 'react';
import { FiX } from 'react-icons/fi';

const SOSModal = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-[2000]">
      <div className="bg-white rounded-lg shadow-2xl p-8 m-4 max-w-sm w-full text-center transform transition-all animate-fade-in-up">
        <h2 className="text-3xl font-bold text-red-600 mb-4">SOS Alert!</h2>
        <p className="text-gray-700 mb-6">
          Emergency alert has been triggered. Your live location and profile details have been shared with your emergency contacts and nearby authorities.
        </p>
        <button
          onClick={onClose}
          className="w-full py-3 font-bold text-white uppercase bg-red-600 rounded-md hover:bg-red-700 focus:outline-none"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default SOSModal;